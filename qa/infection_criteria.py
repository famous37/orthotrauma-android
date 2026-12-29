"""CHROMIUM=/path/to/chromium python qa/infection_criteria.py web/dist/index.html"""
from pathlib import Path
import os
import sys
from playwright.sync_api import sync_playwright, expect

def exercise(browser, url, lang, width):
    page = browser.new_page(viewport={'width': width, 'height': 810}, locale=lang)
    page.set_default_timeout(6500)
    page.add_init_script("""localStorage.setItem('ortho.font','130');
        Object.defineProperty(navigator, 'clipboard', {value: {writeText: async text=>window.lastCopied=text}})""")
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: errors.append(r.url) if r.url.startswith(('https:', 'http:')) else None)
    page.goto(url + '#calc/fri-criteria')
    q = page.locator
    fields = q('.score-form fieldset')
    out = q('.result strong')
    fill = q('.mark-unknown')

    def radio(i, code):
        fields.nth(i).locator(f'input[type=radio][value="{code}"]').check()

    def goto(tool, count):
        page.evaluate("tool=>location.hash='calc/'+tool",tool)
        expect(fields).to_have_count(count)
        expect(out).to_have_count(0)
        expect(fill).to_be_hidden()
        expect(q('.score-form input:checked')).to_have_count(0)

    def result(uk, en):
        expect(out).to_contain_text(uk if lang=='uk' else en)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        expect(fill).to_be_hidden()

    expect(fields).to_have_count(12)
    expect(fill).to_be_hidden()
    radio(2,'single')
    expect(out).to_have_count(0)
    fill.click()
    result('підозрювати','suggest')
    expect(q('.result')).to_contain_text('11')
    expect(q('input[value="n"]:checked')).to_have_count(0)
    radio(2,'pair')
    result('підтверджено','confirmed')
    q('.result button').click()
    page.wait_for_function('window.lastCopied?.includes("≥2")')
    assert 'FRI' in page.evaluate('lastCopied')
    radio(2,'n')
    radio(5,'y')
    radio(4,'n')
    result('недостатньо','Insufficient')
    radio(4,'y')
    result('підтверджено','confirmed')
    goto('pji',13)
    for i,v in enumerate(('y','n','n','pre','y','y','y','n','n','n')):
        radio(i,v)
    result('бальне','score criterion')
    expect(q('.score-count')).to_have_text('10 / 10')
    expect(q('fieldset[hidden]')).to_have_count(3)
    radio(3,'dry')
    expect(out).to_have_count(0)
    expect(q('fieldset[hidden]')).to_have_count(4)
    expect(q('fieldset[hidden] input[value="y"]:checked')).to_have_count(0)
    expect(q('.score-count')).to_have_text('6 / 9')
    for i,v in enumerate(('n','n','y'),10):
        radio(i,v)
    result('невизначений','inconclusive')
    radio(3,'or')
    expect(q('fieldset[hidden]')).to_have_count(0)
    expect(out).to_have_count(0)
    expect(q('.result button')).to_have_count(0)
    expect(q('.score-count')).to_have_text('9 / 13')
    radio(1,'y')
    fill.click()
    result('великий критерій','major criterion')
    goto('ebjis',14)
    for i,v in enumerate(('y','n','n','n','d','n','n','n','d','n','d','d','d','y')):
        radio(i,v)
    result('малоймовірна','unlikely')
    radio(6,'s')
    result('невизначений','indeterminate')
    radio(5,'y')
    result('імовірна','likely')
    expect(q('.result')).to_contain_text('>1500')
    radio(6,'c')
    result('підтверджено','confirmed')
    radio(2,'y')
    result('невизначений','indeterminate')
    radio(1,'y')
    result('підтверджено','confirmed')
    page.evaluate('document.querySelector(".score-reset").click()')
    expect(q('.score-form input:checked')).to_have_count(0)
    expect(out).to_have_count(0)
    page.evaluate("location.hash='home'")
    search=q('main input[type=search]').first
    for term,tool in [('FRI','fri-criteria'),('Parvizi','pji'),('EBJIS','ebjis')]:
        search.fill(term)
        expect(q(f'.results a[href="#calc/{tool}"]')).to_be_visible()
    keys = page.evaluate('Object.keys(localStorage)')
    assert not set(keys)-{'ortho.recent','ortho.font','ortho.theme'}, keys
    assert not errors, errors
    print('PASS', lang, width, 'FRI, PJI, EBJIS, offline search, missing data, stage switch, copy and reset')
    page.close()

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM'), args=['--disable-gpu'])
    for locale,width in [('uk',320), ('en',1280)]:
        exercise(browser, Path(sys.argv[1]).resolve().as_uri(), locale, width)
    browser.close()
