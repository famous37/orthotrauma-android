package com.drshlemko.orthotrauma

import kotlin.math.pow
import kotlin.math.min
import kotlin.math.max
import java.time.LocalDate

internal object ClinicalMath {
 fun gcs(e:Int,v:Int,m:Int):Int? {require(e in 0..4&&v in 0..5&&m in 0..6);return if(listOf(e,v,m).contains(0))null else e+v+m}
 fun injury(a:List<Int>):Int {require(a.size>=3&&a.all{it in 0..6});return if(6 in a)75 else a.sortedDescending().take(3).sumOf{it*it}}
 fun mess(tissue:Int,ischemia:Int,hours:Double,shock:Int,age:Int):Int {require(tissue in 1..4&&ischemia in 0..3&&hours>=0&&shock in 0..2&&age>=18);return tissue+ischemia*(if(hours>6)2 else 1)+shock+(if(age<30)0 else if(age<=50)1 else 2)}
 fun lrinec(crp:Double,wbc:Double,hb:Double,na:Double,cr:Double,glu:Double):Int =
  (if(crp>=150)4 else 0)+(if(wbc<15)0 else if(wbc<=25)1 else 2)+(if(hb>13.5)0 else if(hb>=11)1 else 2)+(if(na<135)2 else 0)+(if(cr>141)2 else 0)+(if(glu>10)1 else 0)
 fun egfr(age:Int,female:Boolean,scr:Double):Double {require(age>=18&&scr>0);val k=if(female)0.7 else 0.9;val a=if(female)-0.241 else -0.302;return 142*min(scr/k,1.0).pow(a)*max(scr/k,1.0).pow(-1.2)*0.9938.pow(age)*(if(female)1.012 else 1.0)}
 fun crcl(age:Int,female:Boolean,scr:Double,weight:Double):Double {require(age in 18..139&&scr>0&&weight>0);return (140-age)*weight/(72*scr)*(if(female)0.85 else 1.0)}
 fun dash(count:Int,sum:Int,quick:Boolean):Double {require(count in (if(quick)10..11 else 27..30)&&sum in count..5*count);return (sum.toDouble()/count-1)*25}
 fun lefs(scores:List<Int>):Int{require(scores.size==20&&scores.all{it in 0..4});return scores.sum()}
 fun rust(scores:List<Int>):Int{require(scores.size==4&&scores.all{it in 1..3});return scores.sum()}
 fun caprini(counts:List<Int>):Int{require(counts.size==4&&counts.all{it>=0});return counts.zip(listOf(1,2,3,5)).sumOf{it.first*it.second}}
 fun followup(date:String,days:Long):LocalDate {require(days in 0..3650);return LocalDate.parse(date).plusDays(days)}
}
