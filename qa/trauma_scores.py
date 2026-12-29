"""Run CHROMIUM=/path/to/chromium python qa/trauma_scores.py web/dist/index.html.
Synthetic values only. Test the actual browser catalogue and controls offline.
"""
import os
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect

URL = Path(sys.argv[1]).resolve().as_uri()


def exercise(browser, lang, width, font):
    page = browser.new_page(viewport={'width': width, 'height': 810}, locale=lang)
    page.set_default_timeout(5000)
    page.add_init_script(f"localStorage.setItem('ortho.font','{font}');localStorage.setItem('ortho.theme','\"dark\"')")
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: errors.append(r.url) if r.url.startswith(('https:', 'http:')) else None)
    page.goto(URL + '#calc/triss')
    q = page.locator
    fields = q('.score-form fieldset')
    out = q('.result strong')
    expect(fields).to_have_count(7)

    def width_check():
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), page.url

    def radio(i, code):
        fields.nth(i).locator(f'input[type=radio][value="{code}"]').check()

    def fill(i, value):
        fields.nth(i).locator('input[type=text]').fill(str(value))

    def blocked(i):
        expect(out).to_have_count(0)
        expect(fields.nth(i).locator('.warning')).to_be_visible()
        assert '—' not in q('.result').inner_text().strip()[-1:]
        assert q('.result button').count() == 0

    def go(key, size):
        page.evaluate("key=>location.hash='calc/'+key",key)
        expect(fields).to_have_count(size)
        expect(out).to_have_count(0)

    width_check()
    fill(0, 54)
    radio(1, 'blunt')
    for i, val in enumerate((25, 12, 85, 8), 2):
        fill(i, val)
    expect(out).to_have_count(0)
    radio(6, 'measured')
    expect(out).to_contain_text('87,89%' if lang == 'uk' else '87.89%')
    fill(0, 55)
    assert '55.95%' in out.inner_text().replace(',', '.')
    radio(1, 'penetrating')
    assert '56.31%' in out.inner_text().replace(',', '.')
    width_check()
    fill(2, 7)
    blocked(2)
    fill(2, 25)
    radio(6, 'unreliable')
    blocked(6)
    radio(6, 'measured')
    radio(1, 'unknown')
    blocked(1)
    go('mrust', 5)
    for i, choice in enumerate(('tibia-l', 4, 3, 2, 1)):
        radio(i, choice)
    expect(out).to_contain_text('10 / 16')
    q('.result button').first.click()
    expect(out).to_have_count(0)
    expect(q('.comparison caption')).to_contain_text('mRUST')
    for i, choice in enumerate((4, 4, 4, 'X'), 1):
        radio(i, choice)
    blocked(4)
    assert q('.comparison tbody tr:last-child td').all_inner_texts() == ['10', '—']
    radio(4, 4)
    assert q('.comparison tbody tr:last-child td').all_inner_texts() == ['10', '16']
    width_check()
    radio(0, 'tibia-r')
    expect(q('.comparison')).to_have_count(0)
    expect(q('.score-form input:checked')).to_have_count(1)
    expect(out).to_have_count(0)
    page.evaluate("location.hash='calc/rust'")
    expect(q('main h1')).to_have_text('RUST')
    assert q('.score-form input:checked').count() == 0
    go('nuss', 19)
    for i, choice in enumerate(('eligible',0,0,1,1,1,2,1,1,1,0,0,0,0,0,0,0,0,0)):
        radio(i, choice)
    expect(out).to_contain_text('30 / 100')
    expect(out).to_contain_text('II')
    expect(q('.result')).to_contain_text('2 × (13 + 2 + 0) = 30')
    width_check()
    for field, invalid, valid in [(3,4,1),(3,0,1),(8,3,1),(8,4,1),(11,3,0),(0,'outside','eligible')]:
        radio(field, invalid)
        blocked(field)
        radio(field, valid)
        expect(out).to_contain_text('30 / 100')
    page.evaluate('document.querySelector(".score-reset").click()')
    expect(q('.score-form input:checked')).to_have_count(0)
    expect(out).to_have_count(0)
    page.evaluate("location.hash='home'")
    search = q('main input[type=search]').first
    for term,key in [('MTOS','triss'),('mRUST','mrust'),('Calori','nuss')]:
        search.fill(term)
        expect(q(f'.results a[href="#calc/{key}"]')).to_be_visible()
    keys = page.evaluate('Object.keys(localStorage)')
    assert not set(keys)-{'ortho.recent','ortho.font','ortho.theme'}, keys
    assert not errors, errors
    print('PASS', lang, width, font, 'TRISS, mRUST, NUSS, search, clearing, unavailable data')
    page.close()


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM'), args=['--disable-gpu'])
    for size, locale, scale in [(320, 'uk', 130), (1280, 'en', 100)]:
        exercise(browser, locale, size, scale)
    browser.close()
