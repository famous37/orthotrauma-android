package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class SpineTraumaTest {
    private val tl = SpineTrauma.tlics
    private val c = SpineTrauma.slic

    private fun expectScore(form: Assessment, input: List<String>, expected: Int) {
        val r = form.assess(input)
        val label = "${form.title} = $expected"
        assertFalse(input.toString(), r.blocked)
        assertEquals(label, r.uk)
        assertEquals(label, r.en)
        assertEquals(when {
            expected >= 5 -> "high"
            expected == 4 -> "equivocal"
            else -> "low"
        }, r.status)
        assertTrue(r.detailUk.substringBefore('\n').endsWith("= $expected"))
        assertTrue(r.detailEn.substringBefore('\n').endsWith("= $expected"))
        if (input[3] != "intact") {
            assertTrue(r.detailUk.contains("невідкладної"))
            assertTrue(r.detailEn.contains("urgent"))
        }
    }

    private fun expectBlocked(form: Assessment, input: List<String>, status: String) {
        val r = form.assess(input)
        assertTrue(input.toString(), r.blocked)
        assertEquals(status, r.status)
        assertFalse((r.uk + r.en).contains('='))
        assertTrue(r.detailUk.isNotBlank() && r.detailEn.isNotBlank())
    }

    @Test fun publishedCasesAndThresholds() {
        // Vaccaro et al., 2005. Compression, disrupted burst, translation + burst.
        expectScore(tl, listOf("y","compression","intact","intact"), 1)
        expectScore(tl, listOf("y","burst","disrupted","complete"), 7)
        expectScore(tl, listOf("y","rotation","disrupted","complete"), 8)
        // Vaccaro et al., 2007, Fig. 5. Associated compression adds no second score.
        expectScore(c, listOf("y","rotation","disrupted","intact","na"), 6)
        expectScore(tl, listOf("y","burst","suspect","intact"), 4)
        expectScore(c, listOf("y","none","intact","incomplete","y"), 4)
        expectScore(c, listOf("y","none","intact","incomplete","n"), 3)
        expectScore(c, listOf("y","compression","intact","incomplete","y"), 5)
    }

    @Test fun tlicsWeightsAcrossAllDomains() {
        val morphology = mapOf("compression" to 1,"burst" to 2,"rotation" to 3,"distraction" to 4)
        val ligament = mapOf("intact" to 0,"suspect" to 2,"disrupted" to 3)
        val neuro = mapOf("intact" to 0,"root" to 2,"complete" to 2,"incomplete" to 3,"cauda" to 3)
        for ((m,x) in morphology) for ((l,y) in ligament) for ((n,z) in neuro) {
            expectScore(tl, listOf("y",m,l,n), x+y+z)
        }
    }

    @Test fun slicUsesDifferentWeightsAndRequiresConsistentCordModifier() {
        val morphology = mapOf("none" to 0,"compression" to 1,"burst" to 2,"rotation" to 4,"distraction" to 3)
        val ligament = mapOf("intact" to 0,"suspect" to 1,"disrupted" to 2)
        val neuro = mapOf("intact" to 0,"root" to 1,"complete" to 2,"incomplete" to 3)
        for ((m,x) in morphology) for ((l,y) in ligament) for ((n,z) in neuro) {
            for (extra in listOf("na","n","y")) {
                val input = listOf("y",m,l,n,extra)
                if (x >= 3 && y == 0 || z == 0 && extra != "na" || z > 0 && extra == "na") {
                    expectBlocked(c, input, "conflict")
                } else {
                    expectScore(c, input, x+y+z+if (extra=="y") 1 else 0)
                }
            }
        }
    }

    @Test fun unexaminedIsDistinctFromIndeterminateAndMissingIsNeverNormal() {
        for (form in listOf(tl, c)) {
            val valid = listOf("y", "burst", "suspect", "intact", "na").take(form.fields.size)
            expectScore(form, valid, if (form == tl) 4 else 3)
            assertTrue(runCatching { form.assess(valid.dropLast(1)) }.exceptionOrNull() is IllegalArgumentException)
            assertTrue(runCatching { form.assess(valid + "n") }.exceptionOrNull() is IllegalArgumentException)
            expectBlocked(form, valid.toMutableList().also { it[0] = "n" }, "scope")
            for ((i,field) in form.fields.withIndex()) {
                val codes = field.options.map { it.code }
                assertEquals(codes.distinct(), codes)
                assertTrue("u" in codes && valid[i] in codes)
                assertTrue(field.options.all { it.en.isNotBlank() && it.uk.isNotBlank() })
                for (bad in listOf("u","","invalid")) {
                    val v = valid.toMutableList().also { it[i] = bad }
                    if (bad == "u") expectBlocked(form, v, if (i == 0) "scope" else "incomplete")
                    else assertTrue(runCatching { form.assess(v) }.exceptionOrNull() is IllegalArgumentException)
                }
            }
        }
    }
}
