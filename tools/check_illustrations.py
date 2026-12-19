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
    'polytrauma': ('guide_bleed',4),
    'pelvis': ('guide_binder',3),
    'spine': ('guide_cord',4),
    'crush': ('guide_crush',2),
    'amputation': ('guide_pack',4),
    'fri': ('guide_fri',4),
    'septic-joint': ('guide_recess',4),
    'nsti': ('guide_fascia',4),
    'tibial-rust': ('guide_rust',3),
})
def check(pair):
    assert set(pair)=={'uk','en'} and all(v.strip() for v in pair.values())
    assert re.search('[а-яіїєґ]',pair['uk'],re.I) and not re.search('[а-яіїєґ]',pair['en'],re.I),pair
ids=set()
for a in data['articles']:
    figures=[s['figure'] for s in a['sections'] if 'figure' in s]
    assert a["id"] in index and "case" in a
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

# Check translated numeric tokens, not clinical validity. Keep dose and time
# order in stages 3 and 4 so swapped values cannot silently pass a set comparison.
def numeric_tokens(raw):
    return re.findall(r'(?:[<>≤≥] *)?[0-9]+(?:\.[0-9]+)?%?',raw.replace(',','.'))

strict_ids={'polytrauma','pelvis','spine','crush','amputation','fri','septic-joint','nsti','tibial-rust'}
for a in data['articles']:
    if a['id'] in strict_ids:
        assert len(set(a['keywords'])) == len(a['keywords'])
    for pair in [*[s['body'] for s in a['sections']],*a['case'].values()]:
        uk, en = pair['uk'], pair['en']
        if a['id']=='open-fracture' and pair is a['case']['question']:
            uk = uk.replace('чекати добу','чекати 24 години')
        left, right = numeric_tokens(uk), numeric_tokens(en)
        if a['id']=='distal-radius' and pair is a['case']['question']:
            # The English wording gives the final tilt before the initial tilt.
            assert left == ['48','24','8','2','3'] and right == ['48','8','24','2','3']
        else:
            assert left == right, (a['id'],pair)
    assert a['sections'][0]['emphasis']
print('PASS bilingual numeric tokens, including decimals and thresholds')
calc=(root/'app/src/main/java/com/drshlemko/orthotrauma/ClinicalCalculators.kt').read_text()
assert 'ch(2,"Мозоль із видимою щілиною","Callus with a visible gap")' in calc
assert 'ch(3,"Суцільний кістковий місток","Continuous bridging callus")' in calc

# The media is optional. For each selected study check source, rights, identity,
# translated captions and agreement between the two reader implementations.
import hashlib
from guide_art import study_art
photos=root/'app/src/main/res/drawable-nodpi'
available=study_art(photos)
expected={
    'limb-arterial-injury':'popliteal', 'child-supracondylar-fracture':'elbow',
    'distal-radius':'radius', 'ankle-fracture':'ankle', 'dislocations':'shoulder',
    'polytrauma':'chest', 'pelvis':'pelvis', 'spine':'cervical', 'nsti':'fascia'
}
licences={
    'CC BY-SA 3.0':'licenses/by-sa/3.0/', 'CC BY 3.0':'licenses/by/3.0/',
    'CC BY-SA 4.0':'licenses/by-sa/4.0/', 'CC BY 4.0':'licenses/by/4.0/',
    'CC0 1.0':'publicdomain/zero/1.0/'
}
assert set(available)=={'study_'+s for s in expected.values()}
for a in data['articles']:
    im=a.get('imaging')
    if a['id'] not in expected:
        assert not im
        continue
    ident=im['id']
    assert ident=='study_'+expected[a['id']]
    assert '"'+ident+'" -> R.drawable.'+ident in reader
    raw=(photos/(ident+'.webp')).read_bytes()
    assert raw[:4]==b'RIFF' and raw[8:12]==b'WEBP' and b'EXIF' not in raw and b'XMP ' not in raw
    assert hashlib.sha256(raw).hexdigest()==im['sha256']
    assert im['author'] and im['url']=='https://commons.wikimedia.org/wiki/File:'+im['original'].replace(' ','_')
    assert im['licenseUrl']=='https://creativecommons.org/'+licences[im['license']]
    for key in ['title','technique','findings','impression','changes']:
        check(im[key])
        assert numeric_tokens(im[key]['uk'])==numeric_tokens(im[key]['en'])
print('PASS',len(available),'offline imaging studies with paired reports, hashes and licences')
