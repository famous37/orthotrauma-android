"""Check the bilingual decision graph, both age filters and every reachable branch."""
from collections import Counter
from datetime import date
from pathlib import Path
from urllib.parse import urlsplit
import json
import re

root=Path(__file__).resolve().parents[1]
db=json.loads((root/'app/src/main/assets/atlas.json').read_text())
def bilingual(pair):
    for lang in ('uk','en'):
        value=pair[lang]
        assert isinstance(value,str) and value.strip() and '<script' not in value.lower(),pair
        assert not re.search(r'[А-Яа-яІЄЇҐієїґ]',pair['en']),pair

def ids(rows):
    result=[x['id'] for x in rows]
    assert len(set(result))==len(result) and all(re.fullmatch('[a-z][a-z0-9-]*',k) for k in result),result
    return set(result)

assert db['version']=='1.3.0'
regions=ids(db['regions'])
assert regions=={'shoulder','elbow','wrist','hip','knee','ankle','general'}
for region in db['regions']:
    bilingual(region)
    assert (root/'app/src/main/res/drawable'/(region['icon']+'.xml')).is_file()
systems=ids(db['systems'])
assert {'garden','weber','schatzker','gartland','salter-harris','mason','mayo','allman','delbet'}<=systems
coverage=Counter()
totals=Counter()
for s in db['systems']:
    coverage[s['population'],s['region']]+=1
    assert s['region'] in regions and s['population'] in {'adult','child'}
    date.fromisoformat(s['reviewed'])
    assert s['name'] and s['keywords'] and all(w.strip() for w in s['keywords'])
    for key in ('title','scope','imaging','pitfall','safety'):bilingual(s[key])
    assert len(s['sources'])>=2,s['name']
    for citation in s['sources']:
        url=urlsplit(citation['url'])
        assert url.scheme=='https' and url.hostname and not url.username and citation['label'].strip()
    steps=ids(s['steps'])
    results=ids(s['results'])
    assert steps.isdisjoint(results) and s['steps'][0]['id']=='start'
    edges={}
    for step in s['steps']:
        bilingual(step['question'])
        bilingual(step['hint'])
        opts=step['options']
        assert len(opts)>=2
        for opt in opts:bilingual(opt['label'])
        for lang in ['uk','en']:
            assert len(set(o['label'][lang] for o in opts))==len(opts)
        edges[step['id']]=[opt['to'] for opt in opts]
    for r in s['results']:
        assert r['code'].strip()
        for field in ('why','check','title'):bilingual(r[field])
    seen=set()
    def visit(node,ancestors):
        assert node not in ancestors and len(ancestors)<12,(s['id'],node)
        seen.add(node)
        if node in results:
            totals['paths']+=1
            return
        totals['uncertain_paths']+=1
        for nxt in edges[node]:
            visit(nxt,ancestors+[node])
    visit('start',[])
    assert seen==steps|results,(s['id'],seen^(steps|results))
    totals.update(systems=1,steps=len(steps),results=len(results),sources=len(s['sources']))
for age in ('adult','child'):
    for area in regions-{'general'}:
        assert coverage[age,area],(age,area)
print('Validated adult and child anatomy, Ukrainian and English, all branches',dict(totals))
