package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class FractureInfectionTest {
    private val form = FractureInfection.form

    private fun answers(vararg changes: Pair<Int, String>, base: String = "n") =
        MutableList(12) { base }.apply { for ((i, code) in changes) this[i] = code }

    @Test fun eachConfirmatoryFindingStandsAloneEvenWithIncompleteTesting() {
        for ((i, code) in listOf(0 to "y", 1 to "y", 2 to "pair", 3 to "y")) {
            val finding = form.evaluate(answers(i to code, base = "u"))
            assertEquals("confirmed", finding.category)
            assertEquals(listOf(i), finding.matched)
        }
        val combined = form.evaluate(answers(0 to "y", 2 to "pair", 3 to "y", 9 to "y"))
        assertEquals(listOf(0, 2, 3), combined.matched)
    }

    @Test fun neutrophilThresholdRequiresLateSamplingAndMeanOverFive() {
        assertTrue(form.fields[4].en.contains("more than 8 weeks"))
        assertTrue(form.fields[5].en.contains("Mean >5"))
        assertTrue(form.fields[5].uk.contains("×400"))
        for (timing in listOf("y", "n", "u")) for (count in listOf("y", "n", "u")) {
            val finding = form.evaluate(answers(4 to timing, 5 to count))
            val qualifies = timing == "y" && count == "y"
            assertEquals(qualifies, finding.category == "confirmed")
            assertEquals(qualifies, 5 in finding.matched)
            assertFalse(4 in finding.matched)
            if (count == "y") assertTrue(finding.detailsUk.contains("8 тижнів"))
        }
    }

    @Test fun noCombinationOfSuggestiveSignsConfirmsInfection() {
        for (mask in 0..63) for (culture in listOf("single", "sonicate", "n", "u")) {
            val v = answers(2 to culture)
            val matched = mutableListOf<Int>()
            if (culture == "single" || culture == "sonicate") matched.add(2)
            for (i in 6..11) if ((mask and (1 shl (i - 6))) != 0) {
                v[i] = "y"
                matched.add(i)
            }
            val finding = form.evaluate(v)
            assertEquals(matched, finding.matched)
            assertEquals(when {
                matched.isNotEmpty() -> "suggestive"
                culture == "u" -> "incomplete"
                else -> "none"
            }, finding.category)
        }
    }

    @Test fun oneCultureIsDistinctFromConcordantSeparateSpecimens() {
        val v = answers(2 to "sonicate", base = "u")
        assertTrue(form.explanation(v, true).contains(">50 КУО/мл"))
        assertTrue(form.explanation(v, false).contains("S. aureus"))
        assertEquals("suggestive", form.evaluate(v).category)
        v[2] = "pair"
        assertEquals("confirmed", form.evaluate(v).category)
        assertFalse(form.explanation(v, false).contains("S. aureus"))
    }

    @Test fun noFindingsNeverExcludeFriAndUnknownIsDistinctFromNegative() {
        assertEquals("fri-criteria", form.id)
        assertEquals("incomplete", form.evaluate(answers(base = "u")).category)
        assertEquals("none", form.evaluate(answers()).category)
        assertTrue(form.explanation(answers(), true).contains("не виключено"))
        assertTrue(form.explanation(answers(), false).contains("not excluded"))
        for (i in form.fields.indices) {
            assertEquals("incomplete", form.evaluate(answers(i to "u")).category)
        }
    }
}
