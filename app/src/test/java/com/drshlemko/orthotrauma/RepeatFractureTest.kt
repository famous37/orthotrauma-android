package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class RepeatFractureTest {
    private val form = RepeatFracture.form
    private val remote = listOf("y", "old", "n", "n", "n", "n", "n", "n")

    private fun report(vararg changes: Pair<Int, String>): AssessmentReport {
        val answers = remote.toMutableList()
        for ((i, code) in changes) answers[i] = code
        return form.assess(answers)
    }

    @Test fun requireEligibilityAndACorroboratedFragilityFracture() {
        for (value in listOf("n", "u")) {
            val outside = report(0 to value, 5 to "y")
            assertTrue(outside.blocked)
            assertEquals("scope", outside.status)
            assertTrue(report(1 to value).blocked)
        }
        assertTrue(form.assess(List(8) { "u" }).blocked)
        assertEquals("refer", report(1 to "u", 2 to "recent").status)
        assertEquals("refer", report(1 to "u", 2 to "u", 3 to "y").status)
        assertEquals("incomplete", report(1 to "undated").status)
    }

    @Test fun contradictionsDoNotProduceClinicalConclusions() {
        for (finding in listOf(
            report(1 to "n", 2 to "old"),
            report(1 to "n", 2 to "u", 3 to "y"),
            report(1 to "old", 2 to "recent"),
            report(2 to "n", 3 to "y")
        )) {
            assertTrue(finding.blocked)
            assertEquals("conflict", finding.status)
        }
    }

    @Test fun recentPeripheralAndVertebralFracturesHaveDistinctConsequences() {
        val peripheral = report(1 to "recent")
        assertEquals("recent", peripheral.status)
        assertTrue(peripheral.detailEn.contains("16 weeks"))
        assertTrue(peripheral.detailUk.contains("16 тижнів"))
        assertTrue(peripheral.detailEn.contains("falls"))
        val vertebral = report(1 to "recent", 2 to "recent", 4 to "u", 7 to "u")
        assertEquals("refer", vertebral.status)
        assertFalse(vertebral.blocked)
        assertTrue(vertebral.detailEn.contains("vertebral fracture within 2 years"))
        assertTrue(vertebral.detailUk.contains("DXA"))
        assertEquals("prevention", report(2 to "old").status)
        assertEquals("refer", report(2 to "old", 3 to "y").status)
        assertEquals("recent", report(1 to "recent", 2 to "old").status)
    }

    @Test fun urgentReviewDoesNotWaitForDxaOrEndOfCourse() {
        val result = report(4 to "u", 5 to "y", 7 to "u")
        assertEquals("urgent", result.status)
        assertTrue(result.detailEn.contains("start of the course"))
        assertTrue(result.detailUk.contains("Не чекайте DXA"))
        assertEquals("urgent", report(1 to "recent", 2 to "recent", 5 to "y").status)
        assertTrue(form.fields[4].uk.contains("≤−3,5"))
        assertTrue(form.fields[4].en.contains("≤−3.5"))
        assertTrue(form.fields[5].uk.contains("≥7,5 мг"))
        assertTrue(form.fields[5].en.contains("≥7.5 mg/day"))
        assertTrue(form.fields[5].en.contains("3 months"))
    }

    @Test fun everyCombinationOfClinicalMarkersPreservesActionableEvidence() {
        val options = listOf("n", "u", "y")
        for (t in options) for (gc in options) for (combination in options) for (prior in options) {
            val findings = listOf(t, gc, combination, prior)
            val result = form.assess(remote.take(4) + findings)
            val expected = when {
                gc == "y" -> "urgent"
                "y" in findings -> "refer"
                "u" in findings -> "incomplete"
                else -> "prevention"
            }
            assertEquals(expected, result.status)
            assertFalse(result.blocked)
            assertTrue(result.uk.contains("NOGG") && result.en.contains("NOGG"))
            assertEquals("u" in findings, result.detailEn.contains("Clarify"))
            assertFalse(result.detailEn.contains("%") || result.detailUk.contains("%"))
        }
    }
}
