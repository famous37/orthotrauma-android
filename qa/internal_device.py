"""Drive the already signed internal APK on an isolated, disposable emulator."""

from pathlib import Path
import re
from subprocess import check_output
import time
import sys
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
    # Web content can briefly replace the root node. Do not reuse a stale dump.
    for attempt in range(4):
        result = shell('uiautomator','dump','/sdcard/ortho.xml')
        if 'dumped to' in result:
            break
        time.sleep(.7)
    else:
        raise AssertionError('No fresh UI hierarchy')
    data = adb('exec-out','cat','/sdcard/ortho.xml')
    (out / 'current.xml').write_text(data)
    root=ElementTree.fromstring(data)
    # On a busy CI machine the stock launcher can stall during its first boot.
    # Wait only for Quickstep. Never dismiss an OrthoTrauma failure.
    title=root.find(".//node[@package='android'][@resource-id='android:id/alertTitle']")
    wait=root.find(".//node[@package='android'][@resource-id='android:id/aerr_wait']")
    if title is not None and title.get('text')=="Quickstep isn't responding" and wait is not None:
        print('Waiting for the emulator launcher',flush=True)
        left,top,right,bottom=map(int,re.findall(r'\d+',wait.get('bounds')))
        shell('input','tap',(left+right)//2,(top+bottom)//2)
        time.sleep(2)
        return []
    return [node for node in root.iter('node') if node.get('package') == PKG]

def locate(value, attr=None, scroll=False):
    last = []
    for attempt in range(6):
        last = tree()
        # Search terms can be identical to list titles. A text query must not
        # reopen the keyboard by tapping the contents of an EditText.
        match = next((n for n in last if (attr or n.get('class')!='android.widget.EditText') and any(value==n.get(k,'').strip()
            for k in ([attr] if attr else ['text','content-desc']))), None)
        if match is not None and not scroll:
            return match
        if scroll and last:
            _,_,w,h = map(int,re.findall(r'-?\d+',last[0].get('bounds')))
            if match is not None:
                x1,y1,x2,y2=map(int,re.findall(r'-?\d+',match.get('bounds')))
                if x2>x1 and y2>y1 and .13*h < (y1+y2)/2 < .85*h:
                    return match
            up = match is None or (y1+y2)/2 >= .85*h
            a,b = (.68,.36) if up else (.36,.68)
            shell('input','swipe',w//2,int(a*h),w//2,int(b*h),460)
        time.sleep(.5)
    print('Visible:', [(x.get('text'), x.get('content-desc'), x.get('class')) for x in last if x.get('text') or x.get('content-desc')])
    raise AssertionError('Missing '+value)

def tap(query,attr=None,scroll=False):
    print("Tap",query,flush=True)
    target = locate(query,attr,scroll)
    x1,y1,x2,y2 = [int(x) for x in re.findall(r'-?\d+',target.get('bounds'))]
    assert x2>x1 and y2>y1, target.attrib
    shell('input','tap',(x1+x2)//2,(y1+y2)//2)
    time.sleep(.4)

def launch():
    print(shell('am','start','-W','-n',COMPONENT))
    time.sleep(1.5)

def check_atlas():
    tap('Перемкнути українською')
    locate('Атлас класифікацій')
    snapshot('13-home-uk')
    tap('Атлас класифікацій',scroll=True)
    locate('Діти')
    snapshot('13-atlas-uk')
    tap('Діти')
    tap('Лікоть',scroll=True)
    locate('Gartland · Wilkins / Leitch',scroll=True)
    snapshot('14-child-elbow')
    tap('Головна','content-desc')
    tap('android.widget.EditText','class')
    shell('input','text','Garden')
    time.sleep(.6)
    if 'mInputShown=true' in shell('dumpsys','input_method'):
        shell('input','keyevent','KEYCODE_BACK')
    time.sleep(.6)
    tap('Garden')
    locate('Крок 1')
    locate('Додати до обраного · Garden')
    tap('Додати до обраного · Garden')
    snapshot('15-garden-uk')
    tap('Варус або зміщення відламків',scroll=True)
    tap('Частковий контакт',scroll=True)
    locate('Garden · III')
    snapshot('16-garden-iii')
    tap('Switch to English')
    locate('Garden · III')
    shell('settings','put','system','accelerometer_rotation','0')
    shell('settings','put','system','user_rotation','1')
    time.sleep(1.5)
    locate('Garden · III')
    snapshot('16-garden-landscape')
    shell('settings','put','system','user_rotation','0')
    time.sleep(1.5)
    locate('Garden · III')
    shell('input','keyevent','KEYCODE_BACK')
    time.sleep(.5)
    tap('No contact',scroll=True)
    locate('Garden · IV')
    snapshot('17-garden-iv')
    # Swipe only the native result surface, clear of the OS gesture insets.
    _,top,_,bottom = map(int,re.findall(r'-?\d+',locate('Garden · IV').get('bounds')))
    y=(top+bottom)//2
    shell('input','swipe',320,y,790,y,220)
    time.sleep(.5)
    locate('No contact',scroll=True)
    print('PASS result swipe revises one step',flush=True)
    tap('Cannot determine',scroll=True)
    locate('Unclassified')
    snapshot('18-uncertain')
    tap('Bookmarks','content-desc')
    tap('Garden')
    locate('Varus or translation',scroll=True)
    assert not any(n.get('text')=='Garden · IV' for n in tree())
    print('PASS child anatomy, Garden III and IV, language, back, uncertainty and clean bookmark',flush=True)

def check_browser():
    tap('Website','content-desc')
    locate('Retry')
    snapshot('19-browser-offline')
    tap('Actions','content-desc')
    tap('Browser gestures')
    locate('Got it')
    snapshot('20-gestures')
    tap('Got it')
    tap('Retry')
    locate('Retry')
    tap('Full screen','content-desc')
    # A clean API 35 system displays a one-time immersive mode tutorial.
    # Dismiss that exact system message, then test the app's own exit control.
    time.sleep(1.5)
    tree()
    dialog=ElementTree.parse(out/'current.xml')
    if dialog.find(".//node[@resource-id='android:id/immersive_cling_title']") is not None:
        ok=dialog.find(".//node[@package='android'][@resource-id='android:id/ok']")
        assert ok is not None
        left,top,right,bottom=map(int,re.findall(r'\d+',ok.get('bounds')))
        shell('input','tap',(left+right)//2,(top+bottom)//2)
        time.sleep(.7)
    locate('Exit full screen')
    snapshot('20-web-immersive')
    tap('Exit full screen')
    tap('Перемкнути українською')
    locate('Спробувати знову')
    tap('Офлайн-бібліотека')
    locate('Відкритий перелом довгої кістки',scroll=True)
    snapshot('21-offline-fallback')
    print('PASS WebView failure UX, retry, full screen, gestures help, language, offline fallback',flush=True)

    # Attempt a live request after restoring connectivity. The remote site may be
    # unreachable in CI, so report the outcome separately from offline assertions.
    shell('cmd','connectivity','airplane-mode','disable')
    shell('svc','wifi','enable')
    shell('svc','data','enable')
    time.sleep(5)
    tap('Вебсайт','content-desc')
    time.sleep(6)
    nodes=tree()
    if any(n.get('text')=='Спробувати знову' for n in nodes):
        tap('Спробувати знову')
        time.sleep(5)
    nodes=tree()
    snapshot('22-web-after-reconnect')
    visible=[n.get('text','') for n in nodes if n.get('text')]
    online = any(n.get('class')=='android.webkit.WebView' for n in nodes) and 'Спробувати знову' not in visible
    print('Live WebView visible after reconnect',online,'native text nodes',len(visible),flush=True)
    if online:
        tap('На весь екран','content-desc')
        locate('Вийти з повноекранного режиму')
        shell('input','swipe',540,1700,540,530,450)
        time.sleep(.8)
        snapshot('23-web-full')
        tap('Вийти з повноекранного режиму')
        tap('Головна','content-desc')
        tap('Вебсайт','content-desc')
        time.sleep(3)
        snapshot('24-web-resume')
        nodes=tree()
        print('Live WebView visible on return',any(n.get('class')=='android.webkit.WebView' for n in nodes),flush=True)
        # The external blog can change. Only interact with an actual, visible
        # article link on the site, never a fixed coordinate on web content.
        for n in nodes:
            if not n.get('content-desc','').startswith('Open article: '):
                continue
            x1,y1,x2,y2=map(int,re.findall(r'-?\d+',n.get('bounds')))
            if not (x2>x1 and y2>y1 and 360<(y1+y2)//2<2000):
                continue
            shell('input','tap',(x1+x2)//2,(y1+y2)//2)
            time.sleep(5)
            snapshot('25-web-article')
            # Pixel 6 toolbar, within the title even when the Forward button appears.
            shell('input','swipe',300,190,515,190,240)
            time.sleep(3)
            snapshot('26-web-history-back')
            forward=any(n.get('content-desc')=='Вперед' for n in tree())
            print('Forward button after right swipe',forward,flush=True)
            if forward:
                shell('input','swipe',515,190,300,190,240)
                time.sleep(4)
                snapshot('27-web-history-forward')
                print('Forward button after left swipe',any(n.get('content-desc')=='Вперед' for n in tree()),flush=True)
            break

def main():
    print(adb('devices'))
    apk,=Path('package').glob('*.apk')
    if sys.argv[1]!='offline':
        assert 'Success' in adb('install',str(apk))
        shell('svc','wifi','disable')
        shell('svc','data','disable')
        shell('cmd','connectivity','airplane-mode','enable')
        assert shell('settings','get','global','airplane_mode_on')=='1'
        adb('logcat','-c')
        launch()
        locate('Classification atlas')
        if sys.argv[1]=='atlas':
            snapshot('13-home-en')
            check_atlas()
        elif sys.argv[1]=='browser':
            check_browser()
        else:
            raise AssertionError('Unknown test')
        assert shell('pidof',PKG)
        return
    previous,=Path('previous').glob('*.apk')
    assert 'Success' in adb('install',str(previous))
    assert 'versionCode=120 ' in shell('dumpsys','package',PKG)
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
    assert 'Success' in adb('install','-r',str(apk))
    details=shell('dumpsys','package',PKG)
    assert 'versionCode=130 ' in details and 'versionName=1.3.0-internal.1' in details
    print('PASS in-place upgrade from 120 to 130',flush=True)
    launch()
    locate('Чергування')
    locate('Обране',scroll=True)
    locate('Відкритий перелом довгої кістки',scroll=True)
    snapshot('04-upgrade-uk')
    tap('Головна','content-desc')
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
    tap('Головна','content-desc')
    tap('Головна','content-desc')
    tap('Чергування')
    locate('Нейроваскулярний огляд')
    snapshot('07-duty-uk')
    tap('Switch to English')
    tap('Neurovascular exam')
    tap('Upper limb',scroll=True)
    tap('Left',scroll=True)
    tap('Initial examination',scroll=True)
    tap('Radial pulse · Not recorded',scroll=True)
    tap('Clearly palpable')
    locate('Radial pulse · Clearly palpable')
    snapshot('08-exam-en')
    tap('Record partial exam')
    locate('Repeat exam',scroll=True)
    locate('Exam 1 / 1',scroll=True)
    snapshot('09-initial-en')
    tap('Repeat exam',scroll=True)
    tap('After reduction',scroll=True)
    tap('Radial pulse · Not recorded',scroll=True)
    tap('Diminished')
    tap('Record partial exam')
    locate('Exam 2 / 2',scroll=True)
    locate('Changed · Radial pulse',scroll=True)
    locate('Clearly palpable → Diminished',scroll=True)
    snapshot('10-change-en')
    tap('Перемкнути українською')
    locate('Чітко пальпується → Ослаблений',scroll=True)
    snapshot('11-change-uk')
    for attempt in range(4):
        if any(n.get('text')=='Новий випадок' and int(re.findall(r'\d+',n.get('bounds'))[1])>260 for n in tree()):
            break
        shell('input','swipe',520,600,520,1900,200)
        time.sleep(1.1)
    tap('Новий випадок')
    tap('Очистити')
    locate('Верхня кінцівка',scroll=True)
    assert not any(node.get('text')=='Новий випадок' for node in tree())
    snapshot('12-new-case-uk')
    assert shell('pidof',PKG)
    assert shell('settings','get','global','airplane_mode_on')=='1'
    print('PASS signed APK offline upgrade, favorites, search, calculator, on call, two exams, translated change, clear',flush=True)

try:
    main()
finally:
    snapshot('last')
    logs=adb('logcat','-d','-b','crash')
    (out/'crash.txt').write_text(logs)
    if PKG in logs:
        raise RuntimeError(logs[-2400:])
