package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class SavedDirectoryTest {
    private val garden = SavedResource.local(LibraryItem("atlas:garden", LibraryText("Garden", "Garden"),
        null, "garden hip перелом"), 0)
    private val page = SavedPage("Anatomy", "https://www.drshlemko.com/p/anatomy")
    private val web = SavedResource.web(page, 0, LibraryText("Анатомія", "Anatomy"), 0)
    private val guide = SavedResource.local(LibraryItem("article:wrist", LibraryText("Зап’ясток", "Wrist"), null,
        normalizeLibraryText("перелом Wrist зап’ясток radiographs"), Guide(emptyList(), emptyList(), "")), 1)
    private val score = SavedResource.local(LibraryItem("gcs", LibraryText("GCS", "GCS"), null, "gcs"), 2)
    private val rows = listOf(garden, guide, score, web)

    @Test fun filterCombinesTypeAndSearchAndKeepsStoredOrder() {
        assertEquals(rows, rows.filterSaved(SavedKind.ALL, ""))
        assertEquals(listOf(garden, guide), rows.filterSaved(SavedKind.ALL, "перелом"))
        assertEquals(listOf(garden), rows.filterSaved(SavedKind.ATLAS, "перелом"))
        assertEquals(listOf(guide), rows.filterSaved(SavedKind.ARTICLE, "пулюївський зап'ясток"))
        assertEquals(listOf(score), rows.filterSaved(SavedKind.SCORE, "GCS"))
        assertTrue(rows.filterSaved(SavedKind.ARTICLE, "gcs").isEmpty())
        assertTrue(rows.filterSaved(SavedKind.ALL, "---").isEmpty())
    }

    @Test fun siteTitleMatchesInEitherLanguage() {
        for (word in listOf("анатомія", "Anatomy", "drshlemko.com")) {
            assertEquals(listOf(web), rows.filterSaved(SavedKind.WEB, word))
        }
    }

    @Test fun restoreUsesUnderlyingPositionEvenWhenOnlyOneResultWasVisible() {
        val match = rows.filterSaved(SavedKind.ARTICLE, "wrist").single()
        val keys = rows.filter { it.page == null }.map { it.key }
        assertEquals(keys, (keys - match.key).restoreAt(match.key, match.position))
        assertSame(keys, keys.restoreAt(match.key, 0))
    }

    @Test fun restoreDoesNotDuplicateOrLoseOtherBookmarks() {
        val other = page.copy(url = page.url + "/other")
        assertEquals(listOf(page, other), listOf(other).restoreAt(page, 0))
        assertEquals(listOf(other, page), listOf(other).restoreAt(page, 9))
        assertEquals(listOf(page), emptyList<SavedPage>().restoreAt(page, 9).restoreAt(page, 0))
    }
}
