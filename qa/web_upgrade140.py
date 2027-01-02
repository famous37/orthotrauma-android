"""Run with Playwright from the new site directory, passing paths to the
original 1.3.0 and 1.4.0 GitHub Pages exports, then optionally Chromium."""
import sys,threading,http.server
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path.cwd()
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
 def end_headers(self):
  self.send_header('Cache-Control','no-store')
  super().end_headers()
 def translate_path(self,path):
  local=super().translate_path(path.replace('/orthotrauma-android/','/',1))
  return str(current/Path(local).relative_to(root))
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:%d/orthotrauma-android/'%server.server_port
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=sys.argv[3] if len(sys.argv)>3 else None,args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
 for width,lang in [(390,'uk'),(1440,'en'),(360,'uk')]:
  current=Path(sys.argv[1]).resolve()
  c=b.new_context(viewport=dict(width=width,height=870),locale=lang)
  a=c.new_page()
  a.goto(url+'#settings')
  a.evaluate('navigator.serviceWorker.ready.then(()=>true)')
  a.wait_for_function('!!navigator.serviceWorker.controller')
  a.reload()
  assert a.locator('.app-version .version').text_content(timeout=5000)=='OrthoTrauma 1.3.0'
  a.evaluate("""()=>{localStorage.setItem('ortho.saved',JSON.stringify(['open-fracture']));localStorage.setItem('ortho.theme',JSON.stringify('dark'))}""")
  if width==360:
   current=Path(sys.argv[2]).resolve()
   a.evaluate('navigator.serviceWorker.getRegistration().then(r=>r.update()).then(()=>true)')
   a.wait_for_function('navigator.serviceWorker.getRegistration().then(r=>!!r.waiting)',timeout=8000)
   print('waiting 1.4 while 1.3 still open',flush=True)
  current=root
  v=c.new_page()
  v.goto(url+'update.html?lang='+lang)
  v.wait_for_url('**#settings',timeout=18000)
  for page in (v,a):
   if page==a:
    c.set_offline(True)
    a.reload()
   page.locator('.app-version summary').click(timeout=5000)
   print(width,page.locator('.app-version .version').inner_text(),page.evaluate('localStorage.getItem("ortho.saved")'),flush=True)
   assert page.locator('.app-version .version').inner_text()=='OrthoTrauma 1.4.0'
   assert page.evaluate('JSON.parse(localStorage.getItem("ortho.theme"))')=='dark'
   assert page.evaluate('localStorage.getItem("ortho.saved")')=='["open-fracture"]'
  c.close()
 b.close()
