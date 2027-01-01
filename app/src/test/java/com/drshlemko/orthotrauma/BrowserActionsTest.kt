package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class BrowserActionsTest {
    @Test fun findQueryLimitKeepsCompleteCharacters() {
        assertEquals(0, BrowserInput.findQueryEnd(""))
        assertEquals(256, BrowserInput.findQueryEnd("і".repeat(257)))
        assertEquals(256, BrowserInput.findQueryEnd("а".repeat(254) + "🔎"))
        assertEquals(255, BrowserInput.findQueryEnd("і".repeat(255) + "🔎текст"))
    }

    @Test fun singleRefreshOnReleaseOnly() {
        val pull = BrowserPull()
        pull.down(120f, 108f, 390f)
        pull.move(126f, 165f, 100)
        assertTrue(pull.fraction in 0.1f..0.9f)
        pull.move(128f, 218f, 210)
        assertEquals(1f, pull.fraction, 0f)
        assertTrue(pull.up(128f, 218f, 230))
        assertEquals(0f, pull.fraction, 0f)
        assertFalse(pull.up(128f, 218f, 245))
    }

    @Test fun avoidsSelectionZoomNavigationAndReleaseBelowThreshold() {
        val pull = BrowserPull()
        for ((x, y, ms) in listOf(
            Triple(160f, 110f, 75L), Triple(120f, 80f, 80L),
            Triple(120f, 185f, 440L), Triple(Float.NaN, 150f, 100L)
        )) {
            pull.down(120f, 100f, 390f)
            pull.move(x, y, ms)
            assertFalse(pull.up(120f, 240f, 500))
        }
        for (x in listOf(5f, 385f)) {
            pull.down(x, 100f, 390f)
            pull.move(x, 230f, 160)
            assertFalse(pull.up(x, 230f, 220))
        }
        pull.down(120f, 100f, 390f)
        pull.move(120f, 210f, 170)
        assertFalse(pull.up(120f, 180f, 240))
        pull.down(120f, 100f, 390f)
        pull.move(120f, 210f, 170)
        pull.cancel()
        pull.move(120f, 240f, 250)
        assertFalse(pull.up(120f, 240f, 280))
    }

    @Test fun addressesDoNotLeakToWebsiteSearch() {
        assertEquals(BrowserInput.Action.SEARCH, BrowserInput.resolve("AO 31.A1").action)
        assertEquals(BrowserInput.Action.SEARCH, BrowserInput.resolve("перелом стегна").action)
        assertEquals(BrowserInput.Action.OPEN, BrowserInput.resolve("drshlemko.com/p/articles").action)
        assertEquals("https://drshlemko.com/", BrowserInput.resolve(" drshlemko.com/ ").value)
        listOf("drshlemko.com.example.com/", "https://example.org/path", "http://drshlemko.com/")
            .forEach { assertEquals(it, BrowserInput.Action.CONFIRM_EXTERNAL, BrowserInput.resolve(it).action) }
        listOf("file:///private", "javascript:void(0)", "https://user@example.org/", "https://not valid", "")
            .forEach { assertEquals(it, BrowserInput.Action.INVALID, BrowserInput.resolve(it).action) }
    }

    @Test fun addressFormsAndLocalPathsAreNotSearchTerms() {
        for (address in listOf("HTTPS://DRSHLEMKO.COM/path", "//www.drshlemko.com/",
                "drshlemko.com:443/a")) {
            assertEquals(address, BrowserInput.Action.OPEN, BrowserInput.resolve(address).action)
        }
        assertEquals(BrowserInput.Action.CONFIRM_EXTERNAL, BrowserInput.resolve("//example.org/file").action)
        for (address in listOf("/storage/emulated/0/name.pdf", "data:text/html,test", "file:/name",
                "C:\\private\\name.pdf", "//", "https:/bad")) {
            assertEquals(address, BrowserInput.Action.INVALID, BrowserInput.resolve(address).action)
        }
    }
}
