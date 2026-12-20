package com.drshlemko.orthotrauma

import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.unit.IntSize
import org.junit.Assert.assertEquals
import org.junit.Test

class OperativeStudyTest {
    @Test fun landmarkZoomCentresInteriorPointsAndStopsAtTheEdge() {
        val bounds = IntSize(400, 300)
        val fit = Size(400f, 300f)
        val inside = landmarkPan(Offset(.625f, .25f), fit, bounds)
        assertEquals(-100f, inside.x, .01f)
        assertEquals(150f, inside.y, .01f)
        val edge = landmarkPan(Offset(.09f, .94f), fit, bounds)
        assertEquals(200f, edge.x, .01f)
        assertEquals(-150f, edge.y, .01f)
    }

    @Test fun landmarkZoomKeepsTheLetterboxedAxisCentred() {
        val point = Offset(.95f, .05f)
        val tall = landmarkPan(point, Size(320f, 200f), IntSize(320, 520))
        assertEquals(-160f, tall.x, .01f)
        assertEquals(0f, tall.y, .01f)
        val wide = landmarkPan(point, Size(320f, 200f), IntSize(720, 200))
        assertEquals(0f, wide.x, .01f)
        assertEquals(100f, wide.y, .01f)
    }

    private fun label(name: String) = LibraryText("УКР $name", "EN $name")
    private fun section(name: String, step: Int = 0) = GuideSection(label(name), label("body"), step = step)
    private fun photo(id: Int, step: Int = 0): GuideStudy {
        val text = label("image $id")
        val ref = GuideSource("author", "https://example.org/")
        return GuideStudy(id, text, text, text, text, text, ref, ref, step, true)
    }

    @Test fun orderedPartsShareTheSamePositionsInBothLanguages() {
        val steps = listOf(section("intro"), section("exposure", 1), section("reduction", 2), section("rehab"))
        val images = listOf(photo(11, 1), photo(12, 1), photo(13, 2))
        val guide = Guide(steps, emptyList(), "", studies = images)
        val names = listOf("intro", "exposure", "image 11", "image 12", "reduction", "image 13", "rehab")
        assertEquals(names.map { "УКР $it" }, guide.parts.map { it.title.uk })
        assertEquals(names.map { "EN $it" }, guide.parts.map { it.title.en })
        assertEquals(2, guide.parts.indexOfFirst { it is GuideStudy })
    }

    @Test fun legacyStudiesRemainAfterAllSectionsAndCountInTheDirectory() {
        val steps = listOf(section("intro"), section("fixation", 1), section("rehab"))
        val images = listOf(photo(1), photo(2))
        val guide = Guide(steps, emptyList(), "", studies = images)
        assertEquals(steps + images, guide.parts)
        val entry = LibraryItem("article:test", label("test"), null, "", guide)
        assertEquals("3 розд.  /  Ілюстрації · 2", entry.rowSubtitle("uk"))
        assertEquals("3 sections  /  Figures · 2", entry.rowSubtitle("en"))
    }

    @Test fun branchesUseTheRenderedHeadingIndexIncludingInterleavedStudies() {
        val parts = listOf(section("intro"), section("reduction", 1), section("rehab"))
        val guide = Guide(parts, emptyList(), "", studies = listOf(photo(1, 1), photo(2, 1)))
        assertEquals(1, guide.headingIndex(0))
        assertEquals(2, guide.headingIndex(1))
        assertEquals(5, guide.headingIndex(2))
        assertEquals(null, guide.headingIndex(-1))
        assertEquals(null, guide.headingIndex(3))
    }
}
