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
    private var generation = 0
    var running by mutableStateOf(false)
        private set
    var result by mutableStateOf("")
        private set
    fun start() {
        if (running || Build.VERSION.SDK_INT < 31) return
        val token = synchronized(lock) {
            samples = 0; late = 0; dropped = 0; worst = 0L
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
            "$late / $samples  ·  max ${worst / 1000000} ms  ·  Δ $dropped"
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
        val hz = view.display?.refreshRate?.toInt()
        Text(if (uk) "Екран зараз: ${hz ?: "—"} Гц. Запустіть вимірювання, прокрутіть списки та поверніться сюди."
             else "Display now: ${hz ?: "—"} Hz. Start, scroll through lists and return here.",
             style = MaterialTheme.typography.bodySmall)
        FilledTonalButton(onClick = { if (sample.running) sample.stop() else sample.start() }) {
            Text(if (sample.running) { if (uk) "Зупинити" else "Stop" }
                 else if (uk) "Виміряти кадри" else "Measure frames")
        }
        if (sample.result.isNotEmpty()) {
            Text(sample.result, style = MaterialTheme.typography.titleMedium)
            Text(if (uk) "Запізнілі кадри / виміряні кадри · найдовший кадр · Δ пропущені звіти"
                 else "Late frames / measured frames · longest frame · Δ missed reports",
                 style = MaterialTheme.typography.bodySmall)
        }
    }
}
