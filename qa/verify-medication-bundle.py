"""Check an exported HTML file against the current checkout, without a browser or network."""
from base64 import b64encode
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
from guide_art import guide_art, study_art, ui_icons, procedure_art

target = Path(argv[1]) if len(argv) > 1 else web / 'OrthoTrauma-1.3.0-offline.html'
raw = target.read_bytes()
html = raw.decode('utf-8')
assert not re.search(r'<script\s+[^>]*?src=|<link\s+[^>]*?rel="stylesheet"', html, re.I)
index = (web / 'site/index.html').read_text(encoding='utf-8')
inline = re.findall(r'<script>.*?</script>', index, flags=re.S)
assert all(script in html for script in inline)
assert html.count('<script>') == len(inline) + 3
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

for name in ['Library', 'Shortcuts', 'Atlas']:
    obj = json.loads((assets / (name.lower() + '.json')).read_text(encoding='utf-8'))
    assert unpack(name) == obj, name

for name, expected in [('Icons', ui_icons(res / 'drawable')), ('Figures', guide_art(res / 'drawable')),
                       ('Procedures', procedure_art(res / 'drawable')),
                       ('Studies', study_art(res / 'drawable-nodpi'))]:
    assert unpack(name) == expected, name
    print(name, len(expected))

ordered = [matched(assets / 'meds' / f) for f in ['catalog.js', 'math.js', 'tools.js', 'reader.js']]
ordered.append(matched(web / 'site/app.js'))
assert ordered == sorted(ordered)
matched(assets / 'meds/rx.css')
matched(web / 'site/style.css')
print('PASS offline reader, content, scripts, styles, brand and images')
print(target.name, len(raw), sha256(raw).hexdigest())
