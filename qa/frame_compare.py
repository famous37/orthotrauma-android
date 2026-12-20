"""Compare signed APKs on the same clean CI emulator. Never run on user devices."""
import csv
import json
import statistics
import time
import re
from pathlib import Path
from subprocess import CalledProcessError, TimeoutExpired
import clinical_device as qa
from clinical_device import adb, shell, frame, wait_for, find, rect, click, PACKAGE

OUT = Path('frames')
qa.OUTPUT = OUT
report = {}

def tap(label, attribute=None):
    nodes = wait_for(label, lambda n: find(n,label,attr=attribute) is not None)
    click(find(nodes,label,attr=attribute))

def assess(label,raw):
    (OUT/(label + '.txt')).write_text(raw)
    tables = raw.split('---PROFILEDATA---')[1::2]
    rows = [r for data in tables for r in csv.DictReader(data.strip().splitlines())
            if r.get('Flags')=='0']
    if not rows:
        raise RuntimeError('No frame timing rows for ' + label)
    data = {'samples':len(rows)}
    match = re.search(r'^Janky frames: (\d+)',raw,re.M)
    if match: data['janky']=int(match[1])
    total = re.search(r'^Total frames rendered: (\d+)',raw,re.M)
    if total: data['rendered']=int(total[1])  # histogram and detail buffer need not match
    for name,start,end in [
        ('ui','HandleInputStart','SyncQueued'),
        ('sync_wait','SyncQueued','SyncStart'),
        ('commands','IssueDrawCommandsStart','SwapBuffers'),
        ('render_tail','IssueDrawCommandsStart','FrameCompleted'),
        ('total','IntendedVsync','FrameCompleted')]:
        durations=sorted((int(r[end])-int(r[start]))/1e6 for r in rows if int(r[end])>=int(r[start]))
        if durations:
            data[name]=[round(statistics.median(durations),2),round(durations[(len(durations)*95-1)//100],2)]
    report[label]=data
    print(label,'median/p95 ms',data,flush=True)
    (OUT/'timings.json').write_text(json.dumps(report,indent=2))

def swipe_box(nodes):
    right=max(rect(n)[2] for n in nodes)
    bottom=max(rect(n)[3] for n in nodes)
    def gesture(reverse=False):
        a,b=(.35,.74) if reverse else (.74,.35)
        shell("input","swipe",right//2, int(bottom*a), right//2, int(bottom*b),640)
        time.sleep(.38)
    return gesture

def profile(label, nodes):
    gesture=swipe_box(nodes)
    gesture()
    gesture(True)
    time.sleep(1)
    for trial in range(2):
        shell('dumpsys','gfxinfo',PACKAGE,'reset')
        for reverse in (False,False,False,True,True,True):
            gesture(reverse)
        time.sleep(.65)
        assess(label+'-'+str(trial),shell('dumpsys','gfxinfo',PACKAGE,'framestats'))

def trace(nodes):
    # Independent trace. No dumps, screenshots or UIAutomator inside timed scrolls.
    path='/data/misc/perfetto-traces/orthotrauma.pftrace'
    gesture=swipe_box(nodes)
    try:
        print(shell("perfetto","--background-wait","-o",path,"-t","10s","-b","12mb",
                    "--app",PACKAGE,"sched","freq","gfx","view","wm","dalvik","binder_driver"))
        start=time.monotonic()
        for reverse in (False,False,True,True):
            gesture(reverse)
        time.sleep(max(0,12-(time.monotonic()-start)))
        adb('pull',path,str(OUT/'tourniquet.pftrace'))
        print('Trace bytes', (OUT/'tourniquet.pftrace').stat().st_size,flush=True)
        shell('rm','-f',path)
    except (CalledProcessError,TimeoutExpired) as error:
        print('Perfetto unavailable',error,flush=True)

def launch():
    shell('am','force-stop',PACKAGE)
    component=shell('cmd','package','resolve-activity','--brief',PACKAGE).splitlines()[-1]
    assert component.startswith(PACKAGE+'/')
    shell('am','start','-W','-n',component)
    nodes=wait_for('home',lambda n:find(n,'On call','Чергування') is not None,attempts=8)
    if find(nodes,'On call') is not None:
        click(find(nodes,'Перемкнути українською','EN'))
        wait_for('language',lambda n:find(n,'Чергування') is not None)

def tourniquet():
    tap('Чергування','text')
    tap('Масивна кровотеча')
    return wait_for('tourniquet',lambda n:find(n,'Джгут при травмі') is not None)

def compare():
    assert any(shell('getprop',p)=='1' for p in ('ro.boot.qemu','ro.kernel.qemu'))
    OUT.mkdir(exist_ok=True)
    shell('cmd','uimode','night','no')
    (OUT/'graphics.txt').write_text('\n'.join(x for x in shell('dumpsys','SurfaceFlinger').splitlines()
                                     if any(k in x for k in ['GLES:', 'SwiftShader','refreshRate=']))[:4000])
    for label,folder in [('144','previous'),('147','candidate')]:
        apk,=Path(folder).glob('*.apk')
        print(adb('install','-r',str(apk)))
        launch()
        nodes=tourniquet()
        profile(label+'-tq',nodes)
        if label=='147':
            trace(nodes)
        tap('Шкали й калькулятори','content-desc')
        nodes=wait_for('calculator list',lambda n:find(n,'Клінічні калькулятори') is not None)
        profile(label+'-calculators',nodes)
        tap('Медикаменти','content-desc')
        nodes=wait_for('medication list',lambda n:any(x.get('class')=='android.webkit.WebView' for x in n),attempts=8)
        time.sleep(2)
        profile(label+'-meds',nodes)
    # Pixel workload control on the TEST EMULATOR ONLY. Keep the same dp
    # viewport and UI. This is not a product setting or a target-device result.
    shell('am','force-stop',PACKAGE)
    shell('wm','size','540x1202')
    shell('wm','density','216')
    time.sleep(2)
    launch()
    profile('147-tq-quarter-pixels',tourniquet())
    print('PASS paired scroll comparison and pixel workload control',flush=True)

if __name__=='__main__':
    compare()
