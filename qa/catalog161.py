"""Offline WebView CSS checks. Pass the saved /p/blog-page.html catalog and optionally Chromium."""
from pathlib import Path
from string import Template
import sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
URL = "https://www.drshlemko.com/p/blog-page.html"
KOTLIN = (ROOT / "app/src/main/java/com/drshlemko/orthotrauma/BrowserClearance.kt").read_text()
JS = Template(KOTLIN.split('return """', 1)[1].split('""".trimIndent()', 1)[0])
FIXTURE = (ROOT / "qa/fixture161.py").read_text().split('val doc = """', 1)[1].split('"""', 1)[0]


def script(top, bottom, hidden=False):
    return JS.substitute(t=float(top), b=float(bottom), st=32.0 if hidden else float(top),
                         sb=24.0 if hidden else float(bottom), ms=230 if hidden else 210)


def accessible(page, selector, top, bottom):
    element = page.locator(selector)
    box = element.bounding_box()
    assert box and box["y"] >= top - 1, (selector, box, top)
    assert box["y"] + box["height"] <= page.viewport_size["height"] - bottom + 1, (selector, box, bottom)
    for fraction in (0.2, 0.8):
        assert element.evaluate("""(el, fraction) => {
            const r = el.getBoundingClientRect();
            return el.contains(document.elementFromPoint(r.x + fraction * r.width, r.y + r.height / 2));
        }""", fraction), (selector, box)


def check(browser, width, height, catalog=None):
    page = browser.new_page(viewport={"width": width, "height": height}, is_mobile=True,
                            has_touch=True, locale="uk-UA")
    page.set_default_timeout(3500)
    page.route("**/*", lambda r: r.fulfill(body=catalog or FIXTURE, content_type="text/html; charset=utf-8")
               if r.request.resource_type == "document" and r.request.url == URL else r.abort())
    page.add_init_script(script(96, 106))
    page.goto(URL, wait_until="domcontentloaded")
    page.wait_for_timeout(350)
    if catalog:
        accessible(page, "#dsSearch", 96, 106)
        page.locator("#drsFooterToolsButton").click()
        page.wait_for_timeout(300)
        accessible(page, "#drsFooterToolsClose", 96, 106)
        page.locator("#drsFooterToolsClose").click()
        page.wait_for_timeout(300)
        # Keep the end of .ml-main below the pinned search. As its parent scrolls
        # off screen, CSS sticky intentionally releases the field with that section.
        # On short landscape screens the site disables sticky search altogether.
        page.evaluate("""() => {
            const el = document.querySelector(innerHeight > 470 ? '#vs-library .ml-main' : '#vs-search-box');
            const r = el.getBoundingClientRect();
            scrollTo({top: scrollY + (innerHeight > 470 ? r.bottom - 260 : r.top - 96), behavior:'instant'});
        }""")
    else:
        accessible(page, "header button:first-child", 96, 106)
        accessible(page, "footer button:last-child", 96, 106)
        page.evaluate("scrollTo(0, 1400)")
    page.wait_for_timeout(400)
    geometry = "() => [scrollY, document.documentElement.scrollHeight, innerHeight]"
    before = page.evaluate(geometry)
    assert before[0] > 0
    for hidden in (False, True, False):
        page.evaluate(script(96, 106, hidden))
        page.wait_for_timeout(350)
        assert page.evaluate(geometry) == before, (before, page.evaluate(geometry))
        top, bottom = (32, 24) if hidden else (96, 106)
        if catalog:
            accessible(page, "#vs-book-query", top, bottom)
        else:
            accessible(page, "header button:first-child", top, bottom)
            accessible(page, "footer button:last-child", top, bottom)
            assert abs(page.locator("header").bounding_box()["y"] - top) < 1
            box = page.locator("footer").bounding_box()
            assert abs(height - box["y"] - box["height"] - bottom) < 1
    if catalog:
        page.locator("#vs-book-query").click()
        assert page.locator("#vs-book-query").evaluate("e => document.activeElement === e")
    else:
        page.evaluate(script(0, 0))
        page.wait_for_timeout(350)
        assert page.locator("header").bounding_box()["y"] == 0
        box = page.locator("footer").bounding_box()
        assert box["y"] + box["height"] == height
    assert page.locator("#ortho-native-safe-area").count() == 1
    print("PASS", "catalog" if catalog else "fixture", width, height, before, flush=True)
    page.close()


if __name__ == "__main__":
    html = Path(sys.argv[1]).read_text()
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=sys.argv[2] if len(sys.argv) > 2 else None)
        for w, h in ((320, 640), (390, 844), (411, 915), (760, 360)):
            check(browser, w, h)
            check(browser, w, h, html)
        browser.close()
