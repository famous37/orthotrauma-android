package com.drshlemko.orthotrauma

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class Clinical11Test {
    @Test fun renalReportRegression() {
        val raw = ClinicalMath.egfr(69, false, 1.64)
        assertEquals(44.9984147534, raw, 0.0000001)
        val report = ClinicalMath.reportGfr(raw)
        assertEquals(45, report.value)
        assertEquals("G3a", report.category)
        // The CrCl calculation is independent of eGFR reporting.
        assertEquals(71.0 / 1.64, ClinicalMath.crcl(69, false, 1.64, 72.0), 0.000001)
    }

    @Test fun renalReportCutoffs() {
        val levels = listOf("G5", "G4", "G3b", "G3a", "G2", "G1")
        listOf(15, 30, 45, 60, 90).forEachIndexed { i, k ->
            val below = ClinicalMath.reportGfr(k - 0.50001)
            assertEquals(k - 1, below.value)
            assertEquals(levels[i], below.category)
            for (raw in listOf(k - 0.5, k - 0.00001, k.toDouble(), k + 0.49999)) {
                val result = ClinicalMath.reportGfr(raw)
                assertEquals(k, result.value)
                assertEquals(levels[i+1], result.category)
            }
        }
        for (invalid in listOf(-1.0, Double.NaN, Double.POSITIVE_INFINITY)) {
            assertTrue(runCatching { ClinicalMath.reportGfr(invalid) }.isFailure)
        }
    }

    @Test fun rustRequiresFourScoredCortices() {
        assertEquals(6, ClinicalMath.rust(listOf(2,2,1,1)))
        assertEquals(8, ClinicalMath.rust(listOf(3,2,2,1)))
        for (scores in listOf(listOf(2,2,1),listOf(2,2,1,0),listOf(4,2,1,1))) {
            assertTrue(runCatching { ClinicalMath.rust(scores) }.isFailure)
        }
    }

    @Test fun catalogHasMatchingUniqueIdsAcrossLanguages() {
        val uk = clinicalToolList("uk")
        val en = clinicalToolList("en")
        assertEquals(21, uk.map { it.first }.distinct().size)
        assertEquals(uk.map { it.first }, en.map { it.first })
        assertTrue((uk + en).all { it.second.isNotBlank() && it.third.isNotBlank() })
    }

    @Test fun bilingualSearchAcceptsClinicalSynonyms() {
        val item = LibraryItem("rust", LibraryText("RUST", "RUST"), null,
            normalizeLibraryText("RUST tibial radiograph зрощення"))
        val tools = listOf(item)
        for (term in listOf("Пулюй", "рентґен", "РЕНТГЕН", "X-ray", "radiograph")) {
            assertEquals(term, tools, tools.matching(term))
        }
        assertEquals(tools, tools.matching("  Зрощення   tibial "))
        assertTrue(tools.matching("tibial unrelated").isEmpty())
        assertTrue(tools.matching("  ").isEmpty())
    }

    @Test fun searchPrioritizesExactToolAndHandlesApostrophes() {
        val title = LibraryText("Ниркова функція", "Renal function")
        val appearance = LibraryItem("article:guide", title, null, normalizeLibraryText("renal м’язи"))
        val tool = LibraryItem("renal", title, null, normalizeLibraryText("renal eGFR"))
        val items = listOf(appearance, tool)
        assertEquals(tool, items.matching("ReNaL").first())
        assertEquals(listOf(appearance), items.matching("м'язи"))
        assertEquals(listOf(appearance), items.matching("мʼязи"))
    }
}
