"""Run against a local OrthoTrauma web fixture with python qa/duty_web.py path/to/index.html."""
from pathlib import Path
import os
import sys
import json
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
assets = root / 'app/src/main/assets'
data = json.loads((assets / 'duty_checklists.json').read_text())
lists = data['checklists']
guides = {a['id'] for a in json.loads((assets / 'library.json').read_text())['articles']}
assert data['version'] == 1 and len({s['id'] for s in lists}) == len(lists) == 10
for card in lists:
    assert card['article'] in guides
    assert card['sources'] and all(s['url'].startswith('https://') and s['label'] for s in card['sources'])
    assert len({i['id'] for i in card['items']}) == len(card['items']) > 0
    for field in [card['title'], card['caution'], *card['items']]:
        assert all(field[key].strip() for key in ('uk', 'en'))

def exercise(browser, width, lang, font):
    page = browser.new_page(viewport={'width': width, 'height': 820}, locale=lang)
    page.set_default_timeout(3500)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.add_init_script(f"""localStorage.setItem('ortho.font', '{font}');
        localStorage.setItem('ortho.theme', '"dark"');
        window.testOffset=0;
        const realNow=performance.now.bind(performance);
        performance.now=()=>realNow()+testOffset;
    """)
    page.goto(Path(sys.argv[1]).resolve().as_uri()+'#duty')
    el = page.locator
    assert not errors, errors
    assert el('#duty-reset').is_hidden()
    el('.duty-box > summary').last.click()
    select = el('.duty-box select')
    for card in lists:
        select.select_option(card['id'])
        assert el('.duty-step').count() == len(card['items'])
        assert el('.duty-box h2').inner_text() == card['title'][lang]
        assert el('.duty-box a.button').get_attribute('href') == '#duty/article/'+card['article']
        assert el('.duty-step input:checked').count() == 0
        el('.duty-step').first.click()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    select.select_option('polytrauma')
    assert el('.duty-step input:checked').count() == 1
    assert el('#duty-reset').is_visible()
    el('.duty-box > summary').first.click()
    for i in range(6):
        el(f'#event-{i} button').first.click()
    assert el('.duty-event time').count() == 6
    for i in (0, 1):
        prefix = f'#event-{i} '
        el(prefix+'summary').click()
        minutes = el(prefix+'input')
        for value in ('-1', '0', '1441', '1.5'):
            minutes.fill(value)
            el(prefix+'[type=submit]').click()
            assert not minutes.evaluate('e=>e.checkValidity()')
        minutes.fill('1')
        el(prefix+'[type=submit]').click()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    el('#language').click()
    assert el('.duty-step input:checked').count() == 1
    assert el('.duty-event time').count() == 6
    page.evaluate("location.hash='home'")
    el('main[data-view=home]').wait_for()
    page.evaluate("testOffset=61000; document.dispatchEvent(new Event('visibilitychange'))")
    assert '1/2' in el('.duty-alert').inner_text()
    for _ in range(2):
        el('.duty-alert button').click()
    assert el('.duty-alert').is_hidden()
    page.evaluate("location.hash='duty'")
    el('#event-0 time').wait_for()
    page.once('dialog', lambda dialog: dialog.accept())
    el('#event-0 > button').click()
    frozen = el('#event-0 time').inner_text()
    page.evaluate("testOffset+=60000; document.dispatchEvent(new Event('visibilitychange'))")
    assert el('#event-0 time').inner_text() == frozen
    assert el('#event-1 time').inner_text() != frozen
    assert el('#event-1 .clock-warning').is_visible()
    page.once('dialog', lambda dialog: dialog.dismiss())
    el('#duty-reset').click()
    assert el('.duty-event time').count() == 6
    page.once('dialog', lambda dialog: dialog.accept())
    el('#duty-reset').click()
    assert el('.duty-event time').count() == 0 and select.input_value() == ''
    assert el('#duty-reset').is_hidden()
    assert not errors, errors
    page.close()
    print('PASS', width, lang, font)

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.getenv('CHROMIUM'), args=['--disable-gpu'])
    for case in [(320, 'uk', 130), (390, 'en', 100), (1280, 'uk', 100)]:
        exercise(browser, *case)
    browser.close()
