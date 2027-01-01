"""Offline checks for local media, attribution, web parity and Android permissions.

Run from any directory with Python, Pillow and Node. Without --web this checks
source files and the SVG conversion. --web takes a local assembled web/ folder.
--merged takes an optional text manifest exported by the Android toolchain.
"""
import argparse
from base64 import b64decode
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET


ROOT = Path(__file__).resolve().parents[1]
MAIN = ROOT / 'app/src/main'
KOTLIN = MAIN / 'java/com/drshlemko/orthotrauma'
RES = MAIN / 'res'
DRAW = RES / 'drawable'
RAD = MAIN / 'assets/radiology'
ANDROID = '{http://schemas.android.com/apk/res/android}'
SVG = '{http://www.w3.org/2000/svg}'
sys.path.insert(0, str(ROOT / 'web'))
from guide_art import guide_art, procedure_art

# These pin the editorial inventory independently of the per-file SHA-256 values
# in both catalogues. Accept changes only after inspecting the affected files.
CREDITS = 'ae4bcdd67356661bbd97ae07ca1dda8c01ac35453ddfe09439552992b119c5dd'
PLATES = 'e70979484a84a8060aac4c3de2ad9d21cd5cf509f5867bd0c585a27765923324'
PERMISSIONS = {'android.permission.INTERNET', 'android.permission.POST_NOTIFICATIONS'}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def unique(pairs):
    obj = {}
    for key, value in pairs:
        require(key not in obj, f'Duplicate JSON key {key}')
        obj[key] = value
    return obj


def digest(items):
    return sha256(json.dumps(sorted(items), sort_keys=True).encode()).hexdigest()


def read(path):
    return path.read_text(encoding='utf-8')


def manifest(path, merged=False):
    doc = ET.parse(path).getroot()
    require(doc.tag == 'manifest', f'Expected text AndroidManifest.xml at {path}')
    expected = PERMISSIONS
    declarations = list(doc.iter('permission'))
    if merged:
        # AndroidX Core adds this app-scoped signature permission on merge.
        package = doc.get('package')
        require(package in {'com.drshlemko.orthotrauma', 'com.drshlemko.orthotrauma.internal'},
                f'Unexpected package in {path}: {package}')
        private = package + '.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION'
        require(len(declarations) == 1 and declarations[0] in doc and len(declarations[0]) == 0 and
                declarations[0].attrib == {ANDROID+'name': private, ANDROID+'protectionLevel': 'signature'},
                f'Review AndroidX signature permission in {path}')
        expected = PERMISSIONS | {private}
    else:
        require(not declarations, f'Review source permission declarations in {path}')
    nodes = [node for node in doc.iter() if node.tag.startswith('uses-permission')]
    names = [node.get(ANDROID+'name') for node in nodes]
    require(len(names) == len(expected) and set(names) == expected,
            f'Review permissions in {path}: {names}')
    for node in nodes:
        require(node in doc and node.tag == 'uses-permission' and len(node) == 0 and
                set(node.attrib) == {ANDROID+'name'},
                f'Review permission qualifiers in {path}: {node.attrib}')
    require(len(doc.findall('application')) == 1, f'Expected one application in {path}')
    app = doc.find('application')
    for field in ['allowBackup', 'fullBackupContent', 'usesCleartextTraffic']:
        require(app.get(ANDROID+field) == 'false', f'{field} in {path}')
    require(app.get(ANDROID+'dataExtractionRules') == '@xml/data_extraction_rules', f'Review backup policy in {path}')
    if merged:
        print('PASS merged manifest, 2 platform permissions, AndroidX signature permission and backup/cleartext flags')
        return
    components = [(e.tag, e.get(ANDROID+'name'), e.get(ANDROID+'exported')) for e in app
                  if e.tag in ('activity', 'activity-alias', 'provider', 'receiver', 'service')]
    require(sorted(components) == [('activity', '.MainActivity', 'true'),
                                   ('receiver', '.DutyAlarmReceiver', 'false'),
                                   ('receiver', '.QuickWidget', 'false')], f'Review components: {components}')
    rules = ET.parse(RES/'xml/data_extraction_rules.xml').getroot()
    for target in ('cloud-backup', 'device-transfer'):
        excluded = {x.get('domain') for x in rules.find(target) if x.tag == 'exclude' and x.get('path') == '.'}
        require(excluded == {'root','database','file','sharedpref','external','device_root','device_file',
                             'device_database','device_sharedpref'}, f'Backup exclusions {target}')
    code = {p: read(p) for p in (ROOT/'app/src').rglob('*') if p.suffix in {'.kt', '.java'} and 'main' in p.parts}
    requests = [p.name for p, source in code.items() for _ in
                re.finditer(r'\b(?:RequestPermission|RequestMultiplePermissions|requestPermissions)\s*\(',source)]
    require(requests == ['DutyAlarmHost.kt'], f'Review permission requests: {requests}')
    required = {
        'DutyAlarmHost.kt': ['Build.VERSION.SDK_INT >= 33', 'launcher.launch(Manifest.permission.POST_NOTIFICATIONS)',
                             'session.backgroundReminders = granted'],
        'DutyAlarmController.kt': ['checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)',
                                   '.setAndAllowWhileIdle(', '.notify('],
        'RadiologyImport.kt': ['Intent.ACTION_OPEN_DOCUMENT', 'Intent.CATEGORY_OPENABLE', 'Intent.EXTRA_LOCAL_ONLY, true'],
        'NoteScreen.kt': ['Intent.ACTION_CREATE_DOCUMENT', 'Intent.CATEGORY_OPENABLE', 'Intent.EXTRA_LOCAL_ONLY, true'],
        'BrowserDownloadPanel.kt': ['Intent.ACTION_CREATE_DOCUMENT', 'Intent.CATEGORY_OPENABLE'],
        'VoiceSearch.kt': ['RecognizerIntent.ACTION_RECOGNIZE_SPEECH', 'RecognizerIntent.EXTRA_PREFER_OFFLINE, true'],
        'ReaderSettings.kt': ['allowFileAccess = false', 'allowContentAccess = false',
                              'blockNetworkLoads = source == ReaderSource.BUNDLED'],
    }
    for filename, patterns in required.items():
        for pattern in patterns:
            require(pattern in code[KOTLIN/filename], f'Review {filename}: {pattern}')
    for path, source in code.items():
        require(not re.search(r'\b(?:onPermissionRequest|takePersistableUriPermission|setExact(?:AndAllowWhileIdle)?)\s*\(',
                              source), f'Review device access in {path.name}')
    print('PASS Android source manifest, 2 permissions, 3 components, backup exclusions, access call sites')


def photos(library, normal):
    from PIL import Image
    studies = [item for guide in library['articles']
               for item in guide.get('studies',[guide.get('imaging')]) if item]
    rows = studies + normal
    require(len(studies) == 55 and len(normal) == 6 and len({r['id'] for r in rows}) == 61,
            'Unexpected media inventory')
    require(len({r['sha256'] for r in rows}) == 61, 'Duplicate raster data')
    require({p.name for p in (RAD/'normal').iterdir()} == {r['file'] for r in normal}, 'Unexpected reference file')
    require({p.name for p in (RES/'drawable-nodpi').iterdir()} ==
            {'brand_tree.png'} | {r['id']+'.webp' for r in studies}, 'Unexpected drawable-nodpi file')
    sizes, assets, credits = {}, {}, []
    for row in rows:
        key = row['id']
        reference = key.startswith('normal_')
        if reference:
            require(row['file'] == key.removeprefix('normal_')+'.jpg', key)
        path = RAD/'normal'/row['file'] if reference else RES/'drawable-nodpi'/(key+'.webp')
        raw = path.read_bytes()
        require(sha256(raw).hexdigest() == row['sha256'], f'Hash mismatch: {key}')
        with Image.open(path) as picture:
            require(picture.format == ('JPEG' if reference else 'WEBP'), f'Format: {key}')
            require(getattr(picture, 'n_frames', 1) == 1, f'Unexpected frames: {key}')
            picture.load()
            require(not picture.getexif() and not {'exif','xmp','XML:com.adobe.xmp','comment','photoshop'} & picture.info.keys(),
                    f'Inspect metadata: {key}')
            if reference:
                require(picture.size == (row['width'],row['height']), f'Reference dimensions: {key}')
            else:
                sizes[key] = list(picture.size)
        url = urlsplit(row['url'])
        require(url.scheme == 'https' and url.netloc in
                {'commons.wikimedia.org','link.springer.com','www.frontiersin.org'}, f'Unexpected origin: {key}')
        if url.netloc != 'commons.wikimedia.org':
            match = re.match(r'^(10\.\d+/\S+) · Fig\. (\d+)\b',row['original'])
            prefix = 'F' if url.netloc == 'www.frontiersin.org' else 'Fig'
            require(match and match[1] in url.path and url.fragment == prefix+match[2], f'DOI/figure: {key}')
        credits.append(tuple(row[k] for k in ('id','sha256','url','author','original','license','licenseUrl','changes')))
        assets[key] = raw
    require(digest(credits) == CREDITS, 'Media or attribution changed. Review affected sources and translations.')
    print('PASS 61 decoded images with hashes and credit records', dict(Counter(r['license'] for r in rows)))
    return assets, sizes


def vector_pair(android, web, key):
    require(len(android) == len(web), f'Path count: {key}')
    names = {'pathData':'d', 'fillColor':'fill', 'strokeColor':'stroke', 'strokeWidth':'stroke-width',
             'strokeLineJoin':'stroke-linejoin', 'strokeLineCap':'stroke-linecap'}
    for left, right in zip(android, web):
        if left.tag == 'group':
            offset = 2 * int(left.get(ANDROID+'pivotX'))
            require(left.get(ANDROID+'scaleX') == '-1' and right.tag == SVG+'g' and
                    right.attrib == {'transform':f'translate({offset} 0) scale(-1 1)'}, f'Reflection: {key}')
            vector_pair(left, right, key)
        else:
            require(left.tag == 'path' and right.tag == SVG+'path', key)
            expected = {names[k.removeprefix(ANDROID)]: ('none' if v == '#00000000' else v)
                        for k,v in left.attrib.items()}
            require(right.attrib == expected, f'Path, paint or stroke mismatch: {key}')


def vectors():
    guides, procedures = guide_art(DRAW), procedure_art(DRAW)
    require(len(guides) == 71 and len(procedures) == 15, 'Unexpected number of diagrams')
    keys = set(guides) | set(procedures)
    paths, inventory = 0, []
    for key in sorted(keys):
        file = DRAW/(key+'.xml')
        left = ET.parse(file).getroot()
        right = ET.fromstring(guides.get(key) or procedures[key])
        w,h = [left.get(ANDROID+v) for v in ('viewportWidth','viewportHeight')]
        dx,dy = [float(left.get(ANDROID+v).removesuffix('dp')) for v in ('width','height')]
        require(dx*int(h) == dy*int(w) and right.get('viewBox') == f'0 0 {w} {h}', f'Aspect ratio: {key}')
        vector_pair(left, right, key)
        inventory.append((key, sha256(file.read_bytes()).hexdigest()))
        paths += len(list(left.iter('path')))
    require(digest(inventory) == PLATES, 'Review changed vector geometry or colours')
    sources = read(KOTLIN/'Anatomy.kt') + read(KOTLIN/'Tourniquet.kt')
    pairs = re.findall(r'R\.drawable\.((?:block|tq)_\w+),\s*t\("([^"]+)",\s*"([^"]+)"\)', sources)
    require(len(pairs) == 15 and {p[0] for p in pairs} == procedures.keys(), 'Procedure image binding')
    for key,uk,en in pairs:
        require(re.search('[а-яіїєґ]',uk,re.I) and re.search('[a-z]',en,re.I), f'Procedure caption: {key}')
    print(f'PASS 71 guide and 15 procedure diagrams, {paths} vector paths, proportions and reflected groups')
    return guides, procedures, pairs


def check_web(folder, library, normal, assets, sizes, guides, procedures, captions):
    html, = folder.glob('OrthoTrauma-*-offline.html')
    standalone = read(html)
    js = read(folder/'dist/library.js')
    compiled = read(folder/'dist/clinical.js')
    for bundle in (compiled,js):
        escaped = re.sub(r'</script',lambda _: '<'+chr(92)+'/script',bundle,flags=re.I)
        require(bundle and standalone.count(escaped) == 1, 'Web bundle mismatch: '+html.name)
    # Read generated strings, without executing scripts from the supplied folder.
    compiled = re.sub(r'\\u([0-9a-fA-F]{4})', lambda m: chr(int(m[1],16)), compiled)
    for key,uk,en in captions:
        require(all(s in compiled for s in (key,uk,en)), f'Stale procedure label: {key}')

    def data(name):
        prefix = 'globalThis.ortho'+name+'='
        require(js.count(prefix) == 1, f'Check assignment {name}')
        start = js.index(prefix)+len(prefix)
        obj,end = json.JSONDecoder(object_pairs_hook=unique).raw_decode(js,start)
        require(js[end] == ';', f'Unexpected assignment {name}')
        return obj

    for name, native in [('Library',library),('Normal',normal),('Figures',guides),('Procedures',procedures),
                         ('StudySizes',sizes)]:
        require(data(name) == native, f'Web parity: {name}')
    for name, prefix, mime in [('NormalImages','normal_','jpeg'), ('Studies','study_','webp')]:
        images = data(name)
        require(set(images) == {key for key in assets if key.startswith(prefix)}, f'Web inventory: {name}')
        for key, value in images.items():
            header, body = value.split(',',1)
            require(header == 'data:image/'+mime+';base64' and b64decode(body,validate=True) == assets[key],
                    f'Web image mismatch: {key}')
    print('PASS both web documents, 61 identical raster assets, 86 SVGs, study dimensions and captions')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--web', type=Path, help='Web folder containing dist/ and one portable HTML file')
    parser.add_argument('--merged', type=Path, help='Optional plain text merged AndroidManifest.xml')
    args = parser.parse_args()
    require(__debug__, 'Run without -O. Other validation modules rely on Python assertions.')
    require(list((ROOT/'app/src').rglob('AndroidManifest.xml')) == [MAIN/'AndroidManifest.xml'],
            'Review additional Android manifests')
    manifest(MAIN/'AndroidManifest.xml')
    if args.merged:
        manifest(args.merged, merged=True)
    else:
        print('NOT CHECKED merged manifest. Supply --merged after Android assembly.')
    # Existing checks cover translated labels, markers, case order, source links and licence URLs.
    subprocess.run([sys.executable,'-B',str(ROOT/'tools/check_illustrations.py')], cwd=ROOT, check=True)
    subprocess.run(['node',str(ROOT/'tools/check_radiology.cjs')], cwd=ROOT, check=True)
    library = json.loads(read(MAIN/'assets/library.json'), object_pairs_hook=unique)
    normal = json.loads(read(RAD/'normal.json'), object_pairs_hook=unique)
    assets,sizes = photos(library,normal)
    guides,procedures,captions = vectors()
    if args.web:
        check_web(args.web,library,normal,assets,sizes,guides,procedures,captions)
    else:
        print('NOT CHECKED packaged web files. Supply --web to verify both exports.')


if __name__ == '__main__':
    main()
