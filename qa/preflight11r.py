"""Check source configuration and optional assembled web assets. Never package Android."""
import argparse
from collections import Counter
import json
from pathlib import Path
import re
from subprocess import run
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT/'app'
SRC = APP/'src/main'
MED = SRC/'assets/meds'
WEB = ROOT/'web'
args = argparse.ArgumentParser(description=__doc__)
args.add_argument('--web', action='store_true', help='Check both prebuilt web outputs')
opt = args.parse_args()

def read(path):
    return path.read_text(encoding='utf-8')

def check(test, msg):
    if not test:
        raise ValueError(msg)

# Source checks only. Tests on the signed package must check merged values again.
build = read(APP/'build.gradle.kts')
main = read(SRC/'java/com/drshlemko/orthotrauma/MainActivity.kt')
for literal in [
    'val internalApk = distribution == "internal"',
    'applicationId = if (internalApk) "com.drshlemko.orthotrauma.internal" else "com.drshlemko.orthotrauma"',
    'manifestPlaceholders["orthoLabel"] = if (internalApk) "OrthoTrauma Test" else "OrthoTrauma"',
    'buildConfigField("boolean", "GITHUB_UPDATES", (distribution == "github").toString())',
]:
    check(literal in build, 'Review changed variant configuration: '+literal)
check('!BuildConfig.GITHUB_UPDATES' in main and
      'BuildConfig.GITHUB_UPDATES && autoUpdates' in main, 'Check update entry points')
manifest = ET.parse(SRC/'AndroidManifest.xml')
attr = '{http://schemas.android.com/apk/res/android}'
check(manifest.find('application').get(attr+'label') == '${orthoLabel}', 'Variant label')
check(read(ROOT/'PRIVACY_POLICY.md') == read(SRC/'assets/privacy_policy.md'), 'Privacy text mismatch')
print('PASS internal application ID, variant label, update guards and privacy text (source only)')

groups = {'pain':(25,52), 'hemostasis':(21,48), 'antibiotics':(41,140),
          'emergency':(25,58), 'bone':(20,38), 'prevention':(5,9), 'diabetes':(5,7), 'ward':(10,10)}
catalog = json.loads(read(MED/'catalog.js').split('=',1)[1].strip().removesuffix(';'))
cards, rows = Counter(), Counter()
for drug in catalog['drugs']:
    name, group = drug['id'], drug['group']
    check(drug.get('review',{}).get('topic',{}).keys() == {'uk','en'}, name+': review scope')
    cards[group] += 1
    rows[group] += len(drug['doses'])
    for dose in drug['doses']:
        for i in [dose['ref'], *dose.get('support',[])]:
            check(type(i) is int and 0 <= i < len(drug['refs']), name+': source index')
check({g:(cards[g],rows[g]) for g in cards} == groups, 'Review group totals')
print('PASS',sum(cards.values()),'scoped notes and',sum(rows.values()),'regimen reference lists')
for script in ['medication-index','pathway-index','dose-review']:
    run(['node','qa/'+script+'.cjs','--check'],cwd=ROOT,check=True)
for script in ['medications','case_review','cefazolin11n','antifungal11n3','emergency11o','bone11p','ward11q']:
    run(['node','qa/'+script+'.cjs'],cwd=ROOT,check=True)
if opt.web:
    dist = WEB/'dist'
    library = read(dist/'library.js')
    native = re.findall(r'<script defer src="([^"]+)"',read(MED/'index.html'))
    shared = ['catalog.js','math.js','tools.js','review.js','case.js','reader.js']
    check(native == shared+['native.js'], 'Unexpected Android medication script order')
    offset = 0
    for name in shared:
        text = read(MED/name)
        check(library.count(text)==1 and library.find(text)>=offset, 'Web mismatch: '+name)
        offset = library.index(text)+len(text)
    check(read(dist/'style.css').count(read(MED/'rx.css'))==1, 'Web medication stylesheet')
    check(read(dist/'privacy.txt') == read(ROOT/'PRIVACY_POLICY.md'), 'Web privacy policy')
    check('__BUILD__' not in read(dist/'sw.js'), 'Unversioned web cache')
    print('PASS shared Android and web modules in order, styles, privacy and web cache tag')
    import sys
    run([sys.executable,'qa/verify-medication-bundle.py'],cwd=ROOT,check=True)
