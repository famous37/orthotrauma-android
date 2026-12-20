package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class ProcedureSafetyTest {
    @Test fun lastChecklistUsesStrictBounds() {
        for (uk in listOf(true, false)) {
            val text = topics(uk).last().parts.joinToString { it.second }
            assertTrue(text.contains(if (uk) "<1 мкг/кг" else "<1 microgram/kg"))
            assertTrue(text.contains(if (uk) "понад 15 хв" else "more than 15 min"))
            assertTrue(text.contains(if (uk) "12 мл/кг" else "12 mL/kg"))
            assertTrue(text.contains("4–6"))
        }
    }

    @Test fun emergencyProcedureCoverage() {
        val uk = tourniquetSteps(true)
        val en = tourniquetSteps(false)
        assertEquals(10, uk.size)
        assertEquals(uk.size, en.size)
        assertEquals(3, en.count { it.image != 0 })
        assertEquals(listOf(0, 4), en.indices.filter { en[it].alert })
        assertTrue(en[5].body.contains("2 to <6 h"))
        assertTrue(uk[5].body.contains("<6 год"))
        for ((a,b) in uk.zip(en)) {
            assertEquals(a.image, b.image)
            assertEquals(a.alert, b.alert)
            assertEquals(a.image == 0, a.alt.isEmpty() && b.alt.isEmpty())
            assertTrue(a.body.isNotBlank() && b.body.isNotBlank())
        }
    }

    @Test fun avoidFloatingPointLossAtExactWholeMilligrams() {
        assertEquals(32, lidocaineLeft(10.67, 0.01))
        assertEquals(128, lidocaineLeft(42.67, 0.01))
        assertEquals(31, lidocaineLeft(10.67, 0.02))
        assertNull(lidocaineLeft(10.671, 0.01))
        assertNull(lidocaineLeft(10.67, 0.009))
        for (hundredths in 1000..25000) {
            for (given in listOf(0, 1, 350, 987, 5000, 20000, 25000)) {
                val left = maxOf(0, minOf(20000, hundredths * 3) - given)
                assertEquals(left / 100, lidocaineLeft(hundredths / 100.0, given / 100.0))
            }
        }
    }

    @Test fun lidocaineCeilingIncludesPriorDoseAndWeightLimits() {
        assertEquals(30, lidocaineLeft(10.0, 0.0))
        assertEquals(0, lidocaineLeft(50.0, 150.0))
        assertEquals(199, lidocaineLeft(250.0, 0.01))
        assertNull(lidocaineLeft(250.01, 0.0))
        assertNull(lidocaineLeft(70.0, Double.POSITIVE_INFINITY))
    }
}
