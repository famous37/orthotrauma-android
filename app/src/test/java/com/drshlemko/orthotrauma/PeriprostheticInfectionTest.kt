package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class PeriprostheticInfectionTest {
    private val form = PeriprostheticInfection.form

    private fun answers(stage: String = "pre", vararg positive: Int): MutableList<String> =
        MutableList(13) { i ->
            when {
                i == 0 -> "y"
                i == 3 -> stage
                stage == "pre" && i in 10..12 -> "u"
                stage == "dry" && i in 6..9 -> "u"
                i in positive -> "y"
                else -> "n"
            }
        }

    @Test fun eligibilityAndMajorCriteriaTakePrecedence() {
        for (major in 1..2) {
            val v = MutableList(13) { "u" }
            v[major] = "y"
            assertEquals("scope", form.evaluate(v).category)
            v[0] = "n"
            assertEquals("scope", form.evaluate(v).category)
            v[0] = "y"
            val result = form.evaluate(v)
            assertEquals("confirmed", result.category)
            assertEquals(listOf(major), result.matched)
        }
        val both = form.evaluate(answers("or", 1, 2, 4, 6, 7, 12))
        assertEquals(listOf(1, 2), both.matched)
        assertFalse(both.detailsEn.contains("points"))
    }

    @Test fun publishedDefinitionKeepsAlphaDefensinSeparateAndAvoidsCountingPairedTestsTwice() {
        val wbcAndAlpha = form.evaluate(answers("pre", 6, 7))
        assertEquals("confirmed", wbcAndAlpha.category)
        assertTrue(wbcAndAlpha.detailsEn.contains("· 6."))
        val paired = form.evaluate(answers("pre", 4, 6))
        assertEquals("possible", paired.category)
        assertTrue(paired.detailsEn.contains("· 5."))
        assertTrue(form.fields[4].en.contains(">860 ng/mL FEU"))
        assertTrue(form.fields[8].en.contains(">80%"))
        assertTrue(form.fields[9].uk.contains(">6,9 мг/л"))
    }

    @Test fun allCompletePreoperativeCombinationsAndOperativeExtensions() {
        val points = intArrayOf(2, 1, 3, 3, 2, 1, 3, 3, 2)
        for (mask in 0 until 512) {
            val yes = points.indices.filter { mask and (1 shl it) != 0 }
            val pre = yes.filter { it < 6 }.sumOf { points[it] }
            val combined = yes.sumOf { points[it] }
            val indices = yes.map { it + 4 }.toIntArray()
            val first = form.evaluate(answers("pre", *indices))
            assertEquals(when {
                pre >= 6 -> "confirmed"
                pre >= 2 -> "possible"
                else -> "below"
            }, first.category)
            assertTrue(first.detailsEn.contains("· $pre."))
            assertTrue(first.matched.all { it in 4..9 })
            val second = form.evaluate(answers("or", *indices))
            assertEquals(when {
                pre < 2 -> "incomplete"
                combined >= 6 -> "confirmed"
                combined >= 4 -> "inconclusive"
                else -> "below"
            }, second.category)
            if (pre in 2..5) {
                assertTrue(second.detailsUk.contains("$pre + ${combined - pre} = $combined."))
                assertEquals(indices.toList(), second.matched)
            }
            if (pre >= 6) assertTrue(second.matched.all { it in 4..9 })
        }
    }

    @Test fun incompleteInputsDoNotBecomeNegativeTests() {
        for (i in listOf(1, 2, 3, 4, 5, 6, 7, 8, 9)) {
            val v = answers()
            v[i] = "u"
            assertEquals("missing $i", "incomplete", form.evaluate(v).category)
        }
        for (i in 10..12) {
            val v = answers("or", 4)
            v[i] = "u"
            assertEquals("missing $i", "incomplete", form.evaluate(v).category)
        }
        val enough = answers("or", 6, 10)
        enough[9] = "u"
        enough[12] = "u"
        val result = form.evaluate(enough)
        assertEquals("confirmed", result.category)
        assertTrue(result.detailsEn.contains("≥6"))
        assertEquals(listOf(6, 10), result.matched)
    }

    @Test fun dryTapOmitsSynovialMarkersAndRequiresOperativeFindings() {
        assertEquals("below", form.evaluate(answers("dry", 4, 5)).category)
        assertEquals("inconclusive", form.evaluate(answers("dry", 4, 12)).category)
        val result = form.evaluate(answers("dry", 10, 11))
        assertEquals("confirmed", result.category)
        assertTrue(result.detailsEn.contains("Dry tap"))
        assertEquals(listOf(10, 11), result.matched)
        assertEquals("incomplete", form.evaluate(answers("dry", 4).apply { set(11, "u") }).category)
        assertEquals("incomplete", form.evaluate(answers("dry", 4).apply { set(6, "n") }).category)
        assertEquals("incomplete", form.evaluate(answers("pre", 4).apply { set(10, "y") }).category)
    }

    @Test fun stageChangeRemovesInapplicableFindingsAndReopensRelevantFieldsBlank() {
        val all = answers("or", 6, 7, 8, 9, 10, 11, 12)
        val pre = infectionEdit("pji", all, 3, "pre")
        assertEquals(listOf("u", "u", "u"), pre.slice(10..12))
        val dry = infectionEdit("pji", pre, 3, "dry")
        assertTrue((6..9).all { dry[it] == "u" })
        assertTrue((10..12).all { dry[it] == "" })
        val back = infectionEdit("pji", dry, 3, "or")
        assertTrue((6..12).all { back[it] == "" })
    }
}
