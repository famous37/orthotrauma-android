package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class JointScoresTest {
    private val knee = listOf("l", "5", "5", "15", "25", "25", "10", "10", "5")
    private val hip = listOf("l", "44", "11", "11", "11", "4", "4", "5", "1")
    private val elbow = listOf("l", "45", "101", "10", "5")
    private val shoulder = listOf("l", "5", "40", "8", "16")
    private val samples = mapOf(
        "lysholm" to knee, "mhhs" to hip, "meps" to elbow, "spadi" to shoulder
    )

    private fun assess(id: String, v: List<String>) = JointScores.all.getValue(id).assess(v)

    private fun checkScore(id: String, v: List<String>, expected: Int) {
        val result = assess(id, v)
        assertFalse("$id $v", result.blocked)
        assertEquals("$id $v", expected, result.hundredths)
        assertTrue(listOf(result.status, result.uk, result.en, result.detailUk, result.detailEn).all { it.isNotBlank() })
    }

    private fun invalid(id: String, v: List<String>) {
        try {
            assess(id, v)
            fail("Accepted $id $v")
        } catch (_: IllegalArgumentException) {
            // Malformed answers must never silently become zero or missing scores.
        }
    }

    @Test fun lysholmUsesTheEightDistinctPointScales() {
        val choices = listOf(
            listOf(0, 3, 5), listOf(0, 2, 5), listOf(0, 2, 6, 10, 15),
            listOf(0, 5, 10, 15, 20, 25), listOf(0, 5, 10, 15, 20, 25),
            listOf(0, 2, 6, 10), listOf(0, 2, 6, 10), listOf(0, 2, 4, 5)
        )
        val zero = listOf("r") + List(8) { "0" }
        checkScore("lysholm", knee, 10000)
        checkScore("lysholm", zero, 0)
        for ((i, allowed) in choices.withIndex()) {
            for (n in 0..allowed.last() + 1) {
                val v = zero.toMutableList().apply { this[i + 1] = n.toString() }
                if (n in allowed) checkScore("lysholm", v, n * 100) else invalid("lysholm", v)
            }
        }
    }

    @Test fun modifiedHarrisUsesThePublishedMultiplierAndWholePointRounding() {
        val zero = listOf("r") + List(8) { "0" }
        checkScore("mhhs", zero, 0)
        checkScore("mhhs", hip, 10000)
        checkScore("mhhs", hip.toMutableList().apply { this[2] = "5" }, 9400) // 85 × 1.1 = 93.5
        checkScore("mhhs", zero.toMutableList().apply { this[2] = "5" }, 600) // 5 × 1.1 = 5.5
        checkScore("mhhs", zero.toMutableList().apply { this[1] = "44" }, 4800)
        invalid("mhhs", hip.toMutableList().apply { this[1] = "45" })
        invalid("mhhs", hip.toMutableList().apply { this[3] = "8" })
        invalid("mhhs", hip.toMutableList().apply { this[8] = "2" })
    }

    @Test fun mayoMotionThresholdsAreStrictAndEachActivityAddsFive() {
        for ((arc, points) in listOf(0 to 5, 49 to 5, 50 to 15, 100 to 15, 101 to 20, 210 to 20)) {
            for (activities in 0..5) {
                val v = listOf("r", "30", arc.toString(), "5", activities.toString())
                checkScore("meps", v, (35 + points + 5 * activities) * 100)
            }
        }
        checkScore("meps", elbow, 10000)
        checkScore("meps", listOf("l", "0", "0", "0", "0"), 500)
        invalid("meps", listOf("l", "30", "211", "5", "0"))
        invalid("meps", listOf("l", "30", "90", "5", "6"))
    }

    @Test fun spadiWeightsDomainsEquallyAndRoundsOnlyTheFinalIndex() {
        checkScore("spadi", shoulder, 5000) // mean of 80 and 20, not 56/130
        checkScore("spadi", listOf("r", "4", "1", "7", "1"), 196)
        checkScore("spadi", listOf("r", "4", "0", "8", "1"), 63)
        for (pain in 4..5) for (disability in 7..8) {
            val v = listOf("l", pain.toString(), "0", disability.toString(), "0")
            checkScore("spadi", v, 0)
            checkScore("spadi", v.toMutableList().apply {
                this[2] = (10 * pain).toString()
                this[4] = (10 * disability).toString()
            }, 10000)
        }
    }

    @Test fun spadiRejectsMissingItemsAndBlocksImpossibleSubtotals() {
        for (v in listOf(
            listOf("l", "4", "41", "8", "0"),
            listOf("r", "5", "0", "7", "71")
        )) {
            val r = assess("spadi", v)
            assertTrue(r.blocked)
            assertNull(r.hundredths)
        }
        invalid("spadi", listOf("l", "3", "12", "8", "40"))
        invalid("spadi", listOf("l", "5", "10", "6", "15"))
        invalid("spadi", listOf("l", "5", "51", "8", "16"))
        invalid("spadi", listOf("l", "5", "40", "8", "81"))
    }

    @Test fun noMissingOrUnrecognisedCodesAndNoComparisonAcrossSides() {
        for ((id, v) in samples) {
            invalid(id, v.dropLast(1))
            invalid(id, v + "0")
            for (i in v.indices) for (bad in listOf("", "?", "-1")) {
                invalid(id, v.toMutableList().apply { this[i] = bad })
            }
            val other = v.toMutableList().apply { this[0] = "r" }
            for (uk in listOf(true, false)) assertNull(JointScores.change(id, v, other, uk))
        }
    }

    @Test fun changesAreSignedScoreDifferencesInBothLanguages() {
        val lower = knee.toMutableList().apply { this[1] = "0" }
        for (uk in listOf(true, false)) {
            assertTrue(requireNotNull(JointScores.change("lysholm", lower, knee, uk)).contains("Δ +5"))
            assertTrue(requireNotNull(JointScores.change("lysholm", knee, lower, uk)).contains("Δ −5"))
        }
    }
}
