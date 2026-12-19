package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class BrowserPolicyTest {
    @Test fun exactOriginsOnly() {
        for (url in listOf("https://www.drshlemko.com/", "https://DRSHLEMKO.com:443/стаття",
            "https://medicine-shlemko.blogspot.com/search?q=%D0%90",
            "https://surgeryreference.aofoundation.org/#knee")) assertTrue(url, BrowserPolicy.embedded(url))
        for (url in listOf("http://drshlemko.com/", "https://drshlemko.com.example.org",
            "https://drshlemko.com:8443/", "https://example.org@drshlemko.com/", "https://drshlemko.com@elsewhere.invalid/",
            "https://drshlemko.com\\@elsewhere.invalid", "javascript:void(0)", "file:///private", "content://local",
            "intent://example", "data:text/html,test", "", "https://drshlemko.com/\n")) {
            assertFalse(url, BrowserPolicy.embedded(url))
        }
    }

    @Test fun restrictedExternalActions() {
        assertTrue(BrowserPolicy.external("mailto:test@example.org"))
        assertTrue(BrowserPolicy.external("tel:+123"))
        assertTrue(BrowserPolicy.external("https://example.org/article"))
        listOf("intent://foo", "javascript:foo", "file:///article", "https:article", "content://example",
            "https://u@example.org/").forEach { assertFalse(it, BrowserPolicy.external(it)) }
    }

    @Test fun deliberateHorizontalMovementOnly() {
        assertEquals(-1, BrowserPolicy.historyStep(70f, 5f, 220L))
        assertEquals(1, BrowserPolicy.historyStep(-65f, 7f, 280L))
        assertEquals(0, BrowserPolicy.historyStep(23f, 0f, 200L))
        assertEquals(0, BrowserPolicy.historyStep(-100f, 32f, 240L))
        assertEquals(0, BrowserPolicy.historyStep(-100f, 2f, 1050L))
        assertEquals(0, BrowserPolicy.historyStep(Float.NaN, 0f, 150L))
    }
}
