package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class FlapGeometryTest {
    private val units = requireNotNull(ClinicalMath.labUnits("flap",1))

    @Test fun everyMillimetreConvertsWithoutChangingDimensions() {
        for (mm in 30..500) {
            val cm=units.toAlternate(mm.toDouble())
            assertEquals(mm.toString(),units.toBase(cm.toString().replace('.',',')))
            val tt=FlapGeometry.dimensions("tt",mm)
            val tf=FlapGeometry.dimensions("tf",mm)
            assertEquals(listOf(2*mm,mm,2*(mm+10)),tt.map{it.halfMm})
            assertEquals(listOf(2*mm,mm+20,mm+20),tf.map{it.halfMm})
            assertEquals(listOf(false,true,false),tt.map{it.approximate})
            assertTrue(tf.none{it.approximate})
        }
    }

    @Test fun anchorsAndOddHalfMillimetres() {
        val r=FlapGeometry.form.assess(listOf("tt","121","y"))
        assertTrue(r.uk.contains("131 мм · 13,1 см"))
        assertTrue(r.detailEn.contains("≈ 60.5 mm · 6.05 cm"))
        assertTrue(r.detailUk.contains("≈ 60,5 мм · 6,05 см"))
        val thigh=FlapGeometry.form.assess(listOf("tf","160","y"))
        assertTrue(thigh.en.contains("90 mm · 9 cm"))
        assertEquals("90.5 mm · 9.05 cm",FlapGeometry.dimensions("tf",161)[1].value(false))
    }

    @Test fun missingOrWrongMeasurementsCannotProduceALength() {
        for (v in listOf("n","u")) {
            val out=FlapGeometry.form.assess(listOf("tt","123",v))
            assertTrue(out.blocked)
            assertFalse(out.uk.contains("мм"))
            assertFalse(out.detailEn.contains("123"))
        }
        for (raw in listOf("0","29","501","-1","15.1","1e2","","12,0","NaN","100mm")) {
            assertTrue(runCatching{FlapGeometry.form.assess(listOf("tt",raw,"y"))}.isFailure)
        }
        assertEquals("?",units.toBase("12,34"))
        assertEquals("?",units.toBase("3.05"))
        assertTrue(runCatching{FlapGeometry.dimensions("wrong",140)}.isFailure)
    }

    @Test fun changingTheSiteClearsBothDiameterAndConfirmation() {
        val start=listOf("tt","120","y")
        assertEquals(listOf("tf","",""),FlapGeometry.edit(start,0,"tf"))
        assertEquals(listOf("tt","121",""),FlapGeometry.edit(start,1,"121"))
        assertEquals(start,FlapGeometry.edit(start,0,"tt"))
    }
}
