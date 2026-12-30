"""Offline checks for the shared site and reader routes. Does not request any URLs."""
import copy
import json
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'web'))
from connections import ROOT, catalogue, validate

index = catalogue()
guides = {a['id'] for a in json.loads((ROOT/'library.json').read_text())['articles']}
items = index['items']
assert len(guides) == 27
assert any(r['urls'].get('uk') == 'https://famous37.github.io/ao-fracture-reader/#p=354&r=3'
           and r['printed'] == '331' and 'open-fracture' in r['guides'] for r in items)


def reject(source, operation):
    check = copy.deepcopy(index)
    row = next(r for r in check['items'] if r['source'] == source)
    operation(row)
    try:
        validate(check, guides)
    except ValueError:
        return
    raise AssertionError(row['id'])


reject('site', lambda r: r.update(guides=r['guides'] + r['guides']))
reject('site', lambda r: r.update(guides=['not-in-app']))
reject('site', lambda r: r.update(id=items[-1]['id']))
reject('site', lambda r: r.update(anchors={'all': 'bad'}))
reject('site', lambda r: r.update(anchors={r['guides'][0]: '#broken'}))
reject('site', lambda r: r['urls'].update(uk=r['urls']['en']))
reject('site', lambda r: r['urls'].update(uk='https://example.org/'))
reject('site', lambda r: r.update(urls=next(i['urls'] for i in items if i['source']=='site' and i['id']!=r['id'])))
reject('pediatric', lambda r: r['urls'].update(en=r['urls']['uk']))
reject('ao', lambda r: r.update(page=0))
reject('ao', lambda r: r.update(page=1077))
reject('ao', lambda r: r['urls'].update(uk=r['urls']['uk'].split('&')[0]))
reject('ao', lambda r: r.update(page=int(r['printed'])))
reject('ao', lambda r: r['urls'].update(en=r['urls']['uk']))
reject('campbell', lambda r: r.update(printed='0'))
reject('campbell', lambda r: r['urls'].update(uk=r['urls']['uk'].replace('#s=', '#p=')))
print('PASS',len(guides),'guides,',len(items),'unique resources,',
      sum(len(r['urls']) for r in items),'destinations,',sum(len(r['guides']) for r in items),
      'associations,',sum(len(r.get('anchors',{})) for r in items),'localised anchors, 16 negative checks')
