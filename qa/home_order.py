"""Playwright checks for custom navigation, large text and reading position."""
import os
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect

DEFAULT = ['duty', 'radiology', 'notes', 'atlas', 'calculators', 'library']


def check(browser, target, lang, width, scale):
    page = browser.new_page(locale=lang, offline=True, service_workers='block',
                            is_mobile=width < 600, viewport={'width': width, 'height': 820})
    page.set_default_timeout(4500)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda req: errors.append(req.url) if req.url.startswith(('http:', 'https:')) else None)
    page.add_init_script(f"localStorage.setItem('ortho.font', '{scale}')")
    page.goto(target.resolve().as_uri() + '#home')
    q = page.locator

    def route(name):
        page.evaluate("name => location.hash=name", name)
        expect(q('main')).to_have_attribute('data-view', 'reader' if name.startswith('article/') else name)

    def order():
        expect(q('.launchers a')).to_have_count(6)
        return q('.launchers a').evaluate_all("items=>items.map(a=>a.hash.substring(1))")

    def fit():
        assert page.evaluate("""() => document.documentElement.scrollWidth<=innerWidth+1 &&
        [...document.querySelectorAll('.order-arrows button, .module-order li span')].every(el=>
        el.getBoundingClientRect().left >= 0 && el.getBoundingClientRect().right <= innerWidth + 1 &&
        el.scrollWidth<=el.clientWidth+1 && (el.tagName==='SPAN'||(el.offsetWidth>=48 && el.offsetHeight>=48)))""")

    assert order() == DEFAULT
    route('settings')
    for key in ('compactHome', 'resumeFirst', 'fixedPanels', 'left-hand'):
        q('#'+key).check()
    q('.home-settings summary').click()
    expect(q('.order-reset')).to_be_disabled()
    fit()
    up = q('[data-module=notes] [data-move="-1"]')
    for _ in range(2):
        up.click()
    expect(up).to_be_disabled()
    expect(q('[data-module=notes] [data-move="1"]')).to_be_focused()
    assert page.evaluate("document.querySelectorAll('.module-order li').length === 6")
    page.reload()
    for key in ('compactHome', 'resumeFirst', 'fixedPanels', 'left-hand'):
        expect(q('#'+key)).to_be_checked()
    route('home')
    assert order() == ['notes', 'duty', 'radiology', 'atlas', 'calculators', 'library']
    expect(q('.launchers small')).to_have_count(0)
    route('article/ankle-fracture')
    heading = q('article [data-resume-part="1"]').first
    heading.evaluate("el=>window.scrollBy(0,el.getBoundingClientRect().top-document.querySelector('.reader-tools').getBoundingClientRect().bottom+12)")
    page.wait_for_function("JSON.parse(localStorage.getItem('ortho.reading')||'[]').some(m=>m[4]===1)")
    name = heading.inner_text()
    y = page.evaluate('scrollY')
    assert y > 200
    assert not page.evaluate("document.body.classList.contains('dock-away')")
    route('home')
    expect(q('.results > .continue-guide:first-child')).to_be_visible()
    expect(q('.continue-guide')).to_contain_text(name)
    page.reload()
    q('.continue-guide').click()
    expect(q('.reader-tools')).to_be_visible()
    assert abs(page.evaluate('scrollY') - y) <= 15
    route('home')
    # Earlier versions saved only geometry. The next visit should upgrade the mark.
    page.evaluate("""() => {
        const old=JSON.parse(localStorage.getItem('ortho.reading')).at(-1).slice(0,4);
        localStorage.setItem('ortho.reading',JSON.stringify([old]));
    }""")
    page.reload()
    q('.continue-guide').click()
    expect(q('.reader-tools')).to_be_visible()
    assert abs(page.evaluate('scrollY') - y) <= 15
    route('home')
    expect(q('.continue-guide')).to_contain_text(name)
    # A new block in the article can invalidate an old index. Prefer its original section.
    page.evaluate("""() => {
        const mark=JSON.parse(localStorage.getItem('ortho.reading')).at(-1);
        mark[1]=0;
        localStorage.setItem('ortho.reading',JSON.stringify([mark]));
    }""")
    page.reload()
    q('.continue-guide').click()
    expect(q('.reader-tools')).to_be_visible()
    assert abs(heading.evaluate("el=>el.getBoundingClientRect().top-document.querySelector('.reader-tools').getBoundingClientRect().bottom-12")) <= 2
    route('settings')
    q('#remember-recent').uncheck()
    q('.home-settings summary').click()
    q('.order-reset').click()
    expect(q('.order-reset')).to_be_disabled()
    route('home')
    assert order() == DEFAULT
    expect(q('.continue-guide')).to_have_count(0)
    assert page.evaluate("localStorage.getItem('ortho.reading')===null")
    page.evaluate("""localStorage.setItem('ortho.homeOrder',JSON.stringify(['atlas','broken','atlas','notes',42]))""")
    page.reload()
    assert order() == ['atlas','notes','duty','radiology','calculators','library']
    assert not errors, errors
    print('PASS', target.name, width, lang, scale, 'order, focus, controls, restore, migration, reset, invalid preferences', flush=True)
    page.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
        for path in map(Path, sys.argv[1:] or ['web/dist/index.html']):
            for params in [('uk-UA', 320, 130), ('en-GB', 390, 100), ('uk-UA', 1100, 100)]:
                check(browser, path, *params)
        browser.close()
