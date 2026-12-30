"""Inspect draft links only. Does not launch a mail client or send any mail."""
import json
import os
import re
import sys
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

root = Path(__file__).resolve().parents[1]
assets = root/'app/src/main/assets'
address = 'drvasylshlemko@gmail.com'
policy = (root/'PRIVACY_POLICY.md').read_bytes()
assert address.encode() in policy and (assets/'privacy_policy.md').read_bytes() == policy
changes = json.loads((assets/'changes.json').read_text('utf8'))
assert len(changes) == 8 and all(set(x) == {'uk','en'} for x in changes)
source = (root/'app/src/main/java/com/drshlemko/orthotrauma/AppSupport.kt').read_text('utf8')
assert address in source and 'Intent.ACTION_SENDTO' in source and 'ActivityNotFoundException' in source
assert 'SelectionContainer' in source and 'Uri.encode(subject)' in source
assert not re.search(r'putExtra|EXTRA_STREAM|ACTION_SEND\b|ACTION_SEND_MULTIPLE|\.putString\(', source)
print('PASS privacy contact, Android draft source checks and bilingual change log')


def scenario(browser, path, lang, width):
    page = browser.new_page(offline=True, locale=lang, viewport={'width':width, 'height':810})
    page.set_default_timeout(6000)
    errors = []
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:errors.append(r.url) if r.url.startswith(('http:', 'https:', 'mailto:')) else None)
    page.add_init_script("""localStorage.setItem('ortho.font','130');
                            localStorage.setItem('ortho.test','synthetic-case');
                            localStorage.setItem('ortho.theme','"amoled"')""")
    page.goto(Path(path).resolve().as_uri()+'?test=synthetic-query#settings')
    log = page.locator('.change-log')
    log.locator('summary').click()
    assert log.locator('li').all_text_contents() == [v[lang] for v in changes]
    assert log.evaluate('n=>n.scrollWidth<=n.clientWidth+1')

    def check(slug=''):
        panel = page.locator('.error-report')
        panel.locator('summary').click()
        anchor = panel.locator('a')
        anchor.wait_for()
        assert panel.locator('span').text_content() == address
        assert ('без даних пацієнта' if lang == 'uk' else 'without patient information') in panel.inner_text()
        href = urlsplit(anchor.get_attribute('href'))
        subject = 'OrthoTrauma · '+('Помилка' if lang=='uk' else 'Issue')+(' · '+slug if slug else '')
        assert (href.scheme, href.path, href.fragment, href.netloc) == ('mailto',address,'','')
        assert parse_qs(href.query, keep_blank_values=True, strict_parsing=True) == {'subject':[subject]}
        assert panel.evaluate('n=>n.scrollWidth<=n.clientWidth+1 && n.getBoundingClientRect().right<=innerWidth+1')
        assert anchor.evaluate('n=>n.offsetHeight>=48')
        assert not errors,errors
    check()
    for slug in ['open-fracture', 'septic-joint']:
        page.evaluate('slug=>location.hash="#article/"+slug',slug)
        page.locator(f'article[data-guide="{slug}"] .error-report').wait_for()
        check(slug)
    assert page.evaluate('localStorage.getItem("ortho.test")') == 'synthetic-case'
    page.close()
    print('PASS',path,lang,width,'offline journal, draft topic, no extra fields, no external requests')


if sys.argv[1:]:
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu'])
        for path in sys.argv[1:]:
            for lang,width in [('uk',320),('en',1280)]:
                scenario(browser,path,lang,width)
        browser.close()
