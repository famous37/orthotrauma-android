from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
# Pass a saved copy of https://www.drshlemko.com/p/blog-page.html.
# Suppress third-party requests. Only the layout and hit targets are under test.
source = Path(sys.argv[1]).resolve()
target = Path(sys.argv[2])
target.mkdir(exist_ok=True, parents=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=sys.argv[3] if len(sys.argv)>3 else None)
 for w,h in ((320,490),(390,655),(411,694),(760,258)):
  page=b.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True,locale='uk-UA')
  page.route("**/*",lambda route: route.fulfill(path=str(source),content_type='text/html; charset=utf-8') if route.request.resource_type=='document' and route.request.url=='https://www.drshlemko.com/p/blog-page.html' else route.abort())
  page.goto('https://www.drshlemko.com/p/blog-page.html',wait_until='domcontentloaded')
  page.wait_for_timeout(650)
  page.evaluate("""() => {let el = document.querySelector(innerHeight>470?'#vs-library .vs-kicker':'#vs-search-box'); window.scrollTo({top:el.getBoundingClientRect().top+scrollY-(innerHeight>470?240:0),behavior:'instant'})}""")
  page.wait_for_timeout(800)
  el=page.get_by_placeholder('Назва, автор або тема')
  r=el.bounding_box()
  print(w,h,r,flush=True)
  page.screenshot(path=target/f'lib{w}.png')
  assert r and r['y']>=0 and r['y']+r['height']<=h
  for f in [.2,.8]:
   assert el.evaluate('(e,f)=>{let b=e.getBoundingClientRect();return document.elementFromPoint(b.x+f*b.width,b.y+b.height*.5)===e}',f)
  el.click(timeout=2000)
  assert el.evaluate('e=>e===document.activeElement')
  page.close()
 b.close()
