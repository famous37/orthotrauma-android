package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class SearchAssistTest {
    private val index = SearchAssist(linkedMapOf(
        "article:scaphoid-fracture" to listOf("scaphoid", "човноподібна кістка", "SCAPHOID"),
        "article:clavicle-shaft" to listOf("broken collarbone", "clavicle"),
        "article:polytrauma" to listOf("політравма"),
        "article:femoral-neck" to listOf("перелом шийки стегна", "NOF fracture"),
        "article:calcaneus" to listOf("перелом п’ятки"),
        "shock" to listOf("індекс Альґовера"),
        "abi" to listOf("ABI", "КПІ")
    ))

    @Test fun explicitAliasesRespectTheMainSearchNormalisation() {
        assertEquals(listOf("article:clavicle-shaft"), index.exact("   Broken-COLLARBONE "))
        assertEquals(listOf("article:calcaneus"), index.exact("перелом п'ятки"))
        assertEquals(listOf("shock"), index.exact("індекс альговера"))
        assertEquals(listOf("abi"), index.exact("ＡＢＩ"))
        assertEquals(listOf("abi"), index.exact("кпі"))
        assertEquals(listOf("article:scaphoid-fracture"), index.exact("scaphoid"))
        assertTrue(index.exact("collarbone").isEmpty())
        assertTrue(index.exact("clavcile").isEmpty())
    }

    @Test fun singleInsertionDeletionReplacementOrTranspositionProducesAnOptInHint() {
        for ((typed, proposed) in listOf(
            "scaphoiid" to "scaphoid", "scaphoidq" to "scaphoid", "caphoid" to "scaphoid",
            "scaphiod" to "scaphoid", "scaphpid" to "scaphoid", "scaphoi" to "scaphoid",
            "clavcile" to "clavicle", "політрвама" to "політравма",
            "перелмо шийки стегна" to "перелом шийки стегна", "NOF fractuer" to "NOF fracture"
        )) {
            val hints = index.suggestions(typed)
            assertEquals(typed, listOf(proposed), hints)
            assertTrue(index.exact(hints.first()).isNotEmpty())
            assertTrue(index.exact(typed).isEmpty())
        }
    }

    @Test fun rejectMixedScriptsShortWordsMultipleChangesNumbersAndUnits() {
        for (q in listOf("", "     ", "---", "scaphoid", "ABJ", "scaphоid", // Cyrillic о
                "NOX fracture", "scxxhoid", "brokn collarbon", "clavicle 5mg", "кпі 0,9",
                "перелмо шийка стегна", "scaphpid?", "scaphpid ２", "a".repeat(1000)))
            assertTrue(q, index.suggestions(q).isEmpty())
        val guarded = SearchAssist(mapOf("x" to listOf("clavicle mg", "п’ятка мкг", "fracture 5",
            "clavicle ml", "clavicle kg", "clavicle mmol", "ankle", "spinal")))
        for (q in listOf("clavcile mg", "п’ятко мкг", "fractuer 5", "clavcile ml",
            "clavcile kg", "clavcile mmol", "ankl", "spinal", "sπinal"))
            assertTrue(q, guarded.suggestions(q).isEmpty())
    }

    @Test fun resultsStayWithinTheRequestedDirectory() {
        val guides = { key: String -> key.startsWith("article:") }
        assertEquals(listOf("clavicle"), index.suggestions("clavcile", guides))
        assertTrue(index.suggestions("clavcile") { !guides(it) }.isEmpty())
        assertTrue(index.suggestions(" ".repeat(256) + "clavcile").isEmpty())
    }

    @Test fun deterministicBoundedHintsAndDistinctDestinations() {
        val tied = SearchAssist(linkedMapOf(
            "one" to listOf("scaphoid", "SCAPHOID", "scaphoib"),
            "two" to listOf("scaphoid", "scaphoic", "scaphoie")
        ))
        assertEquals(listOf("one", "two"), tied.exact("scaphoid"))
        assertEquals(listOf("scaphoid", "scaphoib", "scaphoic"), tied.suggestions("scaphoia"))
        assertTrue(tied.suggestions("scaphoic").isEmpty())
        assertEquals(listOf("scaphoid", "scaphoic", "scaphoie"), tied.suggestions("scaphoia") { it == "two" })
    }
}
