package com.drshlemko.orthotrauma

import android.view.MotionEvent
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.viewinterop.AndroidView
import androidx.webkit.WebViewAssetLoader

private const val MED_HOST = "appassets.androidplatform.net"
private const val MED_PATH = "/assets/meds/"
private val files = setOf("index.html", "native.css", "rx.css", "native.js", "reader.js", "catalog.js", "math.js", "tools.js", "review.js", "case.js")
private val medicationRoute = Regex("meds(/[a-z0-9-]+){0,3}")

internal fun safeMedicationRoute(value: String) = value.takeIf(medicationRoute::matches) ?: "meds"

internal enum class MedicationBack { EXIT, HISTORY, ENTRY }
internal fun medicationBack(entry: String, current: String, hasHistory: Boolean) = when {
    current == entry -> MedicationBack.EXIT
    hasHistory -> MedicationBack.HISTORY
    else -> MedicationBack.ENTRY // The WebView may have been recreated after a theme or language change.
}

internal fun medicationDetail(route: String): Boolean =
    route.startsWith("meds/d/") || route.startsWith("meds/p/") || route.startsWith("meds/t/")

internal class MedicationNavigation {
    var detail by mutableStateOf(false)
        private set
    private var active: WebView? = null
    var showTop by mutableStateOf(false)
        private set

    private var motion: WebDockMotion? = null
    fun changeRoute(route: String) {
        motion?.reset()
        detail = medicationDetail(route)
    }

    fun attach(frame: BrowserFrame, view: WebView, route: String, dock: (Boolean) -> Unit) {
        active = view
        showTop = false
        val action = WebScrollAction(view) { visible ->
            if (active === view) showTop = visible
        }
        val drag = WebDockMotion(view.resources.displayMetrics.density)
        motion = drag
        changeRoute(route)
        frame.observeMotion = { v, event ->
            if (!detail || active !== v || event.pointerCount != 1 || event.actionMasked == MotionEvent.ACTION_CANCEL) {
                drag.reset()
            } else when (event.actionMasked) {
                MotionEvent.ACTION_DOWN -> drag.down(event.x, event.y, v.scrollY)
                MotionEvent.ACTION_MOVE, MotionEvent.ACTION_UP ->
                    drag.move(event.x, event.y, v.canScrollVertically(1))?.let(dock)
            }
        }
        view.setOnScrollChangeListener { _, _, y, _, _ ->
            action.moved(y)
            if (detail && active === view) drag.scrolled(y)?.let(dock)
        }
    }

    fun detach(view: WebView) {
        view.setOnScrollChangeListener(null)
        if (active === view) {
            active = null
            motion = null
            detail = false
            showTop = false
        }
    }

    fun toTop() { active?.evaluateJavascript("window.rxTop && window.rxTop()", null) }
    fun openList() {
        active?.evaluateJavascript("if(location.hash==='#meds'){window.rxTop && window.rxTop()}else{location.replace('#meds')}", null)
    }
}

// The document keeps the expanded inset. Only the fixed controls move.
// A camera's horizontal bounds can leave room at the very top of the screen.
internal fun medicationToolbar(header: Int, edge: ReaderEdge?): List<Int> {
    fun pixels(dp: androidx.compose.ui.unit.Dp) = kotlin.math.ceil(dp.value).toInt()
    if (edge == null) return listOf(header, 0, 0, 0)
    return listOf(pixels(edge.top), pixels(edge.gap), pixels(edge.start), pixels(edge.end))
}

// An isolated, local-only reader. No JavaScript bridge, file access or remote scripts.
@Composable
internal fun MedicationScreen(navigation: MedicationNavigation, lang: String, palette: String, font: Int, insets: PaddingValues,
                              start: String, fromArticle: Boolean, compactEdge: ReaderEdge?,
                              onDock: (Boolean) -> Unit, exit: () -> Unit, source: (String) -> Unit) {
    val dock by rememberUpdatedState(onDock)
    val leave by rememberUpdatedState(exit)
    val open by rememberUpdatedState(source)
    val entry = safeMedicationRoute(start)
    val origin = if (fromArticle) "article" else "home"
    var route by rememberSaveable(entry) { mutableStateOf(entry) }
    var unavailable by remember(entry) { mutableStateOf(false) }
    var reader by remember { mutableStateOf<WebView?>(null) }
    val top = insets.calculateTopPadding().value.toInt()
    val bottom = insets.calculateBottomPadding().value.toInt()
    val toolbar = remember(top, compactEdge) { medicationToolbar(top, compactEdge).joinToString(",") }
    val applyInsets by rememberUpdatedState("window.rxInsets && window.rxInsets($top,$bottom,$toolbar)")
    val direction = androidx.compose.ui.platform.LocalLayoutDirection.current
    BackHandler {
        if (unavailable) { leave(); return@BackHandler }
        val view = reader
        when (medicationBack(entry, route, view?.canGoBack() == true)) {
            MedicationBack.EXIT -> leave()
            MedicationBack.HISTORY -> view?.goBack()
            MedicationBack.ENTRY -> view?.evaluateJavascript("location.replace('#$entry')", null)
        }
    }
    LaunchedEffect(reader, top, bottom, toolbar) {
        reader?.evaluateJavascript(applyInsets, null)
    }
    // The document is opaque. Only the floating Compose controls above it
    // are translucent. Keep the same colour while the first tile loads.
    val sheetColor = androidx.compose.material3.MaterialTheme.colorScheme.background.toArgb()
    if (unavailable) {
        Box(Modifier.fillMaxSize().padding(insets).padding(16.dp), contentAlignment = androidx.compose.ui.Alignment.Center) {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                androidx.compose.material3.Text(if (lang == "uk")
                    "Перегляд медикаментів перервано. Введені дані втрачено. Перед розрахунком ще раз перевірте вхідні дані."
                    else "The medication reader closed. Inputs were cleared. Check the patient details again before calculating.")
                androidx.compose.material3.Button(onClick = { unavailable = false }) {
                    androidx.compose.material3.Text(if (lang == "uk") "Відкрити знову" else "Reopen reader")
                }
            }
        }
        return
    }
    key(lang, palette, entry, origin) {
        AndroidView(modifier = Modifier.fillMaxSize().padding(
            start = insets.calculateStartPadding(direction), end = insets.calculateEndPadding(direction)).imePadding(),
            factory = { context ->
                val loader = WebViewAssetLoader.Builder()
                    .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(context)).build()
                val frame = BrowserFrame(context)
                frame.addView(WebView(context).apply {
                    preferSmoothMotion()
                    android.webkit.CookieManager.getInstance().setAcceptThirdPartyCookies(this, false)
                    reader = this
                    navigation.attach(frame, this, route) { dock(it) }
                    setBackgroundColor(sheetColor)
                    isVerticalScrollBarEnabled = false
                    isSaveEnabled = false
                    settings.apply {
                        configureReader(ReaderSource.BUNDLED)
                        textZoom = font
                    }
                    webViewClient = object : WebViewClient() {
                        override fun onRenderProcessGone(view: WebView, detail: android.webkit.RenderProcessGoneDetail): Boolean {
                            // A lost renderer can never be reused. Remove its WebView
                            // synchronously, without calling stopLoading or reloading it.
                            if (frame.browser === view) {
                                navigation.detach(view)
                                if (reader === view) {
                                    reader = null
                                    unavailable = true
                                }
                                frame.release(view, rendererLost = true)
                            }
                            return true
                        }

                        override fun onPageFinished(view: WebView, url: String) {
                            view.evaluateJavascript(applyInsets, null)
                        }

                        override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse {
                            val u = request.url
                            if (request.method == "GET" && u.scheme == "https" && u.encodedAuthority == MED_HOST &&
                                u.encodedPath == u.path && u.path?.startsWith(MED_PATH) == true &&
                                u.path.orEmpty().removePrefix(MED_PATH) in files &&
                                (!request.isForMainFrame || u.path == MED_PATH + "index.html")) {
                                loader.shouldInterceptRequest(u)?.let { return it }
                            }
                            return WebResourceResponse("text/plain", "UTF-8", 403, "Blocked", emptyMap(), null)
                        }

                        override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                            val u = request.url
                            if (!request.isForMainFrame || u.scheme != "https") return true
                            if (u.encodedAuthority == MED_HOST) {
                                if (u.path == "/exit") leave()
                                return u.encodedPath != MED_PATH + "index.html"
                            }
                            if (request.hasGesture()) open(u.toString())
                            return true
                        }

                        override fun doUpdateVisitedHistory(view: WebView, url: String?, isReload: Boolean) {
                            val part = url?.substringAfter('#', "") ?: return
                            if (reader === view && medicationRoute.matches(part) && route != part) {
                                route = part
                                navigation.changeRoute(part)
                                dock(true)
                            }
                        }
                    }
                    // Only the originating screen and internal catalogue identifiers cross the boundary.
                    val motion = if (android.animation.ValueAnimator.areAnimatorsEnabled()) 1 else 0
                    loadUrl("https://$MED_HOST${MED_PATH}index.html?lang=$lang&theme=$palette&entry=$entry&from=$origin&motion=$motion&top=$top&bottom=$bottom#${safeMedicationRoute(route)}")
                })
                frame
            }, onRelease = { frame ->
                frame.browser?.let {
                    navigation.detach(it)
                    if (it === reader) reader = null
                    frame.release(it, rendererLost = false)
                }
            }, update = { frame ->
                frame.browser?.let { if (it.settings.textZoom != font) it.settings.textZoom = font }
            })
    }
}
