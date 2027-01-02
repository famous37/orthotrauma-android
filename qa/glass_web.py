"""Run in the assembled site directory, optionally passing a Chromium path."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=sys.argv[1] if len(sys.argv)>1 else None,args=['--no-sandbox','--disable-gpu'])
 for w,h,lang,theme in [(360,760,'uk','light'),(412,880,'en','dark'),(980,1900,'uk','amoled'),(1440,900,'en','light')]:
  a=b.new_page(viewport=dict(width=w,height=h),locale=lang,is_mobile=w<1100,has_touch=w<1100)
  errors=[]
  a.on('pageerror',lambda e:errors.append(str(e)))
  a.route('https://**',lambda r:r.abort())
  a.add_init_script(f"if(window===top)localStorage.setItem('ortho.theme',JSON.stringify('{theme}'))")
  a.goto(Path('index.html').resolve().as_uri()+'#settings')
  slider=a.locator('#panel-transparency')
  assert slider.input_value()=='34'
  for sel in ('header .actions','.brand','#nav'):
   assert 'blur(18px)' in a.locator(sel).evaluate('e=>getComputedStyle(e).backdropFilter')
  a.evaluate('scrollTo(0,190)')
  a.wait_for_selector('body.dock-away',state='attached',timeout=2000)
  slider.fill('50')
  assert a.locator('body.dock-away').count()==0
  a.reload()
  assert slider.input_value()=='50'
  assert a.evaluate("document.documentElement.style.getPropertyValue('--pane-opacity')")=='50%'
  a.locator('#actions').click(timeout=3000)
  assert a.locator('#options').is_visible()
  a.locator('#actions').click(timeout=3000)
  for view in ['home','saved','calculators','settings','browser']:
   a.evaluate('v=>{location.hash=v}',view)
   a.wait_for_timeout(350)
   assert a.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,view)
   nav=a.locator('#nav').bounding_box()
   assert nav and nav['x']>=0 and nav['x']+nav['width']<=w+1,(w,nav)
   if view=='browser':
    frame=a.locator('#publications').bounding_box(timeout=2000)
    assert frame['y']>=a.locator('.actions').bounding_box()['height']
    assert frame['y']+frame['height']<=nav['y']+1,(frame,nav)
  assert not errors,errors
  print(w,lang,theme,'OK',flush=True)
  a.close()
 b.close()
