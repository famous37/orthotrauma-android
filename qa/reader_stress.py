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
    tap("Articles")
    first = "Acute limb compartment syndrome"
    ui.wait_for(first, lambda ns: ui.find(ns, first) is not None)
    checkpoint("catalogue")
    if "studies" in sys.argv:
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
        tap(title)
        ns = ui.frame()
        assert ui.find(ns, "Find an article") is None and ui.find(ns, title, "Contents ·", prefix=True) is not None, title
        if i == 0:
            ui.snapshot("opened")
        x = max(ui.rect(n)[2] for n in ns) // 2
        height = max(ui.rect(n)[3] for n in ns)
        low, high = int(height * .76), int(height * .21)
        for j in range(16):
            a, b = (low, high) if j < 8 or j in (10, 12, 14) else (high, low)
            ui.shell("input", "swipe", x, a, x, b, 130)
        if i == 0:
            time.sleep(.8)
            ns = ui.frame()
            ui.snapshot("scrolled")
        checkpoint(f"{i+1} {title}")
        ui.shell("input", "keyevent", "KEYCODE_BACK")
        time.sleep(.55)
    ui.wait_for(first, lambda ns: ui.find(ns, first) is not None)
    checkpoint("finished")
    print("PASS", len(titles), "article visits and", len(titles) * 16, "swipes")

try:
    exercise()
except Exception:
    ui.snapshot("failure")
    raise
