"""Check each source annotation locally. Pass browser HTML paths for offline UI tests."""
import json
import os
import re
import sys
from datetime import date
from pathlib import Path

assets = Path(__file__).resolve().parents[1] / 'app/src/main/assets'
articles = {a['id']: a for a in json.loads((assets/'library.json').read_text('utf-8'))['articles']}
reviews = json.loads((assets/'review.json').read_text('utf-8'))
assert reviews.keys() == articles.keys()
for slug, review in reviews.items():
    sources = articles[slug]['sources']
    assert sum(s['url'] == review['url'] for s in sources) == 1, slug
    assert review['url'].startswith('https://')
    assert date.fromisoformat(review['date']) >= date.fromisoformat(articles[slug]['reviewed'])
    for field in ('topic', 'basis'):
        pair = review[field]
        assert all(pair.get(k, '').strip() for k in ['uk','en']) and pair['uk'] != pair['en'], slug
        assert re.search('[а-яіїєґ]', pair['uk'], re.I) and not re.search('[а-яіїєґ]', pair['en'], re.I), slug
        assert re.findall(r'[0-9]+', pair['uk']) == re.findall(r'[0-9]+', pair['en']), slug
    for lang in ('uk', 'en'):
        basis = review['basis'][lang]
        if slug == 'polytrauma':
            assert '23' in basis and '1A' in basis
        elif slug == 'septic-joint':
            assert basis.index('D1') < basis.index('B1')
        elif slug == 'distal-radius':
            assert ('помірна' if lang == 'uk' else 'moderate') in basis
        elif slug in ['clavicle-shaft','femoral-neck','trochanteric-fracture']:
            assert ('сильна' if lang == 'uk' else 'strong') in basis
        else:
            assert not re.search(r'\b([A-D][12]|[12][A-D]|strong|moderate|сильна|помірна)\b', basis, re.I)
print('PASS',len(reviews),'source matches, bilingual topics, dates and grade checks')


def web(browser, html, lang, width):
    page = browser.new_page(locale=lang, viewport={'width':width, 'height':810}, offline=True)
    page.set_default_timeout(5500)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.add_init_script("localStorage.setItem('ortho.font','130')")
    page.goto(Path(html).resolve().as_uri() + '#article/' + next(iter(articles)))
    for slug, review in reviews.items():
        page.evaluate('slug => location.hash = "#article/"+slug',slug)
        row = page.locator(f'article[data-guide="{slug}"] .guide-review')
        row.wait_for()
        row.scroll_into_view_if_needed()
        assert row.locator('time').get_attribute('datetime') == review['date']
        assert row.locator('..').locator('a').get_attribute('href') == review['url']
        assert page.locator('.guide-source').count() == len(articles[slug]['sources'])
        urls = page.locator(".guide-source a").evaluate_all("links=>links.map(a=>a.getAttribute('href'))")
        assert urls == [s["url"] for s in articles[slug]["sources"]]
        for field in ('topic','basis'):
            assert review[field][lang] in row.text_content(), (slug, lang, field)
        assert row.evaluate("""n=>n.scrollWidth<=n.clientWidth+1 &&
            n.getBoundingClientRect().right<=innerWidth+1 && n.getBoundingClientRect().left>=-1"""),slug
    page.evaluate('window.scrollTo(0,0)')  # Reveal the auto-hidden reading toolbar.
    page.locator('#language').click()
    assert review['topic']['en' if lang=='uk' else 'uk'] in row.text_content()
    assert not errors, errors
    page.close()
    print('PASS',html,lang,width,'offline article annotations, source order, layout and language switch')


if sys.argv[1:]:
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM'), args=['--disable-gpu'])
        for html in sys.argv[1:]:
            for language, width in [('uk',320), ('en',1280)]:
                web(browser, html, language, width)
        browser.close()
