"""CHROMIUM=/path/to/chromium python qa/radiology_web.py path/to/index.html

The mocked HTTPS origin tests the offline assets, not the WebView or native UI.
"""
import mimetypes
import os
import sys
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1] / "app/src/main"
ORIGIN = "https://appassets.androidplatform.net"
INDEX = ORIGIN + "/assets/radiology/index.html"


def exercise(browser, standalone, width, lang, font):
    page = browser.new_page(viewport={"width": width, "height": 780}, locale=lang)
    page.set_default_timeout(5000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    loc = page.locator

    def local(route):
        url = route.request.url
        path = urlsplit(url).path
        if standalone and url.startswith(ORIGIN + "/"):
            file = (ROOT / "res/drawable-nodpi" / path[8:] if path.startswith("/images/")
                    else ROOT / path.lstrip("/")).resolve()
            if ROOT in file.parents and file.is_file():
                route.fulfill(path=file, content_type=mimetypes.guess_type(file)[0])
                return
        if url.startswith("file:") and not standalone:
            route.continue_()
            return
        errors.append(url)
        route.abort()

    page.route("**/*", local)
    if standalone:
        page.goto(f"{INDEX}?lang={lang}&theme=dark&font={font}&fullscreen=0")
    else:
        page.add_init_script(f"""localStorage.setItem('ortho.font','{font}');
            localStorage.setItem('ortho.theme','"dark"');""")
        page.goto(Path(sys.argv[1]).resolve().as_uri() + "#radiology")
    loc(".study-card").first.wait_for()
    assert loc(".study-card").count() == 28
    assert loc(".rad").get_attribute("lang") == lang
    assert loc(".rad").get_attribute("data-theme") == "dark"
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    result = page.evaluate("""async native=>{
      const data=native?(await (await fetch('/assets/library.json')).json()).articles:articles;
      const refs=native?await (await fetch('normal.json')).json():orthoNormal;
      const {images}=OrthoRad.catalogue(data,refs);
      let count=0;
      for(const f of images.values()){
        const img=new Image();
        img.src=native?(f.file?'normal/'+f.file:'/images/'+f.id+'.webp'):
           (f.file?orthoNormalImages[f.id]:orthoStudies[f.id]);
        await img.decode();
        if(f.file&&(img.naturalWidth!==f.width||img.naturalHeight!==f.height))throw Error(f.id);
        if(img.naturalWidth&&img.naturalHeight)count++;
      }
      return count;
    }""", standalone)
    assert result == 41
    loc('[data-kind="ref"]').click()
    assert loc(".study-card").count() == 4
    loc('[data-kind="seq"]').click()
    assert loc(".study-card").count() == 10
    loc(".query select").select_option("hip")
    assert loc(".study-card").count() == 2
    loc(".rad .search").fill("no_such_case")
    assert loc(".study-card").count() == 0
    loc(".rad .grid button").click()
    loc(".rad .search").fill("olecranon" if lang == "uk" else "ліктьового відростка")
    loc('[data-id="study_ole_fracture"]').click()
    loc(".rad .layer img").first.wait_for()
    loc(".rad .tools button").nth(1).click()
    assert loc(".rad .pane").count() == 2
    assert loc(".rad .compare").input_value() == "study_ole_follow"
    assert loc(".relation.separate").count() == 0
    assert loc(".rad .report h3").count() == 6
    loc(".rad .compare").select_option("normal_elbow_lat")
    assert loc(".relation.separate").is_visible()
    assert loc(".rad .marker:visible").count() == 0
    loc(".rad .tools button").first.click()
    loc(".rad .marker svg").first.wait_for()
    loc(".rad .point").first.click()
    assert loc(".rad .percent").first.inner_text() == "2.5×"
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")

    def check_alignment():
        assert loc(".rad .marker").count() == 4
        assert loc(".rad .marker").evaluate_all("""dots=>dots.every(d=>{
          const image=d.parentNode.querySelector('img').getBoundingClientRect();
          const r=d.getBoundingClientRect();
          return image.width>0&&image.height>0&&
            Math.abs(r.left+r.width/2-image.left-image.width*parseFloat(d.style.left)/100)<1&&
            Math.abs(r.top+r.height/2-image.top-image.height*parseFloat(d.style.top)/100)<1;
        })""")
    check_alignment()
    if standalone:
        page.evaluate("radSettings({fullscreen:true})")
    else:
        loc(".rad .expand").click()
    loc(".expanded .relation.separate").wait_for()
    assert loc(".expanded .relation").bounding_box()["y"] >= 0
    assert loc(".expanded .work").evaluate("e=>e.scrollWidth<=e.clientWidth")
    loc(".rad .magnify").last.locator("button").nth(1).click()
    assert loc(".rad .percent").last.inner_text() == "1.5×"
    check_alignment()
    assert loc(".rad .pane").last.locator(".marker b").evaluate_all("""dots=>{
        const boxes=dots.map(d=>d.getBoundingClientRect());
        return boxes.every((r,i)=>boxes.slice(i+1).every(b=>r.right<=b.left||
          r.left>=b.right||r.bottom<=b.top||r.top>=b.bottom));
    }""")
    if standalone:
        page.evaluate("radSettings({lang:'en',theme:'amoled',fullscreen:false})")
        assert loc(".rad .relation").inner_text().startswith("Different clinical cases.")
        assert page.evaluate("radBack()")
        assert loc(".rad .pane").count() == 1
        assert page.evaluate("radBack()")
        assert not page.evaluate("radBack()")
        assert loc(".rad .search").input_value()
        page.goto(INDEX + "?lang=uk#study_neck_ct")
        loc(".rad .layer img").wait_for()
        assert loc(".rad .filters button[aria-pressed=true]").count() == 1
    else:
        page.keyboard.press("Escape")
        assert loc(".rad.expanded").count() == 0
        page.keyboard.press("Escape")
        assert loc(".rad .pane").count() == 1
        loc('.rad .report a[href^="#article/"]').click()
        back = loc('main .toolbar a[href="#radiology/study_ole_fracture"]')
        back.wait_for()
        back.click()
        loc(".rad .back").click()
        loc(".rad .search").wait_for()
        assert loc(".rad .search").input_value()
    assert not errors, errors
    page.close()
    print("OK", "standalone" if standalone else "site", width, lang, font)


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM"), args=["--disable-gpu"])
    for native in (True, False):
        for size, locale, scale in [(320, "uk", 130), (1280, "en", 100)]:
            exercise(browser, native, size, locale, scale)
    browser.close()
