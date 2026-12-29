package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class TrissTest {
    private fun evaluate(
        age: Int? = 54, mechanism: String? = "blunt", iss: Int? = 25,
        gcs: Int? = 12, sbp: Int? = 85, rr: Int? = 8
    ) = Triss.calculate(age, mechanism, iss, gcs, sbp, rr)

    @Test fun bothMechanismsUseWeightedRtsAtTheAgeBoundary() {
        // Independent decimal references with coded GCS/SBP/RR of 3, 3, 2.
        fun verify(age: Int, mechanism: String, index: Int, b: Double, ps: Double) {
            val r = requireNotNull(evaluate(age, mechanism))
            assertEquals(mechanism, r.mechanism)
            assertEquals(index, r.ageIndex)
            assertEquals(55898, r.weightedUnits)
            assertEquals(5.5898, r.weightedRts, 1e-12)
            assertEquals(b, r.linearPredictor, 1e-12)
            assertEquals(ps, r.probability, 1e-12)
        }
        verify(54, "blunt", 0, 1.98195330, 0.878889231046071)
        verify(55, "blunt", 1, 0.23895330, 0.559455690406757)
        verify(54, "penetrating", 0, 1.38990732, 0.800577446905100)
        verify(55, "penetrating", 1, 0.25390732, 0.563137990699007)
    }

    @Test fun distinguishMeasuredZeroFromMissingPhysiology() {
        val lowest = requireNotNull(evaluate(120, "penetrating", 75, 3, 0, 0))
        assertEquals(0, lowest.weightedUnits)
        assertEquals(0.000192735311397081, lowest.probability, 1e-15)
        val highest = requireNotNull(evaluate(18, "blunt", 1, 15, 90, 10))
        assertEquals(78408, highest.weightedUnits)
        assertEquals(0.996999247127081, highest.probability, 1e-12)
        assertEquals(75500, requireNotNull(evaluate(gcs = 15, sbp = 400, rr = 150)).weightedUnits)
    }

    @Test fun impossibleAndAbsentIssAreRejected() {
        val possible = setOf(
            1,2,3,4,5,6,8,9,10,11,12,13,14,16,17,18,19,20,21,22,24,25,
            26,27,29,30,32,33,34,35,36,38,41,42,43,45,48,50,51,54,57,59,66,75
        )
        assertFalse(Triss.validIss(null))
        assertNull(evaluate(iss = null))
        for (iss in -1..76) {
            assertEquals("ISS $iss", iss in possible, Triss.validIss(iss))
            assertEquals("ISS $iss", iss in possible, evaluate(iss = iss) != null)
        }
    }

    @Test fun noDefaultMechanismAgeOrVitalSigns() {
        for (v in listOf(null, "", "mixed", "burn", "unknown")) assertNull(evaluate(mechanism = v))
        for (v in listOf(null, 0, 17, 121)) assertNull(evaluate(age = v))
        for (v in listOf(null, 0, 2, 16)) assertNull(evaluate(gcs = v))
        for (v in listOf(null, -1, 401)) assertNull(evaluate(sbp = v))
        for (v in listOf(null, -1, 151)) assertNull(evaluate(rr = v))
    }

    @Test fun weightedRtsFollowsTheSharedClinicalEngine() {
        for (g in 3..15) for (s in listOf(0,1,49,50,75,76,89,90,400)) {
            for (r in listOf(0,1,5,6,9,10,29,30,150)) {
                val report = requireNotNull(evaluate(gcs = g, sbp = s, rr = r))
                assertEquals(ClinicalMath.revisedTrauma(g, s, r).weightedUnits, report.weightedUnits)
            }
        }
    }
}
