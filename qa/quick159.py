"""Exercise the launch actions and the note editor on an offline, freshly installed APK."""
from pathlib import Path
import clinical_device as ui

ui.OUTPUT = Path("screen-check")
PKG = ui.PACKAGE


def run():
    assert any(ui.shell("getprop", k) == "1" for k in ("ro.boot.qemu", "ro.kernel.qemu"))
    assert ui.shell("settings", "get", "global", "airplane_mode_on") == "1"
    component = ui.shell("cmd", "package", "resolve-activity", "--brief", PKG).splitlines()[-1]
    assert component.startswith(PKG + "/")
    for key, title in (("duty", "On call"), ("atlas", "Classification atlas"),
                       ("calculators", "Clinical calculators"), ("articles", "Articles")):
        ui.shell("am", "force-stop", PKG)
        action = "com.drshlemko.orthotrauma.quick." + key
        result = ui.shell("am", "start", "-W", "-a", action, "-n", component)
        assert "Status: ok" in result, result
        nodes = ui.wait_for(title, lambda ns: ui.find(ns, title, attr="text") is not None
                            and ui.find(ns, "Back", attr="content-desc") is not None, attempts=8)
        ui.snapshot("quick-" + key)
        ui.click(ui.find(nodes, "Back", attr="content-desc"))
        home = ui.wait_for("home", lambda ns: ui.find(ns, "Clinical practice") is not None)
        print("PASS launch action and back", key, flush=True)
    details = ui.shell("dumpsys", "package", PKG)
    assert "android.permission.POST_NOTIFICATIONS: granted=true" not in details
    _, button = ui.seek(home, "Clinical documentation")
    ui.click(button)
    nodes = ui.wait_for("offline note editor", lambda ns: any(
        n.get("class", "").endswith("WebView") for n in ns), attempts=8)
    assert not any("net::ERR_" in n.get("text", "") or "Editor unavailable" in n.get("text", "")
                   for n in nodes)
    print("PASS offline editor opened without patient data, notifications not granted", flush=True)


if __name__ == "__main__":
    run()
