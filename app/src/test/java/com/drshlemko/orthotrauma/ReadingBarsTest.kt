package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class ReadingBarsTest {
    @Test fun directoriesStayPinned() {
        listOf("", "/", "/search", "/search/label/Games", "/2026/12/", "/2026/",
            "/p/dr.html", "/p/blog-page_19.html", "/p/blog-page_23.html",
            "/p/human-anatomy-atlas-muscles-vessels.html").forEach {
            assertFalse(it, isReadingPath(it))
        }
    }

    @Test fun articlePagesCollapse() {
        listOf("/2026/12/article.html", "/p/reader.html", "/articles/trauma").forEach {
            assertTrue(it, isReadingPath(it))
        }
    }

    @Test fun reversalAndJitter() {
        val motion = DockMotion(1f)
        assertNull(motion.change(18f, false))
        assertEquals(false, motion.change(14f, false))
        assertNull(motion.change(-5f, false))
        assertNull(motion.change(3f, false))
        assertNull(motion.change(-10f, false))
        assertEquals(true, motion.change(-4f, false))
    }

    @Test fun thresholdsTrackDensityAndResetAtTop() {
        val motion = DockMotion(3f)
        assertNull(motion.change(94f, false))
        assertEquals(true, motion.change(1f, true))
        assertNull(motion.change(4f, false))
        assertEquals(false, motion.change(92f, false))
        assertEquals(true, motion.change(-1f, true))
    }

    @Test fun articleHidesStatusBarAndRevealsOnReverse() {
        assertEquals(BarMode.READING, barMode(false, true, false, false))
        assertEquals(BarMode.NORMAL, barMode(false, true, true, false))
    }

    @Test fun topicListsAndMenusRestoreTheSystemBar() {
        assertEquals(BarMode.NORMAL, barMode(false, false, false, false))
        assertEquals(BarMode.NORMAL, barMode(false, true, false, true))
    }

    @Test fun immersiveVideoTakesPriorityOverReadingControls() {
        assertEquals(BarMode.FULLSCREEN, barMode(true, true, false, false))
        assertEquals(BarMode.FULLSCREEN, barMode(true, false, true, false))
    }
}
