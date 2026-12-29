"""CHROMIUM=/path/to/chromium python qa/flap_geometry.py web/dist/index.html"""
import os
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect


def exercise(browser,url,lang,width):
    page=browser.new_page(locale=lang, viewport={'width':width,'height':830})
    page.set_default_timeout(7000)
    page.add_init_script("""localStorage.setItem('ortho.font','130');
    localStorage.setItem('ortho.theme','"dark"');
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>window.copied=s}})""")
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:errors.append(r.url) if r.url.startswith(('http:','https:')) else None)
    page.goto(url+'#calc/flap')
    q=page.locator
    fields=q('.score-form fieldset')
    value=q('.unit input')
    unit=q('.unit select')
    out=q('.result strong')
    rows=q('.flap-bar span')

    def radio(i,code):
        fields.nth(i).locator(f'input[value="{code}"]').check()

    def empty():
        expect(out).to_have_count(0)
        expect(rows).to_have_count(0)
        expect(q('.result button')).to_have_count(0)

    def check(label):
        expect(out).to_contain_text(label)
        expect(rows).to_have_count(3)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if os.environ.get('QA_SCREEN'):
            q('.result').screenshot(path=str(Path(os.environ['QA_SCREEN'])/f'{lang}-{label[:2]}.png'))

    expect(fields).to_have_count(3)
    radio(0,'tt')
    expect(unit).to_have_value('0')
    value.fill('12')
    radio(2,'y')
    empty()
    value.fill('121')
    empty()
    radio(2,'n')
    empty()
    radio(2,'y')
    check('TT')
    expect(out).to_contain_text('131')
    expect(q('.flap-dimensions')).to_contain_text('60,5' if lang=='uk' else '60.5')
    for _ in range(3):
        unit.select_option('1')
        expect(value).to_have_value('12,1' if lang=='uk' else '12.1')
        expect(out).to_contain_text('131')
        unit.select_option('0')
        expect(value).to_have_value('121')
    unit.select_option('1')
    radio(0,'tf')
    empty()
    expect(value).to_have_value('')
    expect(q('input[name=f2]:checked')).to_have_count(0)
    value.fill('16,1')
    radio(2,'y')
    check('TF')
    expect(out).to_contain_text('90,5' if lang=='uk' else '90.5')
    assert rows.nth(1).get_attribute('style')==rows.nth(2).get_attribute('style')
    q('.result button').click()
    page.wait_for_function('window.copied?.includes("TF")')
    assert 'UW' in page.evaluate('window.copied')
    value.fill('12,31')
    radio(2,'y')
    empty()
    value.fill('12,3')
    empty()
    radio(2,'y')
    expect(out).to_contain_text('71,5' if lang=='uk' else '71.5')
    page.evaluate('document.querySelector(".score-reset").click()')
    empty()
    expect(unit).to_have_value('0')
    expect(value).to_have_value('')
    page.evaluate("location.hash='home'")
    search=q('main input[type=search]').first
    for term in ['BKA','клапоть','transfemoral']:
        search.fill(term)
        expect(q('.results a[href="#calc/flap"]')).to_be_visible()
    assert not errors, errors
    print('PASS', lang,width,'TT, TF, scope, reset, units, copy and offline search')
    page.close()


with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    for locale,width in [('uk',320),('en',1280)]:
        exercise(browser,Path(sys.argv[1]).resolve().as_uri(),locale,width)
    browser.close()
