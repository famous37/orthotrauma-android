"""Exercise local search with both the website and standalone HTML offline."""
import json
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

assets = Path(__file__).resolve().parents[1] / 'app/src/main/assets'
entries = json.loads((assets/'search_terms.json').read_bytes())['entries']
library = json.loads((assets/'library.json').read_bytes())
keys = set(library['tools']) | {'article:' + a['id'] for a in library['articles']}
assert len(keys) == len(entries) == 62 and {row['key'] for row in entries} == keys


def exercise(browser, path, lang, width):
    page = browser.new_page(locale=lang, offline=True, service_workers='block', is_mobile=width < 600,
                            viewport={'width': width, 'height': 780})
    page.set_default_timeout(4000)
    page.add_init_script("localStorage.setItem('ortho.font','130')")
    errors = []
    page.on('request', lambda r: errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(path.resolve().as_uri() + '#home')
    q = page.locator
    field = q('main input[type=search]')
    hints = q('.search-suggestions button')
    expect(field).to_be_visible()
    assert page.evaluate("""entries => entries.every(row => row.aliases.every(alias =>
        searchAssist.exact(alias).has(row.key) && searchAssist.suggestions(alias,()=>true).length===0))""", entries)
    for text, dest in [('broken collarbone', 'clavicle-shaft'), ('перелом щиколотки', 'ankle-fracture'),
                       ('NOF fracture','femoral-neck')]:
        field.fill(text)
        expect(q('main a[href="#article/' + dest + '"]')).to_have_count(1)
        expect(field).to_have_value(text)
    for typo in ['scaphоid', 'clavcile mg', 'fractuer 5', 'fractuer ２', 'ISS', 'GSC', 'zzz', 'доза 2 мг']:
        field.fill(typo)
        expect(hints).to_have_count(0)
        expect(field).to_have_value(typo)
    for route, typo, label, link in [
        ('home', 'політрвама', 'політравма', 'article/polytrauma'),
        ('library', 'scaphoiid', 'scaphoid', 'article/scaphoid-fracture'),
        ('calculators', 'Glasogw', 'Glasgow', 'calc/gcs')
    ]:
        page.evaluate("route=>location.hash=route", route)
        expect(q('main')).to_have_attribute('data-view', route)
        field.fill(typo)
        expect(field).to_have_value(typo)
        expect(hints.first).to_have_text(label)
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        hints.first.click()
        expect(field).to_have_value(label)
        expect(q('main a[href="#' + link + '"]')).to_have_count(1)
        assert page.url.endswith('#' + route)
        expect(hints).to_have_count(0)
    field.fill('scaphoiid')
    expect(hints).to_have_count(0)
    assert not errors, errors
    page.close()
    print('PASS', path.name, lang, width, 'alias mapping, scope and explicit spelling hints', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
        for path in map(Path, sys.argv[1:] or ['web/dist/index.html']):
            exercise(b, path, 'uk-UA', 320)
            exercise(b, path, 'en-GB', 920)
        b.close()
