package com.drshlemko.orthotrauma

import java.time.LocalDateTime
import org.junit.Assert.*
import org.junit.Test

class DutyAlarmPlanTest {
    private val timer = DutyTimer(10_000L, LocalDateTime.of(2026, 12, 29, 23, 59)).schedule(2)
    private val key = requireNotNull(timer.alarmKey())

    @Test fun onlyLiveRemindersCanArm() {
        assertEquals(130_000L, key.dueMs)
        assertNull(timer.schedule(null).alarmKey())
        assertNull(timer.acknowledge(key.dueMs).alarmKey())
        assertNull(timer.stop(70_000L).alarmKey())
        assertEquals(key, timer.acknowledge(key.dueMs - 1L).alarmKey())
    }

    @Test fun rotationDoesNotDuplicateAndEditsReplaceTheAlarm() {
        assertEquals(DutyAlarmAction.ARM, dutyAlarmAction(key, null, false, true, 30_000L))
        assertEquals(DutyAlarmAction.KEEP, dutyAlarmAction(key, key, false, false, 30_000L))
        assertEquals(DutyAlarmAction.ARM, dutyAlarmAction(timer.schedule(3).alarmKey(), key, false, false, 30_000L))
        assertEquals(DutyAlarmAction.CLEAR, dutyAlarmAction(null, key, false, true, 40_000L))
        assertEquals(DutyAlarmAction.CLEAR, dutyAlarmAction(null, key, true, true, 200_000L))
    }

    @Test fun expiredRemindersRespectForegroundAndNeverFireEarly() {
        assertEquals(DutyAlarmAction.KEEP, dutyAlarmAction(key, key, false, false, 129_999L))
        assertEquals(DutyAlarmAction.IN_APP, dutyAlarmAction(key, key, false, true, 130_000L))
        assertEquals(DutyAlarmAction.NOTIFY, dutyAlarmAction(key, null, false, false, 130_000L))
        assertEquals(DutyAlarmAction.NOTIFY, dutyAlarmAction(key, key, false, false, 500_000L))
        assertEquals(DutyAlarmAction.KEEP, dutyAlarmAction(key, key, true, false, 500_000L))
    }

    @Test fun simultaneousAlarmsRemainIndependentAndMayBeRearmed() {
        val targets = DutyEvent.entries.associateWith { timer.schedule(if (it == DutyEvent.REDUCTION) 4 else 2).alarmKey() }
        val due = targets.filterValues { dutyAlarmAction(it, it, false, false, 130_000L) == DutyAlarmAction.NOTIFY }
        assertEquals(5, due.size)
        assertFalse(DutyEvent.REDUCTION in due)
        assertEquals(DutyAlarmAction.ARM, dutyAlarmAction(timer.schedule(5).alarmKey(), key, true, false, 200_000L))
    }
}
