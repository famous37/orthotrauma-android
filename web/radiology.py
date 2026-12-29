"""Embed shared case definitions, reference originals and viewer in the existing offline shell."""
import base64
import json
from pathlib import Path

def offline_atlas(folder: Path) -> str:
    normal = json.loads((folder/'normal.json').read_text(encoding='utf-8'))
    encoded = {}
    for entry in normal:
        path = folder/'normal'/entry['file']
        encoded[entry['id']] = 'data:image/jpeg;base64,' + base64.b64encode(path.read_bytes()).decode('ascii')
    records = {'orthoNormal':normal, 'orthoNormalImages':encoded,
               'orthoRadCSS':(folder/'atlas.css').read_text(encoding='utf-8')}
    code = ['globalThis.'+k+'='+json.dumps(v,ensure_ascii=False,separators=(',',':'))+';' for k,v in records.items()]
    return '\n'+'\n'.join(code+[(folder/name).read_text(encoding='utf-8') for name in ['registry.js','atlas.js']])+'\n'
