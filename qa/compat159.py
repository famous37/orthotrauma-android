"""Test stable/internal isolation and two local WebViews on disposable Android images."""
from pathlib import Path
import re
import time

import clinical_device as ui

TEST = ui.PACKAGE
STABLE = TEST.removesuffix(".internal")
ui.OUTPUT = Path("screen-check")


def uid(pkg):
    listing = ui.shell("pm", "list", "packages", "-U", pkg)
    return re.search(r"^package:" + re.escape(pkg) + r" uid:(\d+)$", listing, re.M)[1]


def launch(pkg, heading):
    ui.PACKAGE = pkg
    ui.shell("am", "force-stop", pkg)
    component = ui.shell("cmd", "package", "resolve-activity", "--brief", pkg).splitlines()[-1]
    assert component.startswith(pkg + "/"), component
    assert "Status: ok" in ui.shell("am", "start", "-W", "-n", component)
    return ui.wait_for(heading, lambda ns: ui.find(ns, heading, attr="text") is not None, attempts=8)


def webview(name, landscape=False):
    def ready(ns):
        w, h = max(ui.rect(n)[2] for n in ns), max(ui.rect(n)[3] for n in ns)
        return ((w > h) == landscape and any(n.get("class") == "android.webkit.WebView" for n in ns))

    time.sleep(2)
    nodes = ui.wait_for(name, ready, attempts=8)
    assert not any(error in n.get("text", "") for n in nodes
                   for error in ("net::ERR_", "Editor unavailable", "Could not open Learning"))
    print("PASS local WebView", name, flush=True)


def run():
    assert any(ui.shell("getprop", p) == "1" for p in ("ro.kernel.qemu", "ro.boot.qemu"))
    assert ui.shell("settings", "get", "global", "airplane_mode_on") == "1"
    assert uid(TEST) != uid(STABLE)
    home = launch(STABLE, "Clinical practice")
    ui.click(ui.find(home, "Перемкнути українською", "EN"))
    ui.wait_for("UA", lambda ns: ui.find(ns, "Клінічна практика") is not None)
    ui.snapshot("stable-uk")
    launch(TEST, "Clinical practice")
    ui.snapshot("test-en")
    launch(STABLE, "Клінічна практика")
    print("PASS distinct UIDs, stable remains Ukrainian, internal English", flush=True)
    home = launch(TEST, "Clinical practice")
    _, item = ui.seek(home, "Clinical documentation")
    ui.click(item)
    webview("editor portrait")
    ui.shell("settings", "put", "system", "accelerometer_rotation", 0)
    ui.shell("settings", "put", "system", "user_rotation", 1)
    webview("editor landscape", True)
    ui.shell("settings", "put", "system", "user_rotation", 0)
    webview("editor portrait restored")
    ui.shell("settings", "put", "system", "font_scale", "1.30")
    assert float(ui.shell("settings", "get", "system", "font_scale")) == 1.3
    home = launch(TEST, "Clinical practice")
    ui.snapshot("large-type")
    _, item = ui.seek(home, "Learning")
    ui.click(item)
    webview("Learning at 130% system font size")
    ui.snapshot("learning")


if __name__ == "__main__":
    try:
        run()
    except Exception:
        ui.snapshot("failure")
        raise
