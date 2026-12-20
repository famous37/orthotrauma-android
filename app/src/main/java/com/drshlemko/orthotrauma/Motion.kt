package com.drshlemko.orthotrauma

import android.os.Build
import android.view.Window

// Never change the dock targets in the middle of a WebView fling. Schedule
// only on threshold crossings and reuse the same Runnable across frames.
internal class SettledAction {
    private var last = 0L
    private var current = false
    private var target = false
    private var pending = false
    fun move(visible: Boolean, now: Long): Boolean {
        last = now
        target = visible
        if (pending || current == visible) return false
        pending = true
        return true
    }
    fun remaining(now: Long): Long {
        if (target == current || now - last >= 120L) {
            pending = false
            return 0L
        }
        return 120L - (now - last)
    }
    fun commit(): Boolean {
        current = target
        return current
    }
}

internal class WebScrollAction(private val owner: android.view.View, private val show: (Boolean) -> Unit) : Runnable {
    private val state = SettledAction()
    fun moved(y: Int) {
        if (state.move(y > owner.height / 2, android.os.SystemClock.uptimeMillis()))
            owner.postDelayed(this, 120L)
    }
    override fun run() {
        if (!owner.isAttachedToWindow) return
        val delay = state.remaining(android.os.SystemClock.uptimeMillis())
        if (delay > 0L) owner.postDelayed(this, delay) else show(state.commit())
    }
}

internal fun preferredHz(rates: List<Float>): Float =
    rates.filter { it.isFinite() && it in 60f..120.5f }.maxOrNull()?.takeIf { it > 61f } ?: 0f

// An explicit vote is effective while Compose or the WebView is drawing.
// The system still chooses the actual rate and can idle on static content.
internal fun android.view.View.preferSmoothMotion() {
    if (Build.VERSION.SDK_INT >= 35) {
        setRequestedFrameRate(android.view.View.REQUESTED_FRAME_RATE_CATEGORY_HIGH)
    }
}

// Do not select a physical mode ID or change resolution. The OS retains power,
// thermal, battery saver and user display policy.
internal fun Window.updateRefreshPreference() {
    val screen = decorView.display ?: return
    val active = screen.mode
    val rates = screen.supportedModes.filter {
        it.physicalWidth == active.physicalWidth && it.physicalHeight == active.physicalHeight
    }.map { it.refreshRate } + if (Build.VERSION.SDK_INT >= 31) active.alternativeRefreshRates.toList() else emptyList()
    // ARR panels can expose render rates in addition to physical display modes.
    val request = if (Build.VERSION.SDK_INT >= 36 && screen.hasArrSupport())
        preferredHz(rates + screen.supportedRefreshRates.toList()) else preferredHz(rates)
    val params = attributes
    if (params.preferredRefreshRate != request) {
        params.preferredRefreshRate = request
        attributes = params
    }
}
