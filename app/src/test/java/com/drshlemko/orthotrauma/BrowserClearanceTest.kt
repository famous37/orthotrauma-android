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
    @Test fun hidingBarsOnlyMovesFloatingControls() {
        val hidden = BrowserClearance(96f, 110f, 32f, 28f).script()
        assertTrue(hidden.contains("padding-top:96.0px"))
        assertTrue(hidden.contains("padding-bottom:110.0px"))
        assertTrue(hidden.contains("scroll-padding-top:32.0px"))
        assertTrue(hidden.contains("scroll-padding-bottom:28.0px"))
        assertTrue(hidden.contains(".ml-tools{top:32.0px"))
        assertTrue(hidden.contains("body>footer{bottom:28.0px"))
        assertTrue(hidden.contains("prefers-reduced-motion:no-preference"))
    }
    @Test fun bloggerContentCanGrowAndPaintItsNavigationIndependently() {
        for (size in listOf(BrowserClearance(112f,106f), BrowserClearance(48f,0f))) {
            val css = size.script()
            assertTrue(css.contains("html.v2{height:auto!important;min-height:100%}"))
            assertTrue(css.contains("body#ds-top .tabs-outer .vk-navmenu"))
            assertTrue(css.contains("transform:translateZ(0)"))
        }
    }
    @Test fun nonFiniteOrOutOfRangeMeasurementsAreClamped() {
        val css = BrowserClearance(Float.NaN, Float.POSITIVE_INFINITY, -12f, 900f).script()
        assertTrue(css.contains("insets='0.0:0.0:0.0:600.0'"))
        assertFalse(css.contains("NaN"))
        assertFalse(css.contains("Infinity"))
    }
}
