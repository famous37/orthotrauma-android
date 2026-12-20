"""Offline gesture and calculation smoke test on an isolated debug AVD."""
import time
import clinical_device as ui
from clinical_device import frame, find, shell, click, snapshot, rect
from pathlib import Path

ui.OUTPUT=Path("screen-check")
ui.OUTPUT.mkdir(exist_ok=True)
assert shell("getprop","ro.kernel.qemu")=="1" or shell("getprop","ro.boot.qemu")=="1"


def seek(label, prefix=False):
    for attempt in range(5):
        ns=frame()
        item=find(ns,label,prefix=prefix)
        boxes=[rect(n) for n in ns if n.get("scrollable")=="true"]
        x,y,r,b=max(boxes or [rect(n) for n in ns],key=lambda t:(t[2]-t[0])*(t[3]-t[1]))
        if item is not None:
            _,t,_,u=rect(item)
            if t>=y and u<=b and u-t>36:
                return item
        middle=(x+r)//2
        shell("input","swipe",middle,int(y+.76*(b-y)),middle,int(y+.41*(b-y)),500)
        time.sleep(.6)
    snapshot("missing-control")
    raise AssertionError(label)


def tap(label,prefix=False):
    click(seek(label,prefix))


def check(uk):
    def t(a,b):
        return a if uk else b
    tag=t("uk","en")
    shell("cmd","uimode","night",t("yes","no"))
    shell("am","force-stop",ui.PACKAGE)
    activity=shell("cmd","package","resolve-activity","--brief",ui.PACKAGE).splitlines()[-1]
    assert activity.startswith(ui.PACKAGE+"/")
    shell("am","start","-W","-n",activity)
    time.sleep(2)
    if uk:
        tap("Перемкнути українською")
    tap(t("Статті","Articles"))
    tap(t("Знеболення при репозиції","Analgesia for reduction"))
    tap(t("Кетамін","Ketamine"))
    tap(t("Дорослі","Adults"))
    tap(t("Кетамін · початкова доза","Ketamine · initial dose"))
    tap(t("Седація · дорослі · в/в","Sedation · adults · IV"))
    time.sleep(.7)
    ns=frame()
    snapshot(tag+"-form")
    assert not any(t("70 мг","70 mg") in node.get("text","") for node in ns)
    for index,number in enumerate(["36","70"]):
        fields=[n for n in frame() if n.get("class")=="android.widget.EditText"]
        assert len(fields)==2,fields
        click(fields[index])
        shell("input","text",number)
        time.sleep(.4)
        if "mInputShown=true" in shell("dumpsys","input_method"):
            shell("input","keyevent","KEYCODE_BACK")
            time.sleep(.5)
    tap("10")
    tap(t("Першу дозу","No previous dose"),True)
    tap(t("Розрахувати","Calculate"))
    time.sleep(.7)
    ns=frame()
    snapshot(tag+"-iv")
    label=t("70 мг ÷ 10 мг/мл = 7 мл","70 mg ÷ 10 mg/mL = 7 mL")
    assert any(label in n.get("text","") for n in ns),label
    tap(t("Скинути","Reset"))
    ns=frame()
    assert not any(label in n.get("text","") for n in ns)
    # The close button is in the pinned dialog header, outside the scroll pane.
    close=find(ns,t("Закрити","Close"),attr="text")
    assert close is not None
    click(close)
    tap(t("Діти","Children"))
    seek(t("Діти · час дії кетаміну","Children · ketamine timing"))
    # Scroll the whole chart above the floating navigation before capture.
    ns,chart=ui.seek(frame(),t("Діти · час дії кетаміну","Children · ketamine timing"),center=True)
    assert find(ns,t("Тривалість седації","Effective sedation"),prefix=True) is not None
    assert find(ns,t("15–30 хв","15–30 min")) is not None
    snapshot(tag+"-timing")
    print("PASS",tag,"article, dose calculation, reset, paediatric timing")


try:
    check(False)
    check(True)
except Exception:
    snapshot("failure")
    raise
