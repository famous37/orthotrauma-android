package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class UpdatePolicyTest {
    @Test fun dailyInterval() {
        val last = 1_000_000L
        assertTrue(updateCheckDue(last, 0))
        assertFalse(updateCheckDue(last + UPDATE_INTERVAL_MS - 1, last))
        assertTrue(updateCheckDue(last + UPDATE_INTERVAL_MS, last))
        assertEquals(1L, updateCheckDelay(last + UPDATE_INTERVAL_MS - 1, last))
        assertTrue(updateCheckDue(last - 1, last))
    }

    @Test fun stableChannel() {
        assertTrue(eligibleUpdate(false, false, "1.0.0"))
        assertFalse(eligibleUpdate(false, true, "1.0.0"))
        assertFalse(eligibleUpdate(true, false, "1.0.0"))
        assertTrue(eligibleUpdate(false, true, "0.1.0-alpha.26"))
    }
}
