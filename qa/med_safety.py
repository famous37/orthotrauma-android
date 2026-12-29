"""CHROMIUM=/path/to/chromium python qa/med_safety.py web/dist/index.html"""
import os
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect


def check_form(browser, path, native, lang, width):
    uk = lang == 'uk'
    page = browser.new_page(locale=lang, viewport={'width': width, 'height': 810}, offline=True)
    page.set_default_timeout(5000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.add_init_script("localStorage.setItem('ortho.font','130')")
    base = path.resolve().as_uri() + (f'?lang={lang}&theme=amoled' if native else '')
    page.goto(base+'#meds/t/local')
    page.evaluate("document.documentElement.style.fontSize='130%'")
    form = page.locator('.rx form')
    out = form.locator('output')
    review = form.locator('.rx-check')
    last = out.locator('a[href="#meds/p/last"]')

    def field(key):
        return form.locator(f'[name="{key}"]')

    def set_fields(**values):
        for key, value in values.items():
            control = field(key)
            if control.evaluate('e=>e.tagName') == 'SELECT':
                control.select_option(str(value))
            else:
                control.fill(str(value))
        expect(out).to_be_empty()
        expect(review).to_be_empty()

    def submit(text, kind='ok'):
        form.locator('button[type=submit]').click()
        expect(out).to_contain_text(text)
        assert ('rx-error' in out.get_attribute('class')) == (kind != 'ok')
        if kind != 'ok':
            expect(review).to_be_empty()
        expect(last).to_have_count(int(kind == 'prior'))
        assert page.evaluate('''document.documentElement.scrollWidth<=innerWidth+1 &&
            [...document.querySelectorAll('.rx form,.rx output,.rx-check,.rx label,.rx select')].every(
                el=>el.scrollWidth<=el.clientWidth+2)'''), (base, width, text)

    def clear():
        form.locator('button[type=button]').click()
        expect(out).to_be_empty()
        expect(review).to_be_empty()
        assert form.evaluate('f=>Array.from(f.querySelectorAll("select,input")).every(e=>!e.disabled&&!e.value)')

    set_fields(setting='plain', kg=80, priorUnit='ml05', used=20, pct='1', plan='19,999')
    submit('299,99' if uk else '299.99')
    expect(review).to_contain_text('20 мл × 5 мг/мл = 100 мг' if uk else '20 mL × 5 mg/mL = 100 mg')
    set_fields(plan=20)
    submit('Не вводьте' if uk else 'Do not give', 'planned')
    set_fields(pct='0.5')
    expect(field('plan')).to_have_value('')
    submit('40 мл' if uk else '40 mL')
    set_fields(priorUnit='ml1')
    expect(field('used')).to_have_value('')
    expect(field('used').locator('..')).to_contain_text('мл 1%' if uk else 'mL of 1%')
    set_fields(kg='30,3', used='13.635', pct='')
    submit('LAST', 'prior')
    set_fields(setting='mixed')
    expect(field('used')).to_be_hidden()
    submit('додаються' if uk else 'additive', 'outside')
    set_fields(setting='plain')
    expect(field('used')).to_be_visible()
    expect(field('kg')).to_have_value('')
    set_fields(setting='unknown')
    submit('непридатна' if uk else 'Outside', 'outside')
    clear()

    page.goto(base+'#meds/t/dilute')
    set_fields(solution='ready', stockUnit='pct', stock='1', targetUnit='mcg', target=2000,
               final=50, step='0.1')
    assert field('step').evaluate('e=>[...e.options].slice(1).map(x=>+x.value)') == [.01,.02,.05,.1,.2,.5,1,2,5]
    submit('40 мл' if uk else '40 mL')
    expect(review).to_contain_text('10 → 2 мг/мл' if uk else '10 → 2 mg/mL')
    expect(review).to_contain_text('100 мг' if uk else '100 mg')
    set_fields(stockUnit='mg')
    expect(field('stock')).to_have_value('')
    expect(field('target')).to_have_value('2000')
    set_fields(stock=10, targetUnit='mg')
    expect(field('target')).to_have_value('')
    set_fields(target='0,25', final=10)
    submit('Не округлюйте' if uk else 'Do not round', 'precision')
    set_fields(step='0.05')
    submit('0,25 мл' if uk else '0.25 mL')
    set_fields(stockUnit='mcg', stock=50, targetUnit='mcg', target=5)
    submit('9 мл' if uk else '9 mL')
    expect(review).to_contain_text('50 мкг' if uk else '50 mcg')
    set_fields(solution='other')
    expect(field('final')).to_be_hidden()
    submit('порошку' if uk else 'powders', 'outside')
    clear()
    assert not errors, errors
    print('PASS', 'Android assets in Chrome' if native else 'offline browser', lang, width, '130%')
    page.close()


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM'), args=['--disable-gpu'])
    for native, path in [(True, Path('app/src/main/assets/meds/index.html')), (False, Path(sys.argv[1]))]:
        for language, width in [('uk', 320), ('en', 1280)]:
            check_form(browser, path, native, language, width)
    browser.close()
