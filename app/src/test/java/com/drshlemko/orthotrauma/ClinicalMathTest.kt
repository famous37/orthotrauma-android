package com.drshlemko.orthotrauma
import org.junit.Assert.*
import org.junit.Test
class ClinicalMathTest {
 @Test fun gcs(){assertEquals(15,ClinicalMath.gcs(4,5,6));assertNull(ClinicalMath.gcs(4,0,6))}
 @Test fun iss(){assertEquals(29,ClinicalMath.injury(listOf(4,3,2,0,0,0)));assertEquals(75,ClinicalMath.injury(listOf(6,0,0)))}
 @Test fun mess(){assertEquals(10,ClinicalMath.mess(3,2,7.0,2,40));assertEquals(8,ClinicalMath.mess(3,2,6.0,2,40))}
 @Test fun lrinec(){assertEquals(13,ClinicalMath.lrinec(150.0,26.0,10.0,134.0,142.0,10.1));assertEquals(0,ClinicalMath.lrinec(149.0,14.0,14.0,135.0,141.0,10.0))}
 @Test fun renal(){assertEquals(90.0,ClinicalMath.crcl(50,false,1.0,72.0),0.001);assertEquals(76.5,ClinicalMath.crcl(50,true,1.0,72.0),0.001);assertEquals(91.7,ClinicalMath.egfr(50,false,1.0),0.5)}
 @Test fun outcomes(){assertEquals(0.0,ClinicalMath.dash(27,27,false),0.01);assertEquals(100.0,ClinicalMath.dash(11,55,true),0.01);assertEquals(80,ClinicalMath.lefs(List(20){4}));assertEquals(12,ClinicalMath.rust(List(4){3}));assertEquals(11,ClinicalMath.caprini(listOf(1,1,1,1)))}
 @Test fun date(){assertEquals("2028-03-01",ClinicalMath.followup("2028-02-28",2).toString())}
 @Test(expected=IllegalArgumentException::class) fun invalidDash(){ClinicalMath.dash(9,30,true)}
 @org.junit.Test fun lrinecBoundaries(){
  org.junit.Assert.assertEquals(0,ClinicalMath.lrinec(149.9,14.9,13.6,135.0,141.0,10.0))
  org.junit.Assert.assertEquals(13,ClinicalMath.lrinec(150.0,25.1,10.9,134.9,141.1,10.1))
  org.junit.Assert.assertEquals(1,ClinicalMath.lrinecComponent(1,25.0))
  org.junit.Assert.assertEquals(1,ClinicalMath.lrinecComponent(2,11.0))
  org.junit.Assert.assertEquals(1,ClinicalMath.lrinecComponent(2,13.5))
 }
 @org.junit.Test fun functionalScoreLimits(){
  org.junit.Assert.assertEquals(0.0,ClinicalMath.dash(27,27,false),0.0001)
  org.junit.Assert.assertEquals(100.0,ClinicalMath.dash(10,50,true),0.0001)
  org.junit.Assert.assertEquals(80,ClinicalMath.lefs(List(20){4}))
  org.junit.Assert.assertEquals(4,ClinicalMath.rust(List(4){1}))
 }
 @org.junit.Test fun bmiAndTraction(){
  org.junit.Assert.assertEquals(24.691358,ClinicalMath.bmi(80.0,180.0),0.00001)
  listOf(18.49,18.5,25.0,30.0,35.0,40.0).forEachIndexed{i,n->org.junit.Assert.assertEquals(i,ClinicalMath.bmiCategory(n))}
  org.junit.Assert.assertEquals(7.0,ClinicalMath.tractionReference(70.0),0.00001)
  org.junit.Assert.assertEquals(2.0,ClinicalMath.tractionReference(20.0),0.00001)
 }
 @org.junit.Test fun pediatricBmiReference(){
  val r=PediatricBmi.reference(1,24)
  org.junit.Assert.assertEquals(19.27889813,r.p95,0.00000001)
  for(sex in 1..2)for(month in 24..239){
   val ref=PediatricBmi.reference(sex,month)
   org.junit.Assert.assertTrue(ref.p5<ref.p85&&ref.p85<ref.p95)
   val median=PediatricBmi.calculate(sex,month,ref.m,100.0)
   org.junit.Assert.assertEquals(50.0,median.percentile!!,0.001)
   org.junit.Assert.assertEquals(1,median.category)
   org.junit.Assert.assertEquals(4,PediatricBmi.calculate(sex,month,ref.p95*1.21,100.0).category)
  }
 }
 @org.junit.Test fun whoInfantGrowth(){
  org.junit.Assert.assertEquals(3.3464,InfantGrowth.atAge(1,0).m,0.000001)
  org.junit.Assert.assertEquals(2.441,InfantGrowth.atLength(1,45.0).m,0.000001)
  for(sex in 1..2){
   for(day in 0..730){val r=InfantGrowth.atAge(sex,day);org.junit.Assert.assertEquals(0.0,InfantGrowth.z(r.m,r),0.000001)}
   for(i in 450..1100){val r=InfantGrowth.atLength(sex,i/10.0);org.junit.Assert.assertEquals(0.0,InfantGrowth.z(r.m,r),0.000001)}
  }
  val r=InfantGrowth.atLength(1,45.05)
  org.junit.Assert.assertEquals((2.441+2.4577)/2,r.m,0.000001)
 }
 @Test fun clinicalBoundaries(){
  for(e in 1..4)for(v in 1..5)for(m in 1..6)assertEquals(e+v+m,ClinicalMath.gcs(e,v,m))
  assertNull(ClinicalMath.gcs(0,5,6));assertNull(ClinicalMath.gcs(4,5,0))
  assertEquals(0,ClinicalMath.injury(listOf(0,0,0)))
  assertEquals(75,ClinicalMath.injury(listOf(1,6,0,0,0,0)))
  assertEquals(3,ClinicalMath.mess(1,0,0.0,0,51))
  assertEquals(1,ClinicalMath.mess(1,0,0.0,0,29))
  assertEquals(2,ClinicalMath.mess(1,0,0.0,0,30))
  assertEquals(2,ClinicalMath.mess(1,0,0.0,0,50))
  assertEquals(25.0,ClinicalMath.dash(30,60,false),0.00001)
  assertEquals(25.0,ClinicalMath.dash(10,20,true),0.00001)
  assertEquals(0,ClinicalMath.lefs(List(20){0}))
  assertEquals(7,ClinicalMath.caprini(listOf(2,1,1,0)))
  assertEquals(1.5,ClinicalMath.tractionReference(15.0),0.00001)
 }
 @Test(expected=IllegalArgumentException::class) fun rejectInfiniteCreatinine(){ClinicalMath.egfr(50,false,Double.POSITIVE_INFINITY)}
 @Test(expected=IllegalArgumentException::class) fun rejectInvalidLefs(){ClinicalMath.lefs(List(19){4})}
 @Test(expected=IllegalArgumentException::class) fun rejectInvalidTraction(){ClinicalMath.tractionReference(Double.NaN)}
 @Test(expected=IllegalArgumentException::class) fun rejectInvalidInjury(){ClinicalMath.injury(listOf(7,0,0))}
}
