"""API 35 debug WebView with isolated in-memory HTML responses and airplane mode."""
from pathlib import Path
from subprocess import check_output
import re
from time import sleep
from xml.etree import ElementTree

out = Path('qa-results')
out.mkdir(exist_ok=True)
package = 'com.drshlemko.orthotrauma.internal'

def adb(*args):
    return check_output(['adb', *map(str, args)], timeout=50)

def shell(*args):
    return adb('shell', *args).decode(errors='replace')

def bounds(n):
    return list(map(int,re.findall(r'-?\d+', n.get('bounds'))))

def wait_node(predicate, description):
    for _ in range(10):
        if 'dumped to' not in shell('uiautomator','dump','/sdcard/history.xml'):
            sleep(.6)
            continue
        root=ElementTree.fromstring(adb('exec-out','cat','/sdcard/history.xml'))
        title=root.find(".//node[@package='android'][@resource-id='android:id/alertTitle']")
        wait=root.find(".//node[@package='android'][@resource-id='android:id/aerr_wait']")
        if title is not None and title.get('text')=="Quickstep isn't responding" and wait is not None:
            print('Waiting for the API 35 launcher',flush=True)
            tap(wait)
            continue
        for n in root.iter('node'):
            if n.get('package') != package or not predicate(n):
                continue
            x,y,r,b=bounds(n)
            if x<r and y<b:
                return n
        sleep(.8)
    print([(n.get('class'),n.get('text')[:50],n.get('content-desc')[:50],n.get('bounds')) for n in root.iter('node') if n.get('text') or n.get('content-desc')][:32],flush=True)
    raise AssertionError('Expected '+description)

def tap(n):
    x,y,r,b=bounds(n)
    shell('input','tap',(x+r)//2,(y+b)//2)
    sleep(2)

def screenshot(name):
    (out/(name+'.png')).write_bytes(adb('exec-out','screencap','-p'))

def title(accept):
    return wait_node(lambda n: n.get('class')=='android.widget.TextView' and
        130<bounds(n)[1]<232 and 110<=bounds(n)[0]<350 and
        len(n.get('text',''))>8 and accept(n.get('text','')), 'native browser title')

def swipe(n, back):
    x,y,r,b=bounds(n)
    x+=18
    r-=18
    assert r-x>145
    y=(y+b)//2
    shell('input','swipe',x if back else r,y,r if back else x,y,260)
    sleep(3)

def run():
    apk,=Path('package').glob('*.apk')
    assert b'Success' in adb('install',apk)
    shell('cmd','connectivity','airplane-mode','enable')
    shell('svc','wifi','disable')
    shell('svc','data','disable')
    assert shell('settings','get','global','airplane_mode_on').strip()=='1'
    shell('am','start','-W','-n',package+'/com.drshlemko.orthotrauma.MainActivity')
    sleep(2)
    tap(wait_node(lambda n:n.get('content-desc')=='Website','Website'))
    home=title(lambda t:t=='Clinical Opinions fixture index')
    original=home.get('text')
    # Match a visible link and confirm both page titles on every transition.
    link=wait_node(lambda n: (n.get('content-desc','').startswith('Open article: ') or
            n.get('content-desc')=='Read more »')
            and 370<sum(bounds(n)[1::2])//2<2070,'visible article link')
    screenshot('28-home')
    tap(link)
    changed=title(lambda t:t=='OrthoTrauma fixture article')
    article=changed.get('text')
    print('Open',original,'->',article,flush=True)
    screenshot('29-article')
    swipe(changed,True)
    returned=title(lambda t:t==original)
    wait_node(lambda n:n.get('content-desc')=='Forward','enabled forward navigation')
    screenshot('30-back')
    print('PASS title swipe right',flush=True)
    swipe(returned,False)
    title(lambda t:t==article)
    screenshot('31-forward')
    print('PASS title swipe left',flush=True)
    tap(wait_node(lambda n:n.get('content-desc')=='Home' and bounds(n)[1]>1950,'Home tab'))
    tap(wait_node(lambda n:n.get('content-desc')=='Website','Website tab'))
    restored=title(lambda t:t==article)
    sleep(2)
    swipe(restored,True)
    title(lambda t:t==original)
    screenshot('32-restored-history')
    print('PASS title history after switching tabs',flush=True)

try:
    run()
finally:
    screenshot('last-navigation')
    assert package not in adb('logcat','-d','-b','crash').decode(errors='replace')
