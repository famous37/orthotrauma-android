"""Install an offline layout fixture in an ephemeral CI debug checkout only."""
import os
from pathlib import Path

assert os.environ.get('GITHUB_ACTIONS') == 'true'
p = Path("app/src/main/java/com/drshlemko/orthotrauma/MainActivity.kt")
src = p.read_text()
anchor = 'override fun shouldInterceptRequest(view:WebView,r:WebResourceRequest):WebResourceResponse? {'
assert src.count(anchor) == 1
page = '''
       if (BuildConfig.DEBUG && r.isForMainFrame && r.url.host == "www.drshlemko.com") {
        val title = if (r.url.path == "/") "Website" else "Library"
        val doc = """<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">
          <title>$title</title>
          <style>body{margin:0;color:#104452;font:18px sans-serif}
          header,footer{display:flex;background:#daefef;padding:10px;gap:8px}
          header{position:sticky;top:0}footer{position:fixed;bottom:0;left:0;right:0}
          input,button{flex:1;min-width:0;height:42px}main{height:600vh;padding:20px;background:repeating-linear-gradient(#fff,#cde8ee 170px)}</style>
          <header><input placeholder="Book search"><button>Sections</button></header>
          <main><h1>$title</h1>Offline layout test</main>
          <footer><button>On call</button><button>Surgery</button><button>Chart</button></footer>"""
        return WebResourceResponse("text/html", "UTF-8", doc.byteInputStream())
       }
'''
p.write_text(src.replace(anchor,anchor+page))
