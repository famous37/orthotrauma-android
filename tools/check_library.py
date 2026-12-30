"""Validate the bilingual Android asset used to generate the browser library."""
from datetime import date
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root / 'web'))
from connections import catalogue
from dictionaries import dictionaries

lib = json.loads((root / 'app/src/main/assets/library.json').read_text(encoding='utf-8'))
src = (root / 'app/src/main/java/com/drshlemko/orthotrauma/ClinicalCalculators.kt').read_text()
groups = src.split('private val groups=listOf(', 1)[1].split('private fun catalogForUi', 1)[0]
ids = [item for group in re.findall(r'listOf\((.*?)\)', groups) for item in re.findall(r'"([^"]+)"', group)]
assert len(ids) == len(set(ids)) == 35 and set(ids) == set(lib['tools']), ids
assert all(isinstance(items, list) and items and all(map(str.strip, items)) for items in lib['tools'].values())

def bilingual(pair):
    assert set(pair) == {'uk', 'en'}
    assert all(isinstance(item, str) and item.strip() and '<script' not in item.lower() for item in pair.values())
    assert re.search('[А-Яа-яІіЄєҐґЇї]', pair['uk']) and re.search('[A-Za-z]', pair['en']), pair

def clinical_numbers(text):
    return re.findall(r'(?:[<>≤≥] *)?[0-9]+(?:\.[0-9]+)?%?', text.replace(',', '.'))

branches = set()
seen = set()
for item in lib['articles']:
    ident = item['id']
    assert re.fullmatch('[a-z][a-z0-9-]+', ident) and ident not in seen
    assert ident not in ids, "Article and tool IDs must be distinct for favourites"
    seen.add(ident)
    bilingual(item['title'])
    date.fromisoformat(item['reviewed'])
    assert item['keywords'] and all(map(str.strip, item['keywords']))
    assert len(item['sections']) >= 3
    for section in item['sections']:
        bilingual(section['title'])
        bilingual(section['body'])
    assert len(item['pivot']) == 2, ident
    for pivot in item['pivot']:
        for label in ('trigger','action'):
            pair = pivot[label]
            bilingual(pair)
            assert clinical_numbers(pair['uk']) == clinical_numbers(pair['en']), (ident, pair)
            assert not re.search('[а-яіїєґ]', pair['en'], re.I), pair
        assert pivot['trigger']['en'] not in branches, ident
        branches.add(pivot['trigger']['en'])
        assert 0 <= pivot['section'] < len(item['sections']), ident
        refs = pivot['evidence']
        assert refs and len(set(refs)) == len(refs)
        assert all(isinstance(n, int) and 0 <= n < len(item['sources']) for n in refs), ident
    assert len(item['onCall']) == 4, ident
    for point in item['onCall']:
        bilingual({lang: point[lang] for lang in ('uk','en')})
        assert all(0 < len(point[lang]) <= 200 for lang in ('uk','en')), (ident,point)
        assert clinical_numbers(point['uk']) == clinical_numbers(point['en']), (ident,point)
        assert 0 <= point['section'] < len(item['sections']), (ident,point)
        assert 0 <= point['source'] < len(item['sources']), (ident,point)
    assert item['sources']
    for source in item['sources']:
        url = urlsplit(source['url'])
        assert url.scheme == 'https' and url.hostname and not url.username and source['label'].strip()
assert len(seen) == 27 and len(branches) == 54
print('Validated 54 bilingual clinical decisions, numerical thresholds, targets and reference indices')
duty = lib['duty']
assert len(set(duty['articles'])) == len(duty['articles']) == 12
assert set(duty['articles']).issubset(seen)
assert set(duty['tools']) == {'shock','api','abi','delta','rts','gcs'}
assert set(duty['tools']).issubset(ids)
bilingual(duty['caution'])
nv = duty['nv']
bilingual(nv['note'])
for source in nv['sources']:
    assert source['url'].startswith('https://') and source['label']
def keys(rows):
    keys = {row['id'] for row in rows}
    assert len(keys)==len(rows) and all(keys)
    for row in rows:
        assert all(row[lang].strip() for lang in ('uk','en'))
    return keys
assert keys(nv['sides']) == {'left','right'}
assert keys(nv['regions']) == {'upper','lower'}
assert keys(nv['stages']) == {'initial','post-reduction','post-splint','repeat','post-op'}
for region in nv['regions']:
    assert len(keys(region['fields'])) >= 16
    assert all(f['type'] in nv['options'] for f in region['fields'])
for choices in nv['options'].values():
    assert 'nt' in keys(choices)
assert {f'm{i}' for i in range(6)} <= keys(nv['options']['motor'])
assert (root/'PRIVACY_POLICY.md').read_bytes()==(root/'app/src/main/assets/privacy_policy.md').read_bytes()
print('On call validated 12 unique pathways, 6 quick tools, 2 regions, 5 stages, bilateral structured findings')
print('Validated', len(seen), 'bilingual guides,', sum(len(x['sections']) for x in lib['articles']), 'sections,', len(ids), 'tools')

# Both native and browser exports must see exactly the same validated assets.
online = catalogue()
offline = dictionaries()
print('Validated', len(online['items']), 'online references and',
      sum(pack['count'] for pack in offline['packs']), 'offline terms')

# Every additional search phrase must resolve to an existing guide or calculator.
aliases = json.loads((root / 'app/src/main/assets/search_terms.json').read_bytes())
assert aliases['schema'] == 1
expected_keys = set(ids) | {'article:' + item['id'] for item in lib['articles']}
rows = aliases['entries']
assert len(expected_keys) == len(rows) and {row['key'] for row in rows} == expected_keys
for row in rows:
    phrases = row['aliases']
    assert phrases and len(phrases) == len(set(phrases))
    assert all(s and s == s.strip() and len(s) <= 128 and '<' not in s and '://' not in s for s in phrases)
print('Validated', sum(len(row['aliases']) for row in rows), 'search phrases for', len(rows), 'resources')

# Questions are a small overlay on the existing offline articles. Detect stale
# question/answer pairs before either platform consumes an edited library.
topics = json.loads((root/'app/src/main/assets/learning/topics.json').read_text(encoding='utf-8'))
articles = {a['id']: a for a in lib['articles']}
kinds = {'fixation', 'anatomy', 'pitfall'}
assert isinstance(topics, list) and {x['kind'] for x in topics} == kinds
assert len(set(x['id'] for x in topics)) == len(topics)
for lang in ('uk', 'en'):
    assert len({x['prompt'][lang].casefold() for x in topics}) == len(topics)
for topic in topics:
    ident = topic['id']
    assert set(topic) == {'kind', 'guide', 'section', 'id', 'prompt', 'anchor'}, ident
    assert re.fullmatch('[a-z][a-z0-9-]{1,79}', ident), ident
    guide = articles[topic['guide']]
    n = topic['section']
    assert type(n) is int and 0 <= n < len(guide['sections']), ident
    section = guide['sections'][n]
    assert topic['anchor'] == section['title']['en'], (ident, 'check the section after editing its guide')
    assert set(topic['prompt']) == {'uk', 'en'}, ident
    for lang in ('uk', 'en'):
        prompt = topic['prompt'][lang]
        assert prompt == prompt.strip() and prompt.endswith('?') and len(prompt) <= 350, ident
        assert not re.search(r'https?://|[<>\x00-\x1f]', prompt), ident
        assert bool(re.search('[А-Яа-яІіЇїЄєҐґ]', prompt)) == (lang == 'uk'), ident
        assert section['body'][lang].strip(), ident
    refs = section.get('evidence', [])
    assert all(type(i) is int and 0 <= i < len(guide['sources']) for i in refs), ident
    assert guide['sources'], ident
for article in articles.values():
    assert len(set(p['section'] for p in article['pivot'])) == len(article['pivot']), article['id']
print('Validated', len(topics), 'bilingual recall questions and their article sections')
