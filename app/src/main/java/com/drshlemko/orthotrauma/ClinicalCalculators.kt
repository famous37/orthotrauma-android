package com.drshlemko.orthotrauma

import android.content.Intent
import android.net.Uri
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.selection.selectable
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import java.util.Locale

private data class L(val uk:String,val en:String){fun get(lang:String)=if(lang=="uk")uk else en}
private fun l(uk:String,en:String)=L(uk,en)
private data class Choice(val value:String,val name:L)
private fun ch(n:Int,uk:String,en:String)=Choice(n.toString(),l("$n · $uk","$n · $en"))
private data class Field(val label:L,val choices:List<Choice> = emptyList(),val min:Double=0.0,val max:Double=10000.0,val whole:Boolean=false,val date:Boolean=false)
private fun num(uk:String,en:String,min:Double=0.0,max:Double=10000.0,whole:Boolean=false)=Field(l(uk,en),min=min,max=max,whole=whole)
private fun pick(uk:String,en:String,vararg choices:Choice)=Field(l(uk,en),choices.toList())
private fun fmt(n:Double)=String.format(Locale.ROOT,"%.1f",n)
private data class Calc(val id:String,val title:String,val subtitle:L,val fields:List<Field>,val formula:String,val note:L,val sources:List<Pair<String,String>>,val result:(List<String>,String)->String)
private fun p(v:List<String>,i:Int)=v[i].toInt()
private fun d(v:List<String>,i:Int)=v[i].replace(',','.').toDouble()
private fun tr(lang:String,uk:String,en:String)=if(lang=="uk")uk else en
private fun source(name:String,url:String)=name to url
private val sex=pick("Стать для формули","Sex for equation",Choice("0",l("Чоловіча","Male")),Choice("1",l("Жіноча","Female")))
private val age=num("Вік, років","Age, years",18.0,120.0,true)
private val scr=num("Креатинін, мг/дл","Creatinine, mg/dL",0.1,30.0)
private val renalNote=l("Для дорослих зі стабільним креатиніном. Не для ГУН, вагітності чи діалізу; крайні розміри тіла, ампутації та м'язова маса знижують точність. Для дозування використовуйте метод, зазначений у протоколі препарату.","Adults with stable creatinine only. Not for AKI, pregnancy or dialysis; extreme body size, amputation and muscle mass affect accuracy. Use the renal estimate specified by the drug protocol.")
private val aisNote=l("Вводьте вже встановлені коди тяжкості AIS (однієї редакції); 0 — відсутність травми, а не невідомий код. AIS 6 → 75. Більше балів означає тяжчу анатомічну травму; не самостійний критерій лікування.","Enter established AIS severities from one edition; 0 means no injury, not unknown. AIS 6 → 75. Higher values indicate greater anatomical injury severity; not a standalone treatment criterion.")
private val calculators:List<Calc> get() = listOf(
 Calc("gcs","GCS",l("Шкала коми Глазго","Glasgow Coma Scale"),listOf(
  pick("Відкривання очей","Eye opening",ch(4,"Спонтанне","Spontaneous"),ch(3,"На звук","To sound"),ch(2,"На тиск","To pressure"),ch(1,"Відсутнє","None"),ch(0,"Не оцінюється (NT)","Not testable (NT)")),
  pick("Вербальна відповідь","Verbal response",ch(5,"Орієнтована","Oriented"),ch(4,"Сплутана","Confused"),ch(3,"Окремі слова","Words"),ch(2,"Звуки","Sounds"),ch(1,"Відсутня","None"),ch(0,"Не оцінюється (NT)","Not testable (NT)")),
  pick("Моторна відповідь","Motor response",ch(6,"Виконує команди","Obeys commands"),ch(5,"Локалізує подразник","Localises"),ch(4,"Нормальне згинання","Normal flexion"),ch(3,"Патологічне згинання","Abnormal flexion"),ch(2,"Розгинання","Extension"),ch(1,"Відсутня","None"),ch(0,"Не оцінюється (NT)","Not testable (NT)"))
 ),"E + V + M (3–15)",l("За ЧМТ: 13–15 легка, 9–12 середня, 3–8 тяжка; оцінюйте після стабілізації. При NT сума невалідна. Інтубація, седація, параліч та інші перешкоди впливають на оцінку.","In TBI: 13–15 mild, 9–12 moderate, 3–8 severe; assess after stabilization. No total with NT. Intubation, sedation, paralysis and other confounders affect assessment."),listOf(source("Official GCS assessment","https://www.glasgowcomascale.org/"))){v,lang->
  val parts=listOf("E","V","M").zip(v).joinToString(" "){it.first+if(it.second=="0")"NT" else it.second};val score=ClinicalMath.gcs(p(v,0),p(v,1),p(v,2));parts+"\n"+(score?.let{"$it / 15"}?:tr(lang,"Сума не визначається","Total not testable"))
 },
 Calc("iss","ISS",l("Тяжкість травми за ділянками","Injury Severity Score"),listOf(l("Голова / шия","Head / neck"),l("Обличчя","Face"),l("Грудна клітка","Chest"),l("Живіт / тазові органи","Abdomen / pelvic contents"),l("Кінцівки / тазовий пояс","Extremities / pelvic girdle"),l("Зовнішні ушкодження","External")).map{Field(it,min=0.0,max=6.0,whole=true)},"a² + b² + c²; highest AIS in 3 distinct regions",aisNote,listOf(source("Baker et al., 1974","https://pubmed.ncbi.nlm.nih.gov/4814394/"))){v,_->"ISS = "+ClinicalMath.injury(v.map{it.toInt()})+" / 75"},
 Calc("niss","NISS",l("Три найтяжчі травми","New Injury Severity Score"),(1..3).map{num("AIS травми "+it,"Injury AIS "+it,0.0,6.0,true)},"a² + b² + c²; 3 highest injury AIS, regardless of region",aisNote,listOf(source("Osler et al., 1997","https://pubmed.ncbi.nlm.nih.gov/9420106/"))){v,_->"NISS = "+ClinicalMath.injury(v.map{it.toInt()})+" / 75"},
 Calc("mess","MESS",l("Тяжке ушкодження кінцівки","Mangled Extremity Severity Score"),listOf(
  pick("Кістки / м'які тканини","Skeletal / soft tissue injury",ch(1,"Низька енергія","Low energy"),ch(2,"Середня енергія","Medium energy"),ch(3,"Висока енергія","High energy"),ch(4,"Дуже висока енергія, масивна контамінація","Very high energy, gross contamination")),
  pick("Ішемія кінцівки","Limb ischemia",ch(0,"Немає","None"),ch(1,"Пульс знижений/відсутній, перфузія збережена","Reduced/absent pulse, perfusion maintained"),ch(2,"Немає пульсу, парестезія, повільне капілярне наповнення","Pulseless, paresthesia, slow capillary refill"),ch(3,"Холодна, паралізована, нечутлива","Cold, paralyzed, insensate")),
  num("Тривалість ішемії, год","Ischemia duration, hours",0.0,168.0),
  pick("Шок","Shock",ch(0,"Стабільний САТ >90","Stable SBP >90"),ch(1,"Транзиторна гіпотензія","Transient hypotension"),ch(2,"Стійка гіпотензія","Persistent hypotension")),age
 ),"Tissue + ischemia × (2 if >6 h) + shock + age points (<30:0; 30–50:1; >50:2)",l("Історично ≥7 асоціювали з ампутацією; сучасна прогностична точність обмежена. Не приймайте рішення про ампутацію за балом; невідкладна оцінка перфузії, реваскуляризації та реконструкції.","Historically ≥7 was associated with amputation; modern predictive accuracy is limited. Never decide amputation from the score alone; urgent assessment of perfusion, revascularization and reconstruction."),listOf(source("Johansen et al., 1990","https://pubmed.ncbi.nlm.nih.gov/2342140/"))){v,_->"MESS = "+ClinicalMath.mess(p(v,0),p(v,1),d(v,2),p(v,3),p(v,4))},
 Calc("caprini","Caprini 2013",l("Ризик ВТЕ · підрахунок балів","VTE risk · worksheet scoring"),listOf(1,2,3,5).map{num("Кількість підтверджених факторів по $it б.","Number of confirmed $it-point factors",0.0,40.0,true)},"1n₁ + 2n₂ + 3n₃ + 5n₅",l("Спочатку заповніть офіційну форму Caprini 2013 за посиланням. Це підрахунок груп, а не повний опитувальник. Загальні категорії: 0 дуже низький, 1–2 низький, 3–4 помірний, ≥5 високий; пороги залежать від популяції. В ортопедії враховуйте тип операції та ризик кровотечі, не призначайте профілактику лише за балом.","Complete the official 2013 form first. This totals groups, not a full questionnaire. General categories: 0 very low, 1–2 low, 3–4 moderate, ≥5 high; thresholds vary by population. Orthopaedic procedure and bleeding risk govern prophylaxis, not this score alone."),listOf(source("Cronin et al., 2019 (2013 RAM)","https://doi.org/10.1177/1076029619838052"))){v,_->"Caprini = "+ClinicalMath.caprini(v.map{it.toInt()})},
 Calc("lrinec","LRINEC",l("Некротизуюча інфекція м'яких тканин","Necrotizing soft tissue infection"),listOf(num("СРБ, мг/л","CRP, mg/L"),num("Лейкоцити, ×10⁹/л","WBC, ×10⁹/L",0.0,500.0),num("Гемоглобін, г/дл","Hemoglobin, g/dL",0.1,30.0),num("Натрій, ммоль/л","Sodium, mmol/L",50.0,250.0),num("Креатинін, мкмоль/л","Creatinine, µmol/L",1.0,5000.0),num("Глюкоза, ммоль/л","Glucose, mmol/L",0.1,150.0)),"CRP ≥150:4; WBC 15–25:1, >25:2; Hb 11–13.5:1, <11:2; Na <135:2; Cr >141:2; glucose >10:1.",l("≥6 підвищує підозру; ≥8 вища специфічність. Низький бал НЕ виключає некротизуючу інфекцію. За клінічної підозри термінова хірургічна оцінка без очікування бала.","≥6 increases suspicion; ≥8 has higher specificity. A low score does NOT exclude NSTI. Urgent surgical assessment if suspected; do not wait for this score."),listOf(source("Wong et al., 2004","https://doi.org/10.1097/01.CCM.0000129486.35458.7D"),source("Fernando et al., 2019","https://pubmed.ncbi.nlm.nih.gov/29672405/"))){v,_->"LRINEC = "+ClinicalMath.lrinec(d(v,0),d(v,1),d(v,2),d(v,3),d(v,4),d(v,5))+" / 13"},
 Calc("egfr","eGFR",l("CKD-EPI 2021, креатинін","CKD-EPI 2021 creatinine"),listOf(age,sex,scr),"142 × min(Scr/k,1)^α × max(Scr/k,1)^−1.200 × 0.9938^age × (1.012 if female); k=0.7/0.9, α=−0.241/−0.302 (F/M).",renalNote,listOf(source("Inker et al., 2021","https://pubmed.ncbi.nlm.nih.gov/34554658/"),source("NIDDK equations","https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations/adults"))){v,lang->val n=ClinicalMath.egfr(p(v,0),p(v,1)==1,d(v,2));val g=when{n>=90->"G1";n>=60->"G2";n>=45->"G3a";n>=30->"G3b";n>=15->"G4";else->"G5"};fmt(n)+" mL/min/1.73 m² · "+g+"\n"+tr(lang,"Категорія G; не встановлює ХХН без оцінки хронічності та маркерів ураження.","G category; does not establish CKD without chronicity and kidney damage assessment.")},
 Calc("crcl","CrCl",l("Cockcroft–Gault","Cockcroft–Gault"),listOf(age,sex,scr,num("Обрана для формули маса, кг","Clinician-selected dosing weight, kg",10.0,400.0)),"(140 − age) × weight / (72 × Scr) × (0.85 if female)",l("Маса тіла для формули визначається клініцистом відповідно до протоколу (фактична, ідеальна або скоригована). "+renalNote.uk,"Clinician selects weight according to protocol (actual, ideal or adjusted). "+renalNote.en),listOf(source("Cockcroft & Gault, 1976","https://pubmed.ncbi.nlm.nih.gov/1244564/"))){v,_->fmt(ClinicalMath.crcl(p(v,0),p(v,1)==1,d(v,2),d(v,3)))+" mL/min"},
 Calc("abx","Cefazolin",l("Антибіотики · дорослі без діалізу","Antibiotic dosing · adult non-dialysis"),listOf(num("CrCl, мл/хв","CrCl, mL/min",0.0,250.0),pick("Показання за UCSF","UCSF indication",Choice("0",l("Неускладнена грампозитивна інфекція","Uncomplicated gram-positive infection")),Choice("1",l("Грамнегативна або ускладнена грампозитивна інфекція (чутливий збудник)","Gram-negative or complicated gram-positive infection (susceptible organism)"))),pick("Перевірка застосовності","Eligibility check",Choice("1",l("Дорослий, стабільна функція нирок, без діалізу; алергії та показання перевірено","Adult, stable renal function, no dialysis; allergy and indication reviewed")),Choice("0",l("Не відповідає / невідомо","Not eligible / unknown")))),"UCSF adult non-dialysis renal dosing table (CrCl >30; 10–29; <10 mL/min).",l("Лише довідкова схема лікування цефазоліном, не вибір антибіотика чи тривалості. Не для профілактики операції, ГУН або діалізу. Не застосовувати за гіперчутливості до цефазоліну; перевірити тяжкі β-лактамні реакції, посіви, джерело інфекції, масу тіла, місцеві протоколи. Глибокі MSSA-інфекції можуть потребувати інших доз. Тривалість залежить від діагнозу і контролю джерела.","Cefazolin treatment reference only; does not select drug or duration. Not surgical prophylaxis, AKI or dialysis. Avoid in cefazolin hypersensitivity; review severe beta-lactam reactions, cultures, source, weight and local protocols. Deep MSSA infection may require other doses. Duration depends on diagnosis and source control."),listOf(source("UCSF IDMP — Cefazolin","https://idmp.ucsf.edu/content/cefazolin"))){v,lang->
  val cr=d(v,0);val complicated=p(v,1)==1
  if(p(v,2)!=1||cr>=30&&cr<=30)tr(lang,"Схему не визначено: перевірте протокол та застосовність (межа 30 у таблиці не визначена).","No regimen: verify protocol and eligibility (30 boundary not defined in source table).")
  else if(cr>30)(if(complicated)"2 g" else "1 g")+" IV q8h"
  else if(cr>=10&&cr<=29)(if(complicated)"2 g" else "1 g")+" IV q12h"
  else if(cr<10)"1 g IV q24h"
  else tr(lang,"Уточніть граничне значення за протоколом.","Confirm boundary with protocol.")
 },
 *listOf(false,true).map{quick->val name=if(quick)"QuickDASH" else "DASH";val max=if(quick)11 else 30;val min=if(quick)10 else 27
  Calc(name,name,l("Функція верхньої кінцівки · готова анкета","Upper limb function · completed questionnaire"),listOf(num("Кількість відповідей","Answered items",min.toDouble(),max.toDouble(),true),num("Сума балів відповідей (1–5)","Sum of response scores (1–5)",min.toDouble(),(5*max).toDouble(),true)),"[(sum / n) − 1] × 25; n ≥ $min",l("Використовуйте офіційну анкету IWH. 0 — найкраща функція, 100 — найбільші обмеження. Не включайте додаткові модулі роботи/спорту. Тексти анкет не відтворюються.","Use the official IWH questionnaire. 0 = best function, 100 = greatest disability. Do not mix optional work/sport modules. Questionnaire wording is not reproduced."),listOf(source("IWH official scoring instructions","https://dash.iwh.on.ca/scoring-instructions"),source("IWH official questionnaires","https://dash.iwh.on.ca/download"))){v,_->fmt(ClinicalMath.dash(p(v,0),p(v,1),quick))+" / 100"}
 }.toTypedArray(),
 Calc("lefs","LEFS",l("Функція нижньої кінцівки · готова анкета","Lower limb function · completed questionnaire"),(1..20).map{num("Бал відповіді $it (0–4)","Response $it (0–4)",0.0,4.0,true)},"Σ 20 responses (0–4) = 0–80",l("Введіть відповіді з оригінальної анкети. Вищий бал = краща функція. У первинному дослідженні MDC та MCID 9 балів; залежить від популяції. Без відсутніх відповідей.","Enter scores from original questionnaire. Higher = better function. Original study MDC and MCID 9 points; population dependent. No missing responses."),listOf(source("Binkley et al., 1999","https://pubmed.ncbi.nlm.nih.gov/10201543/"))){v,_->ClinicalMath.lefs(v.map{it.toInt()}).toString()+" / 80"},
 Calc("rust","RUST",l("Рентгенологічна консолідація великогомілкової кістки","Radiographic Union Score for Tibial fractures"),listOf(l("Медіальна (AP)","Medial (AP)"),l("Латеральна (AP)","Lateral (AP)"),l("Передня (LAT)","Anterior (LAT)"),l("Задня (LAT)","Posterior (LAT)")).map{Field(it,listOf(ch(1,"Лінія перелому, мозолі немає","Fracture line, no callus"),ch(2,"Мозоль, лінія перелому видима","Callus, fracture line visible"),ch(3,"Містковий мозоль, лінія відсутня","Bridging callus, no fracture line")))},"Σ four cortices, 1–3 each = 4–12",l("Вищий бал означає більше рентгенологічних ознак зрощення. Початково валідовано для діафізарних переломів великогомілкової кістки після інтрамедулярної фіксації. Не самостійний дозвіл на навантаження.","Higher score indicates more radiographic healing. Originally validated for tibial shaft fractures after IM fixation. Not a standalone clearance for weight bearing."),listOf(source("Whelan et al., 2010","https://pubmed.ncbi.nlm.nih.gov/19996801/"))){v,_->ClinicalMath.rust(v.map{it.toInt()}).toString()+" / 12"},
 Calc("follow","Follow-up planner",l("Дата контрольного огляду","Follow-up date"),listOf(Field(l("Дата травми / операції (YYYY-MM-DD)","Injury / surgery date (YYYY-MM-DD)"),date=true),num("Інтервал, днів","Interval, days",0.0,3650.0,true)),"LocalDate + clinician-selected days",l("Це календарна арифметика, не клінічна шкала. Інтервал обирає лікар відповідно до конкретного перелому, фіксації та стану рани. Не генерує автоматичних рекомендацій.","Calendar arithmetic, not a clinical score. Clinician chooses interval for fracture, fixation and wound status. No automatic clinical schedule."),listOf(source("AO Surgery Reference — procedure-specific aftercare","https://surgeryreference.aofoundation.org/"))){v,_->ClinicalMath.followup(v[0],v[1].toLong()).toString()}
)
private data class Group(val name:L,val ids:List<String>)
private val groups=listOf(
 Group(l("Травма та зрощення","Trauma & healing"),listOf("gcs","iss","niss","mess","rust")),
 Group(l("Інфекція","Infection"),listOf("lrinec","abx")),
 Group(l("Ниркова функція","Renal function"),listOf("renal")),
 Group(l("Функціональні шкали","Functional scores"),listOf("DASH","QuickDASH","lefs")),
 Group(l("Ризик та спостереження","Risk & follow-up"),listOf("caprini","follow"))
)
private fun catalogForUi():List<Calc>{
 val all=calculators
 val e=all.first{it.id=="egfr"};val c=all.first{it.id=="crcl"}
 val renal=Calc("renal","eGFR / CrCl",l("CKD-EPI 2021 · Cockcroft–Gault","CKD-EPI 2021 · Cockcroft–Gault"),c.fields,e.formula+"\n\n"+c.formula,c.note,(e.sources+c.sources).distinct()){v,lang->
  val result=e.result(v.take(3),lang)
  result+"\n\nCrCl: "+if(v[3].isBlank())tr(lang,"Вкажіть обрану масу для розрахунку","Enter selected weight to calculate")else c.result(v,lang)
 }
 return all.filterNot{it.id=="egfr"||it.id=="crcl"}+renal
}
private fun fieldValid(calc:Calc,i:Int,v:String):Boolean{
 val f=calc.fields[i]
 if(calc.id=="renal"&&i==3&&v.isBlank())return true
 return when{
  f.date->runCatching{java.time.LocalDate.parse(v)}.isSuccess
  f.choices.isNotEmpty()->f.choices.any{it.value==v}
  else->v.replace(',','.').toDoubleOrNull()?.let{it.isFinite()&&it in f.min..f.max&&(!f.whole||v.toIntOrNull()!=null)}==true
 }
}
private fun groupIcon(id:String)=when(id){
 "gcs","iss","niss","mess","rust"->Icons.Outlined.MedicalServices
 "lrinec","abx"->Icons.Outlined.Science
 "renal"->Icons.Outlined.WaterDrop
 "DASH","QuickDASH","lefs"->Icons.Outlined.AccessibilityNew
 "follow"->Icons.Outlined.CalendarToday
 else->Icons.Outlined.FavoriteBorder
}

@OptIn(ExperimentalLayoutApi::class)
@Composable internal fun ClinicalCalculators(lang:String,modifier:Modifier=Modifier,insets:PaddingValues=PaddingValues(0.dp)){
 val context=LocalContext.current
 val catalog=remember{catalogForUi()}
 val colors=MaterialTheme.colorScheme
 var selected by rememberSaveable{mutableStateOf<String?>(null)}
 var query by rememberSaveable{mutableStateOf("")}
 val calc=catalog.firstOrNull{it.id==selected}
 fun t(uk:String,en:String)=tr(lang,uk,en)
 BackHandler(calc!=null){selected=null}
 if(calc==null){
  LazyColumn(modifier.fillMaxSize(),contentPadding=PaddingValues(start=20.dp,end=20.dp,top=insets.calculateTopPadding()+12.dp,bottom=insets.calculateBottomPadding()+12.dp),verticalArrangement=Arrangement.spacedBy(2.dp)){
   item{Text(t("Клінічні калькулятори","Clinical calculators"),style=MaterialTheme.typography.headlineSmall,color=colors.onSurface);Text(t("Офлайн · клінічні шкали","Offline · clinical scores"),style=MaterialTheme.typography.bodySmall,color=colors.onSurfaceVariant)}
   item{Spacer(Modifier.height(10.dp));OutlinedTextField(query,{query=it},Modifier.fillMaxWidth(),singleLine=true,shape=RoundedCornerShape(14.dp),leadingIcon={Icon(Icons.Outlined.Search,null)},placeholder={Text(t("Знайти шкалу","Find a score"))},trailingIcon={if(query.isNotEmpty())IconButton(onClick={query=""}){Icon(Icons.Outlined.Close,t("Очистити","Clear"))}})}
   groups.forEach{group->
    val matches=group.ids.mapNotNull{id->catalog.firstOrNull{it.id==id}}.filter{query.isBlank()||(it.title+" "+it.subtitle.uk+" "+it.subtitle.en).contains(query.trim(),ignoreCase=true)}
    if(matches.isNotEmpty()){
     item{Spacer(Modifier.height(15.dp));Text(group.name.get(lang),style=MaterialTheme.typography.labelLarge,color=colors.primary)}
     items(matches,key={it.id}){c->
      Surface(onClick={selected=c.id},shape=RoundedCornerShape(12.dp),color=Color.Transparent,contentColor=colors.onSurface){
       Row(Modifier.fillMaxWidth().heightIn(min=60.dp).padding(horizontal=7.dp,vertical=10.dp),verticalAlignment=Alignment.CenterVertically){
        Icon(groupIcon(c.id),null,tint=colors.primary,modifier=Modifier.size(23.dp));Spacer(Modifier.width(15.dp))
        Column(Modifier.weight(1f)){Text(c.title,style=MaterialTheme.typography.titleMedium);Text(c.subtitle.get(lang),style=MaterialTheme.typography.bodySmall,color=colors.onSurfaceVariant)}
        Icon(Icons.Outlined.ChevronRight,null,tint=colors.onSurfaceVariant,modifier=Modifier.size(19.dp))
       }
      }
      HorizontalDivider(color=colors.outline.copy(alpha=.15f),modifier=Modifier.padding(start=45.dp))
     }
    }
   }
   if(catalog.none{(it.title+" "+it.subtitle.uk+" "+it.subtitle.en).contains(query.trim(),true)})item{Text(t("Нічого не знайдено","No matches"),color=colors.onSurfaceVariant)}
  }
 }else key(calc.id){
  val values=remember{mutableStateListOf<String>().apply{repeat(calc.fields.size){add("")}}}
  var details by remember{mutableStateOf(false)}
  var cefConfirmed by remember{mutableStateOf(false)}
  val answered=calc.fields.indices.count{i->fieldValid(calc,i,values[i])}
  val valid=answered==calc.fields.size
  val result=if(valid&&(calc.id!="abx"||cefConfirmed))runCatching{calc.result(values.toList(),lang)}.getOrElse{t("Перевірте введені значення","Check input values")}else null
  Column(modifier.fillMaxSize().padding(top=insets.calculateTopPadding(),bottom=insets.calculateBottomPadding()).imePadding()){
   Row(Modifier.fillMaxWidth().padding(horizontal=10.dp),verticalAlignment=Alignment.CenterVertically){
    IconButton(onClick={selected=null}){Icon(Icons.Outlined.ArrowBack,t("Назад","Back"))}
    Column(Modifier.weight(1f)){Text(calc.title,style=MaterialTheme.typography.titleLarge,color=colors.onSurface);Text(calc.subtitle.get(lang),style=MaterialTheme.typography.bodySmall,color=colors.onSurfaceVariant)}
    IconButton(onClick={values.indices.forEach{values[it]=""};cefConfirmed=false}){Icon(Icons.Outlined.Refresh,t("Скинути","Reset"))}
   }
   LinearProgressIndicator(progress={answered.toFloat()/calc.fields.size},modifier=Modifier.fillMaxWidth().height(2.dp))
   LazyColumn(Modifier.weight(1f).fillMaxWidth(),contentPadding=PaddingValues(horizontal=18.dp,vertical=14.dp),verticalArrangement=Arrangement.spacedBy(15.dp)){
    if(calc.id=="abx")item{Text(t("Довідкова схема лише для зазначених показань. Перевірте чинний протокол UCSF перед призначенням.","Reference regimen for listed indications only. Check current UCSF protocol before prescribing."),color=colors.onSurfaceVariant,style=MaterialTheme.typography.bodyMedium)}
    items(calc.fields.size){i->
     val f=calc.fields[i]
     val set:(String)->Unit={v->values[i]=v;cefConfirmed=false}
     Column(verticalArrangement=Arrangement.spacedBy(6.dp)){
      Text(f.label.get(lang),style=MaterialTheme.typography.titleMedium,color=colors.onSurface)
      if(f.date){
       OutlinedButton(onClick={
        val date=runCatching{java.time.LocalDate.parse(values[i])}.getOrDefault(java.time.LocalDate.now())
        android.app.DatePickerDialog(context,{_,y,m,d->set(java.time.LocalDate.of(y,m+1,d).toString())},date.year,date.monthValue-1,date.dayOfMonth).show()
       },modifier=Modifier.fillMaxWidth(),shape=RoundedCornerShape(12.dp)){Icon(Icons.Outlined.CalendarToday,null);Spacer(Modifier.width(10.dp));Text(values[i].ifBlank{t("Оберіть дату","Choose date")})}
      }else if(calc.id=="follow"&&i==1){
       FlowRow(horizontalArrangement=Arrangement.spacedBy(8.dp)){listOf(14 to t("2 тижні","2 weeks"),42 to t("6 тижнів","6 weeks"),90 to t("90 днів","90 days"),180 to t("180 днів","180 days")).forEach{(n,label)->FilterChip(selected=values[i]==n.toString(),onClick={set(n.toString())},label={Text(label)})}}
       NumberEntry(f,values[i],lang,set,false)
      }else if(calc.id in setOf("iss","niss","lefs")){
       FlowRow(horizontalArrangement=Arrangement.spacedBy(5.dp)){(f.min.toInt()..f.max.toInt()).forEach{n->FilterChip(selected=values[i]==n.toString(),onClick={set(n.toString())},label={Text(n.toString())})}}
      }else if(f.choices.isNotEmpty()){
       if(calc.id=="renal"&&i==1){
        FlowRow(horizontalArrangement=Arrangement.spacedBy(8.dp)){f.choices.forEach{c->FilterChip(selected=values[i]==c.value,onClick={set(c.value)},label={Text(c.name.get(lang))})}}
       }else f.choices.forEach{c->
        val active=values[i]==c.value
        Surface(shape=RoundedCornerShape(12.dp),color=if(active)colors.primaryContainer else Color.Transparent,contentColor=if(active)colors.onPrimaryContainer else colors.onSurface,border=BorderStroke(1.dp,if(active)colors.primary else colors.outline.copy(alpha=.38f))){
         Row(Modifier.fillMaxWidth().selectable(selected=active,onClick={set(c.value)},role=Role.RadioButton).heightIn(min=48.dp).padding(horizontal=10.dp,vertical=8.dp),verticalAlignment=Alignment.CenterVertically){
          RadioButton(selected=active,onClick=null);Spacer(Modifier.width(8.dp));Text(c.name.get(lang),Modifier.weight(1f),style=MaterialTheme.typography.bodyMedium)
         }
        }
       }
      }else NumberEntry(f,values[i],lang,set,calc.id=="renal"&&i==3)
     }
    }
    if(calc.id=="abx"&&valid)item{Row(verticalAlignment=Alignment.CenterVertically){Checkbox(checked=cefConfirmed,onCheckedChange={cefConfirmed=it});Text(t("Підтверджую перевірку показань та протоколу","I have checked indication and protocol"),style=MaterialTheme.typography.bodyMedium)}}
    item{Text(t("Інтерпретація та обмеження","Interpretation and limitations"),style=MaterialTheme.typography.titleMedium,color=colors.primary);Text(calc.note.get(lang),style=MaterialTheme.typography.bodyMedium,color=colors.onSurface)}
    item{TextButton(onClick={details=!details}){Text(t("Формула та першоджерела","Formula and references"));Spacer(Modifier.width(8.dp));Icon(if(details)Icons.Outlined.ExpandLess else Icons.Outlined.ExpandMore,null)}}
    if(details)item{Text(calc.formula,style=MaterialTheme.typography.bodyMedium);calc.sources.forEach{(label,url)->TextButton(onClick={runCatching{context.startActivity(Intent(Intent.ACTION_VIEW,Uri.parse(url)))}}){Text(label)}}}
   }
   Surface(color=colors.surfaceVariant,contentColor=colors.onSurface,tonalElevation=0.dp,shape=RoundedCornerShape(topStart=18.dp,topEnd=18.dp)){
    Column(Modifier.fillMaxWidth().padding(horizontal=18.dp,vertical=12.dp)){
     Text(t("Результат","Result"),style=MaterialTheme.typography.labelLarge,color=colors.onSurfaceVariant)
     if(result!=null)Text(result,style=MaterialTheme.typography.titleLarge,color=colors.onSurface,fontWeight=FontWeight.Medium)
     else Text(if(valid)t("Підтвердіть застосовність","Confirm eligibility")else t("Заповніть необхідні поля","Complete required fields"),style=MaterialTheme.typography.bodyMedium)
    }
   }
  }
 }
}

@Composable private fun NumberEntry(f:Field,value:String,lang:String,onChange:(String)->Unit,optional:Boolean){
 val parsed=value.replace(',','.').toDoubleOrNull()
 val invalid=value.isNotBlank()&&(parsed==null||!parsed.isFinite()||parsed !in f.min..f.max||(f.whole&&value.toIntOrNull()==null))
 OutlinedTextField(value=value,onValueChange=onChange,modifier=Modifier.fillMaxWidth(),singleLine=true,shape=RoundedCornerShape(12.dp),isError=invalid,placeholder={Text(if(optional)tr(lang,"Необов’язково","Optional")else tr(lang,"Введіть значення","Enter value"))},supportingText={if(invalid)Text(tr(lang,"Допустимий діапазон: ","Allowed range: ")+f.min.toString()+"–"+f.max.toString())},keyboardOptions=KeyboardOptions(keyboardType=if(f.whole)KeyboardType.Number else KeyboardType.Decimal,imeAction=ImeAction.Next))
}
