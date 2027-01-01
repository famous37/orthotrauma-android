"""Run the shipped WebView script against live drshlemko.com pages in mobile Chromium."""
import asyncio
import os
import sys
from playwright.async_api import async_playwright
from catalog161 import JS, script

pages = {
    "p/blog-page.html": "#vs-library .ml-tools",
    "2026/12/blog-post_31.html": "#vsACS nav",
    "2026/12/blog-post_30.html": "#vsVte nav",
    "2026/12/blog-post_29.html": "#vsLimbAtlas .rail",
    "2026/12/diabetic-foot-limb-salvage-and-amputation.html": "#dfshlemko .bar",
    "2026/12/fracture-nonunion-and-pseudarthrosis.html": ".ncontrols",
}


async def check(browser, path, lang, width):
    page = await browser.new_page(viewport={"width": width, "height": 890}, is_mobile=True,
                                  has_touch=True, locale=lang, ignore_https_errors=True)
    try:
        await page.add_init_script(script(111, 106))
        await page.route("**/*", lambda r: r.abort() if r.request.resource_type == "media" else r.continue_())
        url = "https://www.drshlemko.com/" + path + "?m=1&lang=" + lang
        response = await page.goto(url, wait_until="domcontentloaded", timeout=90000)
        assert response.ok and page.url.startswith("https://www.drshlemko.com/"), page.url
        bar = page.locator(pages[path]).first
        await bar.wait_for(state="visible", timeout=12000)
        for mode, top, bottom, y in [
            ("normal", 111, 106, 2100), ("hidden", 0, 24, 3000),
            ("reverse", 111, 106, 2000), ("full", 0, 0, 3100),
            ("full-up", 0, 0, 1900), ("exit", 111, 106, 1900)
        ]:
            await page.evaluate(JS.substitute(t=111 if bottom else 0, b=106 if bottom else 0,
                                              st=top, sb=bottom, ms=230))
            await page.evaluate("y=>scrollTo({top:y,behavior:'instant'})", y)
            await page.wait_for_timeout(580)
            for element, upper in [(bar, True)] + ([(page.locator("#vsACS .dock6"), False)]
                                                   if "31.html" in path else []):
                data = await element.evaluate("""e=>{
                  const r=e.getBoundingClientRect(), root=e.getRootNode();
                  return [r.top,innerHeight-r.bottom,getComputedStyle(e).boxShadow,
                    e.contains(root.elementFromPoint(r.x+r.width*.3,r.y+r.height/2)),scrollY]
                }""")
                edge = data[0] if upper else data[1]
                expected = top if upper else bottom + 8
                assert abs(edge - expected) < 1.1 and data[2] == "none" and data[3], (mode, data, expected)
            if width == 400 and mode in ("normal","full") and os.getenv("QA_DIR"):
                await page.screenshot(path=os.path.join(os.environ["QA_DIR"],f"{lang}-{pages[path].split()[-1]}-{mode}-{list(pages).index(path)}.png"),timeout=12000)
        await page.evaluate("scrollTo({top:0,behavior:'instant'})")
        await page.wait_for_timeout(450)
        assert await page.evaluate("scrollY") == 0
        print("PASS", width, lang, path, flush=True)
    except Exception as error:
        print("FAIL", width, lang, path, str(error)[:180], flush=True)
        return False
    finally:
        await page.close()
    return True


async def main():
    proxy = os.getenv("HTTPS_PROXY")
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=sys.argv[1], proxy={"server":proxy} if proxy else None)
        ok = True
        for width,lang in [(400,"uk"),(360,"en"),(320,"uk")]:
            results = await asyncio.gather(*(check(b,path,lang,width) for path in pages))
            ok &= all(results)
        assert ok


if __name__ == "__main__":
    asyncio.run(main())
