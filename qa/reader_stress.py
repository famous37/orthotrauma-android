"""Repeated open, fling, reverse and back with a process identity check on a clean AVD."""
import sys
import time
from pathlib import Path
import clinical_device as ui

ui.PACKAGE = sys.argv[1]
ui.OUTPUT = Path("screen-check")
ui.OUTPUT.mkdir(exist_ok=True)
assert any(ui.shell("getprop", prop) == "1" for prop in ("ro.kernel.qemu", "ro.boot.qemu"))
component = ui.shell("cmd", "package", "resolve-activity", "--brief", ui.PACKAGE).splitlines()[-1]
assert component.startswith(ui.PACKAGE + "/")
ui.shell("am", "start", "-W", "-n", component)
pid = ui.shell("pidof", ui.PACKAGE)
assert pid

def checkpoint(label):
    assert ui.shell("pidof", ui.PACKAGE) == pid, "Process restarted"
    info = ui.shell("dumpsys", "meminfo", ui.PACKAGE)
    print(label, pid, [s.strip() for s in info.splitlines() if "TOTAL PSS:" in s or "Native Heap:" in s])

def tap(title):
    nodes = ui.wait_for(title, lambda ns: ui.find(ns, title) is not None)
    ui.click(ui.find(nodes, title))

def exercise():
    uk = "fracture-uk" in sys.argv
    if uk:
        tap("Перемкнути українською")
    _, directory = ui.seek(ui.frame(), "Статті" if uk else "Articles")
    ui.click(directory)
    first = "Відкритий перелом довгої кістки" if uk else "Acute limb compartment syndrome"
    ui.wait_for("directory", lambda ns: ui.find(ns, "Процедури" if uk else "Procedures") is not None)
    checkpoint("catalogue")
    if uk:
        titles = [first] * 6
    elif "studies" in sys.argv:
        tap("Find an article")
        ui.shell("input", "text", "olecranon")
        time.sleep(.6)
        if "mInputShown=true" in ui.shell("dumpsys", "input_method"):
            ui.shell("input", "keyevent", "KEYCODE_BACK")
        first = "Olecranon fracture · K-wires and cerclage compression"
        titles = [first] * 8
    else:
        titles = [first, "Arterial injury in limb trauma", "Open long bone fracture"] * 4
    for i, title in enumerate(titles):
        # Additional home and directory rows can move a guide below the fold.
        _, target = ui.seek(ui.frame(), title)
        ui.click(target)
        ns = ui.frame()
        assert ui.find(ns, "Find an article", "Знайти статтю") is None, title
        assert ui.find(ns, title, "Contents ·", "Зміст ·", prefix=True) is not None, title
        print("Opened", title)
        if i == 0:
            ui.snapshot("opened")
        # All suites contain tappable diagrams or radiographs. Swipe along the
        # inside margin of the scrollable area, away from the viewer hit target.
        # Under load a short adb swipe can be delivered as a single tap.
        areas = [ui.rect(n) for n in ns if n.get("scrollable") == "true"]
        assert areas, "No scrollable article"
        left, top, right, bottom = max(areas, key=lambda r: (r[2]-r[0]) * (r[3]-r[1]))
        # Stay in the outer padding, outside the full-width quick-action cards.
        x = left + int((right - left) * .025)
        low, high = (top + int((bottom - top) * f) for f in (.76, .21))
        for j in range(16):
            a, b = (low, high) if j < 8 or j in (10, 12, 14) else (high, low)
            # Reopen at the saved position and cross the inline / pinned boundary
            # in both directions, not just at first launch.
            if uk and i % 2:
                a, b = b, a
            ui.shell("input", "swipe", x, a, x, b, 280)
        time.sleep(.8)
        ns = ui.frame()
        buttons = [n.get("content-desc", "") for n in ns
                   if n.get("content-desc", "").startswith(("Contents ·", "Зміст ·"))]
        assert len(buttons) == 1, (title, buttons, "Check failure.xml for unexpected navigation")
        print("Current section", buttons[0])
        if i == 0:
            ui.snapshot("scrolled")
        checkpoint(f"{i+1} {title}")
        ui.shell("input", "keyevent", "KEYCODE_BACK")
        time.sleep(.55)
    ui.seek(ui.frame(), first)
    checkpoint("finished")
    print("PASS", len(titles), "article visits and", len(titles) * 16, "swipes")

try:
    exercise()
except Exception:
    ui.snapshot("failure")
    raise
