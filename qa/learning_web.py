"""Exercise the shared course without making live requests or using patient data."""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

STORAGE = 'ot.learning.v1'
ROOT = Path(__file__).resolve().parents[1]


def exercises(page, native=False):
    q = page.locator
    run = page.evaluate

    def fit():
        assert run("""() => document.documentElement.scrollWidth<=innerWidth+1 &&
          [...document.querySelectorAll('.otl-root :is(button,select)')].filter(x=>x.offsetHeight)
           .every(x=>x.offsetHeight>=47 && x.getBoundingClientRect().left>=-1 &&
            x.getBoundingClientRect().right<=innerWidth+1)""")

    def switch():
        if native:
            run("""() => orthoLessonSettings({lang:document.documentElement.lang==='uk'?'en':'uk',dark:true,font:130})""")
        else:
            q('#language').click()

    dashboard = q('.otl-root[data-screen=menu]')
    expect(dashboard).to_be_visible()
    expect(q('.otl-hero')).to_contain_text('0 / 196')
    expect(q('.otl-tile')).to_have_count(6)
    fit()
    run("localStorage.setItem('ortho.testBoundary', 'untouched')")
    before = run("Object.keys(localStorage)")
    q('[data-kind=image]').click()
    q('.otl-limit').select_option('1')
    q('.otl-guide').select_option('ankle-fracture')
    q('[data-start]').click()
    expect(q('.otl-answer')).to_have_count(0)
    expect(q('[data-rating]')).to_have_count(0)
    image = q('.otl-picture img')
    image.evaluate("img=>img.decode()")
    original = image.get_attribute('src')
    assert original.startswith('/studies/') if native else original.startswith('data:image/')
    q('.otl-picture').click()
    q('[data-scale="4"]').click()
    assert q('.otl-frame').evaluate('e=>e.scrollWidth>=3.9*e.clientWidth')
    if native:
        assert run('orthoLesson.back()')
    else:
        page.keyboard.press('Escape')
    expect(q('dialog.otl-zoom')).to_have_count(0)
    assert run('localStorage.getItem("ot.learning.v1")') is None
    switch()
    assert image.get_attribute('src') == original
    expect(q('.otl-answer')).to_have_count(0)
    q('[data-reveal]').click()
    expect(q('.otl-answer h3')).to_have_count(3)
    expect(q('.otl-answer .otl-body')).to_be_visible()
    expect(q('.otl-answer .otl-details')).to_contain_text('https://')
    fit()
    switch()
    expect(q('.otl-answer')).to_be_visible()
    if native:
        assert run('orthoLesson.back()')
    else:
        q('.otl-pause').click()
    q('[data-resume]').click()
    expect(q('.otl-answer')).to_be_visible()
    q('[data-rating=again]').click()
    expect(q('.otl-root[data-screen=summary]')).to_be_visible()
    assert run('Object.keys(localStorage)').count(STORAGE) == 1
    assert set(run('Object.keys(localStorage)')) - set(before) <= {STORAGE, 'ortho.lang'}
    q('.otl-primary').click()
    assert image.get_attribute('src') == original
    q('[data-reveal]').click()
    q('[data-rating=good]').click()
    q('.otl-done').click()
    expect(q('.otl-hero')).to_contain_text('1 / 196')
    expect(q('[data-start]')).to_be_disabled()
    q('.otl-mode').select_option('all')
    q('[data-start]').click()
    q('.otl-skip').click()
    expect(dashboard).to_be_visible()
    records = run('JSON.parse(localStorage.getItem("ot.learning.v1"))')
    assert len(records) == 1 and records['image:study_ankle'][:2] == [2, 1]
    page.reload()
    if native:
        run("orthoLessonSettings({lang:'uk',dark:true,font:130})")
    expect(q('.otl-hero')).to_contain_text('1 / 196')
    q('.otl-details summary').click()
    q('.otl-reset').click()
    q('.otl-cancel').click()
    assert run('JSON.parse(localStorage.getItem("ot.learning.v1"))') == records
    q('.otl-reset').click()
    q('.otl-confirm').click()
    expect(q('.otl-hero')).to_contain_text('0 / 196')
    assert run('localStorage.getItem("ot.learning.v1")') is None
    assert run('localStorage.getItem("ortho.testBoundary")') == 'untouched'
    # Exercise every type, including both answer and grade isolation on skip.
    for kind in ('case', 'decision', 'fixation', 'anatomy', 'pitfall'):
        q(f'[data-kind={kind}]').click()
        q('.otl-limit').select_option('1')
        q('[data-start]').click()
        expect(q('.otl-answer')).to_have_count(0)
        q('[data-reveal]').click()
        expect(q('.otl-body')).to_be_visible()
        expect(q('.otl-citations')).to_contain_text('https://')
        fit()
        q('.otl-skip').click()
        expect(dashboard).to_be_visible()
    assert run('localStorage.getItem("ot.learning.v1")') is None


def web(browser, file, locale, width):
    page = browser.new_page(locale=locale, viewport={'width': width, 'height': 820}, offline=True,
                            color_scheme='dark' if width<400 else 'light', service_workers='block',
                            is_mobile=width<500, has_touch=width<500)
    page.set_default_timeout(6000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda req: errors.append(req.url) if req.url.startswith(('http:', 'https:')) else None)
    if width == 320:
        page.add_init_script("localStorage.setItem('ortho.font','130')")
    page.goto(file.resolve().as_uri()+'#home')
    page.locator('main a[href="#learning"]').click()
    exercises(page)
    page.locator('.otl-heading a').click()
    expect(page.locator('main')).to_have_attribute('data-view', 'home')
    page.evaluate("location.hash='library'")
    page.locator('main a[href="#learning"]').click()
    expect(page.locator('.otl-heading a')).to_have_attribute('href','#library')
    # A blocked store must not prevent access to teaching material.
    page.add_init_script("""Object.defineProperty(window,'localStorage',{get(){throw Error('offline')}})""")
    page.reload()
    expect(page.locator('.otl-root [role=alert]')).to_be_visible()
    page.locator('[data-start]').click()
    page.locator('[data-reveal]').click()
    page.locator('[data-rating=hard]').click()
    expect(page.locator('.otl-number')).to_contain_text('2 / 10')
    assert not errors, errors
    page.close()
    print('PASS',file.name,locale,width,'6 modes of practice, source, zoom, pause, language, retry, restore, reset, isolation',flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
        for target in map(Path,sys.argv[1:] or ['web/dist/index.html']):
            for locale,width in [('uk-UA',320),('en-GB',1100)]:
                web(browser,target,locale,width)
        browser.close()
