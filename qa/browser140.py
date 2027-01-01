"""Check the installed site, kiosk layout and external reader against a live origin."""
from pathlib import Path
import os, sys
from playwright.sync_api import sync_playwright

base = sys.argv[1].rstrip('/') + '/'
screens = Path(sys.argv[2])
screens.mkdir(exist_ok=True)
proxy = os.environ.get("HTTPS_PROXY")


def check(browser, width, height, lang, theme):
    phone = width < 700
    ctx = browser.new_context(viewport=dict(width=width, height=height), is_mobile=phone,
                              has_touch=phone, locale=lang, color_scheme=theme,
                              ignore_https_errors=True)
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(10000)
    page.goto(base, wait_until="domcontentloaded", timeout=70000)
    page.wait_for_selector('.launchers')
    page.wait_for_function("document.querySelector('#expand-view .glyph')!==null")
    q = page.locator

    def capture(label):
        page.screenshot(path=screens / f"{width}-{lang}-{label}.png", animations="disabled")

    def layout():
        assert page.evaluate("""()=>{
          const box=s=>document.querySelector(s).getBoundingClientRect();
          const a=box('.actions'),b=box('.brand'),n=box('#nav');
          return a.left>b.right&&a.right<=innerWidth&&b.left>=0&&n.bottom<=innerHeight+1&&
           document.documentElement.scrollWidth<=innerWidth+1;
        }"""), (width, page.url)

    layout()
    capture('home')
    assert page.evaluate('document.documentElement.lang') == lang
    q('#language').click()
    assert page.evaluate('document.documentElement.lang') != lang
    q('#language').click()
    page.evaluate('scrollTo(0,580)')
    if page.evaluate('scrollY') > 48:
        page.wait_for_selector('body.dock-away',state='attached')
        page.wait_for_timeout(350)
        assert q('header').bounding_box()['y'] < -40
        assert q('#nav').bounding_box()['y'] >= height
        page.evaluate('scrollTo(0,0)')
        page.wait_for_selector('body:not(.dock-away)',state='attached')
        page.wait_for_timeout(350)
    q('nav a[href="#browser"]').click()
    page.wait_for_selector('#publications')
    layout()
    assert page.evaluate("""()=>{
      const r=s=>document.querySelector(s).getBoundingClientRect();
      return r('#publications').top>=r('.actions').bottom&&r('#publications').bottom<=r('#nav').top;
    }""")
    q('#actions').click()
    q('#options a[href="#browser/library"]').click()
    page.wait_for_function("document.querySelector('#publications')?.src.includes('blog-page.html')")
    site = page.frame_locator('#publications')
    site.locator('#vs-library .ml-tools').wait_for(timeout=70000)
    site.locator('#vs-library .ml-row').nth(8).scroll_into_view_if_needed(timeout=18000)
    page.wait_for_timeout(750)
    capture("library")
    assert page.evaluate("document.elementFromPoint(innerWidth/2,innerHeight/2).id==='publications'")
    q('#expand-view').click()
    page.wait_for_function("document.fullscreenElement || document.body.classList.contains('view-fallback')")
    assert page.evaluate("document.fullscreenElement===document.documentElement || document.body.classList.contains('view-fallback')")
    assert not q('header').is_visible() and not q('#nav').is_visible()
    assert q('#publications').bounding_box()['y'] == 0
    capture('full')
    if q('#leave-view').is_visible():
        q('#leave-view').click()
    else:
        page.evaluate('document.exitFullscreen()')
    page.wait_for_selector('body:not(.wide-view)',state='attached')
    q('#reload-site').click()
    site.locator('#vs-library .ml-tools').wait_for(timeout=70000)
    q('nav a[href="#home"]').click()
    page.wait_for_selector('.launchers')
    page.evaluate("location.hash='article/distal-radius'")
    page.wait_for_selector('.reader-tools')
    page.evaluate('scrollBy(0,900)')
    page.wait_for_selector('body.dock-away',state='attached')
    page.wait_for_timeout(450)
    capture('reader')
    assert q('.reader-tools').bounding_box()['y'] < 6
    page.evaluate('scrollBy(0,-260)')
    page.wait_for_selector('body:not(.dock-away)',state='attached')
    page.wait_for_timeout(420)
    assert q('.reader-tools').bounding_box()['y'] >= q('.actions').bounding_box()['y'] + 48
    page.wait_for_function("navigator.serviceWorker.controller!==null",timeout=100000)
    ctx.set_offline(True)
    page.goto(base+'?offline=1#home',wait_until='domcontentloaded')
    page.wait_for_selector('.launchers')
    q('nav a[href="#browser"]').click()
    page.wait_for_selector('.site-status a[href="#library"]')
    assert not q('#publications').count()
    q('.site-status a[href="#library"]').click()
    page.wait_for_selector('main[data-view=library] .entry-row')
    assert not errors, errors
    print('PASS',width,height,lang,theme,'library, fullscreen, reload, article, offline',flush=True)
    ctx.close()


with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),
                          proxy={'server':proxy,'bypass':'127.0.0.1,localhost'} if proxy else None)
    for profile in [(390,844,'uk','light'), (1366,850,'en','dark')]:
        check(b,*profile)
