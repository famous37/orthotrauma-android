"""CHROMIUM=/path/to/chromium python qa/dictionaries_web.py web/dist/index.html web/OrthoTrauma-1.4.0-offline.html

Run the shipped web UI offline. Verify local glossary lookups against the
shared Android assets and exercise failure paths in fresh browser storage.
"""
from hashlib import sha256
import json
import os
from pathlib import Path
import sys

from playwright.sync_api import expect, sync_playwright


PACKS = Path(__file__).resolve().parents[1] / 'app/src/main/assets/connections/packs'
IDS = ('upper', 'lower', 'trauma')
RAW = {key: (PACKS / (key + '.json')).read_bytes() for key in IDS}
DATA = {key: json.loads(raw) for key, raw in RAW.items()}
STAMPS = {key: str(DATA[key]['version']) + ':' + sha256(raw).hexdigest() for key, raw in RAW.items()}
TERMS = [item for pack in DATA.values() for item in pack['terms']]
WRIST = next(t for t in TERMS if 'DRUJ' in t['aka'])


def exercise(browser, path):
    page = browser.new_page(locale='uk-UA', viewport={'width': 320, 'height': 812},
                            is_mobile=True, has_touch=True, offline=True, service_workers='block')
    page.set_default_timeout(6000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.add_init_script("localStorage.setItem('ortho.font', '130')")
    page.goto(path.resolve().as_uri() + '#connections')
    q = page.locator
    dictionaries = q('[data-source-filter=terms]')
    manager = q('details.cx-manager')
    terms = q('details.cx-term')
    search = q('main input[type=search]')

    def fit():
        assert page.evaluate("""() => document.documentElement.scrollWidth <= innerWidth + 1 &&
            [...document.querySelectorAll('.cx-manager button, .cx-term summary')].every(b =>
              !b.offsetWidth || (b.scrollWidth <= b.clientWidth + 1 &&
                b.getBoundingClientRect().right <= innerWidth + 1 && b.getBoundingClientRect().left >= -1))""")

    def stamp(key='upper'):
        return page.evaluate("k => JSON.parse(localStorage.getItem('ortho.dictionary.' + k))", key)

    def action(name, key='upper'):
        if not manager.evaluate('el => el.open'):
            manager.locator('summary').first.click()
        manager.locator(f'[data-pack="{key}"] [data-action="{name}"]').click()

    def reload():
        page.reload()
        dictionaries.click()

    dictionaries.click()
    expect(manager).to_have_attribute('open', '')
    expect(manager.locator('[data-pack]')).to_have_count(len(IDS))
    expect(terms).to_have_count(0)
    fit()
    count = 0
    for key in IDS:
        assert stamp(key) is None
        action('enable', key)
        count += len(DATA[key]['terms'])
        expect(terms).to_have_count(count)
        assert stamp(key) == STAMPS[key]
    fit()

    # Check both titles and every local destination, independent of sort order.
    rows = terms.evaluate_all("""all => all.map(row => [
        row.querySelector('summary').textContent,
        [...row.querySelectorAll('.cx-local a')].map(a => a.getAttribute('href'))
    ])""")
    assert len(rows) == len(TERMS)
    for item in TERMS:
        found = [links for label, links in rows if item['uk'] in label and item['en'] in label]
        expected = sorted('#article/' + guide for guide in item['guides'])
        assert len(found) == 1 and sorted(found[0]) == expected, (item['en'], found, expected)

    # Search in the other language, then by an abbreviation, and return from a guide.
    for query in (WRIST['en'], 'druj'):
        search.fill(query)
        expect(terms).to_have_count(1)
        expect(terms.locator('summary')).to_contain_text(WRIST['uk'])
    terms.locator('summary').click()
    guide = terms.locator('.cx-local a').first
    expect(guide).to_have_attribute('href', '#article/distal-radius')
    guide.click()
    back = q('.reader-tools .back-link')
    expect(back).to_have_attribute('href', '#connections')
    back.click()
    expect(search).to_have_value('druj')
    expect(terms).to_have_count(1)
    q('#language').click()
    expect(q('html')).to_have_attribute('lang', 'en')
    search.fill(WRIST['uk'])
    expect(terms).to_have_count(1)
    expect(terms.locator('summary')).to_contain_text(WRIST['en'])
    search.fill('')
    expect(terms).to_have_count(count)

    page.evaluate("location.hash='#home'")
    expect(q('main')).to_have_attribute('data-view', 'home')
    first = q('main .results a').first
    for keyword in ('renal', 'CrCl', 'eGFR'):
        search.fill(keyword)
        expect(first).to_have_attribute('href', '#calc/renal')
    search.fill('renal')
    routes = q('main .results a').evaluate_all('links=>links.map(a=>a.hash)')
    assert routes[:3] == ['#calc/renal', '#meds/t/renal', '#connections'], routes[:3]
    assert routes.count('#connections') == 1
    for keyword in ('books', 'книжки', 'бібліотека', 'dictionary', 'офлайн-словники', 'offline dictionaries'):
        search.fill(keyword)
        expect(first).to_have_attribute('href', '#connections')
    search.fill('books')
    first.click()
    expect(search).to_have_value('')
    expect(dictionaries).to_have_attribute('aria-pressed', 'false')
    q('main .section-heading .back-link').click()
    expect(search).to_have_value('books')
    search.fill('DRUJ')
    q('main a.cx-launch').click()
    expect(terms).to_have_count(1)
    expect(search).to_have_value('DRUJ')
    expect(q('main .section-heading .back-link')).to_have_attribute('href', '#home')
    page.evaluate("location.hash='#home'")
    expect(q('main')).to_have_attribute('data-view', 'home')
    search.fill('словник')
    q('main a.cx-launch').click()
    expect(dictionaries).to_have_attribute('aria-pressed', 'true')
    expect(manager).to_have_attribute('open', '')

    # A replaced edition cannot silently resume, even on the same version number.
    others = count - len(DATA['upper']['terms'])
    stale = str(DATA['upper']['version']) + ':' + '0' * 64
    page.evaluate("s => localStorage.setItem('ortho.dictionary.upper', JSON.stringify(s))", stale)
    reload()
    expect(terms).to_have_count(others)
    assert stamp() == stale
    action('update')
    expect(terms).to_have_count(count)
    assert stamp() == STAMPS['upper']
    action('disable')
    action('cancel')
    assert stamp() == STAMPS['upper']
    expect(terms).to_have_count(count)
    action('disable')
    action('confirm')
    expect(terms).to_have_count(others)
    reload()
    expect(terms).to_have_count(others)
    assert stamp() is None

    # Simulate a failed write without preventing startup or other preferences.
    page.evaluate("""() => {
        const save = Storage.prototype.setItem;
        Storage.prototype.setItem = function(key, value) {
            if (key === 'ortho.dictionary.upper') throw new DOMException('Storage denied', 'SecurityError');
            return save.call(this, key, value);
        };
    }""")
    action('enable')
    expect(q('.cx-pack-error').first).to_be_visible()
    assert stamp() is None
    expect(terms).to_have_count(others)
    reload()
    # Change a single ASCII character. Size and JSON structure still match.
    page.evaluate("""() => {
        const files = globalThis.orthoDictionaries.payloads;
        const modified = files.upper.replace('DRUJ', 'DRUX');
        if (modified === files.upper) throw Error('Fixture missing');
        files.upper = modified;
    }""")
    action('enable')
    expect(q('.cx-pack-error').first).to_be_visible()
    assert stamp() is None
    expect(terms).to_have_count(others)
    search.fill('DAIR')
    expect(terms).to_have_count(1)
    expect(terms.locator('summary')).to_contain_text('Debridement')
    fit()
    assert not errors, errors
    page.close()
    print('PASS', path.name, count, 'bilingual terms, offline links, search, update, removal,',
          'denied storage and isolated data damage', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
        try:
            for path in map(Path, sys.argv[1:] or ['web/dist/index.html']):
                exercise(browser, path)
        finally:
            browser.close()
