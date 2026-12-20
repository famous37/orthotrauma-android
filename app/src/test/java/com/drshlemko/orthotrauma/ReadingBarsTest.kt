package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test
import androidx.compose.ui.unit.dp

class ReadingBarsTest {
    @Test fun partialGestureKeepsBackAvailableWithoutWaitingForTheLastPixel() {
        assertFalse(needsCompactActions(0, 0, 0, 85f))
        assertFalse(needsCompactActions(0, 106, 106, 85f))
        assertTrue(needsCompactActions(0, 85, 106, 85f))
        assertTrue(needsCompactActions(0, 22, 316, 230f))
        assertTrue(needsCompactActions(0, 120, 106, 185f))
        assertTrue(needsCompactActions(1, 320, 0, 85f))
    }

    @Test fun onlyDetailRoutesCollapseInMedications() {
        listOf("meds", "meds/protocols", "meds/tools", "meds/ortho", "meds/diabetes").forEach {
            assertFalse(it, medicationDetail(it))
        }
        listOf("meds/d/cefazolin/open-fracture", "meds/p/open-fracture", "meds/t/renal").forEach {
            assertTrue(it, medicationDetail(it))
        }
    }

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

    @Test fun webDragCanBeatTheFirstRenderedFrame() {
        val motion = WebDockMotion(2f)
        motion.down(200f, 500f, 0)
        assertNull(motion.move(201f, 460f, true))
        assertEquals(false, motion.move(201f, 380f, true))
        assertNull(motion.scrolled(10))
        assertEquals(false, motion.scrolled(190))
        assertNull(motion.scrolled(70))
        assertEquals(true, motion.move(201f, 425f, true))
    }

    @Test fun shortFlingUsesActualPageDisplacement() {
        val motion = WebDockMotion(2f)
        motion.down(90f, 200f, 0)
        assertNull(motion.move(90f, 178f, true))
        assertNull(motion.scrolled(35))
        assertEquals(false, motion.scrolled(155))
        motion.down(90f, 90f, 155)
        assertEquals(true, motion.move(90f, 125f, true))
    }

    @Test fun horizontalSwipePinchAndShortPagesDoNotCollapse() {
        val motion = WebDockMotion(1f)
        motion.down(40f, 200f, 0)
        assertNull(motion.move(160f, 140f, true))
        assertNull(motion.scrolled(90))
        motion.down(40f, 200f, 0)
        motion.reset()
        assertNull(motion.move(40f, 90f, true))
        assertNull(motion.scrolled(170))
        motion.down(40f, 200f, 0)
        assertNull(motion.move(40f, 80f, false))
    }

    @Test fun tabletCutoutRespectsTheCappedReaderWidth() {
        // A compact row is centred within 560 dp even on a 1200 dp tablet.
        val edge = readerEdge(1200.dp, 48.dp, 80.dp, 130.dp)
        assertEquals(0.dp, edge.gap)
        assertTrue(edge.start >= 136.dp || edge.top >= 48.dp)
    }

    @Test fun centredControlsHaveRoomForThreeFullButtonsOnEachHalf() {
        for (width in 280..1280 step 4) {
            val centre = width / 2
            val edge = readerEdge(width.dp, 42.dp, (centre - 18).dp, (centre + 18).dp)
            if (edge.gap > 0.dp) {
                assertTrue(minOf(width - 16, 560) - edge.gap.value >= 296)
            } else assertTrue(edge.top >= 42.dp || edge.start > 0.dp || edge.end > 0.dp)
        }
    }

    @Test fun rootLabelAndArchiveAreDirectories() {
        assertFalse(isReadingPath("/label/"))
        assertFalse(isReadingPath("/2026/01/"))
        assertTrue(isReadingPath("/2026/01/ankle.html"))
    }
}
