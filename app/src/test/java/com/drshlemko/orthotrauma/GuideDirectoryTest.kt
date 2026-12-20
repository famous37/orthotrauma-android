package com.drshlemko.orthotrauma

import org.junit.Assert.assertEquals
import org.junit.Test

class GuideDirectoryTest {
    private val title = LibraryText("Передпліччя", "Forearm")
    private val landmark = LibraryText("Кортикальний ґвинт", "Cortical screw")
    private val image = LibraryText("Пулюївський знімок", "Radiograph")
    private val plate = GuidePlate(31, title, title, listOf(landmark))
    private val source = GuideSource("AO Surgery Reference", "https://surgeryreference.aofoundation.org/")
    private val case = GuideCase(title, LibraryText("Сухожилок", "Tendon"), listOf(0))
    private val study = GuideStudy(32, image, title, title, title, title, source, source, 1)
    private val guide = Guide(
        listOf(GuideSection(title, title, plate, step = 1),
            GuideSection(title, LibraryText("Реабілітація", "Rehabilitation"))),
        listOf(source), "", example = case, studies = listOf(study)
    )
    private val rows = guide.directory(title)
    private fun found(text: String, pictures: Boolean = false) =
        rows.guideMatches(text, pictures).map { it.position }

    @Test fun preservesIndicesThroughPicturesAndReferences() {
        assertEquals((0..5).toList(), found(""))
        assertEquals(listOf(3), found("реабілітац"))
        assertEquals(listOf(4), found("tendon"))
        assertEquals(listOf(5), found("AO surgery"))
        assertEquals(listOf(0), guide.example?.evidence)
    }

    @Test fun galleryUsesOriginalDrawablesAndLocalizedLandmarks() {
        assertEquals(listOf(31,32), rows.guideMatches("",true).map { it.image })
        assertEquals(listOf(1), found("гвинт",true))
        assertEquals(listOf(1), found("cortical",true))
        assertEquals(listOf(2), found("Рентґен",true))
        assertEquals(listOf(2), found("X-ray",true))
        assertEquals(emptyList<Int>(), found("Tendon",true))
        assertEquals(emptyList<Int>(), found("///"))
    }

    @Test fun optionalCaseDoesNotShiftTheWrongSource() {
        val compact = guide.copy(example = null, studies = emptyList()).directory(title)
        assertEquals(3,compact.guideMatches("AO surgery",false).single().position)
    }
}
