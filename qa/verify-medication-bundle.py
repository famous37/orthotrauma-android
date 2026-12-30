"""Check an exported HTML file against the current checkout, without a browser or network."""
from base64 import b64encode
from PIL import Image
from hashlib import sha256
from pathlib import Path
from sys import argv, path
import json
import re

root = Path(__file__).resolve().parents[1]
assets = root / 'app/src/main/assets'
res = root / 'app/src/main/res'
web = root / 'web'
path.insert(0, str(web))
from dictionaries import dictionaries
from guide_art import guide_art, study_art, ui_icons, procedure_art

target = Path(argv[1]) if len(argv) > 1 else web / 'OrthoTrauma-1.3.0-offline.html'
raw = target.read_bytes()
html = raw.decode('utf-8')
assert not re.search(r'<script\s+[^>]*?src=|<link\s+[^>]*?rel="stylesheet"', html, re.I)
index = (web / 'site/index.html').read_text(encoding='utf-8')
inline = re.findall(r'<script>.*?</script>', index, flags=re.S)
assert all(script in html for script in inline)
assert html.count('<script>') == len(inline) + 4
assert b64encode((res / 'drawable-nodpi/brand_tree.png').read_bytes()).decode() in html

def unpack(name):
    marker = 'globalThis.ortho' + name + '='
    start = html.index(marker) + len(marker)
    return json.JSONDecoder().raw_decode(html, start)[0]

def matched(source):
    text = source.read_text(encoding='utf-8')
    escaped = re.sub(r'</script', lambda _: '<' + chr(92) + '/script', text, flags=re.I)
    assert html.count(escaped) == 1, f'Missing, modified or duplicate asset {source.name}'
    return html.index(escaped)

assert unpack('Dictionaries') == dictionaries()
assert unpack('SearchTerms') == json.loads((assets/'search_terms.json').read_text(encoding='utf-8'))
assert unpack('Reviews') == json.loads((assets/'review.json').read_text(encoding='utf-8'))
assert unpack('Changes') == json.loads((assets/'changes.json').read_text(encoding='utf-8'))
matched(web / 'search_assist.js')
assert unpack('Topics') == json.loads((assets/'learning/topics.json').read_text(encoding='utf-8'))
assert matched(assets/'learning/model.js') < matched(assets/'learning/view.js')
matched(assets/'learning/style.css')
assert unpack('Connections') == json.loads((assets/'connections/catalog.json').read_text(encoding='utf-8'))
for name in ['Library', 'Shortcuts', 'Atlas']:
    obj = json.loads((assets / (name.lower() + '.json')).read_text(encoding='utf-8'))
    assert unpack(name) == obj, name

for name, expected in [('Icons', ui_icons(res / 'drawable')), ('Figures', guide_art(res / 'drawable')),
                       ('Procedures', procedure_art(res / 'drawable')),
                       ('Studies', study_art(res / 'drawable-nodpi'))]:
    assert unpack(name) == expected, name
    print(name, len(expected))

sizes = {}
for study in (res / 'drawable-nodpi').glob('study_*.webp'):
    with Image.open(study) as image:
        sizes[study.stem] = list(image.size)
assert len(sizes) == 55 and unpack('StudySizes') == sizes
print('PASS image dimensions for', len(sizes), 'studies')

ordered = [matched(assets / 'meds' / f) for f in ['catalog.js', 'math.js', 'tools.js', 'review.js', 'case.js', 'reader.js']]
ordered.extend(matched(assets / 'notes' / f) for f in ['templates.js', 'docx.js', 'font.js', 'pdf.js', 'notes.js'])
matched(assets / 'notes/notes.css')
ordered.append(matched(web / 'site/voice.js'))
ordered.append(matched(web / 'site/app.js'))
assert ordered == sorted(ordered)
matched(assets / 'meds/rx.css')
matched(web / 'site/style.css')
print('PASS offline reader, content, scripts, styles, brand and images')
print(target.name, len(raw), sha256(raw).hexdigest())

# An optional second document must match byte for byte except for the
# enumeration order of two flat dictionaries built from the filesystem.
# Leave all script text, clinical data, labels and paths untouched.
if len(argv) == 3:
    def comparable(document):
        for name in ('Icons', 'StudySizes'):
            prefix = b'globalThis.ortho' + name.encode() + b'='
            assert document.count(prefix) == 1
            head, rest = document.split(prefix)
            payload, tail = rest.split(b';\n', 1)
            obj = json.loads(payload)
            assert isinstance(obj, dict)
            # Reject duplicate keys, whitespace differences or new encodings.
            def encoded(sort):
                return json.dumps(obj, ensure_ascii=False, separators=(',', ':'), sort_keys=sort).encode()
            assert encoded(False) == payload
            document = head + prefix + encoded(True) + b';\n' + tail
        return document

    other = Path(argv[2]).read_bytes()
    assert comparable(raw) == comparable(other), 'Different offline builds'
    print('PASS matching HTML after ordering icon keys and study dimensions')
