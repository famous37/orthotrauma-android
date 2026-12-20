package com.drshlemko.orthotrauma

import org.junit.Assert.assertEquals
import org.junit.Test

class OperativeStudyTest {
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
}
