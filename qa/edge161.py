"""Check the signed Android browser and a deterministic, offline debug page."""
import os
from pathlib import Path
import time
from xml.etree import ElementTree as ET

import clinical_device as ui

ui.OUTPUT = Path("screen-check")
SWITCH = "Перемкнути українською"
BUTTONS = (SWITCH, "Reload", "Full screen", "Actions", "Browser")


def webview(nodes):
    # The first node is the actual view. Its HTML accessibility subtree can
    # describe the CSS viewport with slightly different rounding.
    return next((n for n in nodes if n.get("class") == "android.webkit.WebView"), None)


def native(nodes, label):
    return ui.find(nodes, label, attr="content-desc")


def tap(label):
    ns = ui.wait_for(label, lambda n: ui.find(n, label) is not None)
    ui.click(ui.find(ns, label))


def capture(name, shown=True, full=False):
    ns = ui.wait_for(name, lambda nodes: webview(nodes) is not None and
                     all((native(nodes, b) is not None) == shown for b in BUTTONS))
    box, window = ui.rect(webview(ns)), ui.rect(ns[0])
    if full:  # Devices with cutouts can retain a small safe inset.
        assert box[0::2] == window[0::2] and box[3]-box[1] >= .90*(window[3]-window[1]), box
    else:
        assert box == window, (box, window)
    if shown:
        row = sorted(ui.rect(native(ns, b)) for b in BUTTONS[:-1])
        assert all(a[2] <= b[0] for a, b in zip(row, row[1:])), row
        assert max(r[1] for r in row) < min(r[3] for r in row) < window[3] / 4, row
        assert ui.rect(native(ns, "Browser"))[1] > .75*window[3]
    if os.environ.get("CANDIDATE") in ("163", "164"):
        # Keep the status bar state with the screenshots, without unrelated window data.
        status = ui.shell("dumpsys", "window")
        rows = [line.strip() for line in status.splitlines() if "statusBars" in line and "visible" in line.lower()]
        (ui.OUTPUT / (name + "-status.txt")).write_text("\n".join(rows))
    ui.snapshot(name)
    print("PASS", name, "WebView", box, "native controls", "visible" if shown else "hidden")
    return ns


def full_screen():
    tap("Full screen")
    time.sleep(2)
    # First use may present a system modal from either package on Android 15/17.
    raw = ui.adb("exec-out", "uiautomator", "dump", "/dev/tty")
    tree = ET.fromstring(raw[raw.index(b"<?xml"):raw.index(b"</hierarchy>")+len(b"</hierarchy>")])
    for package in ("android", "com.android.systemui"):
        title = tree.find(f".//node[@package='{package}'][@text='Viewing full screen']")
        ok = tree.find(f".//node[@resource-id='{package}:id/ok'][@text='Got it']")
        if title is not None and ok is not None:
            ui.click(ok)
            break
    ns = capture("full", shown=False, full=True)
    if os.environ.get("CANDIDATE") == "164" and os.environ["SUITE"] == "fixture":
        for name, start, end in (("full-reading", .76, .27), ("full-reverse", .35, .47)):
            scroll(ns, start, end)
            ns = capture(name, shown=False, full=True)
            y = ui.rect(ui.find(ns, "Search books"))[1]
            assert abs(y - 27) <= 4, ("Fullscreen menu displaced", name, y)
            print("PASS", name, "sticky menu at origin, first control y", y)
    ui.shell("input", "keyevent", "KEYCODE_BACK")
    restored = capture("restored")
    if os.environ.get("CANDIDATE") == "164" and os.environ["SUITE"] == "fixture":
        top = native(restored, "Back to top")
        if top is not None:
            ui.click(top)
            time.sleep(.8)
        else:
            scroll(restored, .25, .78)
        return capture("reset")
    return restored


def scroll(ns, start, end):
    left, top, right, bottom = ui.rect(webview(ns))
    x = (left + right) // 2
    ui.shell("input", "swipe", x, top + int(start*(bottom-top)),
             x, top + int(end*(bottom-top)), 560)
    time.sleep(.8)


def fixture_controls(ns):
    top = ui.rect(native(ns, SWITCH))[3]
    bottom = ui.rect(native(ns, "Browser"))[1]
    for label in ("Search books", "Sections", "Schedule", "Chart"):
        rect = ui.rect(ui.find(ns, label))
        assert top <= rect[1] < rect[3] <= bottom, (label, rect, top, bottom)


def fixture_test(ns):
    fixture_controls(ns)
    tap("Sections")
    ui.wait_for("site header activated", lambda n: ui.find(n, "Selected") is not None)
    tap("Chart")
    ui.wait_for("site footer activated", lambda n: ui.find(n, "Chart opened") is not None)
    tap("Reload")
    ui.wait_for("fresh page", lambda n: ui.find(n, "Sections") is not None and
                ui.find(n, "Chart") is not None and ui.find(n, "Selected", "Chart opened") is None)
    print("PASS both website controls respond and the native Reload resets the document")
    tap(SWITCH)
    ui.wait_for("Ukrainian controls", lambda n: all(native(n, b) is not None for b in
                ("Оновити", "На весь екран", "Дії", "Браузер", "Switch to English")))
    ui.snapshot("uk")
    tap("Switch to English")
    ns = capture("reloaded")
    assert ui.find(ns, "Chapter 1") is not None
    scroll(ns, .77, .24)
    hidden = capture("scrolled", shown=False)
    # UI Automator can still expose the bottom of the first section behind
    # the sticky header. Measure actual document movement instead of assuming
    # an exact fling distance on a loaded emulator.
    third = ui.find(hidden, "Chapter 3")
    if third is not None:
        travel = ui.rect(ui.find(ns, "Chapter 3"))[1] - ui.rect(third)[1]
        assert travel > ui.rect(webview(ns))[3] / 4, travel
        print("PASS forward movement", travel, "px")
    else:
        assert ui.find(hidden, "Chapter 1") is None
        assert ui.find(hidden, *[f"Chapter {n}" for n in range(4, 37)]) is not None
    if os.environ.get("CANDIDATE") in ("163", "164"):
        # The fixture's sticky menu has 10 CSS px of internal padding at 2.7x.
        y = ui.rect(ui.find(hidden, "Search books"))[1]
        assert abs(y - 27) <= 4, ("Expected menu at the viewport origin", y)
        print("PASS sticky menu at the top, first control y", y)
    assert ui.find(hidden, "Sections") is not None and ui.find(hidden, "Chart") is not None
    scroll(hidden, .77, .24)
    reading = capture("reading", shown=False)
    assert ui.find(reading, "Chapter 1") is None
    scroll(hidden, .39, .54)
    restored = capture("reversed")
    fixture_controls(restored)
    assert ui.find(restored, "Chapter 1") is None, "Expected to still be in the article"
    tap("Back to top")
    top = capture("beginning")
    assert ui.find(top, "Chapter 1") is not None
    fixture_controls(top)
    print("PASS return on reverse scroll and back to the beginning")


def browser(fixture):
    component = ui.shell("cmd", "package", "resolve-activity", "--brief", ui.PACKAGE).splitlines()[-1]
    assert component.startswith(ui.PACKAGE + "/")
    ui.shell("am", "start", "-W", "-n", component)
    tap("Browser")
    first = ui.wait_for("page or Google interstitial", lambda n:
                        ui.find(n, "Open outside the app?") is not None or
                        (webview(n) is not None and native(n, "Reload") is not None), attempts=10)
    blocked = ui.find(first, "Open outside the app?") is not None
    if blocked:
        assert not fixture and any("https://www.google.com/sorry/" in n.get("text", "") and
                                   "drshlemko.com" in n.get("text", "") for n in first)
        print("Google traffic check. Cancelling external redirect and checking only native controls.")
        tap("Cancel")
        if native(ui.frame(), "Stop loading") is not None:
            tap("Stop loading")
    ns = capture("home")
    assert ui.find(ns, "Retry", "Continue browsing", "All publications", "Search site or enter URL") is None
    assert not any("net::ERR_" in n.get("text", "") for n in ns)
    tap("Actions")
    menu = ui.wait_for("browser menu", lambda n: ui.find(n, "Address or site search") is not None)
    assert ui.find(menu, "Reload", "Full screen", "Tabs", "New tab", "Duplicate tab", attr="text") is None
    ui.snapshot("menu")
    ui.shell("input", "keyevent", "KEYCODE_BACK")
    ns = full_screen()
    if fixture:
        fixture_test(ns)
    elif not blocked and any(n.get("class") == "android.webkit.WebView" and
                             n.get("scrollable") == "true" for n in ns):
        scroll(ns, .73, .28)
        hidden = capture("scrolled", shown=False)
        scroll(hidden, .33, .72)
        capture("reversed")
    else:
        print("Live page not scrollable. Scroll behavior covered by the offline fixture only.")


if __name__ == "__main__":
    try:
        assert any(ui.shell("getprop", p) == "1" for p in ("ro.kernel.qemu", "ro.boot.qemu"))
        if os.environ["SUITE"] == "upgrade":
            import upgrade160
            candidate = int(os.environ.get("CANDIDATE", "161"))
            upgrade160.run(candidate - 1, candidate)
        else:
            browser(os.environ["SUITE"] == "fixture")
    except Exception:
        ui.snapshot("failure")
        raise
