"""CHROMIUM=/path/to/chromium python qa/med_case.py web/dist/index.html"""
from pathlib import Path
import os
import sys
from playwright.sync_api import expect, sync_playwright


def exercise(browser, url, native, lang, width):
    page=browser.new_page(viewport={'width':width,'height':870},locale=lang,offline=True,has_touch=True)
    page.set_default_timeout(5500)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.add_init_script("localStorage.setItem('ortho.font','130')")
    page.goto(url+'#meds')
    page.evaluate("document.documentElement.style.fontSize='130%'")
    q=page.locator
    case=q('.rx-case-link')
    edit=q('.rx-case-editor')
    confirm=edit.locator(':scope > .rx-confirm input')
    save=edit.locator('[type=submit]')
    field=lambda k: edit.locator(f'[name="{k}"]')

    def route(path):
        page.goto(url+'#meds/'+path)
        expect(q('.rx h1')).to_be_visible()

    def fit():
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),page.url

    def start(scale,age,weight):
        field('scale').select_option(scale)
        field('age').fill(str(age))
        field('kg').fill(str(weight))
        expect(save).to_be_disabled()
        confirm.check()
        fit()
        save.click()
        expect(edit).to_have_count(0)
        expect(case).not_to_have_class('rx-case-link rx-case-new')
        fit()

    def audit(age,weight,scale):
        # Compare every rendered schedule with eligibility in the existing clinical engine.
        n=page.evaluate("""([age,weight,scale,lang])=>{
          const p=RxMath.patient(weight,age,scale),host=document.createElement('section');
          let count=0;
          for(const d of medCatalog.drugs){
            MedicationReader.paint(host,lang,'d/'+d.id,()=>{});
            const items=host.querySelectorAll('.rx-regimen');
            if(items.length!==d.doses.length||!host.querySelector('.rx-case-inline'))throw Error(d.id);
            items.forEach((el,i)=>{
             const eligible=RxMath.fits(d.doses[i],p);
             // An empty select placeholder also matches :checked. Only a real selection carries a dose choice.
             if(eligible===el.hidden||el.querySelector('input:checked, option:checked:not([value=""]), output:not(:empty), .rx-primary:enabled'))throw Error(d.id+' '+i);
             count++;
            });
          }
          for(const route of ['ortho','diabetes','p/dka','t/renal','tools','protocols']){
            MedicationReader.paint(host,lang,route,()=>{});
            if(!host.querySelector('.rx-case-link'))throw Error(route);
          }
          return count;
        }""",[age,weight,scale,lang])
        assert n==362,n

    case.click()
    field('scale').select_option('days')
    field('age').fill('28')
    field('kg').fill('4')
    expect(confirm).to_be_disabled()
    field('scale').select_option('months')
    expect(field('age')).to_have_value('')
    field('age').fill('1')
    confirm.check()
    field('kg').fill('96')
    expect(confirm).not_to_be_checked()
    expect(save).to_be_disabled()
    start('years',7,'24,5')
    expect(case).to_contain_text('24,5' if lang=='uk' else '24.5')
    audit(7,24.5,'years')
    q('a.rx-row[href="#meds/d/cefazolin"]').click()
    expect(q('.rx-regimen:visible')).to_have_count(3)
    q('.rx-confirm:visible input').first.check()
    q('.rx-primary:visible').first.click()
    expect(q('.rx output:visible').first).to_contain_text('735')
    q('.rx-case-inline').click()
    field('kg').fill('26')
    q('.rx-back').click()
    expect(q('.rx-case-inline')).to_contain_text('24')
    expect(q('.rx output:visible,.rx input:checked')).to_have_count(0)
    route('t/single')
    expect(q('.rx [name=kg]')).to_have_value('')
    q('.rx-case-weight').click()
    expect(q('.rx [name=kg]')).to_have_value('24.5')
    route('d/apixaban')
    q('.rx [name=day]').fill('7')
    case.click()
    start('years',62,'76.345')
    expect(q('.rx [name=day]')).to_have_value('')
    audit(62,76.345,'years')
    route('d/pcc')
    q('.rx [name=inr]').fill('3.5')
    case.click()
    start('days',2,'3.4')
    expect(q('.rx [name=inr]')).to_have_value('')
    audit(2,3.4,'days')
    snapshot=page.evaluate("JSON.stringify([localStorage,sessionStorage,history.state,location.href])")
    assert all(k not in snapshot for k in ('24.5','24,5','76.345','76,345','3.4','3,4')),snapshot
    case.click()
    q('.rx-case-end').first.click()
    q('.rx-case-question button').first.click()
    expect(q('.rx-case-question')).to_be_hidden()
    q('.rx-case-end').first.click()
    q('.rx-case-question .rx-case-end').click()
    expect(q('.rx-case-new')).to_be_visible()
    expect(q('.rx [name=kg]')).to_have_value('')
    case.click()
    start('months',8,9)
    if not native:
        page.goto(url+'#home')
        expect(q('.rx')).to_have_count(0)
        page.go_back()
        expect(q('.rx-case-new')).to_be_visible()
    page.reload()
    expect(q('.rx-case-new')).to_be_visible()
    assert not errors,errors
    print('PASS', 'Android assets in Chrome' if native else 'offline web',lang,width,'1086 regimen checks, validation, return, reset and privacy',flush=True)
    page.close()


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    for native in (False,True):
        for lang,width in [('uk',320),('en',1280)]:
            path='app/src/main/assets/meds/index.html' if native else sys.argv[1]
            url=Path(path).resolve().as_uri()+(f'?lang={lang}&theme=amoled&entry=meds' if native else '')
            exercise(browser,url,native,lang,width)
    browser.close()
