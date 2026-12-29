"""CHROMIUM=/path/to/chromium python qa/med_case_renal.py web/dist/index.html"""
from pathlib import Path
import os
import sys
from playwright.sync_api import sync_playwright, expect


def run(browser, source, native, lang, width):
    page=browser.new_page(locale=lang,offline=True,viewport={'width':width,'height':870})
    page.set_default_timeout(5500)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.add_init_script("localStorage.setItem('ortho.font','130')")
    page.goto(source+'#meds/d/enoxaparin')
    page.evaluate("document.documentElement.style.fontSize='130%'")
    q=page.locator
    editor=q('.rx-case-editor')
    group=editor.locator('.rx-case-section').first
    use=editor.locator(':scope > .rx-confirm input')
    save=editor.locator('button[type=submit]')
    field=lambda k:editor.locator('[name='+k+']')
    card=q('.rx-regimen:visible').filter(has=q('[name=crcl]'))
    clearance=card.locator('[name=crcl]')
    tick=card.locator('input[type=checkbox]')
    def open_case():
        q('.rx-case-link').click()
        expect(editor).to_be_visible()
    def apply():
        use.check()
        save.click()
        expect(editor).to_have_count(0)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    def lab(cr):
        field('cr').fill(cr)
        expect(field('suitable')).not_to_be_checked()
        expect(use).to_be_disabled()
        field('suitable').check()
        expect(use).to_be_enabled()

    open_case()
    field('scale').select_option('years')
    field('age').fill('21')
    field('kg').fill('54')
    group.locator('summary').click()
    field('renalState').select_option('stable')
    field('sex').select_option('m')
    field('unit').select_option('mg')
    lab('1')
    field('unit').select_option('umol')
    expect(field('cr')).to_have_value('')
    expect(use).to_be_disabled()
    lab('262,990001')
    expect(group.locator('summary')).to_contain_text('CrCl < 30')
    apply()
    expect(clearance).to_be_disabled()
    expect(tick).to_be_disabled()
    open_case()
    group.locator('summary').click()
    lab('262.99')
    apply()
    expect(clearance).to_have_value('')
    expect(clearance).to_be_enabled()
    clearance.fill('29.99')
    tick.check()
    card.locator('.rx-primary').click()
    expect(card.locator('output .rx-warn')).to_be_visible()
    clearance.fill('30')
    expect(tick).not_to_be_checked()
    expect(card.locator('output')).to_be_empty()
    tick.check()
    card.locator('.rx-primary').click()
    expect(card.locator('output')).to_contain_text('12')
    open_case()
    field('kg').fill('55')
    group.locator('summary').click()
    expect(field('renalState')).to_have_value('')
    expect(field('cr')).to_have_value('')
    field('renalState').select_option('dialysis')
    apply()
    expect(clearance).to_be_disabled()
    expect(tick).to_be_disabled()
    expect(card.locator('output')).to_be_empty()
    open_case()
    field('age').fill('17')
    expect(field('renalState')).to_be_hidden()
    expect(group.locator('summary')).to_contain_text('18')
    apply()
    expect(clearance).to_have_count(0)
    assert '262' not in page.evaluate("JSON.stringify([localStorage,sessionStorage,history.state,location.href])")
    assert not errors,errors
    print('PASS',native,lang,width,'case renal status, unit switch, threshold, manual check, dialysis and paediatric guard',flush=True)
    page.close()


with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    for native in [False,True]:
        for lang,width in [('uk',320),('en',1280)]:
            path='app/src/main/assets/meds/index.html' if native else sys.argv[1]
            source=Path(path).resolve().as_uri()+(f'?lang={lang}&theme=amoled&entry=meds' if native else '')
            run(b,source,native,lang,width)
    b.close()
