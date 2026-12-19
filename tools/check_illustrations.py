"""Check optional figures and cases without an application build."""
from pathlib import Path
import json, re, sys
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'web'))
from guide_art import guide_art

data=json.loads((root/'app/src/main/assets/library.json').read_text())
art=guide_art(root/'app/src/main/res/drawable')
reader=(root/'app/src/main/java/com/drshlemko/orthotrauma/LibraryScreen.kt').read_text()
index={'open-fracture':('guide_open',3),'acute-compartment-syndrome':('guide_leg',4),'limb-arterial-injury':('guide_shunt',3)}
index.update({
    'child-supracondylar-fracture': ('guide_elbow',3),
    'distal-radius': ('guide_radius',4),
    'ankle-fracture': ('guide_ankle',4),
    'dislocations': ('guide_shoulder',3),
})
def check(pair):
    assert set(pair)=={'uk','en'} and all(v.strip() for v in pair.values())
    assert re.search('[а-яіїєґ]',pair['uk'],re.I) and not re.search('[а-яіїєґ]',pair['en'],re.I),pair
ids=set()
for a in data['articles']:
    figures=[s['figure'] for s in a['sections'] if 'figure' in s]
    if a['id'] not in index:
        assert not figures and 'case' not in a
        continue
    for section in a['sections']:
        marks=section.get('emphasis',[])
        for mark in marks:check(mark)
        for lang in ('uk','en'):
            end=0
            for mark in marks:
                phrase=mark[lang]
                raw=section['body'][lang]
                assert raw.count(phrase)==1 and raw.index(phrase)>=end
                end=raw.index(phrase)+len(phrase)
    f,=figures
    assert (f['id'],len(f['legend']))==index[a['id']]
    assert f['id'] in art and f['id'] not in ids
    assert '"'+f['id']+'" -> R.drawable.'+f['id'] in reader
    for label in [f['title'],f['alt'],*f['legend'],a['case']['question'],a['case']['answer']]:check(label)
    for lang in ('uk','en'):
        assert len({i[lang] for i in f['legend']})==len(f['legend'])
        assert a['case']['question'][lang].endswith('?')
    ids.add(f['id'])
assert ids==set(art) and len(ids)==len(index)
print('PASS',len(ids),'illustrated bilingual guides with cases,',sum(n for _,n in index.values()),'landmarks')
