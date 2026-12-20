"""Run against an installed internal APK on an isolated Android test emulator."""
from pathlib import Path
from subprocess import check_output, TimeoutExpired, CalledProcessError
from xml.etree import ElementTree as ET
import os
import re
from reader_display import bounds as camera_bounds, shell
import time

package = "com.drshlemko.orthotrauma.internal"
out = Path("screen-check")
out.mkdir(exist_ok=True)

def adb(*args):
    command = ["adb", *map(str, args)]
    try:
        return check_output(command, timeout=30)
    except (TimeoutExpired, CalledProcessError):
        if args[0] != "exec-out":
            raise
        time.sleep(1)
        return check_output(command, timeout=35)

errors = []
density = int(shell("wm","density").split()[-1])/160
camera = camera_bounds()
print("Measured top cutout",camera,"density",density,flush=True)
def at_top(nodes, labels):
    x,y,r,b = bounds(pick(nodes,*labels))
    left,top,right,bottom = camera
    # Check the actual window, not just relative motion: a retained status
    # inset previously passed the relative test while leaving an empty strip.
    assert 0 <= y <= max(0,bottom-56*density) + 22*density, (labels,y,density,camera)
    assert y >= bottom or r <= left or x >= right, (labels,camera,(x,y,r,b))


def check_status(name, expected):
    # The UI tree contains the app window, not the system clock. Inspect WindowManager
    # for the primary display separately and retain the matching line with the capture.
    dump = adb("shell","dumpsys","window","displays").decode(errors="replace")
    lines = [s.strip() for s in dump.splitlines() if re.search("status_?bars?", s, re.I)]
    (out / (name + ".status.txt")).write_text("\n".join(lines))
    states = [m.group(1) for line in lines
              if re.search(r"type=(?:itype_)?status_?bars?\b",line,re.I)
              if (m := re.search(r"visible=(true|false)",line,re.I))]
    actual = (states[0].lower()=="true") if states else None
    print(name,"Android status bar",actual,flush=True)
    if actual != expected:
        errors.append((name,actual,expected))

def snap(name):
    time.sleep(1.2)
    data = adb("exec-out", "uiautomator", "dump", "/dev/tty")
    (out / (name + ".png")).write_bytes(adb("exec-out", "screencap", "-p"))
    xml = data[data.index(b"<?xml"):data.index(b"</hierarchy>")+len(b"</hierarchy>")]
    (out / (name + ".xml")).write_bytes(xml)
    nodes = [n.attrib for n in ET.fromstring(xml).iter("node") if n.get("package")==package]
    print(name, [n["text"][:30] or n["content-desc"][:30] for n in nodes if n["text"] or n["content-desc"]][:18],flush=True)
    assert nodes, "app not visible"
    check_status(name, not name.endswith(("-reading","-next","-second-collapse")))
    return nodes

def pick(nodes,*labels):
    for n in nodes:
        # Chromium reports the document title "OrthoTrauma" on a full-screen
        # WebView node. The native app brand is a Compose text element.
        if labels == brand and n["class"] != "android.widget.TextView":
            continue
        if (n["text"] in labels or n["content-desc"] in labels or
            (labels == contents and any(n["content-desc"].startswith(a+" · ") for a in labels))):
            return n
    return None

def bounds(n):
    return list(map(int, re.findall(r"\d+", n["bounds"])))

def tap(nodes,*labels):
    n = pick(nodes, *labels)
    if not n:
        swipe(nodes)
        n = pick(snap("search-"+labels[0]),*labels)
    assert n,labels
    x,y,r,b=bounds(n)
    adb("shell","input","tap",(x+r)//2,(y+b)//2)

def swipe(nodes,reverse=False):
    def area(n):
        x,y,r,b=bounds(n)
        return (r-x)*(b-y)
    panel=max([n for n in nodes if n.get("scrollable")=="true"] or nodes,key=area)
    x,y,r,b=bounds(panel)
    middle=(x+r)//2
    start=y+int(.72*(b-y))
    stop=y+int(.30*(b-y))
    if reverse:
        start,stop=stop,stop+int(.16*(b-y))
    adb("shell","input","swipe",middle,start,middle,stop,550)

def launch():
    adb("shell","am","force-stop",package)
    component=adb("shell","cmd","package","resolve-activity","--brief",package).decode().strip().splitlines()[-1]
    assert component.startswith(package+"/"),component
    adb("shell","am","start","-W","-n",component)
    time.sleep(2)

brand=("OrthoTrauma",)
browser=("Browser","Браузер")
home=("Home","Головна")
contents=("Contents","Зміст")

def toolbar_top(nodes):
    # The contents label moves within its button as a second line with the
    # section count appears. Track a fixed icon in the same toolbar instead.
    assert pick(nodes,*contents)
    return bounds(pick(nodes,"Назад","Back"))[1]

def localized_home(theme):
    target=os.getenv("READER_LANG","uk")
    switches={"uk":("UA","Switch to English"),"en":("EN","Перемкнути українською")}
    n=snap(theme+"-home")
    if not pick(n,*switches[target]):
        tap(n,*switches["en" if target=="uk" else "uk"])
        n=snap(theme+"-"+target)
    assert pick(n,*switches[target]), (target,"wrong language")
    return n

def check(theme):
    adb("shell","cmd","uimode","night","yes" if theme=="dark" else "no")
    launch()
    n=localized_home(theme)
    tap(n,*browser)
    n=snap(theme+"-topics")
    swipe(n)
    n=snap(theme+"-topics-scrolled")
    assert pick(n,*home) and pick(n,*brand), "topic controls missing"
    tap(n,*home)
    n=snap(theme+"-menu")
    tap(n,"Articles","Статті")
    n=snap(theme+"-list")
    # Use a second fresh guide in dark mode. The first guide retains its
    # reading position on purpose, even across activity restarts.
    if theme=="light":
        tap(n,"Open long bone fracture","Відкритий перелом довгої кістки")
    else:
        tap(n,"Acute limb compartment syndrome","Гострий компартмент-синдром кінцівки")
    n=snap(theme+"-start")
    assert pick(n,*home) and pick(n,*brand)
    top=toolbar_top(n)
    swipe(n)
    n=snap(theme+"-reading")
    assert not pick(n,*home) and not pick(n,*brand)
    compact = toolbar_top(n)
    assert 0 <= compact < top
    for labels in [("Назад","Back"),contents,("Next section","Наступний розділ")]:
        at_top(n,labels)
    print(theme,"toolbar moved from",top,"to",compact,flush=True)
    tap(n,"Next section","Наступний розділ")
    n=snap(theme+"-next")
    assert pick(n,*contents) and not pick(n,*brand)
    at_top(n,("Previous section","Попередній розділ"))
    swipe(n,True)
    n=snap(theme+"-return")
    assert pick(n,*brand) and pick(n,*home) and pick(n,*contents)
    # The first screen uses a full title, the returning bar follows the brand.
    assert toolbar_top(n) >= bounds(pick(n,*brand))[3]
    swipe(n)
    n=snap(theme+"-second-collapse")
    assert pick(n,*contents) and not pick(n,*brand)
    adb("shell","input","keyevent","KEYCODE_BACK")
    n=snap(theme+"-exit")
    assert pick(n,*brand) and pick(n,*home)
    print("PASS",theme,"status bar, browser, dock, contents, reveal, exit",flush=True)
    medication(theme,n)

def medication(theme,n):
    tap(n,*home)
    n=snap(theme+"-search")
    tap(n,"Пошук на пристрої","Search on device")
    # Exercise the short drug name with a route and a longer single word.
    short = theme=="light"
    titles=("Амісульприд в/в","Amisulpride IV") if short else ("Еноксапарин","Enoxaparin")
    adb("shell","input","text","amisulpride" if short else "enoxaparin")
    n=snap(theme+"-medicine-result")
    tap(n,*titles)
    n=snap(theme+"-medicine-open")
    assert any(item["class"]=="android.webkit.WebView" for item in n)
    assert pick(n,*brand) and pick(n,*home)
    adb("shell","dumpsys","gfxinfo",package,"reset")
    swipe(n)
    n=snap(theme+"-medicine-reading")
    (out/(theme+"-medication-frames.txt")).write_bytes(adb("shell","dumpsys","gfxinfo",package,"framestats"))
    assert not pick(n,*brand) and not pick(n,*home)
    # Read both the physical cutout and the actual accessibility targets.
    back=pick(n,"Назад","Back")
    pin=pick(n,"Saved · "+titles[1],"Обране · "+titles[0])
    assert back and pin, "Missing medication controls"
    for node in (back,pin):
        x,y,r,b=bounds(node)
        assert min(r-x,b-y)>=48*density-1, node
        left,_,right,bottom=camera
        assert r<=left or x>=right or y>=bottom, node
        assert y<=max(0,bottom-56*density)+12*density, (camera,node)
        assert node["clickable"]=="true" and node["enabled"]=="true",node
    print("PASS",theme,"medication at top",camera,bounds(back),bounds(pin),flush=True)
    saved=("Saved · "+titles[1],"Обране · "+titles[0])
    tap(n,*saved)
    n=snap(theme+"-medicine-starred-reading")
    assert bounds(pick(n,*saved))==bounds(pin)
    tap(n,*saved)
    n=snap(theme+"-medicine-restored-reading")
    assert bounds(pick(n,*saved))==bounds(pin)
    swipe(n,True)
    n=snap(theme+"-medicine-return")
    assert pick(n,*brand) and pick(n,*home)
    if theme=="light":
        swipe(n)
        n=snap(theme+"-medicine-second-collapse")
        at_top(n,("Назад","Back"))
        tap(n,"Назад","Back")
    else:
        adb("shell","input","keyevent","KEYCODE_BACK")
    n=snap(theme+"-medicine-exit")
    assert pick(n,*titles) and pick(n,*brand)
    print("PASS",theme,"search to medication, collapse, reverse and return to results",flush=True)

def browser_article(theme):
    adb("shell","cmd","uimode","night","yes" if theme=="dark" else "no")
    launch()
    n=localized_home(theme)
    tap(n,*browser)
    n=snap(theme+"-topics")
    swipe(n)
    n=snap(theme+"-topics-scrolled")
    assert pick(n,*home) and pick(n,*brand)
    tap(n,"Про автора","About the author")
    time.sleep(3)
    n=snap(theme+"-web-start")
    # WebView can expose a single accessibility node without its DOM children.
    # Confirm that our resource was served, then locate the actual native view.
    assert b"serving offline reader HTML" in adb("logcat","-d","-s","ReaderFixture:I")
    assert any(node["class"]=="android.webkit.WebView" for node in n), "WebView missing"
    swipe(n)
    n=snap(theme+"-web-reading")
    assert not pick(n,*brand) and not pick(n,*home)
    assert not pick(n,"Вперед","Forward"), "empty forward action visible"
    for labels in [("Назад","Back"),("Додати закладку","Add bookmark")]:
        at_top(n,labels)
    y=min(bounds(node)[1] for node in n if node["class"]=="android.webkit.WebView")
    button=bounds(pick(n,"Назад","Back"))
    print("WebView begins",y,"back arrow bounds",button,flush=True)
    assert y == 0, "native inset masks scrolling web content"
    # Inspect away from the control surfaces, excluding the status area. The
    # coloured left border in the fixture must reach behind compact navigation.
    from PIL import Image
    with Image.open(out/(theme+"-web-reading.png")) as png:
        rgb=png.convert("RGB")
        stripe=[rgb.getpixel((round(5*density),i)) for i in range(button[1],button[3])]
        assert sum(g-r>32 and g-b>10 for r,g,b in stripe) > len(stripe)*.8, stripe[::20]
        # The stripe must extend behind the system gesture area, not end
        # above a solid row of window background. Sample outside the handle.
        lower=[rgb.getpixel((round(5*density),i)) for i in range(rgb.height-round(24*density),rgb.height-2)]
        assert sum(g-r>32 and g-b>10 for r,g,b in lower) > len(lower)*.8, lower[::8]
        print("PASS WebView pixels at both edges",theme,rgb.size,lower[-1],flush=True)
    # Verify the upper hit area above the original padded Compose header.
    tap(n,"Додати закладку","Add bookmark")
    n=snap(theme+"-saved-reading")
    assert pick(n,"Видалити закладку","Remove bookmark")
    tap(n,"Видалити закладку","Remove bookmark")
    swipe(n,True)
    n=snap(theme+"-web-return")
    assert pick(n,*brand) and pick(n,*home)
    print("PASS WebView chrome, page clearance, bookmark and reverse scroll",flush=True)

for theme in ["light","dark"]:
    if os.getenv("FIXTURE")=="true":
        browser_article(theme)
        # Exercise the current checkout's shared assets as well as the signed
        # candidate tested separately. This launch drops browser history.
        launch()
        medication(theme,snap(theme+"-fresh"))
    else:
        check(theme)

assert not errors, errors
if os.getenv("BACKEND")=="swangle":
    assert camera[3]>0, "Gesture tests passed but cutout coverage is missing"
