"""Check the isolated Android candidate without invoking the Android packager.

Optional input is a Gradle merged manifest in XML, never a signed package.
"""
from pathlib import Path
from xml.etree import ElementTree as ET
from collections import Counter
import argparse
import re

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT/'app/src/main'
CODE = SRC/'java/com/drshlemko/orthotrauma'
NS = '{http://schemas.android.com/apk/res/android}'
INTERNAL = ('com.drshlemko.orthotrauma.internal', '163', '1.3.0-internal.33', 'OrthoTrauma Test')
PUBLIC = ('com.drshlemko.orthotrauma', '158', '1.3.0', 'OrthoTrauma')
PROFILE_RECEIVER = 'androidx.profileinstaller.ProfileInstallReceiver'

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

def verify_profile_receiver(receiver):
    # DUMP restricts callers of this exported AndroidX receiver. The app must
    # never request DUMP as a uses-permission.
    require(receiver.attrib == {
        NS+'name': PROFILE_RECEIVER, NS+'permission': 'android.permission.DUMP',
        NS+'enabled': 'true', NS+'exported': 'true', NS+'directBootAware': 'false'
    }, 'Review ProfileInstallReceiver protection')
    actions = []
    for entry in receiver:
        require(entry.tag == 'intent-filter' and not entry.attrib and len(entry) == 1 and
                entry[0].tag == 'action' and len(entry[0]) == 0 and set(entry[0].attrib) == {NS+'name'},
                'Review ProfileInstallReceiver intent filters')
        actions.append(entry[0].get(NS+'name'))
    expected = ['androidx.profileinstaller.action.' + name for name in
                ['INSTALL_PROFILE', 'SKIP_FILE', 'SAVE_PROFILE', 'BENCHMARK_OPERATION']]
    require(sorted(actions) == sorted(expected), 'Review ProfileInstallReceiver actions')

def verify_manifest(root):
    require(root.tag == 'manifest' and len(root.findall('application')) == 1, 'Expected one application')
    app = root.find('application')
    values = (root.get('package'),root.get(NS+'versionCode'),root.get(NS+'versionName'),app.get(NS+'label'))
    require(values == INTERNAL, 'Unexpected internal identity '+str(values))
    for key in ['allowBackup','usesCleartextTraffic']:
        require(app.get(NS+key)=='false', key)
    components = Counter((node.tag, node.get(NS+'name'), node.get(NS+'exported')) for node in app
                         if node.tag in ('activity', 'activity-alias', 'receiver', 'service', 'provider'))
    expected = Counter([
        ('activity', PUBLIC[0]+'.MainActivity', 'true'),
        ('receiver', PUBLIC[0]+'.DutyAlarmReceiver', 'false'),
        ('receiver', PUBLIC[0]+'.QuickWidget', 'false'),
        ('provider', 'androidx.startup.InitializationProvider', 'false'),
        ('receiver', PROFILE_RECEIVER, 'true'),
    ])
    require(components == expected, f'Review components: added {components - expected}, missing {expected - components}')
    require(app.find('provider').get(NS+'authorities') == INTERNAL[0]+'.androidx-startup', 'Review Startup authority')
    verify_profile_receiver(next(r for r in app.findall('receiver') if r.get(NS+'name') == PROFILE_RECEIVER))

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
