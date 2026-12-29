package com.drshlemko.orthotrauma

import android.content.Context
import android.webkit.CookieManager
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import org.json.JSONObject

private const val ATLAS_CSP = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; " +
    "img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; " +
    "form-action 'none'; frame-ancestors 'none'"

private fun atlasResource(context: Context, request: WebResourceRequest, images: RadiologyImages): WebResourceResponse {
    fun deny() = WebResourceResponse("text/plain", "UTF-8", 403, "Blocked", emptyMap(), null)
    val uri = request.url
    val path = uri.encodedPath ?: return deny()
    val mime = RadiologyRoute.type(request.method, uri.scheme, uri.encodedAuthority, path, request.isForMainFrame)
        ?: return deny()
    val stream = runCatching {
        val id = RadiologyRoute.study(path)
        when {
            id != null -> context.resources.openRawResource(studyResource(id) ?: return deny())
            path.startsWith("/assets/") -> context.assets.open(path.removePrefix("/assets/"))
            uri.encodedQuery == null -> images.take(path) ?: return deny()
            else -> return deny()
        }
    }.getOrNull() ?: return deny()
    // The Android resource shrinker sees the same explicit R.drawable IDs as the article reader.
    return WebResourceResponse(mime, if (mime.startsWith("image/")) null else "UTF-8", 200, "OK",
        mapOf("Content-Security-Policy" to ATLAS_CSP, "X-Content-Type-Options" to "nosniff",
            "Referrer-Policy" to "no-referrer", "Cache-Control" to "no-store"), stream)
}

@Composable
internal fun RadiologyScreen(
    lang: String, palette: String, font: Int, insets: PaddingValues,
    fullscreen: Boolean, toggleFullscreen: () -> Unit,
    fragment: String, onFragment: (String) -> Unit, onExit: () -> Unit,
    onArticle: (String) -> Unit, onSource: (String) -> Unit
) {
    val leave by rememberUpdatedState(onExit)
    val toggle by rememberUpdatedState(toggleFullscreen)
    val rememberPage by rememberUpdatedState(onFragment)
    val openGuide by rememberUpdatedState(onArticle)
    val openSource by rememberUpdatedState(onSource)
    val expanded by rememberUpdatedState(fullscreen)
    val color = MaterialTheme.colorScheme.background.toArgb()
    val options = remember(lang, palette, font, fullscreen) {
        JSONObject().put("lang", lang).put("theme", palette).put("font", font.coerceIn(85, 130))
            .put("fullscreen", fullscreen).toString()
    }
    val applyOptions by rememberUpdatedState("window.radSettings && window.radSettings($options)")
    var web by remember { mutableStateOf<WebView?>(null) }
    var unavailable by remember { mutableStateOf(false) }
    var ready by remember { mutableStateOf(false) }
    val images = remember { RadiologyImages() }
    val pick by rememberUpdatedState(rememberRadiologyImport(lang, images) {
        web?.takeIf { ready && !unavailable }
    })

    fun pop() { if (expanded) toggle() else leave() }
    BackHandler {
        val reader = web
        if (expanded || reader == null || !ready) pop()
        else reader.evaluateJavascript("typeof window.radBack === 'function' && window.radBack()") { consumed ->
            if (web === reader && consumed != "true") pop()
        }
    }
    LaunchedEffect(options, ready) {
        if (ready) web?.evaluateJavascript(applyOptions, null)
    }
    val framePadding = if (fullscreen) Modifier.windowInsetsPadding(WindowInsets.displayCutout)
        else Modifier.padding(insets).consumeWindowInsets(insets)
    Box(Modifier.fillMaxSize().then(framePadding).imePadding(), contentAlignment = Alignment.Center) {
        if (unavailable) {
            Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Text(if (lang == "uk") "Не вдалося відкрити рентґенологічний атлас."
                    else "Unable to open the radiographic atlas.")
                Button(onClick = { unavailable = false }) {
                    Text(if (lang == "uk") "Спробувати знову" else "Retry")
                }
                TextButton(onClick = { leave() }) { Text(if (lang == "uk") "Назад" else "Back") }
            }
            return@Box
        }
        AndroidView(modifier = Modifier.fillMaxSize(), factory = { context ->
            val frame = BrowserFrame(context)
            val reader = runCatching { WebView(context) }.getOrNull()
            if (reader == null) { unavailable = true; return@AndroidView frame }
            val app = context.applicationContext
            web = reader
            ready = false
            reader.apply {
                preferSmoothMotion()
                setBackgroundColor(color)
                isSaveEnabled = false
                CookieManager.getInstance().setAcceptThirdPartyCookies(this, false)
                settings.configureReader(ReaderSource.BUNDLED)
                settings.domStorageEnabled = false
                settings.cacheMode = android.webkit.WebSettings.LOAD_NO_CACHE
                // Image gestures are handled in image coordinates by the atlas.
                settings.setSupportZoom(false)
                settings.textZoom = 100
                webViewClient = object : WebViewClient() {
                    override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest) =
                        atlasResource(app, request, images)

                    override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                        if (web !== view || !request.isForMainFrame || request.method != "GET") return true
                        val uri = request.url
                        if (uri.scheme != "https") return true
                        if (uri.encodedAuthority != RadiologyRoute.HOST) {
                            val url = uri.toString()
                            if (request.hasGesture() && BrowserPolicy.external(url)) openSource(url)
                            return true
                        }
                        when (val path = uri.encodedPath.orEmpty()) {
                            RadiologyRoute.INDEX -> return false
                            RadiologyRoute.PICK -> if (uri.encodedQuery == null) pick(view, request.hasGesture())
                            "/exit" -> pop()
                            "/fullscreen" -> toggle()
                            else -> RadiologyRoute.guideId(path)?.let(openGuide)
                        }
                        return true
                    }

                    override fun doUpdateVisitedHistory(view: WebView, url: String?, isReload: Boolean) {
                        if (web === view && url != null) rememberPage(RadiologyRoute.bookmark(url.substringAfter('#', "")))
                    }

                    override fun onPageFinished(view: WebView, url: String) {
                        if (web === view && !unavailable) ready = true
                    }

                    override fun onReceivedHttpError(view: WebView, request: WebResourceRequest, response: WebResourceResponse) {
                        if (web === view && request.isForMainFrame) unavailable = true
                    }

                    override fun onReceivedError(view: WebView, request: WebResourceRequest, error: android.webkit.WebResourceError) {
                        if (web === view && request.isForMainFrame) unavailable = true
                    }

                    override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean {
                        if (web === view) {
                            images.clear()
                            web = null
                            unavailable = true
                            ready = false
                        }
                        frame.release(view, rendererLost = true)
                        return true
                    }
                }
                val hash = RadiologyRoute.bookmark(fragment).let { if (it.isEmpty()) "" else "#$it" }
                loadUrl("https://${RadiologyRoute.HOST}${RadiologyRoute.INDEX}" +
                    "?lang=$lang&theme=$palette&font=$font&fullscreen=${if (fullscreen) 1 else 0}$hash")
            }
            frame.addView(reader)
            frame
        }, onRelease = { frame ->
            frame.browser?.let { reader ->
                if (web === reader) { images.clear(); web = null; ready = false }
                frame.release(reader, rendererLost = false)
            }
        }, update = { frame -> frame.browser?.setBackgroundColor(color) })
        if (!ready) LinearProgressIndicator(Modifier.align(Alignment.TopCenter).fillMaxWidth())
    }
}

internal fun radiologyTitle(lang: String) =
    if (lang == "uk") "Рентґенологічний атлас" else "Radiographic atlas"

internal fun radiologyDetail(lang: String) =
    if (lang == "uk") "Порівняння знимків і вимірювання" else "Compare and measure images"

private val radiologyIndex = normalizeLibraryText(listOf(
    radiologyTitle("uk"), radiologyTitle("en"), radiologyDetail("uk"), radiologyDetail("en"),
    "рентґенограма рентген Пулюївські знимки знімки проєкції КТ radiology x-rays comparison CT imaging",
    "вимірювання кути кут довжина калібрування позначення Кобба Бауманна Белера Ґіссана механічна вісь",
    "measurements angle length calibration landmarks Cobb Baumann Böhler Bohler Gissane TAD mechanical axis"
).joinToString(" "))

internal fun radiologyMatch(query: String) = CatalogSearch(query).matches(radiologyIndex)

@Composable
internal fun RadiologyRow(lang: String, open: () -> Unit) {
    OrthoListRow(R.drawable.ic_compare, radiologyTitle(lang), radiologyDetail(lang), onClick = open)
}
