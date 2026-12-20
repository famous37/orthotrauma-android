"""Choose an installed Android display profile for the signed reader UI tests."""
import os
from pathlib import Path
import re
from subprocess import check_output, run
import time

def shell(*args):
    return check_output(["adb","shell",*args],timeout=15,text=True).strip()

def bounds():
    layout = shell("dumpsys","window","displays")
    for line in layout.splitlines():
        if "DisplayCutout{" not in line or "boundingRect" not in line:
            continue
        rects = re.findall(r"Rect\((-?\d+),\s*(-?\d+)\s*-\s*(-?\d+),\s*(-?\d+)\)", line.split("boundingRect",1)[1])
        # Android reports the bounds in left, top, right, bottom order.
        if len(rects)>=4:
            l,t,r,b=map(int,rects[1])
            if r>l and b>0 and t==0:
                return l,t,r,b
    return (0,0,0,0)

def profile():
    if os.getenv("BACKEND") != "swangle":
        return
    # Android can suppress simulated cutouts when the logical display size
    # is forced. Keep the AVD's physical resolution and read back its width.
    width = int(shell("wm","size").split()[-1].split("x")[0])
    installed = shell("cmd","overlay","list")
    (Path("screen-check")/"overlays.txt").write_text(installed)
    prefix="com.android.internal.display.cutout.emulation."
    enabled=None
    for kind in ["device","emu01","hole","tall","double","corner"]:
        if kind != "device":
            if prefix+kind not in installed:
                continue
            result=run(["adb","shell","cmd","overlay","enable-exclusive","--category",prefix+kind],timeout=15)
            if result.returncode:
                continue
            enabled=prefix+kind
        # Overlay activation, display resizing and SystemUI startup are asynchronous.
        # Use actual stable coordinates, never a fabricated notch or a fixed delay.
        l,t,r,b = (0,0,0,0)
        for attempt in range(9):
            time.sleep(.75)
            current = bounds()
            if current == (l,t,r,b) and b>0:
                break
            l,t,r,b = current
        (Path("screen-check")/(kind+"-display.txt")).write_text("\n".join(
            line for line in shell("dumpsys","window","displays").splitlines() if "utout" in line))
        print("Android display",kind,l,t,r,b,flush=True)
        if not r>l or b<=0:
            continue
        # Choose a central camera or notch with room for 48dp buttons.
        side=min(l,width-r)
        if side>=425:
            return
        if side>=350:
            density=min(420, int(side*160/168))
            shell("wm","density",str(density))
            time.sleep(3)
            print("density for centered notch",density,bounds(),flush=True)
            return
        if kind in ("hole","corner"):
            return
    # Still run the gesture suite on a flat display. Record this explicitly
    # and require cutout coverage separately at the end of the job.
    if enabled:
        shell("cmd","overlay","disable",enabled)
    (Path("screen-check")/"missing-cutout.txt").write_text(shell("dumpsys","display"))
    print("::warning::No cutout reported. Testing gestures on flat display.",flush=True)

if __name__=="__main__":
    profile()
