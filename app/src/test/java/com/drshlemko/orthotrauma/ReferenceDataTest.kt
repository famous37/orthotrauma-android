package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class ReferenceDataTest {
    @Test fun checkingTheCacheDoesNotLoadTheCatalog() {
        var reads = 0
        val directory = lazy { reads++; Any() }
        assertNull(directory.loadedOrNull())
        assertEquals(0, reads)
        val first = directory.value
        repeat(5) { assertSame(first, directory.loadedOrNull()) }
        assertEquals(1, reads)
    }

    @Test fun titleMatchesRankAboveIncidentalMentionsInBothLanguages() {
        val incidental = LibraryItem("a", LibraryText("Інше", "Other"), null, "wrist кисть")
        val direct = LibraryItem("b", LibraryText("Кисть", "Wrist"), null, "wrist кисть")
        for (query in listOf("WRIST", "Кисть")) {
            assertEquals(listOf(direct, incidental), listOf(incidental, direct).matching(query))
        }
    }
}
