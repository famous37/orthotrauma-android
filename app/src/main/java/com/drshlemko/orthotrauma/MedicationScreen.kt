package com.drshlemko.orthotrauma

import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import androidx.webkit.WebViewAssetLoader

private const val MED_HOST = "appassets.androidplatform.net"
private const val MED_PATH = "/assets/meds/"
private val files = setOf("index.html", "native.css", "rx.css", "native.js", "reader.js", "catalog.js", "math.js", "tools.js")

// An isolated, local-only reader. No JavaScript bridge, file access or remote scripts.
@Composable
internal fun MedicationScreen(lang: String, palette: String, font: Int, insets: PaddingValues,
                              start: String, exit: () -> Unit, source: (String) -> Unit) {
    val leave by rememberUpdatedState(exit)
    val open by rememberUpdatedState(source)
    var route by rememberSaveable(start) { mutableStateOf(start) }
    var reader by remember { mutableStateOf<WebView?>(null) }
    BackHandler {
        val view = reader
        when {
            view != null && view.canGoBack() -> view.goBack()
            route != "meds" && route != start -> view?.evaluateJavascript("location.replace('#meds')", null)
            else -> leave()
        }
    }
    key(lang, palette, start) {
        AndroidView(modifier = Modifier.fillMaxSize().padding(insets).imePadding(),
            factory = { context ->
                val loader = WebViewAssetLoader.Builder()
                    .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(context)).build()
                WebView(context).apply {
                    reader = this
                    setBackgroundColor(android.graphics.Color.TRANSPARENT)
                    isSaveEnabled = false
                    settings.apply {
                        javaScriptEnabled = true
                        domStorageEnabled = true
                        allowFileAccess = false
                        allowContentAccess = false
                        blockNetworkLoads = true
                        textZoom = font
                    }
                    webViewClient = object : WebViewClient() {
                        override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse {
                            val u = request.url
                            if (u.scheme == "https" && u.authority == MED_HOST && u.path?.startsWith(MED_PATH) == true &&
                                u.path.orEmpty().removePrefix(MED_PATH) in files) {
                                loader.shouldInterceptRequest(u)?.let { return it }
                            }
                            return WebResourceResponse("text/plain", "UTF-8", 403, "Blocked", emptyMap(), null)
                        }

                        override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                            val u = request.url
                            if (!request.isForMainFrame || u.scheme != "https") return true
                            if (u.authority == MED_HOST) {
                                if (u.path == "/exit") leave()
                                return u.path != MED_PATH + "index.html"
                            }
                            if (request.hasGesture()) open(u.toString())
                            return true
                        }

                        override fun doUpdateVisitedHistory(view: WebView, url: String?, isReload: Boolean) {
                            val part = url?.substringAfter('#', "") ?: return
                            if (part.matches(Regex("meds(/[a-z0-9-]+){0,3}"))) route = part
                        }
                    }
                    loadUrl("https://$MED_HOST${MED_PATH}index.html?lang=$lang&theme=$palette#$route")
                }
            }, onRelease = {
                if (it === reader) reader = null
                it.stopLoading()
                it.destroy()
            }, update = { if (it.settings.textZoom != font) it.settings.textZoom = font })
    }
}
