"""Offline regression for the article's own sticky menu and fixed actions.
Pass the saved ACS page, Blogger widget CSS and a Chromium executable.
"""
from pathlib import Path
import sys
from catalog161 import JS, sync_playwright

URL = "https://www.drshlemko.com/2026/12/blog-post_31.html?m=1"


def check(browser, html, css, w, h, locale):
    page = browser.new_page(viewport={"width": w, "height": h}, is_mobile=True,
                            has_touch=True, locale=locale)
    page.set_default_timeout(8000)

    def route(r):
        if r.request.url == URL:
            r.fulfill(body=html, content_type="text/html; charset=utf-8")
        elif "css_bundle" in r.request.url:
            r.fulfill(body=css, content_type="text/css")
        else:
            r.abort()

    def script(st, sb):
        return JS.substitute(t=111, b=106, st=st, sb=sb, ms=230 if st < 111 else 210)

    page.route("**/*", route)
    page.add_init_script(script(111, 106))
    page.goto(URL, wait_until="domcontentloaded")
    page.locator("#vsACS #toc").wait_for()
    # Reproduce the transition between sections 05 and 06 in the report.
    page.locator("#vsACS #thigh").evaluate("""el => {
        scrollTo({top: scrollY + el.getBoundingClientRect().top - innerHeight * .6, behavior:'instant'});
    }""")
    page.wait_for_timeout(500)
    initial = page.evaluate("scrollY")
    assert initial > 2000
    for top, bottom in [(111, 106), (0, 24), (111, 106), (0, 24), (111, 106)]:
        page.evaluate(script(top, bottom))
        page.wait_for_timeout(400)
        state = page.evaluate("""() => {
            const root=document.querySelector('#vsACS').shadowRoot;
            const nav=root.querySelector('nav'), dock=root.querySelector('.dock6');
            const visible = [...root.querySelectorAll('nav button,nav select,.dock6 button')].every(el=>{
              const r=el.getBoundingClientRect();
              return el.contains(root.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
            });
            return [nav.getBoundingClientRect().top,innerHeight-dock.getBoundingClientRect().bottom,
                    getComputedStyle(dock).boxShadow,visible,scrollY,
                    root.querySelectorAll('#ortho-native-safe-area').length];
        }""")
        if top == 0:
            assert page.locator("#vsACS #toc").input_value() == "leg"
            if len(sys.argv) > 4:
                page.screenshot(path=str(Path(sys.argv[4]) / f"leg-{w}.png"))
        assert state == [top, bottom + 8, "none", True, initial, 1], (w, h, top, state)
    print("PASS", locale, w, h, "sticky menu, dock, touch targets and scroll position", flush=True)
    page.close()


if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=sys.argv[3])
        for width, height, language in [(400, 890, "en-US"), (320, 640, "uk-UA"), (411, 915, "uk-UA")]:
            check(browser, Path(sys.argv[1]).read_text(), Path(sys.argv[2]).read_text(), width, height, language)
        browser.close()
