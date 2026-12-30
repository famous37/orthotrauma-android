"""CHROMIUM=/path/to/chromium python qa/connections_web.py web/dist/index.html web/OrthoTrauma-1.3.0-offline.html

Compare rendered destinations with the source JSON, independently of the JS
used by the app. Do not follow an external link or load any remote resource.
"""
import json
import os
from pathlib import Path
import sys

from playwright.sync_api import expect, sync_playwright


ASSETS = Path(__file__).resolve().parents[1] / 'app/src/main/assets'
ITEMS = json.loads((ASSETS / 'connections/catalog.json').read_text(encoding='utf8'))['items']
GUIDES = [g['id'] for g in json.loads((ASSETS / 'library.json').read_text(encoding='utf8'))['articles']]
assert len(GUIDES) == len(set(GUIDES)) == 27
assert len(ITEMS) == len({row['id'] for row in ITEMS})


def routes(lang, guide=None, category='all'):
    expected = {}
    for row in ITEMS:
        if guide and guide not in row['guides']:
            continue
        if category != 'all' and (row['source'] == 'site') != (category == 'site'):
            continue
        url = row['urls'].get(lang, row['urls']['uk'])
        suffix = row.get('anchors', {}).get(guide)
        expected[row['id']] = url + (f'#{lang}-{suffix}' if suffix else '')
    assert expected and len(expected) == len(set(expected.values()))
    return expected


# Traverse in the page to avoid a separate browser round trip per link.
# Rendered but off-screen cards should still have positive layout dimensions.
CHECK_LINKS = r"""
async ({checks, article}) => {
 const assert = (ok, message) => {
  if (!ok) throw Error(location.hash + ' at ' + innerWidth + 'px: ' + message);
 };
 let checked = 0;
 for (const [guide, expected] of Object.entries(checks)) {
  if (article) {
   const next = '#article/' + guide;
   if (next !== location.hash) await new Promise(done => {
    addEventListener('hashchange', done, {once:true});
    location.hash = next;
   });
   const blocks = document.querySelectorAll('main details.cx-more');
   assert(blocks.length === 1, 'expected one related reading section');
   const summary = blocks[0].querySelector('summary');
   assert(summary && summary.offsetWidth && summary.offsetHeight, 'missing disclosure control');
   if (!blocks[0].open) summary.click();
   assert(blocks[0].open, 'related reading did not expand');
  }
  const area = document.querySelector(article ? '.cx-more' : '.cx-results');
  assert(area && area.getBoundingClientRect().width > 0, 'missing results');
  const seen = new Set();
  for (const a of area.querySelectorAll('a[data-ref]')) {
   const id = a.dataset.ref, box = a.getBoundingClientRect();
   assert(!seen.has(id), 'duplicate ' + id);
   seen.add(id);
   assert(Object.hasOwn(expected, id), 'unexpected resource ' + id);
   assert(a.href === expected[id], id + ': ' + a.href + ' vs ' + expected[id]);
   assert(a.textContent.trim() && box.width > 0 && box.height > 0 &&
          getComputedStyle(a).visibility === 'visible', 'hidden link ' + id);
   assert(box.left >= -1 && box.right <= innerWidth + 1 &&
          a.scrollWidth <= a.clientWidth + 1, 'link overflow ' + id);
   checked++;
  }
  const missing = Object.keys(expected).filter(id => !seen.has(id));
  assert(!missing.length, 'missing ' + missing.join(', '));
  assert(document.documentElement.scrollWidth <= innerWidth + 1, 'page overflow');
 }
 return checked;
}
"""


def exercise(browser, path, lang, width, scale, theme):
    mobile = width < 800
    page = browser.new_page(locale='uk-UA' if lang == 'uk' else 'en-GB',
                            viewport={'width': width, 'height': 812}, is_mobile=mobile,
                            has_touch=mobile, offline=True, service_workers='block')
    page.set_default_timeout(6000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.add_init_script(f"""localStorage.setItem('ortho.font','{scale}');
        localStorage.setItem('ortho.theme','"{theme}"');""")
    page.goto(path.resolve().as_uri() + '#website')
    q = page.locator
    links = q('.cx-results a[data-ref]')

    def switch_locale(target):
        page.evaluate('window.scrollTo(0,0)')
        q('#language').click()
        expect(q('html')).to_have_attribute('lang', target)

    def check_catalog(language, category='all'):
        expected = routes(language, category=category)
        expect(links).to_have_count(len(expected))
        page.evaluate(CHECK_LINKS, {'checks': {category: expected}, 'article': False})

    expect(q('html')).to_have_attribute('lang', lang)
    expect(q('html')).to_have_attribute('data-theme', theme)
    assert page.evaluate('document.documentElement.style.fontSize') == f'{scale}%'
    for entry in ('website', 'library'):
        if entry == 'library':
            page.evaluate("location.hash='#library'")
            expect(q('main')).to_have_attribute('data-view', 'library')
        launcher = q('main a[href="#connections"]')
        expect(launcher).to_be_visible()
        launcher.click()
        expect(q('main input[type=search]')).to_be_visible()
        check_catalog(lang)

    for category in ('site', 'books', 'all'):
        q(f'[data-source-filter="{category}"]').click()
        check_catalog(lang, category)

    search = q('main input[type=search]')
    search.fill('остеомієліт' if lang == 'uk' else 'osteomyelitis')
    expect(q('.cx-results a[data-ref="site-fri"]')).to_be_visible()
    assert 0 < links.count() < len(ITEMS)
    search.fill('zz-no-such-resource-93741')
    expect(links).to_have_count(0)
    search.fill('')
    check_catalog(lang)

    pin = q('.cx-card .pin').first
    assert pin.evaluate('b => b.scrollHeight <= b.clientHeight + 1 && b.scrollWidth <= b.clientWidth + 1')
    pin.click()
    expect(pin).to_have_attribute('aria-pressed', 'true')
    first_id = links.first.get_attribute('data-ref')
    page.evaluate("location.hash='#saved'")
    expect(q('main a[data-ref="' + first_id + '"]')).to_be_visible()
    q('main .pin').first.click()
    expect(q('main .undo-bookmark')).to_be_visible()
    q('main .undo-bookmark').click()
    expect(q('main a[data-ref="' + first_id + '"]')).to_be_visible()
    page.evaluate("location.hash='#connections'")
    expect(pin).to_have_attribute('aria-pressed', 'true')
    pin.click()
    search.fill('osteomyelitis')
    q('.cx-guides summary').first.click()
    q('.cx-guides[open] a').first.click()
    back = q('.reader-tools .back-link')
    expect(back).to_have_attribute('href', '#connections')
    back.click()
    expect(search).to_have_value('osteomyelitis')
    expect(q('.cx-guides[open]')).to_have_count(1)
    search.fill('')
    other = 'en' if lang == 'uk' else 'uk'
    switch_locale(other)
    check_catalog(other)
    switch_locale(lang)
    check_catalog(lang)
    # Each guide must expose the correct URL, including localised anchors and
    # exact sheet/printed labels. Exercise both languages at each viewport.
    total = 0
    for current in (lang, other):
        if current != lang:
            switch_locale(current)
        expected = {guide: routes(current, guide) for guide in GUIDES}
        total += page.evaluate(CHECK_LINKS, {'checks': expected, 'article': True})
    assert not errors, errors
    page.close()
    print('PASS', path.name, width, scale, theme, len(ITEMS), 'resources,',
          total, 'bilingual article links, filters, search and offline navigation', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
        try:
            for path in map(Path, sys.argv[1:] or ['web/dist/index.html']):
                for params in [('uk', 320, 130, 'dark'), ('en', 390, 100, 'light'),
                               ('en', 1280, 100, 'dark')]:
                    exercise(browser, path, *params)
        finally:
            browser.close()
