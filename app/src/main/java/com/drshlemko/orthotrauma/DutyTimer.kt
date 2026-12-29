package com.drshlemko.orthotrauma

import java.time.LocalDateTime
import java.util.Locale

internal enum class DutyEvent(val uk: String, val en: String) {
    TOURNIQUET("Накладання турнікета", "Tourniquet application"),
    ANTIBIOTIC("Уведення антибіотика", "Antibiotic administration"),
    ISCHAEMIA("Ішемія", "Ischaemia"),
    NEUROVASCULAR("Нейроваскулярний огляд", "Neurovascular reassessment"),
    MEDICATION("Перегляд призначень", "Medication review"),
    REDUCTION("Контроль після репозиції", "Post-reduction review");

    fun label(lang: String) = if (lang == "uk") uk else en
}

// Wall time is only a display label. Elapsed time includes sleep and survives a wall-clock change.
// A timer is never persisted across process death or reboot.
internal data class DutyTimer(
    val startedMs: Long,
    val wallStart: LocalDateTime,
    val reviewMinutes: Int? = null,
    val stoppedMs: Long? = null,
    val acknowledged: Boolean = false
) {
    init {
        require(startedMs >= 0 && (stoppedMs == null || stoppedMs >= startedMs))
        require(reviewMinutes == null || reviewMinutes in 1..1440)
    }

    val running get() = stoppedMs == null
    fun elapsed(nowMs: Long) = ((stoppedMs ?: nowMs) - startedMs).coerceAtLeast(0L)
    fun stop(nowMs: Long) = if (running) copy(stoppedMs = nowMs.coerceAtLeast(startedMs)) else this
    fun schedule(minutes: Int?) = if (running) copy(reviewMinutes = minutes, acknowledged = false) else this
    fun pendingMs(nowMs: Long): Long? {
        if (!running || acknowledged || reviewMinutes == null) return null
        return (reviewMinutes * 60_000L - elapsed(nowMs)).coerceAtLeast(0L)
    }

    fun acknowledge(nowMs: Long) = if (pendingMs(nowMs) == 0L) copy(acknowledged = true) else this
}

internal fun reviewInterval(raw: String): Int? =
    raw.takeIf { it.length in 1..4 && it.all { c -> c in '0'..'9' } }?.toIntOrNull()?.takeIf { it in 1..1440 }

internal fun durationLabel(ms: Long): String {
    val seconds = ms.coerceAtLeast(0L) / 1000L
    return String.format(Locale.ROOT, "%02d:%02d:%02d", seconds / 3600, seconds / 60 % 60, seconds % 60)
}
