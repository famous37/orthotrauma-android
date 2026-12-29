package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class NonunionScoreTest {
    // Values encode choice positions. These are independent controls for Calori 2014, Table 1.
    private val baseline = List(18) { if (it == 2) 1 else 0 }
    private fun variant(index: Int, value: Int) = baseline.toMutableList().apply { set(index, value) }

    @Test fun scoresEachCriterionWithPublishedWeights() {
        val expected = listOf(
            listOf(0, 1, 2, 3), listOf(0, 1, 3, 5), listOf(1, 2, 3, 4, -1),
            listOf(0, 1, 2, 3, -1), listOf(0, 1, -1), listOf(1, 3, 5),
            listOf(0, 1), listOf(2, 3, 5, -1, -1), listOf(0, 2, 3, 4, 5, 6, -1),
            listOf(0, 1, -1), listOf(0, 1, 2, -1), listOf(0, 1),
            listOf(0, 1), listOf(0, 1), listOf(0, 1, 4), listOf(0, 1),
            listOf(0, 1), listOf(0, 5)
        )
        assertEquals(expected, NonunionScore.items.map { item -> item.choices.map { it.points } })
        assertEquals(10, NonunionScore.score(baseline))
        expected.forEachIndexed { field, options ->
            options.forEachIndexed { index, points ->
                val total = NonunionScore.score(variant(field, index))
                if (points < 0 || field == 2 && index == 0) assertNull(total)
                else assertEquals(10 + (points - options[baseline[field]]) * 2, total)
            }
        }
    }

    @Test fun countsEachLaboratoryFindingAndDrugSeparately() {
        val v = baseline.toMutableList()
        for (field in listOf(11, 12, 13, 15, 16)) v[field] = 1
        assertEquals(20, NonunionScore.score(v))
        v[17] = 1
        assertEquals(30, NonunionScore.score(v))
    }

    @Test fun checksMaximumAndRepresentativeTotals() {
        val maximum = listOf(3, 3, 3, 3, 1, 2, 1, 2, 5, 1, 2, 1, 1, 1, 2, 1, 1, 1)
        assertEquals(100, NonunionScore.score(maximum))
        // Initially closed, one IM nail, sufficient stability, atrophic,
        // anatomical alignment, 15 mm gap and minor scars. No patient risk factors.
        val case = listOf(0, 0, 1, 1, 1, 2, 1, 1, 1) + List(9) { 0 }
        assertEquals(30, NonunionScore.score(case))
    }

    @Test fun missingOrUnknownInputsNeverBecomeZero() {
        assertNull(NonunionScore.score(emptyList()))
        assertNull(NonunionScore.score(baseline.dropLast(1)))
        assertNull(NonunionScore.score(baseline + 0))
        for (i in baseline.indices) {
            assertNull(NonunionScore.score(variant(i, -1)))
            assertNull(NonunionScore.score(variant(i, NonunionScore.items[i].choices.size)))
        }
        assertNull(NonunionScore.score(variant(2, 0)))  // no prior procedures
        assertNull(NonunionScore.score(variant(2, 4)))  // exactly four
        assertNull(NonunionScore.score(variant(7, 3)))  // absent or <5 mm
        assertNull(NonunionScore.score(variant(7, 4)))  // exactly 10 mm
        assertNull(NonunionScore.score(variant(10, 3))) // HbA1c exactly 10%
    }

    @Test fun everyQuestionAndAnswerIsLocalised() {
        for (item in NonunionScore.items) {
            assertTrue(item.uk.isNotBlank() && item.en.isNotBlank())
            for (option in item.choices) assertTrue(option.uk.isNotBlank() && option.en.isNotBlank())
        }
        assertTrue(NonunionScore.sources.all { it.first.isNotBlank() && it.second.startsWith("https://") })
    }
}
