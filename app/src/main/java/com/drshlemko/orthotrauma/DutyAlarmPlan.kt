package com.drshlemko.orthotrauma

/** Pure scheduling rules. Monotonic deadlines use the same clock as the on-screen timer. */
internal data class DutyAlarmKey(val startedMs: Long, val dueMs: Long)

internal fun DutyTimer.alarmKey(): DutyAlarmKey? {
    val minutes = reviewMinutes ?: return null
    if (!running || acknowledged) return null
    return DutyAlarmKey(startedMs, startedMs + minutes * 60_000L)
}

internal enum class DutyAlarmAction { CLEAR, KEEP, ARM, NOTIFY, IN_APP }

internal fun dutyAlarmAction(
    target: DutyAlarmKey?, previous: DutyAlarmKey?, notified: Boolean,
    foreground: Boolean, nowMs: Long
): DutyAlarmAction = when {
    target == null -> if (previous == null) DutyAlarmAction.KEEP else DutyAlarmAction.CLEAR
    target == previous && notified -> DutyAlarmAction.KEEP
    nowMs >= target.dueMs -> if (foreground) DutyAlarmAction.IN_APP else DutyAlarmAction.NOTIFY
    target != previous -> DutyAlarmAction.ARM
    else -> DutyAlarmAction.KEEP
}
