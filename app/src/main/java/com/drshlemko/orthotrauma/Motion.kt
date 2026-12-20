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

internal fun preferredHz(rates: List<Float>): Float =
    rates.filter { it.isFinite() && it in 60f..120.5f }.maxOrNull()?.takeIf { it > 61f } ?: 0f

// Do not select a physical mode ID or change resolution. The OS retains power,
// thermal, battery saver and user display policy.
internal fun Window.updateRefreshPreference() {
    val screen = decorView.display ?: return
    val active = screen.mode
    val rates = screen.supportedModes.filter {
        it.physicalWidth == active.physicalWidth && it.physicalHeight == active.physicalHeight
    }.map { it.refreshRate } + if (Build.VERSION.SDK_INT >= 31) active.alternativeRefreshRates.toList() else emptyList()
    val request = preferredHz(rates)
    val params = attributes
    if (params.preferredRefreshRate != request) {
        params.preferredRefreshRate = request
        attributes = params
    }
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
                        bins[((duration + 999_999L) / 1_000_000L).coerceAtMost(500L).toInt()]++
                        if (duration > deadline) late++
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
            val threshold = (samples * 95L + 99) / 100
            var seen = 0L
            val percentile = bins.indexOfFirst { seen += it; seen >= threshold }
            val p95 = when {
                samples == 0 -> "—"
                percentile >= 500 -> "≥500"
                else -> percentile.toString()
            }
            val inBudget = if (samples > 0) "${within120 * 100L / samples}%" else "—"
            "$late / $samples  ·  max ${worst / 1000000} ms  ·  Δ $dropped\np95 $p95 ms  ·  ≤ 8.33 ms   $inBudget"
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
            Text(sample.result, style = MaterialTheme.typography.titleMedium)
            Text(if (uk) "Запізнілі кадри / виміряні · найдовший кадр · Δ пропущені звіти. p95 — час для 95% кадрів. Частка до 8,33 мс показує запас часу для 120 Гц. Фактична частота залежить від дисплея."
                 else "Late / measured frames · longest frame · Δ missed reports. p95 is the 95th percentile. The share within 8.33 ms reflects the 120 Hz time budget. Actual refresh depends on the display.",
                 style = MaterialTheme.typography.bodySmall)
        }
    }
}
