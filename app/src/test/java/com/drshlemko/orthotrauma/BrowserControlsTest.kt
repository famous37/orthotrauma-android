package com.drshlemko.orthotrauma

import androidx.compose.ui.unit.dp
import org.junit.Assert.*
import org.junit.Test

class BrowserControlsTest {
    @Test fun topActionsFitAtEverySupportedWidth() {
        for (w in 192..820) for (font in listOf(.85f, 1f, 1.3f, 2f)) {
            val bar = browserToolbar(w.dp, font)
            val targets = 4 + listOf(bar.back, bar.logo, bar.pin).count { it }
            val used = 48 * targets + (if (bar.back) 8 else 0) +
                (if (bar.title) 22 + 112 * font.coerceAtLeast(1f) else 0f)
            assertTrue("room=$w scale=$font required=$used", used <= w)
            if (bar.logo) assertTrue(bar.back)
            if (bar.title) assertTrue(bar.logo)
        }
    }

    @Test fun compactPhonesPreserveHistoryAndPrioritizeQuickActions() {
        assertEquals(BrowserToolbar(true, false, false, false), browserToolbar(264.dp, 1f))
        assertEquals(BrowserToolbar(true, true, false, false), browserToolbar(304.dp, 1f))
        assertEquals(BrowserToolbar(true, true, true, false), browserToolbar(344.dp, 2f))
        assertTrue(browserToolbar(540.dp, 1f).title)
        assertFalse(browserToolbar(540.dp, 2f).title)
    }
}
