package com.drshlemko.orthotrauma

import org.junit.Assert.*
import org.junit.Test

class ArticleMathTest {
    private fun check(id: String,vararg raw: String) = articleResult(id,false,raw.toList(),true)
    @Test fun ketamineSeparatesIndicationsAndRoutes() {
        assertTrue(check("adult-iv","35","70","10").value.contains("70 mg ÷ 10 mg/mL = 7 mL"))
        assertTrue(check("adult-im","35","70","100").value.contains("280 mg ÷ 100 mg/mL = 2.8 mL"))
        assertTrue(check("pain","35","70","0,2","10").value.contains("14 mg ÷ 10 mg/mL = 1.4 mL"))
        assertTrue(check("child-iv","48","20","1.5","10").value.contains("30 mg ÷ 10 mg/mL = 3 mL"))
        assertTrue(check("child-im","48","20","50").value.contains("80 mg ÷ 50 mg/mL = 1.6 mL"))
        assertTrue(check("child-iv","13","7","1.25","50").value.contains("precision"))
        assertFalse(check("adult-iv","40","70","100").valid)
        assertFalse(check("adult-iv","65","70","10").valid)
        assertFalse(check("adult-im","17","70","50").valid)
        assertFalse(check("child-iv","12","7","1","10").valid)
        assertFalse(check("child-iv","216","40","1","10").valid)
        assertFalse(check("child-iv","55","20","4","10").valid)
        assertFalse(check("child-im","55","20","10").valid)
        assertFalse(check("pain","35","70","1","10").valid)
        assertFalse(check("adult-iv","35","70","10","1").valid)
    }
    @Test fun noDoseWithoutExplicitCheckOrOnMalformedPaste(){
        for(uk in listOf(true,false)){
            for(id in listOf("adult-iv","adult-im","child-iv","child-im","pain","last","hip-adult","hip-child","glucose","polytrauma")){
                val form=articleForm(id,uk)
                val data=form.fields.map { articleNumber(it.low,uk) }
                assertTrue(form.confirm.isNotBlank())
                assertTrue(articleResult(id,uk,data,false).value.isEmpty())
                assertTrue(id,articleResult(id,uk,data,true).valid)
                for(i in data.indices) for(s in listOf("NaN","-1","1e2","", "0", "70kg","7.555","99.0.1","9,8.1"," 70","100000")){
                    val r=articleResult(id,uk,data.toMutableList().apply { set(i,s) },true)
                    assertFalse(r.valid)
                    assertEquals("",r.value)
                }
            }
        }
    }
    @Test fun fasciaIliacaWeightBandsAndCeiling(){
        val bands=listOf("15" to 12,"19.99" to 12,"20" to 14,"25" to 16,"30" to 19,"40" to 22,"50" to 25,"60" to 30)
        for((kg,ml) in bands)assertTrue(check("hip-child","10",kg).value.contains("$ml mL × 2 mg/mL"))
        assertFalse(check("hip-child","1","18").valid)
        assertFalse(check("hip-child","5","14.99").valid)
        assertTrue(check("hip-adult","60","60","60").value.contains("30 mL × 2.5 mg/mL = 75 mg"))
        assertTrue(check("hip-adult","60","100","90").value.contains("40 mL × 2.5 mg/mL = 100 mg"))
        assertFalse(check("hip-adult","60","49.99","80").valid)
    }
    @Test fun lipidBoundaryAndUnits(){
        val small=check("last","20")
        assertTrue(small.value.contains("30 mL / 2–3 min"))
        assertTrue(small.value.contains("5 mL/min · 300 mL/h"))
        assertTrue(small.detail.contains("240 mL"))
        assertTrue(check("last","70").value.contains("105 mL"))
        assertTrue(check("last","70.01").value.contains("≈100 mL"))
        assertTrue(check("last","80").detail.contains("960 mL"))
    }
    @Test fun chartCoordinatesUseTheSameUnitsAsTheOutput(){
        val a=check("crush","120","350","60").band!!
        assertTrue(a.observed>a.high && a.scale>a.observed)
        assertEquals(300.0,a.high,0.0)
        val b=check("crush","70","35","30").band!!
        assertEquals(b.low,b.observed,0.0)
        for(uk in listOf(true,false)){
            assertEquals(2,txaPhases(uk).size)
            val charts=sedationCharts(uk)
            assertEquals(2,charts.size)
            for(chart in charts) for(row in chart.rows){
                assertTrue(row.low>0 && row.low<=row.high && row.high<=chart.limit)
            }
        }
        assertNull(guideCalculation("spine","Tranexamic acid in major trauma"))
        assertEquals("crush",guideCalculation("article:crush","Urine output targets and fluid titration"))
    }
    @Test fun initialGlucoseVolumeOnlyAtVerifiedConcentrations(){
        val title="Intracellular potassium shift and hypoglycaemia prevention"
        assertEquals("glucose",guideCalculation("article:crush",title))
        assertNull(guideCalculation("crush","Potassium and glucose surveillance after insulin"))
        for((strength,volume) in mapOf("10" to "250","20" to "125","50" to "50")){
            val result=check("glucose",strength)
            assertTrue(result.value.contains("$strength% · $volume mL"))
            assertTrue(result.value.endsWith("= 25 g"))
            assertFalse(result.value.contains("mL/h"))
        }
        for(bad in listOf("5","25","40","10.0","020",""))assertFalse(check("glucose",bad).valid)
    }
    @Test fun haemodynamicsUrineAndPump(){
        assertTrue(check("spine","120","60").value.contains("80 mmHg"))
        assertFalse(check("spine","80","80").valid)
        assertFalse(check("spine","70","90").valid)
        assertTrue(check("polytrauma","50").value.contains("6.25 mL/h"))
        assertTrue(check("crush","70","35","30").value.contains("70 mL/h · 1 mL/kg/h"))
        assertTrue(check("crush","120","0","60").detail.contains("120–300 mL/h"))
        assertTrue(check("crush","120","0","60").detail.contains("No urine"))
        assertFalse(check("crush","70","10","0").valid)
        assertTrue(articleResult("crush",true,listOf("70","35","60"),false).value.contains("0,5 мл/кг/год"))
    }
}
