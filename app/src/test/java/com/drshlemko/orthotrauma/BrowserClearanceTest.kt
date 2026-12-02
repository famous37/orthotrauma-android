package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class BrowserClearanceTest {
    @Test fun trustedOriginsOnly() {
        assertTrue(isOwnWebOrigin("https", "www.drshlemko.com"))
        assertTrue(isOwnWebOrigin("https", "drshlemko.com"))
        assertTrue(isOwnWebOrigin("https", "medicine-shlemko.blogspot.com"))
        assertFalse(isOwnWebOrigin("http", "drshlemko.com"))
        assertFalse(isOwnWebOrigin("https", "surgeryreference.aofoundation.org"))
        assertFalse(isOwnWebOrigin("https", "drshlemko.com.example.org"))
    }
    @Test fun initialSafeAreasAndFullscreen() {
        val normal = BrowserClearance(72f, 64f).script()
        assertTrue(normal.contains("padding-top:72.0px"))
        assertTrue(normal.contains("padding-bottom:64.0px"))
        assertTrue(normal.contains("window.top!==window.self"))
        assertTrue(normal.contains("MutationObserver"))
        val full = BrowserClearance(0f, 0f).script()
        assertTrue(full.contains("padding-top:0.0px"))
        assertTrue(full.contains("padding-bottom:0.0px"))
    }
}
