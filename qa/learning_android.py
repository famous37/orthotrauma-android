"""Exercise the actual embedded lesson files against an in-memory Android asset origin.
This verifies HTML and JS in Chromium, not the system WebView or Compose lifecycle.
"""
import json
import os
from playwright.sync_api import sync_playwright, expect
from learning_web import ROOT, exercises

SRC = ROOT / 'app/src/main'
ASSETS = SRC / 'assets'
BASE = 'https://learning.orthotrauma.invalid'
INDEX = BASE + '/assets/learning/index.html'
FILES = ['index.html','model.js','view.js','style.css','android.js','topics.json']
TYPES = {'.html':'text/html','.css':'text/css','.json':'application/json',
         '.js':'application/javascript','.webp':'image/webp'}
files = {BASE+'/assets/learning/'+name:ASSETS/'learning'/name for name in FILES}
files[BASE+'/assets/library.json'] = ASSETS/'library.json'
articles = json.loads((ASSETS/'library.json').read_text(encoding='utf8'))['articles']
reader = (SRC/'java/com/drshlemko/orthotrauma/LibraryScreen.kt').read_text(encoding='utf8')
paths = []
for a in articles:
    for study in a.get('studies', [a.get('imaging')]):
        if study:
            key = study['id']
            assert f'"{key}" -> R.drawable.{key}' in reader
            path = '/studies/'+key+'.webp'
            files[BASE+path] = SRC/'res/drawable-nodpi'/(key+'.webp')
            paths.append(path)
assert len(paths)==len(set(paths))==55 and all(f.is_file() for f in files.values())


def run(browser):
    page = browser.new_page(is_mobile=True, has_touch=True, viewport={'width':360,'height':760},
                            service_workers='block', locale='uk-UA')
    page.set_default_timeout(8000)
    errors, seen = [], set()

    def intercept(route):
        req = route.request
        file = files.get(req.url)
        if req.method != 'GET' or file is None:
            errors.append(req.url)
            route.abort()
            return
        seen.add(req.url)
        route.fulfill(body=file.read_bytes(),content_type=TYPES[file.suffix],
                      headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'})

    page.route('**/*',intercept)
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(INDEX)
    page.evaluate("orthoLessonSettings({lang:'en',dark:false,font:100})")
    exercises(page, native=True)
    assert page.evaluate('orthoLesson.back()') is False
    # Exercise the entire deck through the real controls and resolve all study URLs.
    result = page.evaluate("""async () => {
      const q = selector => document.querySelector('.otl-root '+selector);
      const change = (selector,value) => {
        const control = q(selector);
        control.value = value;
        control.dispatchEvent(new Event('change'));
      };
      const library = await (await fetch('/assets/library.json')).json();
      const topics = await (await fetch('/assets/learning/topics.json')).json();
      const expected = new Map(OrthoLearningModel.build(library,topics).map(c=>[c.id,c]));
      const completed = new Set(), images = new Set();
      q('.otl-all').click();
      change('.otl-mode','new');
      change('.otl-limit','20');
      while(!q('[data-start]').disabled){
        q('[data-start]').click();
        while(q('[data-reveal]')){
          const photo = q('.otl-picture img');
          if(photo){
            await photo.decode();
            if(!photo.naturalWidth || !photo.naturalHeight)throw Error('image decode');
            images.add(photo.getAttribute('src'));
          }
          if(q('.otl-body') || q('[data-rating]'))throw Error('premature answer');
          q('[data-reveal]').click();
          const texts = {};
          for(const lang of ['uk','en']){
            orthoLessonSettings({lang,dark:true,font:130});
            texts[lang]=[q('.otl-sub').textContent,q('.otl-body').textContent,q('.otl-citations').textContent];
          }
          q('[data-rating=good]').click();
          const log=JSON.parse(localStorage.getItem('ot.learning.v1'));
          const id=Object.keys(log).find(x=>!completed.has(x));
          const card=expected.get(id);
          if(!card||log[id][0]!==1)throw Error('missing rating or duplicate');
          for(const lang of ['uk','en']){
            const [prompt,body,refs]=texts[lang];
            if(prompt!==card.prompt[lang]||body!==card.answer[lang]||
                !card.sources.every(source=>refs.includes(source.url)))throw Error('content '+id);
          }
          completed.add(id);
        }
        q('.otl-done').click();
      }
      return [completed.size,images.size];
    }""")
    assert result == [196,55], result
    assert seen == set(files) and not errors, (set(files)-seen,errors)
    page.evaluate('orthoLesson.destroy()')
    expect(page.locator('.otl-root')).to_have_count(0)
    page.close()
    print('PASS bundled Android page, 196 questions, answers and sources in both languages, 55 images, isolation, back and reset')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
        run(browser)
        browser.close()
