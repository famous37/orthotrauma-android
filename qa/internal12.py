"""Check the isolated Android candidate without invoking the Android packager.

Optional input is a Gradle merged manifest in XML, never a signed package.
"""
from pathlib import Path
from xml.etree import ElementTree as ET
import argparse
import re

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT/'app/src/main'
CODE = SRC/'java/com/drshlemko/orthotrauma'
NS = '{http://schemas.android.com/apk/res/android}'
INTERNAL = ('com.drshlemko.orthotrauma.internal', '159', '1.3.0-internal.29', 'OrthoTrauma Test')
PUBLIC = ('com.drshlemko.orthotrauma', '158', '1.3.0', 'OrthoTrauma')

def require(condition, msg):
    if not condition:
        raise ValueError(msg)

def verify_source():
    build = (ROOT/'app/build.gradle.kts').read_text(encoding='utf-8')
    require('val internalApk = distribution == "internal"' in build, 'Review distribution selection')
    for key, internal, public in zip(['applicationId','versionCode','versionName','manifestPlaceholders["orthoLabel"]'], INTERNAL, PUBLIC):
        def literal(value):
            return value if key == 'versionCode' else '"'+value+'"'
        line = f'{key} = if (internalApk) {literal(internal)} else {literal(public)}'
        matches = re.findall(r'^\s*'+re.escape(key)+r'\s*=.*$',build,re.M)
        require([m.strip() for m in matches] == [line], 'Review '+key)
    require('buildConfigField("boolean", "GITHUB_UPDATES", (distribution == "github").toString())' in build,
            'Do not offer public updates to internal users')
    duty = (CODE/'DutyScreen.kt').read_text(encoding='utf-8')
    require('var backgroundReminders by mutableStateOf(false)' in duty, 'Check reminder default')
    alarms = (CODE/'DutyAlarmController.kt').read_text(encoding='utf-8')
    for token in ['.setVisibility(Notification.VISIBILITY_SECRET)', '.setLocalOnly(true)',
                  'checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)', 'if (!allowed()) return']:
        require(token in alarms, 'Review reminder privacy: '+token)
    print('PASS internal and public version separation, reminder defaults and notification guards')

def verify_manifest(root):
    app = root.find('application')
    require(app is not None, 'Application missing')
    values = (root.get('package'),root.get(NS+'versionCode'),root.get(NS+'versionName'),app.get(NS+'label'))
    require(values == INTERNAL, 'Unexpected internal identity '+str(values))
    for key in ['allowBackup','usesCleartextTraffic']:
        require(app.get(NS+key)=='false', key)
    for tag in ['receiver','service','provider','activity-alias']:
        for node in app.findall(tag):
            require(node.get(NS+'exported')!='true', 'Review exported '+tag+' '+str(node.get(NS+'name')))
    activities = [a.get(NS+'name') for a in app.findall('activity') if a.get(NS+'exported')=='true']
    require(activities==['com.drshlemko.orthotrauma.MainActivity'], 'Review public entry points')
    for receiver in ['DutyAlarmReceiver','QuickWidget']:
        require(any(r.get(NS+'name')==PUBLIC[0]+'.'+receiver and r.get(NS+'exported')=='false'
                    for r in app.findall('receiver')), receiver)

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--merged', type=Path)
    args=parser.parse_args()
    verify_source()
    if args.merged:
        verify_manifest(ET.parse(args.merged).getroot())
        print('PASS merged internal identity and entry points')
    else:
        print('Source only. Use --merged with the internal XML for manifest checks.')
