package com.drshlemko.orthotrauma

import android.content.Context
import android.webkit.CookieManager
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import org.json.JSONObject

private const val LESSON_CSP = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; " +
    "img-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-ancestors 'none'"

private fun learningResource(context: Context, request: WebResourceRequest): WebResourceResponse {
    fun deny() = WebResourceResponse("text/plain", "UTF-8", 403, "Blocked", emptyMap(), null)
    val uri = request.url
    val path = uri.encodedPath ?: return deny()
    val type = LearningRoute.type(request.method, uri.scheme, uri.encodedAuthority, path,
        request.isForMainFrame, uri.encodedQuery, uri.encodedFragment) ?: return deny()
    val body = runCatching {
        val study = LearningRoute.study(path)
        if (study == null) context.assets.open(path.removePrefix("/assets/"))
        else context.resources.openRawResource(studyResource(study) ?: return deny())
    }.getOrNull() ?: return deny()
    return WebResourceResponse(type, if (type.startsWith("image/")) null else "UTF-8", 200, "OK",
        mapOf("Content-Security-Policy" to LESSON_CSP, "X-Content-Type-Options" to "nosniff",
            "Referrer-Policy" to "no-referrer", "Cache-Control" to "no-store"), body)
}

private val learningIndex = normalizeLibraryText(
    "навчання навчальні картки повторення самоперевірка learning flashcards training self assessment"
)

internal fun learningMatch(query: String) = CatalogSearch(query).matches(learningIndex)

@Composable
internal fun LearningRow(lang: String, open: () -> Unit) {
    val uk = lang == "uk"
    OrthoListRow(R.drawable.ic_brain, if (uk) "Навчання" else "Learning",
        if (uk) "Клінічні випадки, знимки й повторення" else "Clinical cases, images and review",
        onClick = open)
}

@Composable
internal fun LearningScreen(lang: String, palette: String, font: Int, insets: PaddingValues,
                           foreground: Boolean, onExit: () -> Unit) {
    val leave by rememberUpdatedState(onExit)
    val color = MaterialTheme.colorScheme.background.toArgb()
    val options = remember(lang, palette, font) {
        JSONObject().put("lang", lang).put("theme", palette).put("dark", palette != "light")
            .put("font", font.coerceIn(85, 130)).toString()
    }
    var web by remember { mutableStateOf<WebView?>(null) }
    var failed by remember { mutableStateOf(false) }
    var loaded by remember { mutableStateOf(false) }
    var handlingBack by remember { mutableStateOf(false) }

    BackHandler {
        val reader = web
        if (reader == null || failed || !loaded) leave()
        else if (!handlingBack) {
            handlingBack = true
            reader.evaluateJavascript("window.orthoLesson && window.orthoLesson.back()") { consumed ->
                if (web === reader) {
                    handlingBack = false
                    if (consumed != "true") leave()
                }
            }
        }
    }
    LaunchedEffect(web, foreground) {
        if (foreground) web?.onResume() else web?.onPause()
    }
    LaunchedEffect(web, options, loaded) {
        val reader = web ?: return@LaunchedEffect
        if (loaded) reader.evaluateJavascript(
            "typeof window.orthoLessonSettings === 'function' && window.orthoLessonSettings($options)"
        ) { ok -> if (web === reader && ok != "true") failed = true }
    }
    Box(Modifier.fillMaxSize().padding(insets).consumeWindowInsets(insets).imePadding(),
        contentAlignment = Alignment.Center) {
        if (failed) {
            val uk = lang == "uk"
            Column(Modifier.verticalScroll(rememberScrollState()).padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Text(if (uk) "Не вдалося відкрити розділ «Навчання»." else "Could not open Learning.")
                Button(onClick = { failed = false }) { Text(if (uk) "Спробувати знову" else "Retry") }
                TextButton(onClick = { leave() }) { Text(if (uk) "Назад" else "Back") }
            }
            return@Box
        }
        AndroidView(modifier = Modifier.fillMaxSize(), factory = { context ->
            val frame = BrowserFrame(context)
            val reader = runCatching { WebView(context) }.getOrNull()
            if (reader == null) { failed = true; return@AndroidView frame }
            val app = context.applicationContext
            web = reader
            loaded = false
            handlingBack = false
            reader.apply {
                preferSmoothMotion()
                isSaveEnabled = false
                setBackgroundColor(color)
                CookieManager.getInstance().setAcceptThirdPartyCookies(this, false)
                settings.apply {
                    configureReader(ReaderSource.BUNDLED)
                    // The isolated learning origin retains only practice progress.
                    domStorageEnabled = true
                    cacheMode = WebSettings.LOAD_NO_CACHE
                    textZoom = 100
                    builtInZoomControls = true
                    displayZoomControls = false
                }
                setDownloadListener { _, _, _, _, _ -> }
                webViewClient = object : WebViewClient() {
                    override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest) =
                        learningResource(app, request)

                    // The only document is loaded below. Never open links, intents, files or new pages.
                    override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest) = true

                    override fun onPageFinished(view: WebView, url: String) {
                        if (web === view && !failed && url == LearningRoute.START) loaded = true
                    }

                    override fun onReceivedHttpError(view: WebView, request: WebResourceRequest, response: WebResourceResponse) {
                        if (web === view && request.isForMainFrame) failed = true
                    }

                    override fun onReceivedError(view: WebView, request: WebResourceRequest, error: WebResourceError) {
                        if (web === view && request.isForMainFrame) failed = true
                    }

                    override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean {
                        if (web === view) {
                            web = null
                            loaded = false
                            failed = true
                        }
                        frame.release(view, rendererLost = true)
                        return true
                    }
                }
            }
            frame.addView(reader)
            reader.loadUrl(LearningRoute.START)
            frame
        }, onRelease = { frame ->
            frame.browser?.let { reader ->
                if (web === reader) { web = null; loaded = false }
                frame.release(reader, rendererLost = false)
            }
        }, update = { frame -> frame.browser?.setBackgroundColor(color) })
        if (!loaded) LinearProgressIndicator(Modifier.align(Alignment.TopCenter).fillMaxWidth())
    }
}
