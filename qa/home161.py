"""Pass the saved homepage HTML, Blogger's bundled widget CSS, and optionally Chromium."""
from pathlib import Path
import sys
from catalog161 import accessible, script, sync_playwright

URL = "https://www.drshlemko.com/?m=1"


def check(browser, html, css, width, height):
    page = browser.new_page(viewport={"width": width, "height": height}, is_mobile=True,
                            has_touch=True, locale="en-US")
    page.set_default_timeout(4000)

    def serve(route):
        if route.request.url == URL:
            route.fulfill(body=html, content_type="text/html; charset=utf-8")
        elif "css_bundle" in route.request.url:
            route.fulfill(body=css, content_type="text/css")
        else:
            route.abort()

    page.route("**/*", serve)
    page.add_init_script(script(111, 106))
    page.goto(URL, wait_until="domcontentloaded")
    page.wait_for_timeout(600)
    for top, bottom in ((111, 106), (47, 0), (0, 0), (111, 106)):
        page.evaluate(script(top, bottom))
        page.evaluate("scrollTo({top:0,behavior:'instant'})")
        page.wait_for_timeout(300)
        for button in ("#dsSearch", "#drsFooterToolsButton", *[
                f".vk-navmenu li:nth-child({n}) a" for n in range(1, 5)]):
            accessible(page, button, top, bottom)
        page.locator("#drsFooterToolsButton").click()
        page.wait_for_timeout(300)
        accessible(page, "#drsFooterToolsClose", top, bottom)
        page.locator("#drsFooterToolsClose").click()
        page.wait_for_timeout(300)
        page.evaluate("scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})")
        page.wait_for_timeout(200)
        accessible(page, "#blog-pager-older-link a", top, bottom)
        print("PASS", "homepage", width, height, "insets", top, bottom, flush=True)
    page.close()


if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=sys.argv[3] if len(sys.argv) > 3 else None)
        for w, h in ((320, 640), (400, 889), (900, 480)):
            check(browser, Path(sys.argv[1]).read_text(), Path(sys.argv[2]).read_text(), w, h)
        browser.close()
