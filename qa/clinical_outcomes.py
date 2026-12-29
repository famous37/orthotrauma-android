"""Offline test for CHROMIUM=/path/to/chromium python qa/clinical_outcomes.py web/dist/index.html"""
import os
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect


def exercise(browser, url, lang, width):
    page=browser.new_page(locale=lang, viewport={'width':width,'height':810})
    page.set_default_timeout(6000)
    page.add_init_script("""localStorage.setItem('ortho.font','130');
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>window.copied=s}})""")
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('request',lambda r:errors.append(r.url) if r.url.startswith(('http:','https:')) else None)
    page.goto(url+'#calc/spadi')
    q=page.locator
    fields=q('.score-form fieldset')
    out=q('.result strong')
    compare=q('.compare-joint')

    def choose(index,value):
        radio=fields.nth(index).locator(f'input[type=radio][value="{value}"]')
        radio.check()
        expect(radio).to_be_checked()

    def fill(answers):
        for index,answer in enumerate(answers):
            if answer is None:
                continue
            numeric=fields.nth(index).locator('input[type=text]')
            if numeric.count():
                numeric.fill(str(answer))
            else:
                choose(index,answer)

    def check(text):
        expect(out).to_contain_text(text)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),page.url

    def blocked():
        expect(out).to_have_count(0)
        expect(q('.result button')).to_have_count(0)
        expect(q('.result .warning')).to_be_visible()

    def go(key,count):
        page.evaluate('key=>location.hash="calc/"+key',key)
        expect(fields).to_have_count(count)
        expect(q('.score-form input:checked')).to_have_count(0)
        expect(out).to_have_count(0)
        expect(q('.joint-prior')).to_have_count(0)

    expect(fields).to_have_count(5)
    fill(['l',5,40,8,16])
    check('50 / 100')
    compare.click()
    expect(q('.joint-prior')).to_have_count(4)
    expect(q('.score-form input:checked')).to_have_count(1)
    fill([None,4,41,8,16])
    blocked()
    expect(q('.result .warning')).to_contain_text('40')
    fill([None,None,16])
    check('30 / 100')
    expect(q('.result')).to_contain_text('Δ −20')
    expect(q('.result')).to_contain_text('Кількість відповідей' if lang=='uk' else 'Response counts')
    q('.result button').last.click()
    page.wait_for_function("window.copied?.includes('Δ −20')")
    assert 'SPADI' in page.evaluate('window.copied')
    choose(0,'r')
    expect(q('.joint-prior')).to_have_count(0)
    expect(q('.score-form input:checked')).to_have_count(1)
    expect(out).to_have_count(0)
    assert all(x=='' for x in q('.score-form input[type=text]').evaluate_all('a=>a.map(x=>x.value)'))
    go('meps',5)
    fill(['r',30,100,10,4])
    check('75 / 100')
    fill([None,None,101])
    check('80 / 100')
    go('mhhs',9)
    fill(['r',44,11,11,11,4,4,5,1])
    check('100 / 100')
    expect(q('.result')).to_contain_text('91 / 91')
    go('lysholm',9)
    fill(['l',5,5,10,20,15,6,6,4])
    check('71 / 100')
    compare.click()
    fill([None,5,5,10,25,15,6,6,4])
    expect(q('.result')).to_contain_text('Δ +5')
    page.evaluate('document.querySelector(".score-reset").click()')
    expect(q('.joint-prior')).to_have_count(0)
    expect(out).to_have_count(0)
    go('tlics',4)
    fill(['y','burst','suspect','intact'])
    check('TLICS = 4')
    choose(2,'u')
    blocked()
    go('slic',5)
    fill(['y','rotation','disrupted','intact','na'])
    check('SLIC = 6')
    choose(4,'y')
    blocked()
    choose(3,'incomplete')
    check('SLIC = 10')
    go('refracture',8)
    fill(['y','recent','recent','n','u','n','n','u'])
    check('скерування' if lang=='uk' else 'referral')
    choose(1,'old')
    blocked()
    choose(2,'old')
    choose(5,'y')
    check('Термінова' if lang=='uk' else 'Urgent')
    assert sorted(q('a[href*="fraxplus.org"]').evaluate_all('links=>links.map(a=>a.href)'))==[
        'https://fraxplus.org/en/calculation-tool','https://fraxplus.org/uk/calculation-tool']
    page.evaluate("location.hash='home'")
    search=q('main input[type=search]').first
    for term,key in [('TLICS','tlics'),('FRAX','refracture'),('Lysholm','lysholm'),('Harris','mhhs'),('MEPS','meps'),('SPADI','spadi')]:
        search.fill(term)
        expect(q(f'.results a[href="#calc/{key}"]')).to_be_visible()
    assert not set(page.evaluate('Object.keys(localStorage)'))-{'ortho.recent','ortho.font','ortho.theme'}
    assert not errors,errors
    print('PASS',lang,width,'joint scores, signed comparison, side switch, copy/reset, spine, NOGG, offline search')
    page.close()


with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    for locale,width in [('uk',320),('en',1280)]:
        exercise(browser,Path(sys.argv[1]).resolve().as_uri(),locale,width)
    browser.close()
