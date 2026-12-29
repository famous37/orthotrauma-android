package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class ModifiedRustTest {
    @Test fun everyCortexCombinationAndPermutation() {
        for (m in 1..4) for (l in 1..4) for (a in 1..4) for (p in 1..4) {
            val input = listOf(m, l, a, p)
            assertEquals(m + l + a + p, ClinicalMath.modifiedRust(input))
            if (4 in input) assertTrue(runCatching { ClinicalMath.rust(input) }.isFailure)
        }
    }

    @Test fun missingAndImplausibleScoresNeverCountAsZero() {
        for (input in listOf(emptyList(), listOf(1,2,3), listOf(1,2,3,4,1), listOf(1,0,2,4),
            listOf(-1,1,1,1), listOf(2,3,4,5))) {
            assertTrue(runCatching { ClinicalMath.modifiedRust(input) }.isFailure)
        }
    }
}
