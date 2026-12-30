"""Verify the local term packs. Only --write-manifest can change the index."""
import argparse
import hashlib
import json
import re

from connections import ROOT, require


TITLES = {
    'trauma': ('Травма й невідкладні стани', 'Trauma and emergencies'),
    'upper': ('Верхня кінцівка', 'Upper limb'),
    'lower': ('Нижня кінцівка', 'Lower limb'),
}


def build_index(assets=ROOT):
    folder = assets / 'connections/packs'
    guides = {entry['id'] for entry in json.loads((assets / 'library.json').read_bytes())['articles']}
    covered, seen, rows, texts = set(), set(), [], {}
    require({p.stem for p in folder.glob('*.json')} == TITLES.keys(), 'Expected three packs')
    for key, (uk, en) in TITLES.items():
        raw = (folder / (key + '.json')).read_bytes()
        require(0 < len(raw) <= 1048576, 'Size ' + key)
        texts[key] = raw.decode('utf8')
        data = json.loads(texts[key])
        require(set(data) == {'id', 'version', 'schema', 'terms'} and data['id'] == key, 'Pack ' + key)
        require(type(data['schema']) is int and data['schema'] == 1, 'Schema ' + key)
        version, terms = data['version'], data['terms']
        require(type(version) is int and 0 < version <= 2147483647, 'Version ' + key)
        require(type(terms) is list and 0 < len(terms) <= 2000, 'Terms ' + key)
        for term in terms:
            require(set(term) == {'uk', 'en', 'aka', 'guides'}, 'Unknown field ' + key)
            ids, aliases = term['guides'], term['aka']
            require(type(ids) is list and ids and len(set(ids)) == len(ids) and set(ids) <= guides, 'Guide ' + key)
            require(type(aliases) is list and aliases, 'Missing search words ' + key)
            covered.update(ids)
            for name in (term['uk'], term['en'], *aliases):
                require(isinstance(name, str) and name == name.strip() and
                        re.fullmatch(r"[\w ’ʼ'.,()–-]{1,160}", name) and
                        not re.search(r'[a-zA-Z]\.[a-zA-Z]{2,}', name), 'Invalid text ' + key)
                folded = re.sub(r"[^\w]+", ' ', name.lower().replace('ґ', 'г').replace('’', '')).strip()
                require(folded and folded not in seen, 'Repeated or empty text ' + name)
                seen.add(folded)
        rows.append(dict(id=key, uk=uk, en=en, version=version, count=len(terms),
                         bytes=len(raw), sha256=hashlib.sha256(raw).hexdigest()))
    require(covered == guides, 'Incomplete coverage')
    return {'schema': 1, 'packs': rows}, texts


def dictionaries(assets=ROOT, write=False):
    manifest = assets / 'connections/manifest.json'
    index, texts = build_index(assets)
    if write:
        if manifest.exists():
            saved = {p['id']: p for p in json.loads(manifest.read_bytes())['packs']}
            for row in index['packs']:
                old = saved.get(row['id'])
                if old:
                    require(row['version'] > old['version'] or
                            (row['version'] == old['version'] and row['sha256'] == old['sha256']),
                            'Bump the version of ' + row['id'] + ' before replacing its contents')
        manifest.write_bytes((json.dumps(index, indent=2, ensure_ascii=False) + '\n').encode('utf8'))
    recorded = json.loads(manifest.read_bytes())
    require(json.dumps(index, sort_keys=True) == json.dumps(recorded, sort_keys=True),
            'Stale pack manifest or damaged files')
    return {**index, 'payloads': texts}


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--write-manifest', action='store_true')
    packs = dictionaries(write=cli.parse_args().write_manifest)['packs']
    print(len(packs), 'dictionaries,', sum(p['count'] for p in packs), 'terms,',
          sum(p['bytes'] for p in packs), 'bytes')
