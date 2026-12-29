package com.drshlemko.orthotrauma

import kotlin.math.abs

/** Distances are dp. A second pointer, a long press, or leaving the top
 * invalidates the entire stream, including its final single-finger UP. */
internal class BrowserPull {
    private var active = false
    private var dragging = false
    private var x = 0f
    private var y = 0f
    var fraction = 0f
        private set

    fun cancel() {
        active = false
        dragging = false
        fraction = 0f
    }

    fun down(xDp: Float, yDp: Float, widthDp: Float) {
        cancel()
        // Reserve the system back edges. Start in the upper part of the page
        // to keep controls, readers and nested scrolling below it usable.
        active = xDp in 24f..(widthDp - 24f) && yDp in 0f..280f
        x = xDp
        y = yDp
    }

    fun move(xDp: Float, yDp: Float, timeMs: Long) {
        if (!active) return
        val dx = abs(xDp - x)
        val dy = yDp - y
        if (!dx.isFinite() || !dy.isFinite() || timeMs !in 0L..2500L ||
            (!dragging && timeMs >= 400L) || dy < -8f || dx > maxOf(12f, dy * 0.5f)) {
            cancel()
            return
        }
        if (dy > 10f) dragging = true
        fraction = ((dy - 10f) / 86f).coerceIn(0f, 1f)
    }

    fun up(xDp: Float, yDp: Float, timeMs: Long): Boolean {
        if (!dragging) {
            cancel()
            return false
        }
        move(xDp, yDp, timeMs)
        val refresh = fraction >= 1f && timeMs >= 60L
        cancel()
        return refresh
    }
}
