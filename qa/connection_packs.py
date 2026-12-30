"""Check the complete pack set and prove release-time failures are caught."""
import json
from pathlib import Path
import shutil
import sys
from tempfile import TemporaryDirectory

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'web'))
from dictionaries import ROOT, dictionaries

index = dictionaries()
terms = [term for raw in index['payloads'].values() for term in json.loads(raw)['terms']]
assert len(terms) == 165
assert sum(len(t['aka']) for t in terms) == 361
assert sum(len(t['guides']) for t in terms) == 197


def rejected(root, write=False):
    try:
        dictionaries(root, write)
    except ValueError:
        return
    raise AssertionError('Invalid dictionary accepted')


with TemporaryDirectory() as fixture:
    root = Path(fixture)
    shutil.copyfile(ROOT / 'library.json', root / 'library.json')
    folder = root / 'connections'
    shutil.copytree(ROOT / 'connections', folder)
    path = folder / 'packs/upper.json'
    manifest = folder / 'manifest.json'
    base = manifest.read_bytes()
    assert dictionaries(root, write=True) == index and manifest.read_bytes() == base
    for operation in [
        lambda t: t.update(uk=''),
        lambda t: t.update(en='https://example.org/'),
        lambda t: t.update(uk='<b>слово</b>'),
        lambda t: t.update(aka=[]),
        lambda t: t.update(aka=[t['en']]),
        lambda t: t.update(guides=['unknown']),
        lambda t: t.update(guides=t['guides'] * 2),
        lambda t: t.update(url='https://example.org/')
    ]:
        data = json.loads(index['payloads']['upper'])
        data.update(version=2)
        operation(data['terms'][0])
        path.write_text(json.dumps(data))
        rejected(root, write=True)
        assert manifest.read_bytes() == base
    data = json.loads(index['payloads']['upper'])
    data['terms'][0]['aka'].append('new search word')
    path.write_text(json.dumps(data))
    rejected(root)
    rejected(root, write=True)
    data.update(version=2)
    path.write_text(json.dumps(data))
    rejected(root)
    new = dictionaries(root, write=True)
    assert new == dictionaries(root) and new != index
    path.write_text(index['payloads']['upper'])
    rejected(root, write=True)
    path.unlink()
    rejected(root)

print('PASS 165 terms, 361 keywords, 197 associations, invalid data, version and manifest checks')
