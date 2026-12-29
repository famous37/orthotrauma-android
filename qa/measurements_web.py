"""Offline browser tests with artificial grids. No clinical files, Android build or device needed.

Run CHROMIUM=/path/to/chromium python qa/measurements_web.py web/dist/index.html.
The standalone run simulates Android's navigation callback. It does not test SAF or WebView.
"""
import io
import mimetypes
import os
import sys
from pathlib import Path
from urllib.parse import urlsplit
from uuid import uuid4

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright, expect

MAIN = Path(__file__).resolve().parents[1] / 'app/src/main'
ORIGIN = 'https://appassets.androidplatform.net'
SITE = Path(sys.argv[1]).resolve().as_uri()


def grid(fmt, shade):
    buf = io.BytesIO()
    raster = Image.new('RGB', (800, 800), (shade, shade, shade))
    pen = ImageDraw.Draw(raster)
    for k in range(0, 801, 80):
        pen.line((0, k, 799, k), fill='white')
        pen.line((k, 0, k, 799), fill='white')
    raster.save(buf, format=fmt)
    return buf.getvalue()


def exercise(browser, native, width, lang):
    page = browser.new_page(viewport={'width': width, 'height': 820}, locale=lang, has_touch=True)
    page.set_default_timeout(4500)
    loc = page.locator
    errors, files = [], {}
    page.on('pageerror', lambda e: errors.append(str(e)))

    def offline(route):
        url = route.request.url
        if not native and url.startswith('file:'):
            route.continue_()
            return
        if native and url.startswith(ORIGIN + '/'):
            path = urlsplit(url).path
            if path in files:
                route.fulfill(body=files.pop(path), content_type=mimetypes.guess_type(path)[0])
                return
            target = (MAIN / 'res/drawable-nodpi' / path[8:] if path.startswith('/images/')
                      else MAIN / path.lstrip('/')).resolve()
            if MAIN in target.parents and target.is_file():
                route.fulfill(path=target, content_type=mimetypes.guess_type(target.name)[0])
                return
        errors.append(url)
        route.abort()

    page.route('**/*', offline)
    if native:
        page.add_init_script("""navigation.addEventListener('navigate',e=>{
             if(e.destination.url.endsWith('/fullscreen')){
                e.preventDefault();radSettings({fullscreen:!document.querySelector('.rad.expanded')});
             }else if(e.destination.url.endsWith('/pick-image')){
                e.preventDefault();window.picked=true;
             }
        })""")
        page.goto(ORIGIN + '/assets/radiology/index.html?theme=dark&font=130&lang=' + lang)
    else:
        page.add_init_script("""localStorage.setItem('ortho.lang',JSON.stringify(navigator.language.slice(0,2)));localStorage.setItem('ortho.font','100');
          localStorage.setItem('ortho.theme','"dark"')""")
        page.goto(SITE + '#radiology')
    loc('.measure-open').click()
    expect(loc('.m-method option')).to_have_count(12)
    saved = None if native else page.evaluate('JSON.stringify(localStorage)')
    canvas = loc('.m-canvas')

    def check_width():
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert loc('.measure').evaluate('e=>e.scrollWidth<=e.clientWidth')

    def upload(data, extension='png', valid=True):
        if native:
            loc('.m-open').click()
            page.wait_for_function('window.picked')
            path = '/local-image/' + str(uuid4()) + '.' + extension
            files[path] = data
            page.evaluate('p=>{window.picked=false;window.radPicked(p)}', path)
        else:
            name = 'test-image.' + extension
            loc('input[type=file]').set_input_files({'name': name, 'mimeType': mimetypes.guess_type(name)[0],
                                                     'buffer': data})
        expect(loc('.m-open')).to_be_enabled()
        if valid:
            expect(canvas).to_be_visible()
            expect(loc('.m-notice').first).to_be_hidden()
        else:
            expect(loc('.m-notice').first).to_be_visible()
        check_width()

    def coords(x, y):
        box = canvas.bounding_box()
        side = min(box['width'], box['height'])
        return (box['x'] + box['width']/2 + x*side/100, box['y'] + box['height']/2 + y*side/100)

    def mark(x, y):
        canvas.scroll_into_view_if_needed()
        page.mouse.click(*coords(x, y))

    def result():
        return loc('.m-result').inner_text().replace(',', '.').split(' ')[0].replace('°', '')

    def method(name):
        loc('.m-method').select_option(name)
        check_width()

    def calibrate(diameter, fraction=20):
        expect(loc('.m-apply')).to_be_disabled()
        mark(-20, -25)
        mark(-20+fraction, -25)
        for value in ('-2', 'NaN', '0', '2,3.4', '1e2'):
            loc('.m-known').fill(value)
            expect(loc('.m-apply')).to_be_disabled()
        loc('.m-known').fill(diameter)
        loc('.m-apply').click()
        expect(loc('.m-calibrate')).to_be_visible()

    check_width()
    loc('.m-example').click()
    expect(canvas).to_be_visible()
    assert loc('.m-method').input_value() == 'inclination'
    method('distance')
    assert not loc('.m-calibrate').count()
    assert result() == '—'
    method('angle')
    upload(b'not an image', valid=False)
    first = grid('PNG', 23)
    upload(first)
    for pt in [(-25, 0), (0, 0), (0, 25)]:
        mark(*pt)
    assert abs(float(result()) - 90) < .2, result()
    loc('.m-undo').click()
    assert result() == '—'
    loc('.m-redo').click()
    loc('.m-in').click()
    expect(loc('.m-zoom')).to_have_text('1.5×')
    loc('.m-rotate').click()
    loc('.m-full').click()
    expect(loc('.m-stage .m-collapse')).to_be_visible()
    assert abs(float(result()) - 90) < .2
    check_width()
    loc('.m-stage .m-collapse').click()
    for _ in range(3):
        loc('.m-rotate').click()
    canvas.scroll_into_view_if_needed()
    initial_y = canvas.bounding_box()["y"]
    page.mouse.move(*coords(0, 25))
    page.mouse.down()
    page.mouse.move(*coords(25, 25), steps=4)
    assert abs(canvas.bounding_box()["y"] - initial_y) < .5
    page.mouse.up()
    assert abs(float(result()) - 135) < .7, result()
    loc('.m-undo').click()
    assert abs(float(result()) - 90) < .2
    loc('.m-clear').click()
    assert result() == '—'
    loc('.m-undo').click()
    assert abs(float(result()) - 90) < .2
    # Two simultaneous fingers should zoom without creating or moving points.
    canvas.scroll_into_view_if_needed()
    cdp = page.context.new_cdp_session(page)
    for stage, span in [('touchStart', 12), ('touchMove', 22), ('touchEnd', 0)]:
        touches = [] if not span else [dict(zip(('x', 'y'), coords(i*span, -20)), id=i+2) for i in (-1, 1)]
        cdp.send('Input.dispatchTouchEvent', {'type': stage, 'touchPoints': touches})
    expect(loc('.m-zoom')).not_to_have_text('1×')
    assert abs(float(result()) - 90) < .2
    loc('.m-fit').click()
    print('PASS gestures', native, width, lang)
    method('distance')
    calibrate('10,0')
    mark(-20, 5)
    mark(20, 5)
    assert abs(float(result()) - 20) < .5
    loc('.m-calibrate').click()
    loc('.m-known').fill('50')
    loc('.m-cancel').click()
    assert abs(float(result()) - 20) < .5
    # Concrete controls for every method, with a shared calibration on one view.
    if native:
        for key, expected, points in [
            ('baumann', 90, [(-25,-25),(-25,25),(0,15),(25,15)]),
            ('neck', 135, [(0,0),(20,-20),(0,15),(0,35)]),
            ('bohler', 90, [(-25,0),(0,-25),(25,0),(0,25)]),
            ('gissane', 90, [(-25,-25),(0,0),(25,-25)]),
            ('inclination', 45, [(-30,-30),(-30,0),(20,25),(0,5)]),
            ('ulnar', -10, [(-30,-30),(-30,0),(0,20),(20,0)]),
            ('mhka', 270, [(0,-25),(25,0),(0,25),(40,0)]),
            ('mad', 10, [(0,-25),(20,0),(0,25)])
        ]:
            method(key)
            for point in points:
                mark(*point)
            assert abs(float(result()) - expected) < .8, (key, result())
        method('distance')
    upload(grid('WEBP', 31), 'webp')
    assert result() == '—'
    expect(loc('.m-known')).to_have_value('')
    loc('.m-cancel').click()
    method('cobb')
    for pt in [(-30, -20), (0, -20), (-30, 10), (0, 40)]:
        mark(*pt)
    assert abs(float(result()) - 45) < .6, result()
    loc('.m-supplement input').check()
    assert abs(float(result()) - 135) < .6
    if not native:
        loc('#language').click()
        assert abs(float(result()) - 135) < .6
        loc('#language').click()
    method('tad')
    upload(first)
    calibrate('10')
    mark(-20, 0)
    mark(0, 0)
    assert abs(float(result()) - 10) < .3
    loc('.m-tabs button').last.click()
    upload(first, valid=False)
    upload(grid('JPEG', 45), 'jpg')
    calibrate('9', 15)
    mark(-20, 0)
    mark(10, 0)
    loc('.m-pair input').check()
    assert '—' in loc('.m-sum').inner_text()
    expect(loc('.m-mismatch')).to_be_visible()
    loc('.m-calibrate').click()
    loc('.m-known').fill('10')
    loc('.m-apply').click()
    total = loc('.m-sum').inner_text()
    assert abs(float(total.split()[1].replace(',', '.')) - 30) < .7, total
    loc('.m-tabs button').first.click()
    assert loc('.m-sum').inner_text() == total
    loc('.m-clear').click()
    assert '—' in loc('.m-sum').inner_text()
    loc('.m-undo').click()
    assert loc('.m-sum').inner_text() == total
    loc('.m-pair input').uncheck()
    assert '—' in loc('.m-sum').inner_text()
    if native:
        page.evaluate("radSettings({lang:'en',theme:'amoled'})")
        assert page.evaluate('radBack()')
    else:
        assert page.evaluate('JSON.stringify(localStorage)') == saved
        loc('.measure .back').click()
    loc('.m-end').click()
    expect(loc('.measure-open')).to_be_visible()
    loc('[data-id="normal_wrist_pa"]').click()
    loc('.start-measure').click()
    expect(canvas).to_be_visible()
    assert loc('.m-method').input_value() == 'inclination'
    assert result() == '—'
    loc('.measure .back').click()
    expect(loc('.start-measure')).to_be_visible()
    assert not files and not errors, (list(files), errors)
    print('PASS calibration, TAD, privacy, navigation', native, width, lang)
    page.close()


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM'), args=['--disable-gpu'])
    for mode, w, language in [(True, 320, 'uk'), (False, 390, 'uk'), (False, 1280, 'en')]:
        exercise(browser, mode, w, language)
    browser.close()
