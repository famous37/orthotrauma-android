package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class EbjisTest {
    private val form = Ebjis.form
    private val baseline = listOf("y", "n", "n", "n", "d", "n", "n", "n", "d", "n", "d", "d", "d", "y")

    private fun assess(vararg changes: Pair<Int, String>): InfectionFinding {
        val v = baseline.toMutableList()
        changes.forEach { (i, code) -> v[i] = code }
        return form.evaluate(v)
    }

    @Test fun scopeAndIndeterminateCases() {
        for (site in listOf("u", "n")) assertEquals("outside", assess(0 to site, 1 to "y").category)
        assertEquals("indeterminate", form.evaluate(List(14) { if (it == 0) "y" else "u" }).category)
        assertEquals("indeterminate", assess(13 to "n").category)
    }

    @Test fun missingDataMustNotYieldUnlikely() {
        assertEquals("unlikely", assess().category)
        assertEquals("unlikely", form.evaluate(baseline.map { if (it == "d") "n" else it }).category)
        for (i in 1..13) assertEquals("unknown at $i", "indeterminate", assess(i to "u").category)
        for (i in listOf(1, 2, 3, 5, 6, 7, 9, 13)) {
            assertFalse(form.fields[i].options.any { it.code == "d" })
        }
    }

    @Test fun confirmationTakesPriorityAndRequiresNoGate() {
        for (criterion in listOf(1 to "y", 6 to "c", 7 to "c", 8 to "y", 9 to "c", 10 to "c", 11 to "m", 11 to "c")) {
            val r = assess(criterion)
            assertEquals(criterion.toString(), "confirmed", r.category)
            assertEquals(listOf(criterion.first), r.matched)
            assertEquals("confirmed", assess(criterion, 3 to "y", 12 to "s").category)
        }
        assertEquals(listOf(1, 9, 11), assess(1 to "y", 9 to "c", 11 to "m").matched)
    }

    @Test fun footnoteARequiresBothIndependentArmsForEveryCombination() {
        val gates = listOf(3, 4, 5)
        val supportive = listOf(6, 7, 9, 10, 11, 12)
        // Exhaust every subset of the nine suggestive findings.
        for (bits in 1 until (1 shl 9)) {
            val active = (gates + supportive).filterIndexed { i, _ -> bits and (1 shl i) != 0 }
            val v = baseline.toMutableList()
            active.forEach { i -> v[i] = if (i in gates) "y" else "s" }
            val r = form.evaluate(v)
            val both = active.any { it in gates } && active.any { it in supportive }
            assertEquals(active.toString(), if (both) "likely" else "indeterminate", r.category)
            assertEquals(active, r.matched)
        }
    }

    @Test fun confoundingInflammationDisablesVulnerableEvidenceOnly() {
        for (flag in listOf("y", "u")) {
            val risk = 2 to flag
            for (criterion in listOf(6 to "c", 7 to "c", 8 to "y", 11 to "c")) {
                assertEquals("indeterminate", assess(risk, criterion).category)
            }
            for (criterion in listOf(1 to "y", 9 to "c", 10 to "c", 11 to "m")) {
                assertEquals("confirmed", assess(risk, criterion).category)
            }
            assertEquals("indeterminate", assess(risk, 4 to "y", 9 to "s").category)
            assertEquals("indeterminate", assess(risk, 5 to "y", 9 to "s").category)
            assertEquals("indeterminate", assess(risk, 3 to "y", 11 to "s").category)
            assertEquals("likely", assess(risk, 3 to "y", 9 to "s").category)
        }
    }

    @Test fun strictThresholdsAndEvidenceLabels() {
        fun label(index: Int, code: String) = form.fields[index].options.single { it.code == code }.en
        assertEquals("≤10 mg/L", label(5, "n"))
        assertEquals("≤1500", label(6, "n"))
        assertEquals(">1500 – ≤3000", label(6, "s"))
        assertEquals(">3000", label(6, "c"))
        assertEquals("≤65%", label(7, "n"))
        assertEquals(">65% – ≤80%", label(7, "s"))
        assertEquals(">80%", label(7, "c"))
        assertEquals(">1 – ≤50", label(10, "s"))
        assertEquals(">50", label(10, "c"))
        val v = baseline.toMutableList().apply { this[5] = "y"; this[6] = "s" }
        assertTrue(form.explanation(v, true).contains(">10 мг/л"))
        assertTrue(form.explanation(v, false).contains(">1500 – ≤3000"))
    }
}
