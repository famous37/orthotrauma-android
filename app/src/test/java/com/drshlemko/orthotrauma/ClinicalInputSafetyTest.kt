package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class ClinicalInputSafetyTest {
    private fun lab(i:Int)=checkNotNull(ClinicalMath.labUnits("lrinec",i))
    private fun points(i:Int,raw:String)=ClinicalMath.lrinecComponent(i,lab(i).toBase(raw).toDouble())

    @Test fun decimalInputIsPortableAcrossAndroidAndBrowser() {
        for (s in listOf("",".","1,","1,2.3","1e2","0x10","1d","-0","+1","NaN","Infinity","3 kg")) {
            assertNull(s,ClinicalMath.measurement(s))
        }
        assertEquals(0.5,ClinicalMath.measurement(",5")!!,0.0)
        assertEquals(1.5,ClinicalMath.measurement("1.5")!!,0.0)
        assertEquals(15.0,ClinicalMath.measurement("15",true)!!,0.0)
        assertNull(ClinicalMath.measurement("15.0",true))
    }

    @Test fun alternateCrpAndWhiteCountsKeepExactBoundaries() {
        assertEquals(0,points(0,"14,99"))
        assertEquals(4,points(0,"15"))
        assertEquals(0,points(1,"14999"))
        assertEquals(1,points(1,"15000"))
        assertEquals(1,points(1,"25000"))
        assertEquals(2,points(1,"25001"))
        for(s in listOf("15,000","15.000","15 000"))assertNull(ClinicalMath.measurement(lab(1).toBase(s)))
        assertNull(ClinicalMath.labUnits("lrinec",3))
    }

    @Test fun alternateHaemoglobinCreatinineAndGlucoseUseBaseThresholds() {
        assertEquals(2,points(2,"109.9"))
        assertEquals(1,points(2,"110"))
        assertEquals(1,points(2,"135"))
        assertEquals(0,points(2,"136"))
        assertEquals(0,points(4,"1.59"))
        assertEquals(2,points(4,"1.60"))
        assertEquals(0,points(5,"180"))
        assertEquals(1,points(5,"180.1"))
    }

    @Test fun malformedLaboratoryInputCannotBecomeAValidConvertedValue() {
        for(s in listOf("1e2","0xFA","NaN","0.2.3","180,","100 mg/dL","120f")) {
            for(i in listOf(0,1,2,4,5))assertNull(s,ClinicalMath.measurement(lab(i).toBase(s)))
        }
    }

    @Test fun renalAndInfectionCalculatorsUseOppositeCreatinineConversions() {
        val renal=checkNotNull(ClinicalMath.labUnits("renal",2))
        assertEquals(1.64,renal.toBase("144,976").toDouble(),1e-12)
        assertEquals(144.976,renal.toAlternate(1.64),1e-12)
        assertEquals(144.976,lab(4).toBase("1,64").toDouble(),1e-12)
        assertEquals(1.64,lab(4).toAlternate(144.976),1e-12)
    }

    @Test fun tractionAtAnEqualDecimalLimitIsNotFlaggedAsExcessive() {
        assertEquals("0.42",ClinicalMath.tractionLoadText("4,2"))
        assertEquals("1.1",ClinicalMath.tractionLoadText("011.00"))
        assertEquals("7",ClinicalMath.tractionLoadText("70"))
        assertEquals("7.001",ClinicalMath.tractionLoadText("70.01"))
        for(tenths in 30..2500){
            val weight=(tenths/10.0).toString()
            assertEquals(tenths/100.0,ClinicalMath.tractionLoadText(weight).toDouble(),0.0)
        }
    }
}
