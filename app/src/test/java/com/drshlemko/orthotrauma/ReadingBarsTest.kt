package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test
import androidx.compose.ui.unit.dp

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

    @Test fun flatDisplayDoesNotKeepAStatusRow() {
        assertEquals(ReaderEdge(), readerEdge(400.dp, 0.dp, null, null))
    }

    @Test fun cameraFitsBetweenTwoAccessibleGroups() {
        val edge = readerEdge(400.dp, 58.dp, 184.dp, 216.dp)
        assertEquals(2.dp, edge.top)
        assertEquals(44.dp, edge.gap)
        assertTrue((400.dp - edge.gap) / 2f >= 156.dp)
    }

    @Test fun leftOrRightPunchHoleMovesControlsSideways() {
        assertEquals(ReaderEdge(start = 62.dp), readerEdge(390.dp, 40.dp, 24.dp, 56.dp))
        assertEquals(ReaderEdge(end = 62.dp), readerEdge(390.dp, 40.dp, 334.dp, 366.dp))
    }

    @Test fun avoidPlacingControlsUnderWideOrUnknownNotches() {
        assertEquals(44.dp, readerEdge(360.dp, 44.dp, 90.dp, 270.dp).top)
        assertEquals(36.dp, readerEdge(360.dp, 36.dp, null, null).top)
        assertEquals(40.dp, readerEdge(320.dp, 40.dp, 140.dp, 180.dp).top)
    }
}
