package com.drshlemko.orthotrauma

import android.content.Intent
import android.net.Uri
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.*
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
 Calc("lefs","LEFS",l("Функція нижньої кінцівки · готова анкета","Lower limb function · completed questionnaire"),(1..20).map{num("Балл відповіді $it (0–4)","Response $it (0–4)",0.0,4.0,true)},"Σ 20 responses (0–4) = 0–80",l("Введіть відповіді з оригінальної анкети. Вищий бал = краща функція. У первинному дослідженні MDC та MCID 9 балів; залежить від популяції. Без відсутніх відповідей.","Enter scores from original questionnaire. Higher = better function. Original study MDC and MCID 9 points; population dependent. No missing responses."),listOf(source("Binkley et al., 1999","https://pubmed.ncbi.nlm.nih.gov/10201543/"))){v,_->ClinicalMath.lefs(v.map{it.toInt()}).toString()+" / 80"},
 Calc("rust","RUST",l("Рентгенологічна консолідація великогомілкової кістки","Radiographic Union Score for Tibial fractures"),listOf(l("Медіальна (AP)","Medial (AP)"),l("Латеральна (AP)","Lateral (AP)"),l("Передня (LAT)","Anterior (LAT)"),l("Задня (LAT)","Posterior (LAT)")).map{Field(it,listOf(ch(1,"Лінія перелому, мозолі немає","Fracture line, no callus"),ch(2,"Мозоль, лінія перелому видима","Callus, fracture line visible"),ch(3,"Містковий мозоль, лінія відсутня","Bridging callus, no fracture line")))},"Σ four cortices, 1–3 each = 4–12",l("Вищий бал означає більше рентгенологічних ознак зрощення. Початково валідовано для діафізарних переломів великогомілкової кістки після інтрамедулярної фіксації. Не самостійний дозвіл на навантаження.","Higher score indicates more radiographic healing. Originally validated for tibial shaft fractures after IM fixation. Not a standalone clearance for weight bearing."),listOf(source("Whelan et al., 2010","https://pubmed.ncbi.nlm.nih.gov/19996801/"))){v,_->ClinicalMath.rust(v.map{it.toInt()}).toString()+" / 12"},
 Calc("follow","Follow-up planner",l("Дата контрольного огляду","Follow-up date"),listOf(Field(l("Дата травми / операції (YYYY-MM-DD)","Injury / surgery date (YYYY-MM-DD)"),date=true),num("Інтервал, днів","Interval, days",0.0,3650.0,true)),"LocalDate + clinician-selected days",l("Це календарна арифметика, не клінічна шкала. Інтервал обирає лікар відповідно до конкретного перелому, фіксації та стану рани. Не генерує автоматичних рекомендацій.","Calendar arithmetic, not a clinical score. Clinician chooses interval for fracture, fixation and wound status. No automatic clinical schedule."),listOf(source("AO Surgery Reference — procedure-specific aftercare","https://surgeryreference.aofoundation.org/"))){v,_->ClinicalMath.followup(v[0],v[1].toLong()).toString()}
)
@Composable internal fun ClinicalCalculators(lang:String,modifier:Modifier=Modifier){
 val context=LocalContext.current
 val catalog=remember{calculators}
 var selected by rememberSaveable{mutableStateOf<String?>(null)}
 val calc=catalog.firstOrNull{it.id==selected}
 fun t(uk:String,en:String)=tr(lang,uk,en)
 BackHandler(calc!=null){selected=null}
 if(calc==null){
  LazyColumn(modifier.fillMaxSize(),contentPadding=PaddingValues(18.dp),verticalArrangement=Arrangement.spacedBy(10.dp)){
   item{Text(t("Клінічні калькулятори","Clinical calculators"),style=MaterialTheme.typography.headlineSmall);Text(t("Офлайн · доказові джерела · без збереження даних пацієнта","Offline · references · no patient data storage"),style=MaterialTheme.typography.bodySmall)}
   items(catalog,key={it.id}){c->Surface(onClick={selected=c.id},shape=RoundedCornerShape(18.dp),color=MaterialTheme.colorScheme.surfaceVariant){Row(Modifier.fillMaxWidth().padding(15.dp),verticalAlignment=Alignment.CenterVertically){Icon(Icons.Outlined.Calculate,null,tint=MaterialTheme.colorScheme.primary);Spacer(Modifier.width(12.dp));Column(Modifier.weight(1f)){Text(c.title,style=MaterialTheme.typography.titleMedium);Text(c.subtitle.get(lang),style=MaterialTheme.typography.bodySmall)};Icon(Icons.Outlined.ChevronRight,null)}}}
  }
 }else key(calc.id){
  val values=remember{mutableStateListOf<String>().apply{repeat(calc.fields.size){add("")}}}
  var showResult by remember{mutableStateOf(false)}
  val valid=calc.fields.indices.all{i->val f=calc.fields[i];val v=values[i];if(f.date)runCatching{java.time.LocalDate.parse(v)}.isSuccess else if(f.choices.isNotEmpty())f.choices.any{it.value==v}else v.replace(',','.').toDoubleOrNull()?.let{it.isFinite()&&it in f.min..f.max&&(!f.whole||v.toIntOrNull()!=null)}==true}
  LazyColumn(modifier.fillMaxSize(),contentPadding=PaddingValues(18.dp),verticalArrangement=Arrangement.spacedBy(12.dp)){
   item{TextButton(onClick={selected=null}){Text(t("‹ Усі калькулятори","‹ All calculators"))};Text(calc.title,style=MaterialTheme.typography.headlineSmall);Text(calc.subtitle.get(lang),style=MaterialTheme.typography.bodyMedium)}
   items(calc.fields.size){i->val f=calc.fields[i];if(f.choices.isEmpty()){
    OutlinedTextField(value=values[i],onValueChange={values[i]=it;showResult=false},modifier=Modifier.fillMaxWidth(),label={Text(f.label.get(lang))},singleLine=true,keyboardOptions=KeyboardOptions(keyboardType=if(f.date)KeyboardType.Text else if(f.whole)KeyboardType.Number else KeyboardType.Decimal))
   }else{
    var expanded by remember{mutableStateOf(false)}
    Column{Text(f.label.get(lang),style=MaterialTheme.typography.labelLarge);Box{OutlinedButton(onClick={expanded=true},modifier=Modifier.fillMaxWidth()){Text(f.choices.firstOrNull{it.value==values[i]}?.name?.get(lang)?:t("Оберіть","Select"),Modifier.weight(1f));Icon(Icons.Outlined.ArrowDropDown,null)};DropdownMenu(expanded=expanded,onDismissRequest={expanded=false}){f.choices.forEach{c->DropdownMenuItem(text={Text(c.name.get(lang))},onClick={values[i]=c.value;expanded=false;showResult=false})}}}}
   }}
   item{Row(horizontalArrangement=Arrangement.spacedBy(10.dp)){Button(onClick={showResult=true},enabled=valid,modifier=Modifier.weight(1f)){Text(t("Розрахувати","Calculate"))};OutlinedButton(onClick={values.indices.forEach{values[it]=""};showResult=false}){Text(t("Скинути","Reset"))}}}
   if(showResult&&valid)item{val result=runCatching{calc.result(values.toList(),lang)}.getOrElse{t("Перевірте вхідні дані","Check input values")};Surface(shape=RoundedCornerShape(16.dp),color=MaterialTheme.colorScheme.primaryContainer){Column(Modifier.fillMaxWidth().padding(16.dp)){Text(t("Результат","Result"),style=MaterialTheme.typography.labelLarge);Text(result,style=MaterialTheme.typography.headlineSmall)}}}
   item{Text(t("Формула / метод","Formula / method"),style=MaterialTheme.typography.titleMedium);Text(calc.formula,style=MaterialTheme.typography.bodyMedium)}
   item{Text(t("Інтерпретація та обмеження","Interpretation and limitations"),style=MaterialTheme.typography.titleMedium);Text(calc.note.get(lang),style=MaterialTheme.typography.bodyMedium)}
   item{Text(t("Першоджерела","References"),style=MaterialTheme.typography.titleMedium);calc.sources.forEach{(label,url)->TextButton(onClick={runCatching{context.startActivity(Intent(Intent.ACTION_VIEW,Uri.parse(url)))}}){Text(label)}}}
  }
 }
}
