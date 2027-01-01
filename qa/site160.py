"""Online, disposable emulator. Measure the WebView inside the app's two bars."""
from pathlib import Path
import time
import os
from xml.etree import ElementTree as ET
import subprocess
import clinical_device as ui

ui.OUTPUT = Path("screen-check")


def control(ns, label):
    return ui.find(ns, label, attr="content-desc")


def tap(label):
    nodes = ui.wait_for(label, lambda ns: ui.find(ns, label) is not None)
    ui.click(ui.find(nodes, label))


def viewport(ns):
    return next((n for n in ns if n.get("class") == "android.webkit.WebView"), None)


def check(name):
    time.sleep(3)
    first = ui.frame()
    if ui.find(first, "Open outside the app?") is not None:
        assert any("https://www.google.com/sorry/" in n.get("text","") and "drshlemko.com" in n.get("text","") for n in first)
        print("Google traffic check on", name, "cancelled. Measuring native bounds only.", flush=True)
        tap("Cancel")
    ns = ui.wait_for(name, lambda ns: viewport(ns) is not None and control(ns, "Actions") is not None)
    assert ui.find(ns, "Retry", "Continue browsing", "All publications", "Search site or enter URL") is None
    assert not any("net::ERR_" in n.get("text", "") for n in ns)
    ui.snapshot(name)
    box = ui.rect(viewport(ns))
    for label in ("Actions", "Back", "Перемкнути українською"):
        assert ui.rect(control(ns, label))[3] <= box[1], (label, box)
    assert ui.rect(control(ns, "Browser"))[1] >= box[3], box
    print("PASS", name, box, "between native bars", flush=True)
    return box


def run():
    assert any(ui.shell("getprop", p) == "1" for p in ("ro.kernel.qemu", "ro.boot.qemu"))
    component = ui.shell("cmd", "package", "resolve-activity", "--brief", ui.PACKAGE).splitlines()[-1]
    assert component.startswith(ui.PACKAGE + "/")
    ui.shell("am", "start", "-W", "-n", component)
    tap("Browser")
    box = check("site-home")
    if viewport(ui.frame()) is None:
        raise AssertionError("Missing viewport")
    tap("Actions")
    menu = ui.frame()
    assert ui.find(menu, "Tabs", "Duplicate tab", "New tab", prefix=True) is None
    ui.snapshot("site-menu")
    tap("Address or site search")
    ns = ui.frame()
    assert any("www.drshlemko.com" in n.get("text", "") for n in ns)
    tap("Clear field")
    entry = next(n for n in ui.frame() if n.get("class") == "android.widget.EditText")
    ui.click(entry)
    ui.shell("input", "text", "https://www.drshlemko.com/p/blog-page.html")
    time.sleep(.7)
    if "mInputShown=true" in ui.shell("dumpsys", "input_method"):
        ui.shell("input", "keyevent", "KEYCODE_BACK")
    tap("Go")
    assert check("site-library") == box
    left, top, right, bottom = box
    x = (left+right)//2
    for _ in range(4):
        ui.shell("input", "swipe", x, bottom-200, x, top+150, 520)
        time.sleep(.6)
    assert check("site-scrolled") == box
    if os.environ["SUITE"] == "fixture":
        # Check pixels too, including when UIAutomator exposes only the native host.
        def pixel(name, y):
            return subprocess.check_output(["convert", str(ui.OUTPUT / (name + ".png")),
                "-crop", f"1x1+{left+6}+{y}", "+repage", "-depth", "8", "rgb:-"])
        for name in ("site-library", "site-scrolled"):
            for y in (top+7, bottom-7):
                assert pixel(name,y) == bytes.fromhex("daefef"), (name,y,pixel(name,y))
        assert pixel("site-library",top+325) != pixel("site-scrolled",top+325)
        print("PASS sticky header, fixed footer and scrolling body")
    tap("Actions")
    tap("Full screen")
    time.sleep(2)
    raw = ui.adb("exec-out", "uiautomator", "dump", "/dev/tty")
    root = ET.fromstring(raw[raw.index(b"<?xml"):raw.index(b"</hierarchy>")+len(b"</hierarchy>")])
    title = root.find(".//node[@package='android'][@text='Viewing full screen']")
    ok = root.find(".//node[@resource-id='android:id/ok'][@text='Got it']")
    if title is not None and ok is not None:
        ui.click(ok)
    ns = ui.wait_for("full screen", lambda ns: viewport(ns) is not None and control(ns, "Actions") is None)
    assert ui.rect(viewport(ns))[1] < top and ui.rect(viewport(ns))[3] > bottom
    assert control(ns, "Exit full screen") is None
    ui.snapshot("site-full")
    ui.shell("input", "keyevent", "KEYCODE_BACK")
    assert check("site-restored") == box
    print("PASS direct site, library, scroll, full screen and restore")


try:
    run()
except Exception:
    ui.snapshot("failure")
    raise
