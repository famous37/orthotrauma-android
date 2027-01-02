"""Run in the assembled site directory, optionally passing a Chromium path."""
from pathlib import Path
import sys
import threading, http.server
class Fixture(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def do_GET(self):
  if self.server==article:
   data=b'<style>body{height:5000px}header{position:fixed;top:0}footer{position:fixed;bottom:0}</style><header>Contents</header><footer>Actions</footer>'
   self.send_response(200)
   self.send_header('Content-Type','text/html; charset=utf-8')
   self.send_header('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:")
  elif self.path=='/app.js':
   data=Path('app.js').read_bytes().replace(b'https://www.drshlemko.com/',('http://127.0.0.1:%d/'%article.server_port).encode())
   self.send_response(200)
   self.send_header('Content-Type','application/javascript')
  else:return super().do_GET()
  self.end_headers()
  self.wfile.write(data)
app,article=[http.server.ThreadingHTTPServer(('127.0.0.1',0),Fixture) for _ in range(2)]
for server in (app,article):threading.Thread(target=server.serve_forever,daemon=True).start()
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=sys.argv[1] if len(sys.argv)>1 else None,args=['--no-sandbox','--disable-gpu'])
 for w,h,lang,theme in [(360,760,'uk','light'),(412,880,'en','dark'),(980,1900,'uk','amoled'),(1440,900,'en','light')]:
  a=b.new_page(viewport=dict(width=w,height=h),locale=lang,service_workers='block',is_mobile=w<1100,has_touch=w<1100)
  errors=[]
  a.on('pageerror',lambda e:errors.append(str(e)))
  a.add_init_script(f"if(window===top)localStorage.setItem('ortho.theme',JSON.stringify('{theme}'))")
  a.goto(('http://127.0.0.1:%d/'%app.server_port)+'#settings')
  slider=a.locator('#panel-transparency')
  assert slider.input_value()=='34'
  for sel in ('header .actions','.brand','#nav'):
   assert 'blur(18px)' in a.locator(sel).evaluate('e=>getComputedStyle(e).backdropFilter')
  a.evaluate('scrollTo(0,190)')
  a.wait_for_timeout(200)
  assert not a.locator('body.dock-away').count()
  slider.fill('50')
  assert a.locator('body.dock-away').count()==0
  a.reload()
  assert slider.input_value()=='50'
  assert a.evaluate("document.documentElement.style.getPropertyValue('--pane-opacity')")=='50%'
  a.locator('#actions').click(timeout=3000)
  assert a.locator('#options').is_visible()
  a.locator('#actions').click(timeout=3000)
  for view in ['home','saved','calculators','settings','meds','duty','atlas','library','learning','exam','article/open-fracture','browser','browser/library']:
   a.evaluate('v=>{location.hash=v}',view)
   a.wait_for_timeout(150)
   assert a.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,view)
   if view.startswith('browser'):
    grip=a.locator('#site-grip')
    box=a.locator('#publications').bounding_box(timeout=2000)
    assert box['y']==0 and abs(box['height']-h)<=1 and abs(box['width']-w)<=1,(w,box)
    assert not a.locator('#nav').is_visible()
    f=a.locator('#publications').element_handle().content_frame()
    f.evaluate('scrollTo(0,800)')
    grip.click(timeout=2000)
    assert f.evaluate('scrollY')==800
   else:
    assert not a.locator('#expand-view').is_visible()
   nav=a.locator('#nav').bounding_box()
   assert nav and nav['x']>=0 and nav['x']+nav['width']<=w+1,(w,nav)
   if view.startswith('browser'):
    frame=a.locator('#publications').bounding_box(timeout=2000)
    assert frame['y']>=a.locator('.actions').bounding_box()['height']
    assert frame['y']+frame['height']<=nav['y']+1,(frame,nav)
    grip.click(timeout=2000)
    assert f.evaluate('scrollY')==800
    assert a.locator('#publications').bounding_box()['height']==h
  assert not errors,errors
  print(w,lang,theme,'OK',flush=True)
  a.close()
 b.close()
