"""Synthetic data only. Test shared Android assets in Chromium and any supplied HTML copies."""
import os
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect


def test(browser, path, native, lang, width):
    page=browser.new_page(locale=lang,offline=True,viewport={'width':width,'height':860})
    page.set_default_timeout(4500)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.add_init_script("localStorage.setItem('ortho.font','130')")
    base=path.resolve().as_uri()+(f'?lang={lang}&theme=amoled' if native else '')
    q=page.locator
    def drug(key,scale,age,kg):
        page.goto(base+'#meds/d/'+key)
        page.wait_for_function("id=>document.querySelector('.rx h1')?.textContent.includes(medCatalog.drugs.find(d=>d.id===id).name[document.documentElement.lang==='uk'?0:1])",arg=key)
        page.evaluate("document.documentElement.style.fontSize='130%'")
        q('.rx [name=scale]').select_option(scale)
        q('.rx [name=age]').fill(str(age))
        q('.rx [name=kg]').fill(str(kg))
    def fit():
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    row=q('.rx-regimen:visible')
    check=row.locator('.rx-confirm input')
    run=row.locator('.rx-primary')
    out=row.locator('output')
    def calc():
        check.check()
        run.click()
        expect(out).to_be_visible()
        fit()
    def cleared():
        expect(out).to_be_empty()
        expect(check).not_to_be_checked()
        expect(run).to_be_disabled()
    drug('pcc','years',58,120)
    q('[name=inr]').fill('6,01')
    calc()
    expect(out).to_contain_text('5000')
    expect(out).to_contain_text('100 × 50')
    q('[name=inr]').fill('6')
    cleared()
    calc()
    expect(out).to_contain_text('3500')
    expect(out).to_contain_text('100 × 35')
    for name,age,kg,low,high in [
        ('apixaban',8,25,'29,999','30'),('dabigatran',11,32,'50','50.001'),
        ('rivaroxaban',4,18,'49.999','50')]:
        drug(name,'years',age,kg)
        if name=='apixaban':
            q('[name=day]').fill('7')
        egfr=row.locator('[name=egfr]')
        expect(check).to_be_disabled()
        egfr.fill(low)
        expect(check).to_be_disabled()
        egfr.fill(high)
        calc()
        egfr.fill(low)
        cleared()
        expect(check).to_be_disabled()
        egfr.fill(high)
        calc()
        q('[name=kg]').fill(str(kg+1))
        expect(egfr).to_have_value('')
        cleared()
        expect(check).to_be_disabled()
    for name,age,kg in [('apixaban',1,4),('rivaroxaban',7,8)]:
        drug(name,'months',age,kg)
        if name=='apixaban':
            q('[name=day]').fill('1')
        select=row.locator('[name=renalVerified]')
        expect(check).to_be_disabled()
        select.select_option('verified')
        calc()
        select.select_option('outside')
        cleared()
        expect(check).to_be_disabled()
    drug('heparin','days',14,3)
    expect(q('.rx [name=ufhBolus]:visible')).to_have_count(0)
    expect(q('.rx .rx-manual')).to_have_count(0)
    drug('heparin','years',16,50)
    order=row.locator('[name=ufhBolus]')
    order.fill('100')
    calc()
    expect(out).to_contain_text('5000')
    order.fill('28')
    cleared()
    calc()
    expect(out).not_to_contain_text('1400')
    q('.rx [name=kg]').fill('50,001')
    expect(order).to_have_value('')
    order.fill('100')
    calc()
    expect(out).not_to_contain_text('5000')
    q('.rx [name=age]').fill('18')
    expect(q('.rx [name=ufhBolus]:visible')).to_have_count(0)
    drug('fondaparinux','years',7,22)
    expect(row).to_contain_text('калібруванням для фондапаринуксу' if lang=='uk' else 'fondaparinux-calibrated')
    calc()
    assert not errors,errors
    print('PASS',path.name,lang,width,'PCC caps, renal limits, stale results, UFH and fondaparinux')
    page.close()


with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
    for native,path in [(True,Path('app/src/main/assets/meds/index.html'))]+[(False,Path(i)) for i in sys.argv[1:]]:
        for lang,width in [('uk',320),('en',1280)]:
            test(browser,path,native,lang,width)
    browser.close()
