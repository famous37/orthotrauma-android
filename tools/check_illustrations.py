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
index.update({
    'femoral-neck': ('guide_hip_neck', 4),
    'trochanteric-fracture': ('guide_hip_troch', 4),
    'clavicle-shaft': ('guide_clavicle', 4),
    'scaphoid-fracture': ('guide_scaphoid', 4),
    'olecranon': ('guide_olecranon', 4),
    'patella-transverse': ('guide_patella_loop', 4),
    'distal-humeral-shaft': ('guide_humerus_radial', 4),
    'proximal-humerus': ('guide_humerus_calcar', 4),
    'lateral-tibial-plateau': ('guide_plateau_raft', 4),
    'calcaneus': ('guide_calcaneus_sinus', 4),
    'bennett': ('guide_bennett_wires', 4),
})
series={
    'femoral-neck': ['study_neck_ap', 'study_neck_ct', 'study_neck_fix'],
    'trochanteric-fracture': ['study_troch_ap', 'study_troch_body', 'study_troch_ct'],
    'clavicle-shaft': ['study_clav_left', 'study_clav_plate', 'study_clav_fixed'],
    'scaphoid-fracture': ['study_scaph_ap', 'study_scaph_late', 'study_scaph_arrow'],
}
photo_procedures={
    'olecranon': ['study_ole_fracture', 'study_ole_plate', 'study_ole_position', 'study_ole_wire', 'study_ole_follow'],
    'calcaneus': ['study_calc_in', 'study_calc_lift', 'study_calc_lag', 'study_calc_plate', 'study_calc_out'],
    'bennett': ['study_ben_base', 'study_ben_step', 'study_ben_pins', 'study_ben_check'],
    'patella-transverse': ['study_pat_step', 'study_pat_reduce', 'study_pat_bend', 'study_pat_loop', 'study_pat_fix'],
    'distal-humeral-shaft': ['study_shaft_in', 'study_shaft_map', 'study_shaft_nerve', 'study_shaft_out'],
    'proximal-humerus': ['study_ph_ct', 'study_ph_tag', 'study_ph_med', 'study_ph_lat', 'study_ph_fix', 'study_ph_avn'],
    'lateral-tibial-plateau': ['study_plat_ct', 'study_plat_map', 'study_plat_view', 'study_plat_men', 'study_plat_fix'],
}
series.update(photo_procedures)
procedures={
    'acute-compartment-syndrome': [('release',4),('leg_lateral',4),('leg_deep',4),('leg_audit',4),('leg_cover',3)],
    'child-supracondylar-fracture': [('elbow_pull',4),('elbow_flex',4),('elbow_axis',4),('pins',4),('elbow_flow',3)],
    'distal-radius': [('henry',4),('radius_tilt',4),('radius_plate',4),('radius_tangent',4),('radius_druj',4)],
    'tibial-rust': [('entry',4),('nail_wire',4),('nail_ream',4),('nail_lock',4),('nail_gap',4)],
    'ankle-fracture': [('pm_map',4),('posterior',4),('pm_joint',4),('pm_plate',4),('pm_fibula',4),('pm_test',4)],
    'septic-joint': [('knee_sample',4),('portals',4),('knee_gutters',4),('knee_notch',4),('knee_shaver',4),('knee_back',4)],
    'dislocations': [('rh_lock',4),('pectoral',4),('rh_tubercle',4),('rh_free',4),('rh_transfer',4),('rh_fix',4)],
    'spine': [('ac_gap',4),('neck',4),('ac_level',4),('ac_disc',4),('ac_cage',4),('ac_plate',4)]
}
def check(pair):
    assert set(pair)=={'uk','en'} and all(v.strip() for v in pair.values())
    assert re.search('[а-яіїєґ]',pair['uk'],re.I) and not re.search('[а-яіїєґ]',pair['en'],re.I),pair
ids=set()
for a in data['articles']:
    figures=[s['figure'] for s in a['sections'] if 'figure' in s]
    assert (a["id"] in index or a["id"] in series) and "case" in a
    for section in a['sections']:
        marks=section.get('emphasis',[])
        for mark in marks:check(mark)
        for lang in ('uk','en'):
            end=0
            for mark in marks:
                phrase=mark[lang]
                raw=section['body'][lang]
                assert raw.count(phrase)==1 and raw.index(phrase)>=end,(a["id"],phrase)
                end=raw.index(phrase)+len(phrase)
    expected=[index[a['id']]]
    steps=[s for s in a['sections'] if 'step' in s]
    if a['id'] in procedures or a['id'] in photo_procedures:
        if a['id'] in procedures:
            expected.extend(('guide_'+base,n) for base,n in procedures[a['id']])
            count=len(procedures[a['id']])
        else:
            count=8
            positions=[im['afterStep'] for im in a['studies']]
            assert positions==sorted(positions) and all(i in range(1,count+1) for i in positions)
            assert all(im.get('kind') in (None,'operative') for im in a['studies'])
            assert any(im.get('kind')=='operative' for im in a['studies'])
        assert [s['step'] for s in steps]==list(range(1,count+1))
        start=a['sections'].index(steps[0])
        assert steps==a['sections'][start:start+count] and a['sections'][start+count]['target']=='rehab'
        assert steps[0]['target']=='operative'
        for i,s in enumerate(steps,1):
            assert s['emphasis']
            if a['id'] in procedures:assert s['figure']['id']==expected[i][0]
            assert all(t.startswith(f'{i}/{count} · ') for t in s['title'].values())
    else:
        assert not steps
    assert [(f['id'],len(f['legend'])) for f in figures]==expected
    assert [s['target'] for s in a['sections'] if 'target' in s]==['operative','rehab']
    assert len(next(s for s in a['sections'] if s.get('target')=='rehab')['emphasis'])==3
    assert len({s['url'].lower() for s in a['sources']})==len(a['sources'])
    for f in figures:
        assert f['id'] in art and f['id'] not in ids
        points=f['markers']
        assert len(points)==len(f['legend'])==len({tuple(xy) for xy in points})
        assert all(len(xy)==2 and all(0<x<1 for x in xy) for xy in points),f['id']
        assert '"'+f['id']+'" -> R.drawable.'+f['id'] in reader
        for label in [f['title'],f['alt'],*f['legend']]:check(label)
        for lang in ('uk','en'):
            assert len({i[lang] for i in f['legend']})==len(f['legend'])
        ids.add(f['id'])
    for label in a['case'].values():check(label)
    assert all(q.endswith('?') for q in a['case']['question'].values())
assert ids==set(art) and len(ids)==len(index)+sum(map(len,procedures.values()))
assert {a['id'] for a in data['articles']}==set(index) and set(series)<=set(index)
print('PASS',len(index),'guides,',len(ids),'figures,',sum(len(s['figure']['legend']) for a in data['articles'] for s in a['sections'] if 'figure' in s),'landmarks')

# Check translated numeric tokens, not clinical validity. Keep dose and time
# order in stages 3 and 4 so swapped values cannot silently pass a set comparison.
def numeric_tokens(raw):
    return re.findall(r'(?:[<>≤≥] *)?[0-9]+(?:\.[0-9]+)?%?',raw.replace(',','.'))

strict_ids={'polytrauma','pelvis','spine','crush','amputation','fri','septic-joint','nsti','tibial-rust'}
for a in data['articles']:
    if a['id'] in strict_ids or a['id'] in series:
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
seen_studies=set()
for a in data['articles']:
    key=a['id']
    if key in series:
        assert 'imaging' not in a
        items=a['studies']
        assert [im['id'] for im in items]==series[key]
    else:
        assert 'studies' not in a
        items=[a['imaging']] if key in expected else []
        assert ('imaging' in a)==bool(items)
        if items:
            assert items[0]['id']=='study_'+expected[key]
    for im in items:
        ident=im['id']
        assert ident not in seen_studies and ident in available
        seen_studies.add(ident)
        assert '"'+ident+'" -> R.drawable.'+ident in reader
        raw=(photos/(ident+'.webp')).read_bytes()
        assert raw[:4]==b'RIFF' and raw[8:12]==b'WEBP' and b'EXIF' not in raw and b'XMP ' not in raw
        assert hashlib.sha256(raw).hexdigest()==im['sha256']
        assert im['author']
        if a['id'] in photo_procedures:
            paper,anchor=im['url'].split('#')
            assert paper in {ref['url'] for ref in a['sources']}
            assert re.fullmatch(r'F(?:ig)?[1-9][0-9]*',anchor)
            assert im['license']=='CC BY 4.0' and im['original'].split(' · ')[0] in paper
        else:
            assert im['url']=='https://commons.wikimedia.org/wiki/File:'+im['original'].replace(' ','_')
        assert im['licenseUrl']=='https://creativecommons.org/'+licences[im['license']]
        for key in ['title','technique','findings','impression','changes']:
            check(im[key])
            assert numeric_tokens(im[key]['uk'])==numeric_tokens(im[key]['en'])
assert seen_studies==set(available)
print('PASS',len(available),'offline imaging studies with paired reports, hashes and licences')
