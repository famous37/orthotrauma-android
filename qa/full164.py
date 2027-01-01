"""Check the search toolbar in the saved Ukrainian catalog at the ESIN row."""
from pathlib import Path
import sys
from catalog161 import JS, URL, accessible, script, sync_playwright


def check(browser, html, width, height):
    page = browser.new_page(viewport={"width": width, "height": height}, locale="uk-UA",
                            is_mobile=True, has_touch=True)
    page.set_default_timeout(6000)
    page.route("**/*", lambda r: r.fulfill(body=html, content_type="text/html; charset=utf-8")
               if r.request.url == URL else r.abort())
    page.add_init_script(script(111, 106))
    page.goto(URL, wait_until="domcontentloaded")
    page.wait_for_timeout(500)
    tools = page.locator("#vs-library .ml-tools")
    row = page.locator('.ml-row[data-terms^="ESIN"]')
    row.evaluate("el=>scrollTo({top:scrollY+el.getBoundingClientRect().top-220,behavior:'instant'})")
    page.wait_for_timeout(400)
    assert page.evaluate("scrollY") > 400
    # Reproduce the previous camera inset before switching to the corrected origin.
    for mode, code, y in (
        ("previous", script(47, 0), 47),
        ("full", script(0, 0), 0),
        ("return", script(111, 106), 111),
        ("reading", JS.substitute(t=111, b=106, st=0, sb=24, ms=230), 0),
        ("full-again", script(0, 0), 0),
    ):
        page.evaluate(code)
        page.wait_for_timeout(450)
        actual = tools.bounding_box()["y"]
        assert abs(actual - y) < 1, (mode, actual, y)
        accessible(page, "#vs-book-query", y, 0)
        if mode.startswith("full"):
            for delta in (85, -85):
                page.evaluate("dy => scrollBy({top:dy,behavior:'instant'})", delta)
                page.wait_for_timeout(200)
                assert abs(tools.bounding_box()["y"]) < 1
                assert page.evaluate("""() => document.querySelector('#vs-library .ml-tools')
                    .contains(document.elementFromPoint(innerWidth/2,1))""")
        if mode == "full" and len(sys.argv) > 3:
            page.screenshot(path=str(Path(sys.argv[3]) / f"catalog-{width}.png"))
        print("PASS", width, mode, actual, flush=True)
    page.locator("#vs-book-query").click()
    assert page.locator("#vs-book-query").evaluate("el=>el===document.activeElement")
    page.close()


if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=sys.argv[2])
        for w, h in [(400, 890), (320, 640), (411, 915)]:
            check(browser, Path(sys.argv[1]).read_text(), w, h)
        browser.close()
