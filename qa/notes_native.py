"""CHROMIUM=/path/to/chromium python qa/notes_native.py

Playwright substitutes only the HTTPS asset loader and NoteHost. The Android
picker, clipboard manager and WebView lifecycle still need device checks.
"""
import base64
import io
import os
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1] / "app/src/main/assets/notes"
BASE = "https://appassets.androidplatform.net/assets/notes/"
ASSETS = {"notes.css", "notes.js", "templates.js", "native.js", "docx.js", "pdf.js", "font.js"}
HOST = """window.messages=[];
    window.NoteHost={postMessage(raw){
      if(typeof raw!=='string') throw Error('Expected a string');
      if(window.failTransfer)throw Error('Transfer unavailable');
      if(raw.startsWith('draft:')){window.snapshot=raw.slice(6);return}
      messages.push(JSON.parse(raw));
    }};"""


def exercise(browser, lang, theme, font, width, pdf=True):
    page = browser.new_page(viewport={"width": width, "height": 780}, locale=lang,
                            service_workers="block")
    page.set_default_timeout(5000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("download", lambda _: errors.append("Unexpected browser download"))
    page.on("popup", lambda _: errors.append("Unexpected external navigation"))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    index = f"{BASE}index.html?lang={lang}&theme={theme}&font={font}"

    def local(route):
        url = route.request.url
        if url == index:
            route.fulfill(path=ROOT / "index.html", content_type="text/html; charset=utf-8",
                          headers={"Cache-Control": "no-store", "X-Content-Type-Options": "nosniff"})
        elif url.startswith(BASE) and (name := url[len(BASE):]) in ASSETS:
            if not pdf and name in ("pdf.js", "font.js"):
                # Exercise graceful degradation if the PDF encoder is unavailable.
                route.fulfill(body="", content_type="application/javascript")
            else:
                mime = "text/css" if name == "notes.css" else "application/javascript"
                route.fulfill(path=ROOT / name, content_type=mime + "; charset=utf-8")
        else:
            errors.append("Unbundled request")
            route.abort()

    page.route("**/*", local)
    page.goto(index)
    assert page.evaluate("!window.NoteBack && !window.NoteResult")
    assert page.locator(".otn-root").count() == 0
    page.add_init_script(HOST)
    page.reload()
    q = page.locator
    assert page.evaluate("""([lang,theme,font])=>{
        const root=document.documentElement;
        return root.matches('html.otn-native') && root.lang===lang && root.dataset.theme===theme &&
            root.style.fontSize===font+'%' && typeof NoteBack==='function' && typeof NoteResult==='function';
    }""", [lang, theme, font])
    expect(q(".otn-root")).to_have_attribute("lang", lang)
    expect(q("[data-template]")).to_have_count(8)

    def back(mode):
        page.evaluate("NoteBack()")
        expect(q(".otn-root")).to_have_attribute("data-mode", mode)

    def fits():
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert page.url == index

    def message():
        assert page.evaluate("messages.length") == 1
        return page.evaluate("messages.shift()")

    def result(code, uk, en):
        page.evaluate("code=>NoteResult(code)", code)
        expect(q(".otn-feedback")).to_contain_text(uk if lang == "uk" else en)
        expect(q("[data-export=txt]")).to_be_enabled()

    def send(fmt):
        q(f"[data-export={fmt}]").click()
        expect(q("[data-export=txt]")).to_be_disabled()
        back("preview")
        payload = message()
        data = base64.b64decode(payload.pop("data"), validate=True)
        if fmt == "copy":
            assert payload == {"type": "copy"}
        else:
            assert payload == {"type": "save", "format": fmt}
        return data

    fits()
    q("[data-template=exam]").click()
    back("list")
    q("[data-template=exam]").click()
    expect(q(".otn-primary")).to_be_disabled()
    expect(q("a")).to_have_count(0)
    field = q("[data-field=mechanism]")
    sample = "Перевірка <b> & 45°"
    field.fill(sample)
    fits()
    q(".otn-language").click()
    expect(field).to_have_value(sample)
    q(".otn-language").click()
    expect(field).to_have_value(sample)
    q(".otn-primary").click()
    expect(q(".otn-paper")).to_contain_text(sample)
    expect(q(".otn-paper b")).to_have_count(0)
    expect(q("[data-export]:enabled")).to_have_count(0)
    expect(q("[data-export=pdf]")).to_have_count(int(pdf))
    fits()
    q(".otn-verify input").check()
    text = send("txt")
    assert sample in text.decode("utf-8")
    result("cancel", "скасовано", "cancelled")
    assert send("copy") == text
    result("copied", "Скопійовано", "Copied")
    assert send("txt") == text
    result("saved", "Збережено", "Saved")
    with ZipFile(io.BytesIO(send("docx"))) as doc:
        assert doc.testzip() is None
        assert "Перевірка &lt;b&gt; &amp; 45°" in doc.read("word/document.xml").decode("utf-8")
    result("error", "Не вдалося", "Action failed")
    if pdf:
        document = send("pdf")
        assert document.startswith(b"%PDF-") and document.rstrip().endswith(b"%%EOF")
        result("saved", "Збережено", "Saved")
    page.evaluate("window.failTransfer=true")
    q("[data-export=txt]").click()
    expect(q(".otn-feedback")).to_contain_text("Не вдалося" if lang == "uk" else "Action failed")
    page.evaluate("window.failTransfer=false")
    back("edit")
    expect(field).to_have_value(sample)
    back("edit")
    expect(q("dialog[open]")).to_have_count(1)
    back("edit")
    expect(q("dialog[open]")).to_have_count(0)
    expect(field).to_have_value(sample)
    back("edit")
    q("dialog[open] .otn-danger").click()
    expect(q(".otn-root")).to_have_attribute("data-mode", "list")
    assert page.evaluate("snapshot==='' && !messages.length && !sessionStorage.length && !localStorage.length")
    back("list")
    assert message() == {"type": "exit"}
    page.reload()
    q("[data-template=exam]").click()
    expect(field).to_have_value("")
    if not pdf:
        # Data crossing many Base64 boundaries must arrive untruncated via TXT.
        # Clipboard has its own smaller limit, checked before messaging Android.
        long_text = "Перевірка 123 " * 9000
        assert len(long_text.encode("utf-8")) > 192 * 1024
        field.fill(long_text)
        q(".otn-primary").click()
        q(".otn-verify input").check()
        q("[data-export=copy]").click()
        expect(q(".otn-feedback")).to_contain_text("Не вдалося" if lang == "uk" else "Action failed")
        assert page.evaluate("!messages.length")
        assert long_text.rstrip() in send("txt").decode("utf-8")
        result("saved", "Збережено", "Saved")
        page.reload()
        q("[data-template=exam]").click()
    # Recreation returns to editing, with the selected language, row order and
    # explicit unknown values intact. Never restore the export confirmation.
    field.fill(sample)
    q(".otn-status").first.select_option("unknown")
    q(".otn-toggle").click()
    q(".otn-repeat").click()
    q("[data-field=nv-time]").last.fill("15:34")
    q(".otn-primary").click()
    q(".otn-language").click()
    q(".otn-verify input").check()
    raw = page.evaluate("snapshot")
    assert sample in raw and "15:34" in raw
    assert page.evaluate("!messages.length && !sessionStorage.length && !localStorage.length")
    page.reload()
    restore = "data=>window.dispatchEvent(new MessageEvent('message',{data}))"
    page.evaluate(restore, raw)
    expect(q(".otn-root")).to_have_attribute("data-mode", "edit")
    expect(q(".otn-root")).to_have_attribute("lang", "en" if lang == "uk" else "uk")
    expect(field).to_have_value(sample)
    expect(q(".otn-status").first).to_have_value("unknown")
    expect(q("[data-field=nv-time]")).to_have_count(2)
    expect(q("[data-field=nv-time]").last).to_have_value("15:34")
    q(".otn-primary").click()
    expect(q(".otn-verify input")).not_to_be_checked()
    expect(q("[data-export]:enabled")).to_have_count(0)
    back("edit")
    q(".otn-footer .otn-remove").click()
    q("dialog[open] .otn-danger").click()
    assert page.evaluate("snapshot===''")
    expect(field).to_have_value("")
    if not pdf:
        field.fill("x" * 262145)
        expect(q(".otn-rotation-warning")).to_be_visible()
        assert page.evaluate("snapshot===''")
    field.fill("Reload test")
    page.reload()
    page.evaluate(restore, '{"v":1,"id":"invalid"}')
    expect(q("[role=alert]")).to_be_visible()
    q("[data-template=exam]").click()
    expect(field).to_have_value("")
    q(".otn-back").click()
    q(".otn-back").click()
    assert message() == {"type": "exit"}
    assert not errors, errors
    page.close()
    print("PASS", lang, theme, font, width, "offline, draft recovery, back, discard, TXT, copy, DOCX,",
          "PDF" if pdf else "no PDF encoder", "and transfer outcomes")


if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM"), args=["--disable-gpu"])
        exercise(browser, "uk", "light", 100, 390, pdf=False)
        exercise(browser, "uk", "dark", 130, 320)
        exercise(browser, "en", "amoled", 85, 760)
        browser.close()
