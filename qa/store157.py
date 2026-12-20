"""Capture actual Play bundle screens in an isolated Android 15 emulator."""
import sys, time
import clinical_device as ui
from pathlib import Path

ui.PACKAGE='com.drshlemko.orthotrauma'
lang=sys.argv[1]
assert ui.shell('getprop','ro.kernel.qemu')=='1' or ui.shell('getprop','ro.boot.qemu')=='1'
if lang=='upgrade':
    ui.run()
    sys.exit(0)
out=Path('store')/lang
out.mkdir(parents=True,exist_ok=True)
ui.OUTPUT=out
def loc(uk,en):
    return uk if lang=='uk' else en
def tap(label):
    ns=ui.wait_for(label,lambda n:ui.find(n,label) is not None,attempts=4)
    ui.click(ui.find(ns,label))
def save(name):
    time.sleep(1.8)
    ns=ui.frame()
    assert any(n.get("text") for n in ns)
    ui.snapshot(name)
def home():
    ui.shell('am','force-stop',ui.PACKAGE)
    component=ui.shell('cmd','package','resolve-activity','--brief',ui.PACKAGE).splitlines()[-1]
    assert component.startswith(ui.PACKAGE+'/')
    ui.shell('am','start','-W','-n',component)
    ns=ui.wait_for('home',lambda n:ui.find(n,'Clinical practice','Клінічна практика') is not None)
    if lang=='uk' and ui.find(ns,'Clinical practice') is not None:
        tap('Перемкнути українською')
        ui.wait_for('language',lambda n:ui.find(n,'Клінічна практика') is not None)

home()
save('01-home')
for name,ua,en in [
 ('02-duty','Чергування','On call'),
 ('03-atlas','Атлас класифікацій','Classification atlas'),
 ('04-articles','Статті','Articles'),
 ('05-calculators','Клінічні калькулятори','Clinical calculators'),
 ('06-medicines','Медикаменти','Medications'),
 ('07-trauma','Ортопедія і травма','Orthopaedics & trauma'),
 ('08-diabetes','Діабет і стопа','Diabetes & foot care')]:
    home()
    if name=='08-diabetes':
        tap(loc('Медикаменти','Medications'))
    tap(loc(ua,en))
    save(name)
    if name=='04-articles':
        tap(loc('Знеболення при репозиції','Analgesia for reduction'))
        save('09-analgesia')
        tap(loc('Кетамін','Ketamine'))
        save('10-ketamine')
        home()
        tap(loc('Статті','Articles'))
        tap(loc('Знеболення при репозиції','Analgesia for reduction'))
        tap(loc('Палець','Digit'))
        save('12-digit')
    if name=='06-medicines':
        tap(loc('Протоколи','Protocols'))
        save('11-protocols')
print('PASS Play screens',lang)
