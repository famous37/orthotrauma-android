"""Verify the extracted GitHub artifacts in the archive workflow before preparing the draft."""
from pathlib import Path
from zipfile import ZipFile
from hashlib import sha256
import json
from xml.etree import ElementTree as ET
root=Path('.')
lib=Path("app/src/main/assets/library.json").read_bytes()
atlas=Path("app/src/main/assets/atlas.json").read_bytes()
privacy=Path('PRIVACY_POLICY.md').read_bytes()
for ext,prefix in [('apk',''),('aab','base/')]:
 p=next((root/('apk' if ext=='apk' else 'bundle')).glob('*.'+ext))
 data=p.read_bytes()
 print(p.name,len(data),sha256(data).hexdigest())
 assert sha256(data).hexdigest() == (p.parent/'SHA256SUMS.txt').read_text().split()[0]
 with ZipFile(p) as z:
  assert z.testzip() is None
  assert z.read(prefix+'assets/atlas.json')==atlas
  assert z.read(prefix+'assets/library.json')==lib
  assert z.read(prefix+'assets/privacy_policy.md')==privacy
  for name in ('index.html','style.css','model.js','view.js','android.js','topics.json'):
   path='assets/learning/'+name
   assert z.read(prefix+path)==(root/'app/src/main'/path).read_bytes(),path
  assert not any(path.endswith(('.pem','.jks','.p12','.keystore')) for path in z.namelist())
  if ext=='aab':
   manifest=z.read('base/manifest/AndroidManifest.xml')
   assert b'com.drshlemko.orthotrauma' in manifest and b'com.drshlemko.orthotrauma.internal' not in manifest
   assert b'1.3.0-internal.1' in manifest
web=root/'browser'
# Read named assignments instead of depending on the order of data blocks.
assignments={}
wanted={'Library', 'Shortcuts', 'Atlas', 'Icons', 'Topics'}
with (web/'dist/library.js').open(encoding='utf-8') as f:
 for row in f:
  name,sep,value=row.partition('=')
  key=name.removeprefix('globalThis.ortho')
  if name.startswith('globalThis.ortho') and key in wanted:
   assert sep and key not in assignments, key
   assignments[key]=json.loads(value.strip().removesuffix(';'))
assert assignments.keys()==wanted
assert assignments['Library']==json.loads(lib)
assert assignments['Topics']==json.loads(Path('app/src/main/assets/learning/topics.json').read_bytes())
assert assignments['Shortcuts']==json.loads(Path('app/src/main/assets/shortcuts.json').read_bytes())
assert assignments['Atlas']==json.loads(atlas)
icons=assignments['Icons']
android="{http://schemas.android.com/apk/res/android}"
resources={p.stem:p for p in Path('app/src/main/res/drawable').glob('*.xml')
           if p.stem.startswith(('ic_', 'nav_')) and p.stem != 'ic_launcher'}
assert len(resources)==75 and resources.keys()==icons.keys()
for key,resource in resources.items():
 xml=ET.parse(resource).getroot()
 svg=ET.fromstring(icons[key])
 assert [node.get(android+'pathData') for node in xml]==[node.get('d') for node in svg],key
 for source,mask in zip(xml,svg):
  if source.get(android+'strokeColor') is None:
   assert mask.get('stroke')=='none' and mask.get('fill') not in (None,'none'),key
  else:
   assert mask.get('stroke') not in (None,'none') and mask.get('fill')=='none',key
   assert source.get(android+'strokeWidth')==mask.get('stroke-width'),key
print('Matched paths and stroke widths for',len(resources),'vector resources')
standalone=next(web.glob('*.html')).read_bytes()
assert (web/'dist/library.js').read_bytes() in standalone
assert (web/'dist/voice.js').read_bytes() in standalone
assert (web/'dist/app.js').read_bytes() in standalone
assert (web/'dist/clinical.js').read_bytes() in standalone
assert (web/'dist/privacy.txt').read_bytes()==privacy
assert (web/'dist/style.css').read_bytes() in standalone
assert b'__BUILD__' not in (web/'dist/sw.js').read_bytes()
assert b'<script defer src' not in standalone
print('Offline HTML',len(standalone),sha256(standalone).hexdigest())
print('Identical guide content, checksums and packaging verified')
