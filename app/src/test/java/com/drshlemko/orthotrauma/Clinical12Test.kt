package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class Clinical12Test {
    @Test fun emergencyCatalogIsAvailableInBothLanguages() {
        for (lang in listOf("uk","en")) {
            val tools = clinicalToolList(lang).associateBy { it.first }
            for (id in listOf("shock","abi","api","delta","rts")) {
                val t = tools.getValue(id)
                assertTrue(t.second.isNotBlank())
                assertTrue(t.third.isNotBlank())
            }
        }
    }

    @Test fun shockUsesSimultaneousHeartRateAndSystolicPressure() {
        assertEquals(12000, ClinicalMath.shockUnits(108,90))
        assertEquals(10000, ClinicalMath.shockUnits(88,88))
        assertEquals(6667, ClinicalMath.shockUnits(80,120))
    }

    @Test fun restingAbiUsesHigherAnkleAndHigherArm() {
        assertEquals(90, ClinicalMath.abiHundredths(96,108,120,115))
        assertEquals(90, ClinicalMath.abiHundredths(108,96,115,120))
        for (hundredths in listOf(90,91,99,100,140,141)) {
            assertEquals(hundredths,ClinicalMath.abiHundredths(70,hundredths,100,98))
        }
        assertEquals(91, ClinicalMath.abiHundredths(181,172,194,200))
    }

    @Test fun traumaApiEvaluatesUnroundedThreshold() {
        assertEquals(8000,ClinicalMath.apiUnits(96,120))
        assertTrue(ClinicalMath.apiBelowCutoff(107,120))
        assertFalse(ClinicalMath.apiBelowCutoff(108,120))
        assertFalse(ClinicalMath.apiBelowCutoff(109,120))
        // 98/109 would incorrectly appear to be 0.90 at two decimal places.
        assertEquals(8991,ClinicalMath.apiUnits(98,109))
        assertTrue(ClinicalMath.apiBelowCutoff(98,109))
    }

    @Test fun pressureDifferentialIsSignedAndUsesDiastolicPressure() {
        assertEquals(27,ClinicalMath.deltaPressure(65,38))
        assertEquals(30,ClinicalMath.deltaPressure(70,40))
        assertEquals(-5,ClinicalMath.deltaPressure(45,50))
        assertEquals(80,ClinicalMath.deltaPressure(80,0))
    }

    @Test fun rtsCodesCoverEveryBoundary() {
        for (g in 3..15) {
            val expected = listOf(0,1,1,2,2,2,3,3,3,3,4,4,4)[g-3]
            assertEquals(expected,ClinicalMath.revisedTrauma(g,100,15).gcsCode)
        }
        for ((s,code) in listOf(0 to 0,1 to 1,49 to 1,50 to 2,75 to 2,76 to 3,89 to 3,90 to 4)) {
            assertEquals(code,ClinicalMath.revisedTrauma(15,s,15).sbpCode)
        }
        for ((r,code) in listOf(0 to 0,1 to 1,5 to 1,6 to 2,9 to 2,10 to 4,29 to 4,30 to 3)) {
            assertEquals(code,ClinicalMath.revisedTrauma(15,100,r).rrCode)
        }
    }

    @Test fun rtsTriageAndWeightedScoreAreDistinct() {
        val example=ClinicalMath.revisedTrauma(12,85,8)
        assertEquals(8,example.triage)
        assertEquals(55898,example.weightedUnits)
        assertEquals(78408,ClinicalMath.revisedTrauma(15,120,18).weightedUnits)
        assertEquals(0,ClinicalMath.revisedTrauma(3,0,0).weightedUnits)
    }

    @Test fun invalidInputsAreRejectedByEngine() {
        val invalid = listOf<()->Any>(
            {ClinicalMath.shockUnits(105,0)},
            {ClinicalMath.shockUnits(0,120)},
            {ClinicalMath.apiUnits(80,0)},
            {ClinicalMath.apiBelowCutoff(-1,110)},
            {ClinicalMath.abiHundredths(130,0,100,105)},
            {ClinicalMath.deltaPressure(45,-3)},
            {ClinicalMath.revisedTrauma(2,80,9)},
            {ClinicalMath.revisedTrauma(16,120,10)},
            {ClinicalMath.revisedTrauma(15,-1,15)},
            {ClinicalMath.revisedTrauma(15,120,151)}
        )
        invalid.forEach { action -> assertTrue(runCatching(action).isFailure) }
    }
}
