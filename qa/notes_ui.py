"""CHROMIUM=/path/to/chromium python qa/notes_ui.py web/dist/index.html web/OrthoTrauma-1.4.0-offline.html"""
import fitz
import os
from pathlib import Path
import sys
from zipfile import ZipFile
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright, expect


def exercise(browser, source, lang, width, scale, theme):
    page = browser.new_page(locale=lang, offline=True, viewport={'width': width, 'height': 790})
    page.set_default_timeout(5000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.add_init_script(f"""localStorage.setItem('ortho.font','{scale}');
        localStorage.setItem('ortho.theme','"{theme}"');
        Object.defineProperty(navigator,'clipboard',{{value:{{writeText:async v=>window.clip=v}}}});""")
    page.goto(source.resolve().as_uri() + '#home')
    q = page.locator
    uk = lang == 'uk'

    def fit():
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), (width, page.url)

    def mode(value):
        expect(q('.otn-root')).to_have_attribute('data-mode', value)
        fit()

    expect(q('.launchers a[href="#notes"]')).to_have_count(1)
    q('main input[type=search]').first.fill('документація' if uk else 'docx')
    q('main a[href="#notes"]').click()
    mode('list')
    expect(q('#nav')).to_be_hidden()
    expect(q('.otn-tile')).to_have_count(8)
    for tile in q('.otn-tile').all():
        tile.click()
        mode('edit')
        expect(q('.otn-primary')).to_be_disabled()
        expect(q('[data-export]')).to_have_count(0)
        q('.otn-toggle').click()
        expect(q('.otn-section:not([open])')).to_have_count(0)
        fit()
        q('.otn-back').click()
        mode('list')

    q('[data-template=exam]').click()
    q('.otn-status').first.select_option('unknown')
    expect(q('.otn-primary')).to_be_disabled()
    q('.otn-status').nth(1).select_option('unchecked')
    q('[data-field=side]').select_option(index=1)
    value = 'SYNTHETIC-7 · праворуч <img src=x> & "Ї" №7'
    q('[data-field=mechanism]').fill(value)
    q('.otn-toggle').click()
    q('.otn-repeat').click()
    q('[data-field=nv-time]').last.fill('18:40')
    q('.otn-language').click()
    expect(q('[data-field=mechanism]')).to_have_value(value)
    expect(q('[data-field=nv-time]').last).to_have_value('18:40')
    q('.otn-primary').click()
    mode('preview')
    expect(q('.otn-paper img')).to_have_count(0)
    for t in (value, '18:40', 'Unknown' if uk else 'Невідомо',
              'Not assessed' if uk else 'Не оцінено', 'Not recorded' if uk else 'Не вказано'):
        expect(q('.otn-paper')).to_contain_text(t)
    q('.otn-gaps summary').click()
    q('.otn-fix').first.click()
    mode('edit')
    expect(q('.otn-input:focus')).to_have_count(1)
    q('.otn-primary').click()
    expect(q('[data-export=txt]')).to_be_disabled()
    q('.otn-verify input').check()
    q('.otn-language').click()
    expect(q('.otn-verify input')).not_to_be_checked()
    expect(q('[data-export=docx]')).to_be_disabled()
    q('.otn-verify input').check()
    q('[data-export=copy]').click()
    plain = page.evaluate('window.clip')
    assert value in plain and '18:40' in plain
    for fmt in ['txt', 'docx', 'pdf']:
        with page.expect_download() as event:
            q(f'[data-export={fmt}]').click()
        download = event.value
        assert download.suggested_filename == f'OrthoTrauma-exam-{lang}.{fmt}'
        path = download.path()
        if fmt == 'txt':
            assert path.read_text('utf8') == plain
        elif fmt == 'pdf':
            with fitz.open(stream=path.read_bytes(), filetype='pdf') as pdf:
                visible = ''.join(p.get_text() for p in pdf)
                assert value in visible and '18:40' in visible
        elif fmt == 'docx':
            with ZipFile(path) as z:
                assert z.testzip() is None
                assert value in ''.join(ET.fromstring(z.read('word/document.xml')).itertext())
    assert 'SYNTHETIC-7' not in page.evaluate('JSON.stringify([localStorage,sessionStorage,location.href,history.state])')
    q('.otn-footer .otn-button').click()
    q('[data-field=mechanism]').fill(value + ' 🦴')
    q('.otn-primary').click()
    q('.otn-verify input').check()
    q('[data-export=pdf]').click()
    expect(q('.otn-feedback')).to_contain_text('DOCX')
    expect(q('[data-export=txt]')).to_be_enabled()
    expect(q('.otn-paper')).to_contain_text('🦴')
    page.evaluate('history.back()')
    mode('edit')
    page.evaluate('history.back()')
    dialog = q('.otn-dialog[open]')
    expect(dialog).to_be_visible()
    dialog.locator('.otn-button').click()
    expect(q('[data-field=mechanism]')).to_have_value(value + ' 🦴')
    q('.otn-back').click()
    dialog.locator('.otn-danger').click()
    mode('list')
    q('[data-template=exam]').click()
    expect(q('[data-field=mechanism]')).to_have_value('')
    expect(q('.otn-primary')).to_be_disabled()
    q('.otn-back').click()
    q('.otn-back').click()
    expect(q('#nav')).to_be_visible()
    assert page.url.endswith('#home') and not errors, (page.url, errors)
    page.close()
    print('PASS', source.name, lang, width, scale, theme)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        for path in map(Path, sys.argv[1:] or ['web/dist/index.html']):
            for params in [('uk', 320, 130, 'dark'), ('en', 1280, 100, 'light')]:
                exercise(browser, path, *params)
        browser.close()
