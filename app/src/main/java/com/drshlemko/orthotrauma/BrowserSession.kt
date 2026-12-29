package com.drshlemko.orthotrauma

import android.content.Context
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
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

/** Only the visible tab owns a WebView. Background histories are memory-only. */
internal class BrowserSession : ViewModel() {
    var tabs by mutableStateOf(BrowserTabs())
        private set
    private val histories = mutableMapOf<Int, Bundle>()

    fun open(url: String, newTab: Boolean) {
        val oldId = tabs.activeId
        val next = tabs.open(url, newTab)
        if (next === tabs) return
        if (!newTab) histories.remove(oldId)
        tabs = next
    }

    fun select(id: Int) { tabs = tabs.select(id) }
    fun close(id: Int) { histories.remove(id); tabs = tabs.close(id) }
    fun clear() { histories.clear(); tabs = tabs.clear() }
    fun discard() { histories.remove(tabs.activeId) }

    fun update(view: WebView) {
        val id = (view.tag as? BrowserLoadState)?.serial ?: return
        tabs = tabs.update(id, view.url.orEmpty(), view.title, view.scrollY)
    }

    fun capture(view: WebView) {
        val id = (view.tag as? BrowserLoadState)?.serial ?: return
        if (id != tabs.activeId) return
        histories.remove(id)
        if (!BrowserPolicy.embedded(view.url.orEmpty())) return
        update(view)
        val state = Bundle()
        val pages = runCatching { view.saveState(state) }.getOrNull() ?: return
        if (pages.size !in 1..100 || (0 until pages.size).any {
            !BrowserPolicy.embedded(pages.getItemAtIndex(it)?.url.orEmpty())
        }) return
        histories[id] = state
    }

    fun restore(view: WebView, id: Int): Boolean {
        if (id != tabs.activeId) return false
        val state = histories.remove(id) ?: return false
        return runCatching { view.restoreState(state) != null }.getOrDefault(false)
    }
}

/** Restore after layout, including slow images. The first touch cancels any deferred scroll. */
internal class BrowserScrollRestore(private val tab: BrowserTab?) {
    private var pending = tab != null && tab.scrollY > 0
    private var posted = false

    fun cancel() { pending = false }

    fun schedule(view: WebView, url: String) {
        val target = tab ?: return
        if (!pending || posted || url != target.url) return
        posted = true
        fun attempt(remaining: Int) {
            if (!pending || !view.isAttachedToWindow || view.url != url) return
            view.scrollTo(0, target.scrollY)
            if (view.scrollY >= target.scrollY || remaining == 0) cancel()
            else view.postDelayed({ attempt(remaining - 1) }, 150L)
        }
        view.postOnAnimation { attempt(8) }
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
