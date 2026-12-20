package com.drshlemko.orthotrauma

import android.content.Context
import android.os.Bundle
import android.webkit.WebView
import android.view.MotionEvent
import android.widget.FrameLayout
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.pointer.pointerInput
import androidx.lifecycle.ViewModel
import kotlin.math.abs

/** A single in-memory history snapshot. No Activity, View, disk or saved-instance parcel. */
internal class BrowserSession : ViewModel() {
    private var history: Bundle? = null
    private var serial: Int? = null

    fun discard() { history = null; serial = null }

    fun capture(view: WebView) {
        val id = (view.tag as? BrowserLoadState)?.serial ?: return
        if (!BrowserPolicy.embedded(view.url.orEmpty())) return
        val state = Bundle()
        val pages = runCatching { view.saveState(state) }.getOrNull() ?: return
        if (pages.size !in 1..100 || (0 until pages.size).any {
            !BrowserPolicy.embedded(pages.getItemAtIndex(it)?.url.orEmpty())
        }) {
            discard()
            return
        }
        history = state
        serial = id
    }

    fun restore(view: WebView, id: Int): Boolean {
        val state = history.takeIf { serial == id }
        discard()
        return state != null && runCatching { view.restoreState(state) != null }.getOrDefault(false)
    }
}

/** Compose retains the container, so a dead renderer can be removed synchronously. */
internal class BrowserFrame(context: Context) : FrameLayout(context) {
    val browser: WebView? get() = getChildAt(0) as? WebView

    // Observe motion on the parent without intercepting the child's clicks,
    // long presses, selection, scrolling or accessibility actions.
    var observeMotion: ((WebView, MotionEvent) -> Unit)? = null

    override fun dispatchTouchEvent(event: MotionEvent): Boolean {
        browser?.let { observeMotion?.invoke(it, event) }
        return super.dispatchTouchEvent(event)
    }

    fun release(view: WebView, rendererLost: Boolean) {
        if (browser !== view) return
        observeMotion = null
        removeView(view)
        if (!rendererLost) {
            runCatching { (view.tag as? BrowserLoadState)?.dispose() }
            view.stopLoading()
            view.webChromeClient = null
        }
        view.destroy()
    }
}

internal fun Modifier.historySwipe(onStep: (Int) -> Unit): Modifier = pointerInput(Unit) {
    awaitEachGesture {
        val down = awaitFirstDown()
        val start = down.position
        var vertical = 0f
        while (true) {
            val e = awaitPointerEvent()
            val pointer = e.changes.singleOrNull() ?: break
            if (pointer.id != down.id || pointer.isConsumed) break
            vertical = maxOf(vertical, abs(pointer.position.y - start.y) / density)
            if (!pointer.pressed) {
                val step = BrowserPolicy.historyStep(
                    (pointer.position.x - start.x) / density, vertical,
                    pointer.uptimeMillis - down.uptimeMillis
                )
                if (step != 0) onStep(step)
                break
            }
        }
    }
}
