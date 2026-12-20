"""Serve a local article exclusively inside an ephemeral debug CI checkout.

The only substitution is the HTML response for a normal main-frame navigation.
The actual WebView, window insets, injected CSS and gesture listeners run unchanged.
"""
from html import escape
import json
import os
from pathlib import Path

if os.getenv("GITHUB_ACTIONS") != "true" or os.getenv("FIXTURE") != "true":
    raise SystemExit("Only for the isolated WebView QA job")

root=Path("app/src")
assets=root/"debug/assets"
assets.mkdir(parents=True,exist_ok=True)
guide=json.loads((root/"main/assets/library.json").read_text())["articles"][0]
body=[]
for section in guide["sections"]:
    body.append("<h2>"+escape(section["title"]["uk"])+"</h2>")
    body.extend("<p>"+escape(s)+"</p>" for s in section["body"]["uk"].split("\n\n"))

(assets/"reader-test.html").write_text("""<!doctype html><html lang="uk">
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>OrthoTrauma · WebView</title><style>
:root{color-scheme:light dark;color:#153338;background:#f5f9f8}
body{font:17px/1.6 sans-serif;margin:0;padding:16px;border-left:10px solid #00bc72}
header{background:#103957;color:white;border-radius:16px;padding:20px}
h1{font-size:24px;margin:10px 0 0;line-height:1.23}
h2{font-size:20px;color:#125c54;margin-top:24px}
@media(prefers-color-scheme:dark){:root{color:#e6f2ee;background:#101c20}h2{color:#a5e4d8}}
</style><header>WebView · Тестова сторінка<h1>"""+escape(guide['title']['uk'])+"</h1></header>"+"".join(body)+"</html>")

source=root/"main/java/com/drshlemko/orthotrauma/MainActivity.kt"
text=source.read_text()
anchor="override fun shouldInterceptRequest(view:WebView,r:WebResourceRequest):WebResourceResponse? {"
assert text.count(anchor)==1
source.write_text(text.replace(anchor,anchor+'''
       if (BuildConfig.DEBUG && r.isForMainFrame && r.url.toString() == SITE + "p/blog-page_20.html") {
        android.util.Log.i("ReaderFixture","serving offline reader HTML")
        return WebResourceResponse("text/html","UTF-8",ctx.assets.open("reader-test.html"))
       }'''))
