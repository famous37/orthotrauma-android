"""Exercise the embedded website layout when native fullscreen is unavailable.

Run with the URL of a served build. The third-party frame is stubbed so a
slow connection cannot affect measurements. browser140.py covers the live site.
"""
import os
import sys
from playwright.sync_api import sync_playwright


def check(browser, base, width, height):
    page = browser.new_page(
        viewport={"width": width, "height": height}, is_mobile=width < 900,
        has_touch=width < 900, locale="en",
    )
    page.add_init_script("""
        Object.defineProperty(document,'fullscreenEnabled',{value:false});
        localStorage.setItem('ortho.font','130');
    """)
    page.route("https://www.drshlemko.com/**", lambda route: route.fulfill(
        content_type="text/html", body="<h1>Test</h1>"
    ))
    page.goto(base + "?lang=uk#browser")
    page.wait_for_selector("#publications")
    assert page.evaluate("document.documentElement.lang==='uk'")

    def box(selector):
        return page.locator(selector).bounding_box()

    def normal_layout():
        actions, brand, nav, view = map(box, (".actions", ".brand", "#nav", "#publications"))
        assert actions["x"] + actions["width"] <= width + 1
        assert brand["x"] + brand["width"] <= actions["x"]
        assert actions["y"] + actions["height"] <= view["y"]
        assert view["y"] + view["height"] <= nav["y"]

    normal_layout()
    page.click("#expand-view")
    page.wait_for_selector("#leave-view")
    frame = box("#publications")
    assert frame["y"] + frame["height"] <= box("#leave-view")["y"]
    page.click("#leave-view")
    normal_layout()
    page.click("#language")
    page.reload()
    page.wait_for_selector("#publications")
    assert page.evaluate("document.documentElement.lang==='en'")
    print("PASS fallback and language", width, height)
    page.close()


if __name__ == "__main__":
    with sync_playwright() as api:
        browser = api.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
        for size in [(320, 640), (360, 800), (375, 812), (412, 915),
                     (844, 390), (768, 1024), (1440, 900)]:
            check(browser, sys.argv[1].rstrip("/") + "/", *size)
        browser.close()
