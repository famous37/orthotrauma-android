package com.drshlemko.orthotrauma

import kotlin.math.pow
import kotlin.math.roundToInt
import kotlin.math.min
import kotlin.math.max
import java.time.LocalDate

internal object ClinicalMath {
 // Numeric text comes from keyboards and pasted lab results. Native and JS
 // parsers otherwise disagree about hex, signed, suffixed or exponent input.
 private val decimal = Regex("(?:[0-9]+(?:[.,][0-9]+)?|[.,][0-9]+)")
 private val digits = Regex("[0-9]+")
 fun measurement(raw:String, whole:Boolean=false):Double? {
  if (!(if(whole) digits else decimal).matches(raw)) return null
  return raw.replace(',','.').toDoubleOrNull()?.takeIf { it.isFinite() }
 }

 // Factors convert reported measurements, without rounding for display first.
 // Use multiplication rather than division by a rounded reciprocal at cutoffs.
 class LabUnits(val base:String, val alternate:String, private val multiply:Double=1.0,
                private val divide:Double=1.0, val wholeAlternate:Boolean=false,private val wholeBase:Boolean=false) {
  fun toAlternate(baseValue:Double):Double = baseValue * multiply / divide
  fun toBase(entered:String):String {
   // 15,000 cells/µL is ambiguous in a bilingual form. Mark it invalid
   // instead of silently reading it as 15 cells/µL or as 15 ×10⁹/L.
   if(wholeAlternate && entered.isNotEmpty() && !digits.matches(entered)) return "?"
   val parsed = measurement(entered) ?: return entered
   val converted=parsed*divide/multiply
   if(wholeBase){
    if(converted!=converted.toInt().toDouble())return "?"
    return converted.toInt().toString()
   }
   return converted.toString()
  }
 }
 private val labs = mapOf(
  "flap" to mapOf(1 to LabUnits("mm","cm",divide=10.0,wholeBase=true)),
  "renal" to mapOf(2 to LabUnits("mg/dL", "µmol/L", multiply=88.4)),
  "lrinec" to mapOf(
   0 to LabUnits("mg/L", "mg/dL", divide=10.0),
   1 to LabUnits("×10⁹/L", "/µL", multiply=1000.0,wholeAlternate=true),
   2 to LabUnits("g/dL", "g/L", multiply=10.0),
   4 to LabUnits("µmol/L", "mg/dL", divide=88.4),
   5 to LabUnits("mmol/L", "mg/dL", multiply=18.0)
  )
 )
 fun labUnits(id:String, index:Int):LabUnits? = labs[id]?.get(index)

 // Work in integers to keep rounding and exact cutoffs identical on JVM and JS.
 // Ratios use ten-thousandths, except the standard two-decimal resting ABI.
 private fun ratioUnits(n:Int,d:Int,scale:Int):Int {
  require(n in 1..400 && d in 1..400)
  return (n*scale + d/2)/d
 }
 fun shockUnits(hr:Int,sbp:Int):Int {
  require(hr in 1..350)
  return ratioUnits(hr,sbp,10000)
 }
 fun abiHundredths(dp:Int,pt:Int,right:Int,left:Int):Int {
  require(listOf(dp,pt,right,left).all{it in 1..400})
  return ratioUnits(max(dp,pt),max(right,left),100)
 }
 fun apiUnits(distal:Int,upper:Int):Int = ratioUnits(distal,upper,10000)
 fun apiBelowCutoff(distal:Int,upper:Int):Boolean {
  require(distal in 1..400 && upper in 1..400)
  return 10*distal < 9*upper
 }
 fun deltaPressure(diastolic:Int,compartment:Int):Int {
  require(diastolic in 1..300 && compartment in 0..300)
  return diastolic-compartment
 }
 data class RevisedTrauma(val gcsCode:Int,val sbpCode:Int,val rrCode:Int) {
  val triage:Int get() = gcsCode+sbpCode+rrCode
  val weightedUnits:Int get() = 9368*gcsCode+7326*sbpCode+2908*rrCode
 }
 fun revisedTrauma(gcs:Int,sbp:Int,rr:Int):RevisedTrauma {
  require(gcs in 3..15 && sbp in 0..400 && rr in 0..150)
  return RevisedTrauma(
   when { gcs>=13->4; gcs>=9->3; gcs>=6->2; gcs>=4->1; else->0 },
   when { sbp>=90->4; sbp>=76->3; sbp>=50->2; sbp>0->1; else->0 },
   when { rr>=30->3; rr>=10->4; rr>=6->2; rr>=1->1; else->0 }
  )
 }

 fun bmi(kg:Double,cm:Double):Double {require(kg.isFinite()&&cm.isFinite()&&kg>0&&cm>0);return kg*10000.0/(cm*cm)}
 fun bmiCategory(bmi:Double):Int {require(bmi.isFinite()&&bmi>0);return when{bmi<18.5->0;bmi<25->1;bmi<30->2;bmi<35->3;bmi<40->4;else->5}}
 fun tractionReference(kg:Double):Double {require(kg.isFinite()&&kg>0);return kg/10.0}
 // Shift the entered decimal once for both display and limit checking.
 // Binary arithmetic can put 4.2 / 10 above an equal 0.42 kg limit.
 fun tractionLoadText(weight:String):String {
  require(measurement(weight)?.let { it>0 }==true)
  val entered=weight.replace(',','.')
  val kg=entered.substringBefore('.').ifEmpty { "0" }
  val whole=kg.dropLast(1).trimStart('0').ifEmpty { "0" }
  val fraction=(kg.takeLast(1)+entered.substringAfter('.',"")).trimEnd('0')
  return if(fraction.isEmpty()) whole else "$whole.$fraction"
 }

 fun gcs(e:Int,v:Int,m:Int):Int? {require(e in 0..4&&v in 0..5&&m in 0..6);return if(listOf(e,v,m).contains(0))null else e+v+m}
 fun injury(a:List<Int>):Int {require(a.size>=3&&a.all{it in 0..6});return if(6 in a)75 else a.sortedDescending().take(3).sumOf{it*it}}
 fun mess(tissue:Int,ischemia:Int,hours:Double,shock:Int,age:Int):Int {require(tissue in 1..4&&ischemia in 0..3&&hours.isFinite()&&hours>=0&&shock in 0..2&&age>=18);return tissue+ischemia*(if(hours>6)2 else 1)+shock+(if(age<30)0 else if(age<=50)1 else 2)}
 fun lrinecComponent(i:Int,x:Double):Int {require(x.isFinite()&&x>=0);return when(i){
  0->if(x>=150)4 else 0
  1->if(x<15)0 else if(x<=25)1 else 2
  2->if(x>13.5)0 else if(x>=11)1 else 2
  3->if(x<135)2 else 0
  4->if(x>141)2 else 0
  5->if(x>10)1 else 0
  else->error("Unknown LRINEC component")
 }}
 fun lrinec(crp:Double,wbc:Double,hb:Double,na:Double,cr:Double,glu:Double):Int = listOf(crp,wbc,hb,na,cr,glu).mapIndexed{index,x->lrinecComponent(index,x)}.sum()
 fun egfr(age:Int,female:Boolean,scr:Double):Double {require(age>=18&&scr.isFinite()&&scr>0);val k=if(female)0.7 else 0.9;val a=if(female)-0.241 else -0.302;return 142*min(scr/k,1.0).pow(a)*max(scr/k,1.0).pow(-1.2)*0.9938.pow(age)*(if(female)1.012 else 1.0)}
 // KDIGO 2024 tables 2 and 11. Only round for reporting, never for a downstream calculation.
 data class GfrReport(val value:Int, val category:String)
 fun reportGfr(raw:Double):GfrReport {
  require(raw.isFinite() && raw>=0)
  val n=raw.roundToInt()
  val category=when {
   n>=90 -> "G1"
   n>=60 -> "G2"
   n>=45 -> "G3a"
   n>=30 -> "G3b"
   n>=15 -> "G4"
   else -> "G5"
  }
  return GfrReport(n,category)
 }
 fun crcl(age:Int,female:Boolean,scr:Double,weight:Double):Double {require(age in 18..139&&scr.isFinite()&&scr>0&&weight.isFinite()&&weight>0);return (140-age)*weight/(72*scr)*(if(female)0.85 else 1.0)}
 fun dash(count:Int,sum:Int,quick:Boolean):Double {require(count in (if(quick)10..11 else 27..30)&&sum in count..5*count);return (sum.toDouble()/count-1)*25}
 fun lefs(scores:List<Int>):Int{require(scores.size==20&&scores.all{it in 0..4});return scores.sum()}
 fun modifiedRust(scores:List<Int>):Int {
  require(scores.size==4 && scores.all { it in 1..4 })
  return scores.sum()
 }
 fun rust(scores:List<Int>):Int{require(scores.size==4&&scores.all{it in 1..3});return scores.sum()}
 fun caprini(counts:List<Int>):Int{require(counts.size==4&&counts.all{it in 0..40});return counts.zip(listOf(1,2,3,5)).sumOf{it.first*it.second}}
 fun followup(date:String,days:Long):LocalDate {
  // The shared ISO form and web date input accept positive, four-digit years.
  val format=Regex("[0-9]{4}-[0-9]{2}-[0-9]{2}")
  require(days in 0..3650 && format.matches(date) && !date.startsWith("0000"))
  val review=LocalDate.parse(date).plusDays(days)
  require(format.matches(review.toString()))
  return review
 }
}
