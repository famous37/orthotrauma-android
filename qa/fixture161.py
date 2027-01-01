"""In a disposable debug checkout, replace only the main-page HTTP response."""
import os
from pathlib import Path

assert os.environ.get("GITHUB_ACTIONS") == "true"
path = Path("app/src/main/java/com/drshlemko/orthotrauma/MainActivity.kt")
source = path.read_text()
anchor = 'override fun shouldInterceptRequest(view:WebView,r:WebResourceRequest):WebResourceResponse? {'
assert source.count(anchor) == 1
fixture = '''
       if (BuildConfig.DEBUG && r.isForMainFrame && r.url.host == "www.drshlemko.com") {
        val doc = """<!doctype html><html><head>
          <meta name="viewport" content="width=device-width,initial-scale=1">
          <title>Clinical library</title>
          <style>
            body{margin:0;color:#104452;background:#e0f5f4;font:18px sans-serif}
            header,footer{display:flex;background:#b5e1e0;padding:10px;gap:8px;z-index:2}
            header{position:sticky;top:0}
            footer{position:fixed;bottom:0;left:0;right:0}
            button{flex:1;min-width:0;height:44px}
            section{padding:16px;height:148px;background:linear-gradient(#fff,#cde8ee)}
          </style></head><body>
          <header><button onclick="this.textContent='Search opened'">Search books</button>
          <button onclick="this.textContent='Selected'">Sections</button></header>
          <main></main>
          <footer><button onclick="this.textContent='On call'">Schedule</button>
          <button onclick="this.textContent='Chart opened'">Chart</button></footer>
          <script>
            const main = document.querySelector('main');
            for(let i=1;i<=36;i++){
              const item = document.createElement('section');
              item.textContent = 'Chapter ' + i;
              main.appendChild(item);
            }
          </script></body></html>"""
        return WebResourceResponse("text/html", "UTF-8", doc.byteInputStream())
       }
'''
path.write_text(source.replace(anchor, anchor + fixture))
