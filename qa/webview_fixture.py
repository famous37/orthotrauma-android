"""Replace the network transport only in a disposable debug checkout for the API 35 test."""
from pathlib import Path

activity=Path('app/src/main/java/com/drshlemko/orthotrauma/MainActivity.kt')
source=activity.read_text()
anchor='''      override fun shouldInterceptRequest(view:WebView,r:WebResourceRequest):WebResourceResponse? {'''
assert source.count(anchor)==1
fixture='''
       if (BuildConfig.DEBUG && r.isForMainFrame && r.url.host=="www.drshlemko.com") {
        val second = r.url.path == "/fixture-second"
        val title = if (second) "OrthoTrauma fixture article" else "Clinical Opinions fixture index"
        val link = if (second) "/" else "/fixture-second"
        val doc = """<!doctype html><html lang="en"><head><title>$title</title>
          <meta name="viewport" content="width=device-width,initial-scale=1"></head>
          <body style="margin:0;padding:156px 24px 0;font:20px sans-serif">
          <h2>$title</h2><a aria-label="Open article: fixture" style="display:block;padding:22px;background:#d0ece6" href="$link">Read more »</a>
          </body></html>"""
        return WebResourceResponse("text/html","UTF-8",java.io.ByteArrayInputStream(doc.toByteArray()))
       }
'''
assert 'fixture-second' not in source
activity.write_text(source.replace(anchor,anchor+fixture))
