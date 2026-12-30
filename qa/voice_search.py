"""Run with CHROMIUM=/path/to/chromium python qa/voice_search.py web/dist/index.html

Test the browser UI offline. Replace both speech APIs before the app starts so
this test never requests audio, permission or a real speech service.
"""
import os
from pathlib import Path
import sys

from playwright.sync_api import expect, sync_playwright


MOCK = r"""
(() => {
 const mock = window.speechTest = {created:0, starts:0, aborts:0, launches:0};
 window.open=()=>{mock.launches++};
 mock.Recognition=class {
  constructor(){mock.created++}
  start(){
   if(mock.throws)throw new DOMException('Unavailable','NotAllowedError');
   mock.starts++;mock.locale=this.lang;
   if(this.continuous!==false||this.interimResults!==false||this.maxAlternatives!==1)throw Error('Unexpected mode');
   mock.fail=error=>this.onerror({error});
   mock.end=this.onend;
   const deliver=this.onresult;
   mock.finish=(transcript,isFinal=true)=>deliver({
    resultIndex:0,results:[Object.assign([{transcript}],{isFinal})]
   });
  }
  abort(){mock.aborts++}
 };
 Object.defineProperty(window,'SpeechRecognition',{value:mock.Recognition,writable:true});
 Object.defineProperty(window,'webkitSpeechRecognition',{value:undefined,writable:true});
 localStorage.setItem('ortho.font','130');
})();
"""


def exercise(browser, path, locale, width):
    page = browser.new_page(locale=locale, viewport={'width': width, 'height': 820},
                            is_mobile=width < 600, has_touch=width < 600, offline=True, service_workers='block')
    page.set_default_timeout(5000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('request', lambda req: errors.append(req.url) if req.url.startswith(('http:', 'https:')) else None)
    page.add_init_script(MOCK)
    page.goto(path.resolve().as_uri() + '#home')
    q = page.locator
    run = page.evaluate
    voice = q('main .voice-search')
    search = q('main input[type=search]')
    start, cancel, insert = map(q, ['.voice-start', '.voice-cancel', '.voice-insert'])
    dialog = q('dialog.voice-dialog')
    uk = locale == 'uk-UA'
    query = 'зап’ясток' if uk else 'wrist'
    expect(voice).to_have_attribute('aria-label', 'Голосовий пошук' if uk else 'Voice search')
    expect(search).to_be_visible()
    search.fill(query)
    assert run('[speechTest.created,speechTest.starts]') == [0, 0]
    voice.click()
    expect(dialog).to_be_visible()
    expect(q('.voice-copy')).to_contain_text('інтернет' if uk else 'internet')
    assert run('speechTest.created') == 0
    assert run("""() => document.documentElement.scrollWidth <= innerWidth+1 &&
             document.querySelector('.voice-dialog').scrollWidth <= document.querySelector('.voice-dialog').clientWidth+1""")
    cancel.click()
    expect(search).to_have_value(query)
    assert run('speechTest.created') == 0

    def begin():
        voice.click()
        expect(start).to_be_visible()
        start.click()
        expect(start).to_have_count(0)
        expect(cancel).to_be_visible()

    begin()
    assert run('speechTest.locale') == locale
    run("speechTest.finish('unfinished', false)")
    expect(insert).to_have_count(0)
    run("speechTest.finish('  AO    31-A1 ')")
    expect(q('.voice-status')).to_have_text('AO 31-A1')
    expect(search).to_have_value(query)
    cancel.click()
    expect(search).to_have_value(query)

    # The prefixed implementation must follow the same consent and review path.
    run('SpeechRecognition=undefined;webkitSpeechRecognition=speechTest.Recognition;void 0')
    begin()
    run("speechTest.finish(' DRUJ ')")
    expect(search).to_have_value(query)
    insert.click()
    expect(search).to_have_value('DRUJ')
    expect(dialog).to_have_count(0)
    assert run('location.hash') == '#home'
    assert run("!JSON.stringify(localStorage).includes('DRUJ')")
    search.fill(query)
    begin()
    run("speechTest.finish('<img src=x>')")
    expect(dialog.locator('img')).to_have_count(0)
    expect(q('.voice-status')).to_have_text('<img src=x>')
    cancel.click()

    for action in ["speechTest.fail('not-allowed')", "speechTest.fail('network')", "speechTest.end()",
                   "speechTest.finish(' ')", "speechTest.finish('x'.repeat(257))", "speechTest.finish('\\u202e')"]:
        begin()
        run(action)
        expect(insert).to_have_count(0)
        expect(cancel).to_have_text('Закрити' if uk else 'Close')
        cancel.click()
        expect(search).to_have_value(query)
    begin()
    before = run('speechTest.aborts')
    page.keyboard.press('Escape')
    expect(dialog).to_have_count(0)
    assert run('speechTest.aborts') == before + 1
    run("speechTest.finish('late result')")
    expect(search).to_have_value(query)
    begin()
    run("speechTest.fail('aborted')")
    expect(dialog).to_have_count(0)
    expect(search).to_have_value(query)
    # Typing while a provider returns, or suspending the page, revokes that attempt.
    begin()
    run("""() => {
       const field=document.querySelector('main input[type=search]');
       field.value='manual edit';
       field.dispatchEvent(new Event('input',{bubbles:true}));
       speechTest.finish('stale result');
    }""")
    expect(dialog).to_have_count(0)
    expect(search).to_have_value('manual edit')
    search.fill(query)
    begin()
    before = run('speechTest.aborts')
    run("dispatchEvent(new Event('pagehide'))")
    expect(dialog).to_have_count(0)
    assert run('speechTest.aborts') == before + 1
    expect(search).to_have_value(query)
    run("speechTest.throws=true")
    begin()
    expect(cancel).to_have_text('Закрити' if uk else 'Close')
    cancel.click()
    expect(search).to_have_value(query)
    run('webkitSpeechRecognition=undefined')
    voice.click()
    expect(start).to_have_count(0)
    cancel.click()
    expect(search).to_have_value(query)
    run("SpeechRecognition=speechTest.Recognition;speechTest.throws=false")
    begin()
    before = run('speechTest.aborts')
    run("location.hash='#library'")
    expect(q('main')).to_have_attribute('data-view', 'library')
    assert run('speechTest.aborts') == before + 1
    run("speechTest.finish('late result')")
    expect(voice).to_have_count(0)
    expect(dialog).to_have_count(0)
    assert run('speechTest.launches') == 0
    assert not errors, errors
    page.close()
    print('PASS', path.name, locale, width, 'voice consent, review, fallback, cancellation and stale results', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
        try:
            for path in map(Path, sys.argv[1:] or ['web/dist/index.html']):
                for args in [('uk-UA', 320), ('en-GB', 1280)]:
                    exercise(browser, path, *args)
        finally:
            browser.close()
