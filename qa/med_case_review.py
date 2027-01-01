"""CHROMIUM=/path/to/chromium python qa/med_case_review.py web/dist/index.html"""
from pathlib import Path
import os
import sys
from playwright.sync_api import sync_playwright, expect


def run(browser, source, native, lang, width):
    page=browser.new_page(locale=lang,offline=True,viewport={'width':width,'height':895})
    page.set_default_timeout(5500)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.add_init_script("localStorage.setItem('ortho.font','130')")
    page.goto(source+'#meds/d/cefazolin')
    page.evaluate("document.documentElement.style.fontSize='130%'")
    q=page.locator
    editor=q('.rx-case-editor')
    use=editor.locator(':scope > .rx-confirm input')
    save=editor.locator('button[type=submit]')
    card=q('.rx-case-findings')
    link=q('.rx-case-link')
    allergies=q('.rx-case-allergies')
    medicines=q('.rx-case-medicines')
    def fit():
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),page.url

    def add(panel,id,query=None):
        if query:
            panel.locator('input[type=search]').fill(query)
        panel.locator('.rx-case-controls select').select_option(id)
        expect(save).to_be_disabled()
        panel.locator('.rx-case-add').click()
        expect(use).not_to_be_checked()
        fit()

    def alert(code):
        return q('[data-issue="'+code+'"]')

    def accept():
        use.check()
        save.click()
        expect(card).to_be_visible()
        fit()

    def visit(id):
        page.goto(source+'#meds/d/'+id)
        expect(card).to_be_visible()

    link.click()
    editor.locator('[name=scale]').select_option('years')
    editor.locator('[name=age]').fill('68')
    editor.locator('[name=kg]').fill('72.234')
    allergies.locator('summary').click()
    allergies.locator('[name=allergies]').select_option('listed')
    expect(use).to_be_disabled()
    add(allergies,'cefazolin','цефаз')
    add(allergies,'amoxicillin','amoxi')
    expect(allergies.locator('.rx-case-controls select option[value=cefazolin]')).to_have_count(0)
    allergies.locator('summary').click()
    medicines.locator('summary').click()
    medicines.locator('[name=medicines]').select_option('partial')
    add(medicines,'rifampicin','rifamp')
    add(medicines,'ibuprofen')
    use.check()
    add(medicines,'ibuprofen')
    expect(alert('repeated-entry')).to_have_count(1)
    add(medicines,'naproxen')
    expect(alert('multiple-nsaids')).to_have_count(1)
    expect(alert('multiple-nsaids').locator('a').first).to_have_attribute('rel','noopener noreferrer')
    fit()
    accept()
    expect(alert('allergy-match')).to_have_count(1)
    expect(q('.rx-regimen:visible').first).to_be_visible()
    expect(q('.rx-regimen .rx-primary,.rx-regimen .rx-manual')).to_have_count(0)
    q('.rx-dose-start+button.rx-case-end').click()
    expect(card).to_be_focused()
    visit('amoxicillin-clavulanate')
    expect(alert('allergy-amoxicillin')).to_have_count(1)
    visit('apixaban')
    expect(alert('rifampicin-doac')).to_have_count(1)
    expect(alert('anticoagulant-bleeding')).to_have_count(1)
    expect(alert('repeated-entry')).to_have_count(0)
    visit('naproxen')
    expect(q('.rx-regimen .rx-primary:visible')).to_have_count(0)
    expect(card).not_to_contain_text('заблоковано' if lang=='uk' else 'blocked')
    expect(alert('multiple-nsaids')).to_have_count(1)
    link.click()
    editor.locator('[name=age]').fill('8')
    editor.locator('[name=kg]').fill('30')
    accept()
    expect(q('.rx-regimen:visible')).to_have_count(1)
    expect(q('.rx-regimen .rx-primary')).to_have_count(0)
    expect(card).to_contain_text('заблоковано' if lang=='uk' else 'blocked')
    expect(alert('repeated-entry')).to_have_count(0)
    expect(alert('multiple-nsaids')).to_have_count(1)
    visit('ibuprofen')
    expect(alert('repeated-entry')).to_have_count(1)
    expect(q('.rx-regimen .rx-primary,.rx-regimen .rx-manual')).to_have_count(0)
    link.click()
    medicines.locator('summary').click()
    expect(medicines.locator('.rx-case-list button')).to_have_count(4)
    medicines.locator('.rx-case-list button').nth(1).click()
    expect(alert('repeated-entry')).to_have_count(0)
    expect(alert('multiple-nsaids')).to_have_count(1)
    medicines.locator('input[type=search]').fill('not_in_catalogue')
    expect(use).to_be_disabled()
    medicines.locator('input[type=search]').fill('')
    accept()
    expect(alert('repeated-entry')).to_have_count(0)
    assert 'rifampicin' not in page.evaluate("JSON.stringify([localStorage,sessionStorage,history.state,location.href])")
    visit('cefazolin')
    link.click()
    editor.locator('.rx-case-allergies summary').click()
    for _ in range(2):
        allergies.locator('.rx-case-list button').first.click()
    allergies.locator('[name=allergies]').select_option('none')
    accept()
    expect(alert('allergy-match')).to_have_count(0)
    expect(q('.rx-confirm input:visible').first).not_to_be_checked()
    expect(q('.rx-regimen .rx-primary:visible').first).to_be_disabled()
    expect(card).to_contain_text('Немає відомих алергій' if lang=='uk' else 'No known drug allergies')
    link.click()
    editor.locator('[name=age]').fill('68')
    editor.locator('[name=kg]').fill('72')
    medicines.locator('summary').click()
    for drug in ['vancomycin','prednisolone','colchicine']:
        add(medicines,drug)
    accept()
    for drug,code in [('gentamicin','gentamicin-vancomycin'),
                      ('piperacillin-tazobactam','vancomycin-piperacillin'),
                      ('levofloxacin','quinolone-steroid'),
                      ('erythromycin','colchicine-erythromycin')]:
        visit(drug)
        expect(alert(code)).to_be_visible()
        expect(alert(code).locator('a').first).to_have_attribute('rel','noopener noreferrer')
        fit()
    visit('cefazolin')
    expect(alert('quinolone-steroid')).to_have_count(0)
    link.click()
    q('.rx-case-end').first.click()
    q('.rx-case-question .rx-case-end').click()
    expect(q('.rx-case-new')).to_be_visible()
    link.click()
    expect(q('[name=allergies]')).to_have_value('unknown')
    expect(q('[name=medicines]')).to_have_value('unknown')
    expect(q('.rx-case-list button')).to_have_count(0)
    assert not errors,errors
    print('PASS',native,lang,width,'case lists, pending choices, ingredient, duplicates, interactions, links and clearing',flush=True)
    page.close()


with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    for native in [False,True]:
        for lang,width in [('uk',320),('en',1280)]:
            path='app/src/main/assets/meds/index.html' if native else sys.argv[1]
            source=Path(path).resolve().as_uri()+(f'?lang={lang}&theme=amoled&entry=meds' if native else '')
            run(b,source,native,lang,width)
    b.close()
