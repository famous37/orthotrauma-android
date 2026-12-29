"""CHROMIUM=/path/to/chromium python qa/med_case_infusion.py web/dist/index.html"""
from pathlib import Path
import os
import sys
from playwright.sync_api import sync_playwright, expect


def run(browser, source, native, lang, width):
    uk=lang=='uk'
    page=browser.new_page(locale=lang,offline=True,viewport={'width':width,'height':830})
    page.set_default_timeout(6500)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.add_init_script("localStorage.setItem('ortho.font','130')")
    page.goto(source+'#meds')
    page.evaluate("document.documentElement.style.fontSize='130%'")
    q=page.locator
    form=q('.rx form')
    out=form.locator('output')
    cross=form.locator('.rx-check')
    field=lambda k:form.locator('[name="'+k+'"]')

    def fill(**values):
        for name,value in values.items():
            el=field(name)
            if el.evaluate('e=>e.tagName')=='SELECT':
                el.select_option(str(value))
            else:
                el.fill(str(value))
        expect(out).to_be_empty()
        expect(cross).to_be_empty()

    def run_check(text,blocked=False):
        form.locator('button[type=submit]').click()
        expect(out).to_contain_text(text)
        if blocked:
            expect(cross).to_be_empty()
            expect(out).to_have_class('rx-error')
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")

    def tool(id):
        page.goto(source+'#meds/t/'+id)
        expect(form).to_be_visible()

    def profile(age):
        q('.rx-case-link').click()
        edit=q('.rx-case-editor')
        field('scale').select_option('years')
        field('age').fill(str(age))
        field('kg').fill('60')
        edit.locator(':scope > .rx-confirm input').check()
        edit.locator('button[type=submit]').click()
        expect(edit).to_have_count(0)

    profile(60)
    tool('infusion')
    form.locator('.rx-case-weight').click()
    fill(doseUnit='mcgMin',rate='0,05',stockUnit='mg',stock=4,final=50)
    speed='2,25 мл/год' if uk else '2.25 mL/h'
    run_check(speed)
    expect(cross).to_contain_text('не перевірено' if uk else 'limit not checked')
    fill(maxRate='.04')
    form.locator('button[type=submit]').click()
    expect(field('maxRate')).to_have_attribute('aria-invalid','true')
    fill(maxRate='0.04')
    run_check('перевищує' if uk else 'exceeds',True)
    fill(maxRate='0.05',pump='2.25')
    run_check('точний збіг' if uk else 'exact match')
    fill(pump='2.250001')
    run_check('Вища' if uk else 'higher',True)
    fill(doseUnit='mgHour')
    for name in ['rate','maxRate','pump']:
        expect(field(name)).to_have_value('')
    fill(rate='0.003',pump='2.25',stockUnit='mcg')
    expect(field('pump')).to_have_value('')
    expect(field('stock')).to_have_value('')
    fill(stock=4000,pump='2.25')
    run_check(speed)
    expect(cross).to_contain_text('80 мкг/мл' if uk else '80 mcg/mL')
    fill(kg='61',pump='')
    run_check('розрахункове' if uk else 'calculated')
    expect(cross.locator('.rx-warn')).to_be_visible()
    tool('daily')
    fill(kg=60,rate=10,max=500,parts=2,dayMax=800)
    run_check('для дітей' if uk else 'for children',True)
    tool('renal')
    fill(age=60,sex='m',kg=60,unit='mg',cr=1)
    run_check('CrCl',True)
    tool('local')
    profile(14)
    fill(setting='plain',kg=60,priorUnit='mg',used=0,pct='1')
    run_check('дорослих' if uk else 'adults',True)
    fill(used=310)
    run_check('LAST',True)
    assert not errors,errors
    print('PASS',native,lang,width,'infusion entry, pump, limits, missing checks, dosing weight and age',flush=True)
    page.close()


with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    for native in [False,True]:
        for lang,width in [('uk',320),('en',1280)]:
            path='app/src/main/assets/meds/index.html' if native else sys.argv[1]
            source=Path(path).resolve().as_uri()+(f'?lang={lang}&theme=amoled&entry=meds' if native else '')
            run(b,source,native,lang,width)
    b.close()
