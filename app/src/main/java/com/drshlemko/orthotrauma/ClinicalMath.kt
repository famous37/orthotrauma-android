package com.drshlemko.orthotrauma

import kotlin.math.pow
import kotlin.math.roundToInt
import kotlin.math.min
import kotlin.math.max
import java.time.LocalDate

internal object ClinicalMath {
 fun bmi(kg:Double,cm:Double):Double {require(kg.isFinite()&&cm.isFinite()&&kg>0&&cm>0);return kg/(cm/100).pow(2)}
 fun bmiCategory(bmi:Double):Int {require(bmi.isFinite()&&bmi>0);return when{bmi<18.5->0;bmi<25->1;bmi<30->2;bmi<35->3;bmi<40->4;else->5}}
 fun tractionReference(kg:Double):Double {require(kg.isFinite()&&kg>0);return kg*0.10}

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
 fun rust(scores:List<Int>):Int{require(scores.size==4&&scores.all{it in 1..3});return scores.sum()}
 fun caprini(counts:List<Int>):Int{require(counts.size==4&&counts.all{it in 0..40});return counts.zip(listOf(1,2,3,5)).sumOf{it.first*it.second}}
 fun followup(date:String,days:Long):LocalDate {require(days in 0..3650);return LocalDate.parse(date).plusDays(days)}
}
