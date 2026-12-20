package com.drshlemko.orthotrauma

import android.os.Build
import android.os.Handler
import android.os.HandlerThread
import android.view.FrameMetrics
import android.view.Window
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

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

internal fun frameBin(ns: Long) = ((ns.coerceIn(0L,500_000_000L)+999_999L)/1_000_000L).toInt()

internal fun percentile95(histogram: IntArray, total: Int): String {
    if (total <= 0) return "—"
    val threshold = (total * 95L + 99) / 100
    var sum = 0L
    val p = histogram.indexOfFirst { sum += it; sum >= threshold }
    return when (p) { -1 -> "—"; 500 -> ">499"; else -> p.toString() }
}

// Opt-in measurement. No periodic UI updates or per-frame allocations.
internal class FrameSample(private val window: Window) {
    private var worker: HandlerThread? = null
    private var callback: Window.OnFrameMetricsAvailableListener? = null
    private val lock = Any()
    private var samples = 0
    private var late = 0
    private var dropped = 0
    private var worst = 0L
    private var within120 = 0
    private val bins = IntArray(501)
    private val uiBins = IntArray(501)
    private val renderBins = IntArray(501)
    private var generation = 0
    var running by mutableStateOf(false)
        private set
    var result by mutableStateOf("")
        private set
    fun start() {
        if (running || Build.VERSION.SDK_INT < 31) return
        val token = synchronized(lock) {
            samples = 0; late = 0; dropped = 0; worst = 0L
            within120 = 0
            bins.fill(0)
            uiBins.fill(0)
            renderBins.fill(0)
            ++generation
        }
        val thread = HandlerThread("OrthoFrameSample").apply { start() }
        val listener = Window.OnFrameMetricsAvailableListener { _, frame, skipped ->
            val duration = frame.getMetric(FrameMetrics.TOTAL_DURATION)
            val deadline = frame.getMetric(FrameMetrics.DEADLINE)
            synchronized(lock) {
                if (token == generation) {
                    dropped += skipped
                    if (deadline > 0 && duration >= 0 && frame.getMetric(FrameMetrics.FIRST_DRAW_FRAME) == 0L) {
                        samples++
                        if (duration <= 1_000_000_000L / 120) within120++
                        bins[frameBin(duration)]++
                        val ui = frame.getMetric(FrameMetrics.INPUT_HANDLING_DURATION) +
                            frame.getMetric(FrameMetrics.ANIMATION_DURATION) +
                            frame.getMetric(FrameMetrics.LAYOUT_MEASURE_DURATION) +
                            frame.getMetric(FrameMetrics.DRAW_DURATION)
                        val render = frame.getMetric(FrameMetrics.SYNC_DURATION) +
                            frame.getMetric(FrameMetrics.COMMAND_ISSUE_DURATION) +
                            frame.getMetric(FrameMetrics.SWAP_BUFFERS_DURATION)
                        uiBins[frameBin(ui)]++
                        renderBins[frameBin(render)]++
                        if (duration >= deadline) late++
                        worst = maxOf(worst, duration)
                    }
                }
            }
        }
        window.addOnFrameMetricsAvailableListener(listener, Handler(thread.looper))
        worker = thread
        callback = listener
        running = true
        result = ""
    }
    fun stop() {
        val listener = callback ?: return
        window.removeOnFrameMetricsAvailableListener(listener)
        callback = null
        worker?.quitSafely()
        worker = null
        result = synchronized(lock) {
            generation++
            val p95 = percentile95(bins,samples)
            val ui = percentile95(uiBins,samples)
            val draw = percentile95(renderBins,samples)
            val inBudget = if (samples > 0) "${within120 * 100L / samples}%" else "—"
            "$late / $samples  ·  max ${worst / 1000000} ms  ·  Δ $dropped\np95 $p95 ms  ·  ≤ 8.33 ms   $inBudget\np95 UI $ui ms  ·  Render $draw ms"
        }
        running = false
    }
}

@Composable
internal fun MotionSettings(uk: Boolean, sample: FrameSample) {
    if (Build.VERSION.SDK_INT < 31) return
    val view = androidx.compose.ui.platform.LocalView.current
    OrthoCard {
        Text(if (uk) "Плавність інтерфейсу" else "Frame timing", style = MaterialTheme.typography.titleMedium)
        val hz = view.display?.refreshRate?.let { kotlin.math.round(it).toInt() }
        Text(if (uk) "Екран зараз: ${hz ?: "—"} Гц. Запустіть вимірювання, прокрутіть списки та поверніться сюди."
             else "Display now: ${hz ?: "—"} Hz. Start, scroll through lists and return here.",
             style = MaterialTheme.typography.bodySmall)
        FilledTonalButton(onClick = { if (sample.running) sample.stop() else sample.start() }) {
            Text(if (sample.running) { if (uk) "Зупинити" else "Stop" }
                 else if (uk) "Виміряти кадри" else "Measure frames")
        }
        if (sample.result.isNotEmpty()) {
            androidx.compose.foundation.text.selection.SelectionContainer {
                Text(sample.result, style = MaterialTheme.typography.titleMedium)
            }
            Text(if (uk) "Запізнілі кадри / виміряні · найдовший кадр · Δ пропущені звіти. p95 — час для 95% кадрів. Частка до 8,33 мс показує запас часу для 120 Гц. UI — підготовка кадру. Render — синхронізація, команди малювання й обмін буферів. Значення не підсумовують."
                 else "Late / measured frames · longest frame · Δ missed reports. p95 is the 95th percentile. The share within 8.33 ms reflects the 120 Hz time budget. UI covers input through drawing. Render covers sync, commands and buffer swap. These percentiles are not additive.",
                 style = MaterialTheme.typography.bodySmall)
        }
    }
}
