"""Install the two signed internal releases on a disposable emulator and test state retention."""
import json
from pathlib import Path
import re
import time

import clinical_device as ui

PKG = ui.PACKAGE
ui.OUTPUT = Path("screen-check")
ui.OUTPUT.mkdir(exist_ok=True)
TITLE = next(a["title"]["uk"] for a in
             json.loads(Path("app/src/main/assets/library.json").read_text())["articles"]
             if a["id"] == "open-fracture")
ADD = "Додати до обраного · " + TITLE
REMOVE = "Вилучити з обраного · " + TITLE


def install(version, suffix, directory, replace=False):
    path = Path(directory) / f"OrthoTrauma-1.3.0-internal.{suffix}.apk"
    result = ui.adb("install", *(["-r"] if replace else []), path)
    assert b"Success" in result, result
    details = ui.shell("dumpsys", "package", PKG)
    assert f"versionCode={version} " in details
    assert f"versionName=1.3.0-internal.{suffix}" in details
    uid = ui.shell("pm", "list", "packages", "-U", PKG)
    assert re.fullmatch(r"package:" + re.escape(PKG) + r" uid:\d+", uid), uid
    print("PASS install", version, uid, flush=True)
    return uid


def launch(heading):
    component = ui.shell("cmd", "package", "resolve-activity", "--brief", PKG).splitlines()[-1]
    assert component.startswith(PKG + "/"), component
    result = ui.shell("am", "start", "-W", "-n", component)
    assert "Status: ok" in result, result
    return ui.wait_for(heading, lambda ns: ui.find(ns, heading) is not None, attempts=8)


def article(nodes, label):
    _, button = ui.seek(nodes, "Статті")
    ui.click(button)
    nodes = ui.wait_for("directory", lambda ns: ui.find(ns, "Процедури") is not None)
    _, button = ui.seek(nodes, TITLE)
    ui.click(button)
    return ui.wait_for(label, lambda ns: ui.find(ns, label, attr="content-desc") is not None)


def run(previous=159, candidate=160):
    assert any(ui.shell("getprop", key) == "1" for key in ("ro.boot.qemu", "ro.kernel.qemu"))
    assert ui.shell("settings", "get", "global", "airplane_mode_on") == "1"
    assert not ui.shell("pm", "list", "packages", PKG), "Emulator must start clean"
    old_uid = install(previous, previous - 130, "previous")
    nodes = launch("Clinical practice")
    ui.click(ui.find(nodes, "Перемкнути українською", "EN"))
    home = ui.wait_for("UA", lambda ns: ui.find(ns, "Клінічна практика") is not None)
    nodes = article(home, ADD)
    ui.click(ui.find(nodes, ADD, attr="content-desc"))
    ui.wait_for("favorite", lambda ns: ui.find(ns, REMOVE) is not None)
    ui.snapshot(f"{previous}-before")
    time.sleep(1)
    ui.shell("am", "force-stop", PKG)
    assert install(candidate, candidate - 130, "candidate", replace=True) == old_uid
    home = launch("Клінічна практика")
    ui.snapshot(f"{candidate}-after")
    nodes = article(home, REMOVE)
    assert ui.find(nodes, ADD) is None
    ui.snapshot(f"{candidate}-favorite")
    print(f"PASS {previous} -> {candidate} without clearing data, same UID, Ukrainian and saved guide retained", flush=True)
    ui.click(ui.find(nodes, REMOVE, attr="content-desc"))
    ui.wait_for("remove favorite", lambda ns: ui.find(ns, ADD) is not None)
    ui.shell("am", "force-stop", PKG)
    article(launch("Клінічна практика"), ADD)
    ui.snapshot(f"{candidate}-restart")
    print("PASS favorite removal persisted across cold restart", flush=True)


if __name__ == "__main__":
    try:
        run()
    except Exception:
        ui.snapshot("failure")
        raise
