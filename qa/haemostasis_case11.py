"""Case-to-card review using synthetic data and offline resources only."""
import os
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect


def test(browser, path, native, lang, width):
    page = browser.new_page(offline=True, locale=lang, viewport={'width': width, 'height': 870})
    page.set_default_timeout(12000)
    errors = []
    page.on('pageerror', lambda e:errors.append(str(e)))
    page.on('request', lambda r:errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.add_init_script("localStorage.setItem('ortho.font','130')")
    page.add_init_script(f'''localStorage.setItem('ortho.lang','"{lang}"')''')
    source = path.resolve().as_uri() + (f'?lang={lang}&theme=amoled&entry=meds' if native else '')
    q = page.locator
    editor = q('.rx-case-editor')
    group = editor.locator('.rx-case-section').first

    def visit(slug):
        page.goto(source+'#meds/d/'+slug)
        page.evaluate("document.documentElement.style.fontSize='130%'")

    def field(key):
        return editor.locator('[name='+key+']')

    def save():
        editor.locator(':scope > .rx-confirm input').check()
        editor.locator('button[type=submit]').click()
        expect(editor).to_have_count(0)
        expect(q('.rx-case-findings')).to_be_visible()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')

    def lab(value):
        if not field('renalState').is_visible():
            group.locator('summary').click()
        if field('renalState').input_value()!='stable':
            field('renalState').select_option('stable')
            field('sex').select_option('m')
            field('unit').select_option('mg')
        field('cr').fill(value)
        field('suitable').check()

    def add(key, drug):
        section=editor.locator('.rx-case-'+key)
        if not field(key).is_visible():
            section.locator('summary').click()
        field(key).select_option('listed')
        section.locator('.rx-case-controls select').select_option(drug)
        section.locator('.rx-case-add').click()

    def alert(code):
        expect(q('.rx-case-findings [data-issue="'+code+'"]')).to_be_visible()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')

    def blocked():
        expect(q('.rx-regimen .rx-primary')).to_have_count(0)
        expect(q('.rx-regimen output')).to_have_count(0)
        expect(q('.rx-regimen:visible .rx-evidence').first).to_be_visible()

    visit('fentanyl')
    q('[name=scale]').select_option('years')
    q('[name=age]').fill('8')
    q('[name=kg]').fill('30')
    nasal=q('.rx-regimen:visible')
    expect(nasal.locator('.rx-confirm')).to_contain_text('UMSS')
    nasal.locator('input[type=checkbox]').check()
    nasal.locator('.rx-primary').click()
    expect(nasal.locator('output')).to_contain_text('45')
    expect(nasal.locator('output')).to_contain_text('0,15' if lang=='uk' else '0.15')
    expect(nasal.locator('output')).to_contain_text('ніздрями' if lang=='uk' else 'nostrils')
    visit('morphine')
    q('.rx-case-link').click()
    field('scale').select_option('years')
    field('age').fill('62')
    field('kg').fill('70')
    lab('3')
    save()
    alert('morphine-renal')
    blocked()
    visit('desmopressin')
    alert('desmopressin-renal')
    blocked()
    for drug in ('naproxen','ketorolac','etoricoxib','dexketoprofen','gabapentin','pregabalin','duloxetine'):
        visit(drug)
        alert(drug+'-renal')
        expect(q('.rx-dose-start + .rx-case-end + .rx-warn')).to_be_visible()
    visit('cefazolin')
    alert('cefazolin-renal')
    visit('fondaparinux')
    alert('fondaparinux-clearance')
    visit('morphine')
    q('.rx-case-link').click()
    lab('1')
    save()
    increment=q('.rx-regimen:visible')
    increment.locator('input[type=checkbox]').check()
    increment.locator('.rx-primary').click()
    expect(increment.locator('output')).to_contain_text('3,5' if lang=='uk' else '3.5')
    expect(increment.locator('output')).to_contain_text('30')
    q('.rx-case-link').click()
    add('medicines','linezolid')
    save()
    alert('morphine-linezolid')
    blocked()
    visit('desmopressin')
    q('.rx-case-link').click()
    lab('1')
    save()
    card=q('.rx-regimen:visible')
    card.locator('input[type=checkbox]').check()
    card.locator('.rx-primary').click()
    expect(card.locator('output')).to_contain_text('20')
    q('.rx-case-link').click()
    add('medicines','prednisolone')
    add('allergies','heparin')
    save()
    alert('desmopressin-steroid')
    blocked()
    visit('pcc')
    alert('allergy-kcentra')
    alert('pcc-indication')
    q('.rx [name=inr]').fill('4')
    blocked()
    for key in ['enoxaparin','dalteparin']:
        visit(key)
        alert('allergy-heparin')
        blocked()
    visit('pregabalin')
    expect(q('.rx-case-findings [data-issue="pregabalin-renal"]')).to_have_count(0)
    q('.rx-case-link').click()
    add('medicines','gabapentin')
    add('medicines','ciprofloxacin')
    add('medicines','baclofen')
    save()
    alert('gabapentinoids')
    visit('duloxetine')
    alert('duloxetine-ciprofloxacin')
    alert('duloxetine-renal')
    visit('oxycodone')
    alert('opioid-baclofen')
    assert not errors,errors
    print('PASS',path,lang,width,'opioid, NSAID, adjuvant and haemostasis alerts, CrCl and reassessment')
    page.close()


with sync_playwright() as playwright:
    browser=playwright.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    for native,path in [(True,Path('app/src/main/assets/meds/index.html'))]+[(False,Path(x)) for x in sys.argv[1:]]:
        for lang,width in [('uk',320),('en',1280)]:
            test(browser,path,native,lang,width)
    browser.close()
