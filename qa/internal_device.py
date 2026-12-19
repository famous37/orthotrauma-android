"""Drive the already signed internal APK on an isolated, disposable emulator."""

from pathlib import Path
import re
from subprocess import check_output
import time
from xml.etree import ElementTree

PKG = 'com.drshlemko.orthotrauma.internal'
COMPONENT = PKG + '/com.drshlemko.orthotrauma.MainActivity'
out = Path('qa-results')
out.mkdir(exist_ok=True)

def adb(*args):
    return check_output(['adb',*map(str,args)],timeout=40).decode('utf8',errors='replace').strip()

def shell(*args):
    return adb('shell',*args)

def snapshot(name):
    (out / (name+'.png')).write_bytes(check_output(['adb','exec-out','screencap','-p'],timeout=30))
    print('Screenshot', name, flush=True)

def tree():
    shell('uiautomator','dump','/sdcard/ortho.xml')
    data = adb('exec-out','cat','/sdcard/ortho.xml')
    (out / 'current.xml').write_text(data)
    return [node for node in ElementTree.fromstring(data).iter('node') if node.get('package') == PKG]

def locate(value, attr=None):
    last = []
    for attempt in range(5):
        last = tree()
        for node in last:
            if attr and node.get(attr) == value:
                return node
            if not attr and any(value == node.get(key,'').strip() for key in ['text','content-desc']):
                return node
        time.sleep(.45)
    print('Visible:', [(x.get('text'), x.get('content-desc'), x.get('class')) for x in last if x.get('text') or x.get('content-desc')])
    raise AssertionError('Missing '+value)

def tap(query,attr=None):
    target = locate(query,attr)
    x1,y1,x2,y2 = [int(x) for x in re.findall(r'-?\d+',target.get('bounds'))]
    assert x2>x1 and y2>y1, target.attrib
    shell('input','tap',(x1+x2)//2,(y1+y2)//2)
    time.sleep(.4)

def launch():
    print(shell('am','start','-W','-n',COMPONENT))
    time.sleep(1.5)

def main():
    print(adb('devices'))
    apk,=Path('package').glob('*.apk')
    print(adb('install','-r',str(apk)))
    print(shell('cmd','package','resolve-activity','--brief',PKG))
    shell('svc','wifi','disable')
    shell('svc','data','disable')
    shell('cmd','connectivity','airplane-mode','enable')
    assert shell('settings','get','global','airplane_mode_on')=='1'
    adb('logcat','-c')
    launch()
    locate('OrthoTrauma')
    if any(node.get('content-desc')=='Switch to English' for node in tree()):
        snapshot('00-home-uk')
        tap('Switch to English')
    locate('Offline library')
    snapshot('01-home-en')
    tap('Offline library')
    tap('Open long bone fracture')
    locate('First priorities')
    snapshot('02-guide-en')
    tap('Add to favorites · Open long bone fracture')
    tap('Перемкнути українською')
    locate('Перші дії')
    locate('Вилучити з обраного · Відкритий перелом довгої кістки')
    snapshot('03-guide-uk')
    shell('am','force-stop',PKG)
    launch()
    locate('Обране')
    locate('Відкритий перелом довгої кістки')
    snapshot('04-restart-uk')
    tap('android.widget.EditText','class')
    shell('input','text','creatinine')
    time.sleep(.8)
    if 'mInputShown=true' in shell('dumpsys','input_method'):
        shell('input','keyevent','KEYCODE_BACK')
    time.sleep(.6)
    tap('eGFR / CrCl')
    locate('Додати до обраного · eGFR / CrCl')
    snapshot('05-renal-uk')
    tap('Додати до обраного · eGFR / CrCl')
    tap('Закладки')
    locate('eGFR / CrCl')
    locate('Відкритий перелом довгої кістки')
    snapshot('06-favorites-uk')
    assert shell('pidof',PKG)
    print('PASS signed APK offline startup, bilingual article, restart, search, calculator, favorites',flush=True)

try:
    main()
finally:
    snapshot('last')
    logs=adb('logcat','-d','-b','crash')
    (out/'crash.txt').write_text(logs)
    if PKG in logs:
        raise RuntimeError(logs[-2400:])
