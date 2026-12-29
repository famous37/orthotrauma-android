package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test
import java.time.LocalDateTime

class DutyTimerTest {
    private val start = 350_000L
    private val timer = DutyTimer(start, LocalDateTime.of(2026, 12, 31, 23, 59, 30))

    @Test fun acceptsOnlySupportedWholeMinutes() {
        listOf("", "0", "1.5", "-1", "60min", " 12", "1441", "200000000000", "09:30").forEach {
            assertNull(reviewInterval(it))
        }
        assertEquals(1, reviewInterval("1"))
        assertEquals(1440, reviewInterval("1440"))
        assertThrows(IllegalArgumentException::class.java) { timer.schedule(0) }
        assertThrows(IllegalArgumentException::class.java) { timer.schedule(1441) }
    }

    @Test fun monotonicTimeIncludesSleepAndNeverWrapsAtMidnight() {
        assertEquals(0L, timer.elapsed(start - 1))
        assertEquals("00:00:59", durationLabel(timer.elapsed(start + 59_999)))
        assertEquals("25:01:02", durationLabel(timer.elapsed(start + 90_062_000)))
        assertEquals("100:00:00", durationLabel(timer.elapsed(start + 360_000_000)))
        assertNull(timer.pendingMs(start))
    }

    @Test fun reviewIsFromOriginalStartAndDismissalDoesNotStopTiming() {
        val active = timer.schedule(1)
        assertEquals(1L, active.pendingMs(start + 59_999))
        assertFalse(active.acknowledge(start + 59_999).acknowledged)
        assertEquals(0L, active.pendingMs(start + 60_000))
        assertEquals(0L, active.pendingMs(start + 80_000))
        val seen = active.acknowledge(start + 80_000)
        assertTrue(seen.running)
        assertNull(seen.pendingMs(start + 81_000))
        assertEquals(39_000L, seen.schedule(2).pendingMs(start + 81_000))
        assertEquals(86_400_000L, seen.schedule(1440).pendingMs(start))
        assertNull(active.schedule(null).pendingMs(start + 80_000))
    }

    @Test fun stoppedTimerCannotRestartAndNeverFires() {
        val stopped = timer.schedule(5).stop(start + 5_500)
        assertFalse(stopped.running)
        assertNull(stopped.pendingMs(start + 305_000))
        assertEquals(5_500L, stopped.elapsed(start + 500_000))
        assertEquals(stopped, stopped.stop(start + 100_000))
        assertEquals(stopped, stopped.schedule(10))
    }
}
