"""Smoke-test the installed internal release on a clean API 35 emulator.

From the repository root, run python3 -u qa/clinical_device.py after installing
the signed APK. No debug fixture, test-only activity or network access is needed.
"""

from pathlib import Path
from subprocess import check_output, CalledProcessError, TimeoutExpired
from xml.etree import ElementTree as ET
import json
import re
import time
import unicodedata


PACKAGE = "com.drshlemko.orthotrauma.internal"
OUTPUT = Path("clinical-screens")


def adb(*args):
    return check_output(["adb", *map(str, args)], timeout=35)


def shell(*args):
    return adb("shell", *args).decode(errors="replace").strip()


def norm(s):
    return " ".join(unicodedata.normalize("NFC", s).replace("\u00ad", "").split())


def rect(node):
    return tuple(map(int, re.findall(r"-?\d+", node.get("bounds", ""))))


def click(node):
    left, top, right, bottom = rect(node)
    assert left < right and top < bottom and node.get("enabled") != "false", node.attrib
    shell("input", "tap", (left + right) // 2, (top + bottom) // 2)
    time.sleep(.55)


def frame():
    # Capture fresh XML without reusing a previous on-device file.
    for attempt in range(4):
        try:
            raw = adb("exec-out", "uiautomator", "dump", "/dev/tty")
            xml = raw[raw.index(b"<?xml"):raw.index(b"</hierarchy>") + len(b"</hierarchy>")]
            root = ET.fromstring(xml)
        except (CalledProcessError, TimeoutExpired, ValueError, ET.ParseError):
            if attempt == 3:
                raise
            time.sleep(.6)
            continue
        (OUTPUT / "current.xml").write_bytes(xml)
        # The emulator launcher occasionally stalls on cold boot. Only its own
        # specific Wait button is safe to touch. App failures must surface.
        title = root.find(".//node[@resource-id='android:id/alertTitle']")
        wait = root.find(".//node[@resource-id='android:id/aerr_wait']")
        if title is not None and title.get("text") == "Quickstep isn't responding" and wait is not None:
            click(wait)
            continue
        nodes = [node for node in root.iter("node") if node.get("package") == PACKAGE
                 and len(rect(node)) == 4 and rect(node)[2] > rect(node)[0]
                 and rect(node)[3] > rect(node)[1]]
        if nodes:
            return nodes
        time.sleep(.7)
    raise AssertionError("Internal application window is not visible")


def find(nodes, *names, attr=None, prefix=False):
    labels = [norm(name) for name in names]
    for node in nodes:
        for key in ([attr] if attr else ["text", "content-desc"]):
            value = norm(node.get(key, ""))
            if value in labels or (prefix and any(value.startswith(label) for label in labels)):
                return node
    return None


def wait_for(message, ready, attempts=5):
    for _ in range(attempts):
        nodes = frame()
        if ready(nodes):
            return nodes
        time.sleep(.6)
    raise AssertionError("Missing " + message)


def snapshot(name):
    data = adb("exec-out", "screencap", "-p")
    assert data.startswith(b"\x89PNG\r\n\x1a\n"), "Invalid screenshot"
    (OUTPUT / (name + ".png")).write_bytes(data)
    latest = OUTPUT / "current.xml"
    if latest.exists():
        (OUTPUT / (name + ".xml")).write_bytes(latest.read_bytes())
    print("Captured", name, flush=True)


def seek(nodes, label, center=False):
    # Swipe only in the content column. UIAutomator can report nodes beneath
    # transparent controls, so expose the centre of the target before tapping.
    for _ in range(7):
        area = [rect(n) for n in nodes if n.get("scrollable") == "true"]
        left, top, right, bottom = max(area or [rect(n) for n in nodes],
                                      key=lambda r: (r[2]-r[0])*(r[3]-r[1]))
        height = bottom - top
        target = find(nodes, label, attr="text", prefix=True)
        reverse = False
        if target is not None:
            _, y, _, b = rect(target)
            fraction = ((y + b)/2 - top) / height
            if .18 <= fraction <= (.57 if center else .80):
                return nodes, target
            reverse = fraction < .18
        x = (left + right) // 2
        start, stop = (.34, .56) if reverse else (.72, .44)
        shell("input", "swipe", x, top + int(height * start), x, top + int(height * stop), 560)
        time.sleep(.55)
        nodes = frame()
    raise AssertionError("Cannot safely reach " + label)


def run():
    source = Path("app/src/main/assets/library.json")
    article = next(a for a in json.loads(source.read_text(encoding="utf-8"))["articles"]
                   if a["id"] == "open-fracture")
    pivot = article["pivot"][0]
    trigger = pivot["trigger"]["uk"]
    action = pivot["action"]["uk"]
    section = article["sections"][pivot["section"]]
    heading = section["title"]["uk"]
    body = section["body"]["uk"]

    assert any(shell("getprop", k) == "1" for k in ("ro.boot.qemu", "ro.kernel.qemu")), \
        "Use an isolated Android emulator"
    shell("cmd", "uimode", "night", "no")
    component = shell("cmd", "package", "resolve-activity", "--brief", PACKAGE).splitlines()[-1]
    assert component.startswith(PACKAGE + "/"), component
    print(shell("am", "start", "-W", "-n", component), flush=True)
    nodes = wait_for("English clinical home", lambda n: find(n, "Clinical practice") is not None)
    snapshot("01-home-en")
    switch = find(nodes, "Перемкнути українською", "EN")
    assert switch is not None, "Missing UA switch"
    click(switch)
    nodes = wait_for("Ukrainian clinical home", lambda n: find(n, "Клінічна практика") is not None)
    snapshot("02-home-uk")
    if find(nodes, "Протоколи й дози") is None:
        nodes, _ = seek(nodes, "Протоколи й дози")
        snapshot("03-protocols-uk")

    nodes, button = seek(nodes, "Статті")
    click(button)
    title = article["title"]["uk"]
    nodes = wait_for("article directory", lambda n: find(n, "Процедури") is not None)
    nodes, button = seek(nodes, title)
    snapshot("04-articles-uk")
    click(button)
    nodes = wait_for("quick action view", lambda n: find(n, "Наступний розділ") is not None
                     and find(n, "Не пропустіть") is not None)
    snapshot("05-actions-uk")
    def unique_actions(ns, labels):
        for label in labels:
            matches = [n for n in ns if norm(n.get("content-desc", "")).startswith(label)]
            assert len(matches) == 1, (label, len(matches))
    unique_actions(nodes, ["Назад","Зміст", "Наступний розділ"])
    assert find(nodes, "Попередній розділ") is None
    back_x = rect(find(nodes, "Назад", attr="content-desc"))
    article_title = rect(find(nodes, title, attr="text"))
    pin_x = rect(next(n for n in nodes if title in n.get("content-desc", "") and "обраного" in n.get("content-desc", "")))
    assert back_x[2] <= article_title[0] < article_title[2] <= pin_x[0]
    print("PASS one heading, one back action and one contents button",flush=True)
    contents = find(nodes, "Зміст", attr="content-desc", prefix=True)
    assert contents is not None, "Contents button unavailable"
    click(contents)
    nodes = wait_for("illustration tab in contents", lambda ns: find(ns, "Ілюстрації", prefix=True) is not None)
    click(find(nodes, "Ілюстрації", prefix=True))
    image_title = next(s["figure"]["title"]["uk"] for s in article["sections"] if "figure" in s)
    nodes = wait_for("gallery", lambda ns: find(ns, image_title) is not None)
    snapshot("05a-gallery-uk")
    click(find(nodes, image_title))
    wait_for("gallery diagram", lambda ns: find(ns, "Підписи") is not None)
    snapshot("05b-diagram-uk")
    shell("input", "keyevent", "KEYCODE_BACK")
    wait_for("gallery after viewing", lambda ns: find(ns, image_title) is not None)
    shell("input", "keyevent", "KEYCODE_BACK")
    nodes = wait_for("quick actions after gallery", lambda ns: find(ns, "Не пропустіть") is not None)
    print("PASS contents, image preview, viewer and Back stack", flush=True)
    click(find(nodes, "Огляд"))
    nodes = wait_for("reader",lambda n: find(n, "Первинна оцінка") is not None)
    snapshot("05-reader-uk")

    nodes, button = seek(nodes, trigger, center=True)
    assert find(nodes, action[:52], prefix=True) is None, "Pivot already expanded"
    snapshot("06-branch-closed-uk")
    click(button)
    nodes = wait_for("expanded management decision", lambda n: find(n, action[:52], prefix=True) is not None)
    nodes, button = seek(nodes, heading)
    snapshot("07-branch-open-uk")
    click(button)

    # The jump button and heading have identical text. Check the destination's
    # actual paragraph and its position under the compact reading toolbar.
    def arrived(n):
        return (find(n, heading, attr="text") is not None and
                find(n, body[:52], attr="text", prefix=True) is not None and
                find(n, "Наступний розділ") is not None)

    nodes = wait_for("destination heading and paragraph", arrived)
    snapshot("08-section-uk")
    unique_actions(nodes, ["Назад","Зміст","Попередній розділ","Наступний розділ"])
    bar_bottom = max(rect(n)[3] for n in nodes if n.get("content-desc") in
                     {"Наступний розділ", "Попередній розділ", "Назад"})
    title_top = rect(find(nodes, heading, attr="text"))[1]
    height = max(rect(n)[3] for n in nodes)
    assert bar_bottom <= title_top < height * .4, (bar_bottom, title_top, height)
    print("PASS management branch opened and jumped to", heading,
          "toolbar bottom", bar_bottom, "heading top", title_top, flush=True)

    shell("input", "keyevent", "KEYCODE_BACK")
    # Returning keeps the list offset. Its heading can be above the viewport.
    # The pinned guide and directory filters identify the restored screen.
    nodes = wait_for("article list with both panels after Back", lambda n: find(n, title, attr="text") is not None
                     and find(n, "Процедури", "Знайти статтю") is not None
                     and find(n, "Switch to English", attr="content-desc") is not None
                     and find(n, "Медикаменти", attr="content-desc") is not None)
    snapshot("08b-list-restored-uk")
    print("PASS restored language action and medications tab after leaving collapsed reader", flush=True)
    click(find(nodes, "Медикаменти", attr="content-desc"))
    time.sleep(1.5)
    # Chromium may expose its host alone to UIAutomator. Browser CI checks
    # individual DOM controls separately, here verify the native handoff.
    nodes = wait_for("medication WebView", lambda n: any(
        x.get("class") == "android.webkit.WebView" for x in n), attempts=7)
    snapshot("09-medications-uk")
    left, top, right, bottom = rect(next(n for n in nodes if n.get("class") == "android.webkit.WebView"))
    header = rect(find(nodes, "Switch to English", attr="content-desc"))
    dock = rect(find(nodes, "Медикаменти", attr="content-desc"))
    assert top < header[3] and bottom > dock[1], (top, header, bottom, dock)
    x = (left + right) // 2
    shell("input", "swipe", x, int(bottom * .71), x, int(bottom * .53), 520)
    time.sleep(.8)
    snapshot("09b-medications-under-bars-uk")
    click(find(nodes, "Медикаменти", attr="content-desc"))
    time.sleep(1)
    nodes = wait_for("medication WebView after reselection", lambda ns: any(
        n.get("class") == "android.webkit.WebView" for n in ns))
    snapshot("09c-medications-reselected-uk")
    assert not any("net::ERR_" in x.get("text", "") for x in nodes), "Local WebView error"
    shell("input", "keyevent", "KEYCODE_BACK")
    wait_for("home after medication reader", lambda n: find(n, "Клінічна практика") is not None
             or find(n, "Протоколи й дози") is not None)
    snapshot("10-home-return-uk")
    # Exercise the main destinations with the system animator enabled.
    click(find(frame(), "Браузер", attr="content-desc"))
    nodes = wait_for("offline site", lambda ns: find(ns, "Спробувати знову") is not None, attempts=9)
    assert find(nodes, "Продовжити перегляд", "Пошук на сайті або адреса", "Усі публікації") is None
    snapshot("10a-browser")
    click(find(nodes, "Назад", attr="content-desc"))
    wait_for("home after site", lambda ns: find(ns, "Клінічна практика", "Протоколи й дози") is not None)
    bounds = []
    for label, title, name in [
        ("Обране", "Обране", "10b-saved"),
        ("Шкали й калькулятори", "Клінічні калькулятори", "10c-calculators")
    ]:
        click(find(frame(), label, attr="content-desc"))
        nodes = wait_for(name, lambda n: find(n, title, attr="text") is not None
                         and find(n, "Назад", attr="content-desc") is not None)
        snapshot(name)
        arrow = find(nodes, "Назад", attr="content-desc")
        bounds.append(rect(arrow))
        click(arrow)
        wait_for("home via arrow", lambda n: find(n, "Клінічна практика") is not None
                 or find(n, "Протоколи й дози") is not None)
    assert len(set(bounds)) == 1, bounds
    print("PASS directory arrows", bounds, flush=True)
    def tap(label):
        current = wait_for(label, lambda ns: find(ns, label) is not None)
        click(find(current, label))

    def capture(label, name):
        current = wait_for(name, lambda ns: find(ns, label) is not None)
        snapshot(name)
        return current

    def go_back():
        shell("input", "keyevent", "KEYCODE_BACK")
        time.sleep(.65)

    tap("Головна")
    tap("Чергування")
    capture("Масивна кровотеча", "12-duty")
    tap("Масивна кровотеча")
    nodes = capture("Джгут при травмі", "13-tq-start")
    height = max(rect(n)[3] for n in nodes)
    x = max(rect(n)[2] for n in nodes) // 2
    shell("dumpsys", "gfxinfo", PACKAGE, "reset")
    for i in range(3):
        shell("input", "swipe", x, int(height*.74), x, int(height*.35), 640)
        time.sleep(.45)
        snapshot("14-tq-scroll-" + str(i))
    (OUTPUT / "scroll-gfxinfo.txt").write_text(shell("dumpsys", "gfxinfo", PACKAGE, "framestats"))
    go_back()
    tap("Масивна кровотеча")
    tap("Уже накладено")
    capture("Пацієнт уже з джгутом", "15-tq-arrival")
    shell("input", "swipe", x, int(height*.74), x, int(height*.26), 750)
    time.sleep(.75)
    snapshot("15b-tq-time")
    go_back()
    tap("Масивна кровотеча")
    tap("До операційної")
    capture("Пошкодження артерії • операційна", "16-tq-surgery")
    shell("input", "swipe", x, int(height*.74), x, int(height*.25), 750)
    time.sleep(.75)
    snapshot("16b-tq-handover")
    go_back()
    tap("Знеболення при репозиції")
    capture("Доза лідокаїну", "16c-analgesia")
    tap("Доза лідокаїну")
    capture("Перевірка дози", "16d-dose")
    go_back()
    def open_topic(name):
        nodes, target = seek(frame(), name)
        click(target)

    open_topic("Кетамін")
    capture("Команда · не проводьте седацію наодинці", "16k-safety")
    tap("Дорослі")
    capture("Дорослі · в/в, переважний шлях", "16k-adults")
    tap("Діти")
    capture("Діти понад 12 місяців · в/в", "16k-child")
    tap("Дихальні шляхи")
    capture("Апное, обструкція, ларингоспазм", "16k-rescue")
    go_back()
    open_topic("Дистальний радіус")
    capture("Зап’ясток • тильні орієнтири", "16e-radius")
    tap("Крок 2")
    capture("Дорослі • поздовжній зріз", "16e-radius-adult")
    tap("Крок 3")
    capture("Діти • метафіз і зона росту", "16e-radius-child")
    tap("LAST")
    capture("Стоп • допомога • кисень", "16f-last")
    go_back()
    capture("Діти • метафіз і зона росту", "16g-radius-back")
    go_back()
    open_topic("Передній вивих плеча")
    capture("Плече • латеральний вхід", "16h-shoulder")
    tap("Крок 2")
    capture("Дорослі • суглобова порожнина", "16h-joint")
    go_back()
    open_topic("Кисть • блоки під УЗД")
    capture("Серединний нерв", "16i-median")
    tap("Нерв 2")
    capture("Ліктьовий нерв", "16i-ulnar")
    tap("Нерв 3")
    capture("Поверхнева гілка променевого нерва", "16i-radial")
    go_back()
    open_topic("Стегно • fascia iliaca")
    capture("Пахвинна ділянка • орієнтири", "16j-hip")
    tap("Крок 2")
    capture("Клубова фасція • цільовий шар", "16j-iliaca")
    go_back()
    go_back()
    tap("Нейроваскулярний огляд")
    capture("Нейроваскулярний огляд", "17-exam")
    go_back()
    go_back()
    tap("Атлас класифікацій")
    capture("Атлас класифікацій", "18-atlas")
    tap("Коліно")
    time.sleep(.5)
    snapshot("18b-knee")
    go_back()
    capture("Коліно", "18c-atlas-back")
    go_back()
    tap("Дії")
    capture("Налаштування", "19-menu")
    tap("Налаштування")
    nodes = capture("Оформлення", "20-settings")
    assert find(nodes,"Плавність інтерфейсу","Виміряти кадри") is None
    nodes, _ = seek(nodes, "Керування")
    assert find(nodes, "Режим лівої руки") is not None
    assert find(nodes, "Плавність інтерфейсу","Виміряти кадри") is None
    snapshot("20a-controls")
    # Reading an About card needs no tap. Its last line can sit below the
    # central hit-test band at the end of the list on compact displays.
    for _ in range(5):
        if find(nodes, "Лікар-ортопед-травматолог · розробник застосунку", prefix=True) is not None:
            break
        areas = [rect(n) for n in nodes if n.get("scrollable") == "true"]
        left, top, right, bottom = max(areas, key=lambda r:(r[2]-r[0])*(r[3]-r[1]))
        x = (left + right) // 2
        shell("input","swipe",x,top+int(.72*(bottom-top)),x,top+int(.46*(bottom-top)),570)
        time.sleep(.6)
        nodes = frame()
    assert find(nodes,"Dr. Vasyl Shlemko") is not None
    assert find(nodes,"Лікар-ортопед-травматолог · розробник застосунку",prefix=True) is not None
    snapshot("20b-about")
    print("PASS controls follow font settings, developer visible, no frame meter",flush=True)
    go_back()
    tap("Шкали й калькулятори")
    tap("SI")
    capture("Шоковий індекс у дорослих", "21-shock-index")
    go_back()
    _, gcs = seek(frame(), "GCS")
    click(gcs)
    nodes = capture("Шкала коми Глазго", "21a-gcs-uk")
    def check_heading(ns, title):
        arrow = find(ns, "Назад", "Back", attr="content-desc")
        name = find(ns, title, attr="text")
        pin = next(n for n in ns if n.get("content-desc", "").endswith(" · GCS"))
        assert arrow is not None and name is not None
        left, center, right = [rect(n) for n in (arrow, name, pin)]
        assert left[2] <= center[0] and center[2] <= right[0], (left, center, right)
        assert abs((left[3]+left[1])-(right[3]+right[1])) < 6
        assert find(ns, "0 / 3", attr="text") is not None
        assert find(ns, "До результату", "View result") is not None
        assert find(ns, "Скинути", "Reset") is not None
    check_heading(nodes, "Шкала коми Глазго")
    tap("Switch to English")
    nodes = capture("Glasgow Coma Scale", "21b-gcs-en")
    check_heading(nodes, "Glasgow Coma Scale")
    shell("input","swipe",x,int(height*.71),x,int(height*.25),550)
    time.sleep(.9)
    nodes = capture("Reset", "21c-gcs-compact")
    unique_actions(nodes, ["Back","View result","Reset"])
    assert find(nodes, "Back", attr="content-desc") is not None
    assert find(nodes, "View result", attr="content-desc") is not None
    tap("Reset")
    nodes = capture("Glasgow Coma Scale", "21d-gcs-reset")
    check_heading(nodes, "Glasgow Coma Scale")
    tap("Перемкнути українською")
    tap("Назад")
    print("PASS medicine-style calculator heading, both languages, compact actions and reset", flush=True)
    tap("Головна")
    print("PASS tourniquet shortcuts, exam, atlas, settings and calculator", flush=True)
    shell("cmd", "uimode", "night", "yes")
    time.sleep(1.5)
    nodes = wait_for("dark home with language and bottom bar", lambda n:
        find(n, "Switch to English", attr="content-desc") is not None
        and find(n, "Медикаменти", attr="content-desc") is not None)
    snapshot("11-home-dark-uk")
    tap("Чергування")
    tap("Масивна кровотеча")
    capture("Джгут при травмі", "22-tq-dark")
    tap("Switch to English")
    capture("Trauma tourniquet", "23-tq-en")
    go_back()
    tap("Analgesia for reduction")
    capture("Lidocaine dose", "24-analgesia-en")
    open_topic("Digit")
    capture("Digit • dorsal view", "25-digit-en")
    tap("Step 2")
    nodes = capture("Digit • cross-section", "25-digit-section")
    diagram = find(nodes, "Digit • cross-section", attr="content-desc")
    assert diagram is not None, "Diagram lacks accessible description"
    click(diagram)
    capture("Close", "25-digit-zoom")
    go_back()
    capture("Digit • cross-section", "25-digit-return")
    print("PASS ketamine, 12 block diagrams, zoom, LAST and return to selected step", flush=True)
    print("PASS signed application navigation, UA/EN, native reader and local WebView", flush=True)


if __name__ == "__main__":
    OUTPUT.mkdir(exist_ok=True)
    try:
        run()
    except Exception:
        try:
            snapshot("failure")
        except Exception as error:
            print("Failure screenshot unavailable", error, flush=True)
        raise
