package com.drshlemko.orthotrauma
import kotlin.math.*

// WHO Child Growth Standards: WHO/anthro reference tables.
// https://github.com/WorldHealthOrganization/anthro/tree/master/data-raw/growthstandards
// Weight-for-age blob e2af85d4a973ca1fe4f731c401a770287c57e1db; weight-for-length blob 3b5620579a42e380b73705359b97754d8fbefab6.
internal object InfantGrowth {
 data class Row(val l:Double,val m:Double,val s:Double)
 data class Result(val ageMedian:Double,val lengthMedian:Double,val waz:Double,val wlz:Double)
 private fun parse(s:String)=s.trim().lineSequence().associate{line->val x=line.split(",").map{it.toDouble()};(x[0].toInt() to x[1].toInt()) to Row(x[2],x[3],x[4])}
 private val age by lazy{parse(WHO_AGE).also{require(it.size==1462)}}
 private val length by lazy{parse(WHO_LENGTH).also{require(it.size==1302)}}
 internal fun atAge(sex:Int,days:Int):Row {require(sex in 1..2&&days in 0..730);return age.getValue(sex to days)}
 internal fun atLength(sex:Int,cm:Double):Row {
  require(sex in 1..2&&cm.isFinite()&&cm in 45.0..110.0)
  val x=cm*10;val a=floor(x+1e-8).toInt().coerceIn(450,1100);val b=(a+1).coerceAtMost(1100);val t=(x-a).coerceIn(0.0,1.0)
  val r=length.getValue(sex to a);val q=length.getValue(sex to b)
  return Row(r.l+(q.l-r.l)*t,r.m+(q.m-r.m)*t,r.s+(q.s-r.s)*t)
 }
 internal fun z(kg:Double,r:Row):Double {
  require(kg.isFinite()&&kg>0)
  fun at(z:Double)=if(abs(r.l)<1e-9)r.m*exp(r.s*z)else r.m*(1+r.l*r.s*z).pow(1/r.l)
  val raw=if(abs(r.l)<1e-9)ln(kg/r.m)/r.s else ((kg/r.m).pow(r.l)-1)/(r.l*r.s)
  return when{raw>3->3+(kg-at(3.0))/(at(3.0)-at(2.0));raw< -3->-3+(kg-at(-3.0))/(at(-2.0)-at(-3.0));else->raw}
 }
 fun calculate(sex:Int,days:Int,kg:Double,cm:Double):Result {val a=atAge(sex,days);val l=atLength(sex,cm);return Result(a.m,l.m,z(kg,a),z(kg,l))}
}
