package com.drshlemko.orthotrauma

import android.content.Intent
import androidx.core.net.toUri
import androidx.compose.ui.draw.clip
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.rememberLazyListState
import kotlinx.coroutines.launch
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.text.KeyboardActions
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
private fun fmt(n:Double)=String.format(Locale.ROOT,"%.2f",n).trimEnd('0').trimEnd('.')
private data class Calc(val id:String,val title:String,val subtitle:L,val fields:List<Field>,val formula:String,val note:L,val sources:List<Pair<String,String>>,val result:(List<String>,String)->String)
private fun p(v:List<String>,i:Int)=v[i].toInt()
private fun d(v:List<String>,i:Int)=v[i].replace(',','.').toDouble()
private fun tr(lang:String,uk:String,en:String)=if(lang=="uk")uk else en
private fun source(name:String,url:String)=name to url
private val sex=pick("Стать для формули","Sex for equation",Choice("0",l("Чоловіча","Male")),Choice("1",l("Жіноча","Female")))
private val age=num("Вік, років","Age, years",18.0,120.0,true)
private val scr=num("Креатинін, мг/дл","Creatinine, mg/dL",0.1,30.0)
private fun renalReport(values:List<String>)=ClinicalMath.reportGfr(
 ClinicalMath.egfr(p(values,0),p(values,1)==1,d(values,2))
)
private val renalNote=l("Для дорослих зі стабільним креатиніном. Категорію G визначено за округленим до цілого значенням eGFR. Не для ГУН, вагітності чи діалізу; крайні розміри тіла, ампутації та м'язова маса знижують точність. Для дозування використовуйте метод, зазначений у протоколі препарату.","Adults with stable creatinine only. The G category uses the reported eGFR rounded to the nearest whole number. Not for AKI, pregnancy or dialysis; extreme body size, amputation and muscle mass affect accuracy. Use the renal estimate specified by the drug protocol.")
private val aisNote=l("Вводьте вже встановлені коди тяжкості AIS (однієї редакції); 0 — відсутність травми, а не невідомий код. AIS 6 → 75. Більше балів означає тяжчу анатомічну травму; не самостійний критерій лікування.","Enter established AIS severities from one edition; 0 means no injury, not unknown. AIS 6 → 75. Higher values indicate greater anatomical injury severity; not a standalone treatment criterion.")
private val dutyTools=setOf("shock","abi","api","delta","rts")
private fun measured(uk:String,en:String,min:Int=1,max:Int=400)=num(uk,en,min.toDouble(),max.toDouble(),true)
private fun decimalUnits(units:Int,lang:String,digits:Int=4,compact:Boolean=false):String {
 val s=units.toString().padStart(digits+1,'0')
 val tail=s.takeLast(digits)
 return s.dropLast(digits)+(if(lang=="uk") "," else ".")+
  (if(compact) tail.trimEnd('0').padEnd(2,'0') else tail)
}
private fun revised(v:List<String>)=ClinicalMath.revisedTrauma(p(v,0),p(v,1),p(v,2))
private fun overTractionLimit(v:List<String>)=ClinicalMath.measurement(v[2])?.let {
 ClinicalMath.tractionLoadText(v[1]).toDouble()>it
}==true
private fun ankleIndex(v:List<String>)=ClinicalMath.abiHundredths(p(v,0),p(v,1),p(v,2),p(v,3))
private val calculators:List<Calc> get() = listOf(
 Calc("shock","SI",l("Шоковий індекс у дорослих","Adult shock index"),listOf(
  measured("Частота серцевих скорочень, уд/хв","Heart rate, beats/min",max=350),
  measured("Систолічний АТ, мм рт. ст.","Systolic BP, mmHg")
 ),"SI = HR / SBP",
  l("Оцініть динаміку, перфузію, механізм травми й відповідь на реанімаційні заходи. У літніх людей та на тлі β-блокаторів тахікардія може бути менш вираженою.",
    "Review trends, perfusion, injury mechanism and response to resuscitation. Older age and beta blockers may blunt tachycardia."),
  listOf(source("European trauma bleeding guideline · 2023","https://pmc.ncbi.nlm.nih.gov/articles/PMC9977110/"),
    source("National Guideline for Field Triage · 2021","https://pmc.ncbi.nlm.nih.gov/articles/PMC9323557/"),
    source("Shock index · limitations","https://pmc.ncbi.nlm.nih.gov/articles/PMC6698590/"))
 ){v,lang->"SI = "+decimalUnits(ClinicalMath.shockUnits(p(v,0),p(v,1)),lang,compact=true)},
 Calc("abi","ABI",l("Кісточково-плечовий індекс у спокої","Resting ankle–brachial index"),listOf(
  measured("Тильна артерія стопи, мм рт. ст.","Dorsalis pedis, mmHg"),
  measured("Задня великогомілкова артерія, мм рт. ст.","Posterior tibial, mmHg"),
  measured("Права плечова артерія, мм рт. ст.","Right brachial, mmHg"),
  measured("Ліва плечова артерія, мм рт. ст.","Left brachial, mmHg")
 ),"ABI = max(DP, PT) / max(BP R, BP L)",
  l("Потрібні чотири виміряні систолічні тиски. Категорія відповідає ABI, округленому до сотих. Якщо сигнал не визначається або судина не стискається, не підставляйте умовних значень. За діабету чи ХХН індекс може бути хибно високим.",
    "Enter four measured systolic pressures. Categories use the ABI reported to two decimal places. Do not impute absent signals or pressures in noncompressible vessels. Diabetes or CKD may elevate ABI spuriously."),
  listOf(source("ACC/AHA · PAD guideline 2024","https://pmc.ncbi.nlm.nih.gov/articles/pmid/38743805/"),
    source("Stanford Medicine 25 · ABI","https://med.stanford.edu/stanfordmedicine25/the25/ankle-brachial-index.html"))
 ){v,lang->"ABI = "+decimalUnits(ankleIndex(v),lang,2)},
 Calc("api","API",l("Індекс артеріального тиску при травмі","Trauma arterial pressure index"),listOf(
  measured("Дистальніше ушкодження, мм рт. ст.","Distal to injury, mmHg"),
  measured("На неушкодженій верхній кінцівці, мм рт. ст.","Uninjured upper limb, mmHg")
 ),"API = SBP distal / SBP upper",
  l("Метод WTA для гемодинамічно стабільного пацієнта. Порівнюйте доплерівські систолічні тиски. За відсутности надійних вимірювань або за супутньої артеріальної хвороби індекс ненадійний. Поріг оцінено до округлення.",
    "WTA method for a haemodynamically stable patient. Compare Doppler systolic pressures. Unreliable readings or pre-existing arterial disease limit interpretation. The threshold uses the unrounded ratio."),
  listOf(source("WTA · API measurement","https://www.westerntrauma.org/western-trauma-association-algorithms/evaluation-and-management-of-peripheral-vascular-injury/note-e/"),
    source("WTA · Imaging","https://www.westerntrauma.org/western-trauma-association-algorithms/evaluation-and-management-of-peripheral-vascular-injury/note-h/"),
    source("BOASt · Arterial injury 2026","https://www.boa.ac.uk/resource/diagnosis-and-management-of-arterial-injuries-associated-with-musculoskeletal-trauma.html"))
 ){v,lang->"API = "+decimalUnits(ClinicalMath.apiUnits(p(v,0),p(v,1)),lang,compact=true)},
 Calc("delta","ΔP",l("Перфузійний градієнт у фасціальному ложі","Compartment pressure differential"),listOf(
  measured("Діастолічний АТ, мм рт. ст.","Diastolic BP, mmHg",max=300),
  measured("Тиск у фасціальному ложі, мм рт. ст.","Intracompartmental pressure, mmHg",0,300)
 ),"ΔP = DBP − ICP",
  l("Вимірюйте тиск у кожному підозрілому ложі одночасно з АТ. За непевної картини негайно залучіть старшого хірурга. Документуйте огляд щогодини, за погіршення — негайно.",
    "Measure each suspected compartment with concurrent BP. For equivocal findings involve the senior surgeon immediately. Document examinations hourly and immediately on deterioration."),
  listOf(source("BOASt · Compartment syndrome 2025","https://www.boa.ac.uk/resource/boast-10-pdf.html"))
 ){v,lang->"ΔP = "+ClinicalMath.deltaPressure(p(v,0),p(v,1))+tr(lang," мм рт. ст."," mmHg")},
 Calc("rts","RTS",l("Переглянута шкала травми","Revised Trauma Score"),listOf(
  measured("Сума GCS, 3–15","Total GCS, 3–15",3,15),
  measured("Систолічний АТ, мм рт. ст.","Systolic BP, mmHg",0),
  measured("Частота дихання, за хвилину","Respiratory rate, breaths/min",0,150)
 ),"T-RTS = G + S + R\nRTS = 0.9368 × G + 0.7326 × S + 0.2908 × R",
  l("Використовуються коди GCS, систолічного АТ та частоти дихання. Коди від 0 до 4 відповідно.\nGCS · 3 / 4–5 / 6–8 / 9–12 / 13–15\nАТ · 0 / 1–49 / 50–75 / 76–89 / ≥90\nЧД · 0 / 1–5 / 6–9 / ≥30 / 10–29",
    "G, S and R are coded GCS, systolic BP and respiratory rate. Codes 0 through 4, respectively.\nGCS · 3 / 4–5 / 6–8 / 9–12 / 13–15\nSBP · 0 / 1–49 / 50–75 / 76–89 / ≥90\nRR · 0 / 1–5 / 6–9 / ≥30 / 10–29"),
  listOf(source("Champion et al. · 1989","https://pubmed.ncbi.nlm.nih.gov/2657085/"),
    source("Revised Trauma Score · Table 1–3","https://samples.jblearning.com/9780763784096/84096_CH01_Chatburn.pdf#page=4"))
 ){v,lang->
  val r=revised(v)
  "T-RTS = "+r.triage+" / 12\n"+tr(lang,"Зважена RTS = ","Weighted RTS = ")+decimalUnits(r.weightedUnits,lang)
 },
 Calc("gcs","GCS",l("Шкала коми Глазго","Glasgow Coma Scale"),listOf(
  pick("Відкривання очей","Eye opening",ch(4,"Спонтанне","Spontaneous"),ch(3,"На звук","To sound"),ch(2,"На тиск","To pressure"),ch(1,"Відсутнє","None"),Choice("0",l("NT · Не оцінюється","NT · Not testable"))),
  pick("Вербальна відповідь","Verbal response",ch(5,"Орієнтована","Oriented"),ch(4,"Сплутана","Confused"),ch(3,"Окремі слова","Words"),ch(2,"Звуки","Sounds"),ch(1,"Відсутня","None"),Choice("0",l("NT · Не оцінюється","NT · Not testable"))),
  pick("Моторна відповідь","Motor response",ch(6,"Виконує команди","Obeys commands"),ch(5,"Локалізує подразник","Localises"),ch(4,"Нормальне згинання","Normal flexion"),ch(3,"Патологічне згинання","Abnormal flexion"),ch(2,"Розгинання","Extension"),ch(1,"Відсутня","None"),Choice("0",l("NT · Не оцінюється","NT · Not testable")))
 ),"E + V + M (3–15)",l("За ЧМТ: 13–15 легка, 9–12 середня, 3–8 тяжка; оцінюйте після стабілізації. При NT сума невалідна. Інтубація, седація, параліч та інші перешкоди впливають на оцінку.","In TBI: 13–15 mild, 9–12 moderate, 3–8 severe; assess after stabilization. No total with NT. Intubation, sedation, paralysis and other confounders affect assessment."),listOf(source("Official GCS assessment","https://www.glasgowcomascale.org/"),
  source("NICE NG232 · 1.4.6, 1.5.8","https://www.nice.org.uk/guidance/ng232/chapter/recommendations"))){v,lang->
  val parts=listOf("E","V","M").zip(v).joinToString(" "){it.first+if(it.second=="0")"NT" else it.second};val score=ClinicalMath.gcs(p(v,0),p(v,1),p(v,2));(score?.let{"$it / 15"}?:tr(lang,"NT — сума не визначається","NT — total not testable"))+"\n"+parts
 },
 Calc("iss","ISS",l("Тяжкість травми за ділянками","Injury Severity Score"),listOf(l("Голова / шия","Head / neck"),l("Обличчя","Face"),l("Грудна клітка","Chest"),l("Живіт / тазові органи","Abdomen / pelvic contents"),l("Кінцівки / тазовий пояс","Extremities / pelvic girdle"),l("Зовнішні ушкодження","External")).map{Field(it,min=0.0,max=6.0,whole=true)},"a² + b² + c²; highest AIS in 3 distinct regions",aisNote,listOf(source("Baker et al., 1974","https://pubmed.ncbi.nlm.nih.gov/4814394/"))){v,_->"ISS = "+ClinicalMath.injury(v.map{it.toInt()})+" / 75"},
 Calc("niss","NISS",l("Три найтяжчі травми","New Injury Severity Score"),(1..3).map{num("AIS травми "+it,"Injury AIS "+it,0.0,6.0,true)},"a² + b² + c²; 3 highest injury AIS, regardless of region",aisNote,listOf(source("Osler et al., 1997","https://pubmed.ncbi.nlm.nih.gov/9420106/"))){v,_->"NISS = "+ClinicalMath.injury(v.map{it.toInt()})+" / 75"},
 Calc("mess","MESS",l("Тяжке ушкодження кінцівки","Mangled Extremity Severity Score"),listOf(
  pick("Кістки / м'які тканини","Skeletal / soft tissue injury",ch(1,"Низька енергія: простий перелом, невелика колота рана","Low energy: simple fracture or small penetrating injury"),ch(2,"Середня енергія: відкритий чи множинний перелом, вивих","Medium energy: open or multiple fractures, dislocation"),ch(3,"Висока енергія: тяжке розчавлення або високоенергетична травма","High energy: major crush or high-energy trauma"),ch(4,"Дуже висока енергія: значне руйнування тканин із грубим забрудненням","Very high energy: extensive tissue destruction with gross contamination")),
  pick("Ішемія кінцівки","Limb ischemia",ch(0,"Немає","None"),ch(1,"Пульс знижений/відсутній, перфузія збережена","Reduced/absent pulse, perfusion maintained"),ch(2,"Немає пульсу, парестезія, повільне капілярне наповнення","Pulseless, paresthesia, slow capillary refill"),ch(3,"Холодна, паралізована, нечутлива","Cold, paralyzed, insensate")),
  num("Тривалість ішемії, год","Ischemia duration, hours",0.0,168.0),
  pick("Шок","Shock",ch(0,"САТ постійно >90 мм рт. ст.","SBP consistently >90 mmHg"),ch(1,"САТ тимчасово <90 мм рт. ст.","Transient SBP <90 mmHg"),ch(2,"САТ стійко <90 мм рт. ст.","Persistent SBP <90 mmHg")),age
 ),"Tissue + ischemia × (2 if >6 h) + shock + age points (<30:0; 30–50:1; >50:2)",l("Історично ≥7 асоціювали з ампутацією; сучасна прогностична точність обмежена. Не приймайте рішення про ампутацію за балом; невідкладна оцінка перфузії, реваскуляризації та реконструкції.","Historically ≥7 was associated with amputation; modern predictive accuracy is limited. Never decide amputation from the score alone; urgent assessment of perfusion, revascularization and reconstruction."),listOf(source("Johansen et al., 1990","https://pubmed.ncbi.nlm.nih.gov/2342140/"),source("NICE NG37 · 1.2.23–1.2.25","https://www.nice.org.uk/guidance/ng37/chapter/recommendations"))){v,_->"MESS = "+ClinicalMath.mess(p(v,0),p(v,1),d(v,2),p(v,3),p(v,4))},
 Calc("caprini","Caprini 2013",l("Ризик ВТЕ · підрахунок балів","VTE risk · worksheet scoring"),listOf(1,2,3,5).map{num("Кількість підтверджених факторів по $it б.","Number of confirmed $it-point factors",0.0,40.0,true)},"1n₁ + 2n₂ + 3n₃ + 5n₅",l("Спочатку заповніть офіційну форму Caprini 2013 за посиланням. Це підрахунок груп, а не повний опитувальник. Загальні категорії: 0 дуже низький, 1–2 низький, 3–4 помірний, ≥5 високий; пороги залежать від популяції. В ортопедії враховуйте тип операції та ризик кровотечі, не призначайте профілактику лише за балом.","Complete the official 2013 form first. This totals groups, not a full questionnaire. General categories: 0 very low, 1–2 low, 3–4 moderate, ≥5 high; thresholds vary by population. Orthopaedic procedure and bleeding risk govern prophylaxis, not this score alone."),listOf(source("Caprini 2013 — form and instructions","https://pmc.ncbi.nlm.nih.gov/articles/PMC6714938/"),source("Cronin et al., 2019 (2013 RAM)","https://doi.org/10.1177/1076029619838052"))){v,_->"Caprini = "+ClinicalMath.caprini(v.map{it.toInt()})},
 Calc("lrinec","LRINEC",l("Некротизуюча інфекція м'яких тканин","Necrotizing soft tissue infection"),listOf(num("СРБ, мг/л","CRP, mg/L"),num("Лейкоцити, ×10⁹/л","WBC, ×10⁹/L",0.0,500.0),num("Гемоглобін, г/дл","Hemoglobin, g/dL",0.1,30.0),num("Натрій, ммоль/л","Sodium, mmol/L",50.0,250.0),num("Креатинін, мкмоль/л","Creatinine, µmol/L",1.0,5000.0),num("Глюкоза, ммоль/л","Glucose, mmol/L",0.1,150.0)),"CRP ≥150:4; WBC 15–25:1, >25:2; Hb 11–13.5:1, <11:2; Na <135:2; Cr >141:2; glucose >10:1.",l("≥6 підвищує підозру; ≥8 вища специфічність. Низький бал НЕ виключає некротизуючу інфекцію. За клінічної підозри термінова хірургічна оцінка без очікування бала.","≥6 increases suspicion; ≥8 has higher specificity. A low score does NOT exclude NSTI. Urgent surgical assessment if suspected; do not wait for this score."),listOf(source("Wong et al., 2004","https://doi.org/10.1097/01.CCM.0000129486.35458.7D"),source("Fernando et al., 2019","https://pubmed.ncbi.nlm.nih.gov/29672405/"),
  source("Burns & Trauma · 2025, Table 2","https://pmc.ncbi.nlm.nih.gov/articles/PMC12225674/"),
  source("IDSA · SSTI VIII","https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"))){v,_->"LRINEC = "+ClinicalMath.lrinec(d(v,0),d(v,1),d(v,2),d(v,3),d(v,4),d(v,5))+" / 13"},
 Calc("egfr","eGFR",l("CKD-EPI 2021, креатинін","CKD-EPI 2021 creatinine"),listOf(age,sex,scr),"142 × min(Scr/k,1)^α × max(Scr/k,1)^−1.200 × 0.9938^age × (1.012 if female); k=0.7/0.9, α=−0.241/−0.302 (F/M).",renalNote,listOf(source("Inker et al., 2021","https://pubmed.ncbi.nlm.nih.gov/34554658/"),source("KDIGO 2024 · Tables 2, 11","https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf"),source("NIDDK equations","https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations/adults"))){v,_->
  val report=renalReport(v)
  "${report.value} mL/min/1.73 m² · ${report.category}"
 },
 Calc("crcl","CrCl",l("Cockcroft–Gault","Cockcroft–Gault"),listOf(age,sex,scr,num("Обрана для формули маса, кг","Protocol dosing weight, kg",10.0,400.0)),"(140 − age) × weight / (72 × Scr) × (0.85 if female)",l("Виберіть фактичну, ідеальну або скориговану масу за протоколом дозування. "+renalNote.uk,"Select actual, ideal or adjusted weight according to the dosing protocol. "+renalNote.en),listOf(source("Cockcroft & Gault, 1976","https://pubmed.ncbi.nlm.nih.gov/1244564/"),
  source("NIDDK · Drug dosing in CKD","https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/ckd-drug-dosing-providers"))){v,_->fmt(ClinicalMath.crcl(p(v,0),p(v,1)==1,d(v,2),d(v,3)))+" mL/min"},
 *listOf(false,true).map{quick->val name=if(quick)"QuickDASH" else "DASH";val max=if(quick)11 else 30;val min=if(quick)10 else 27
  Calc(name,name,l("Функція плеча, руки та кисті","Shoulder, arm and hand function"),listOf(num("Кількість відповідей","Answered items",min.toDouble(),max.toDouble(),true),num("Сума балів відповідей (1–5)","Sum of response scores (1–5)",min.toDouble(),(5*max).toDouble(),true)),"[(sum / n) − 1] × 25; n ≥ $min",l("Використовуйте офіційну анкету IWH. 0 — найкраща функція, 100 — найбільші обмеження. Не включайте додаткові модулі роботи/спорту. Тексти анкет не відтворюються.","Use the official IWH questionnaire. 0 = best function, 100 = greatest disability. Do not mix optional work/sport modules. Questionnaire wording is not reproduced."),listOf(source("IWH official scoring instructions","https://dash.iwh.on.ca/scoring-instructions"),source("IWH official questionnaires","https://dash.iwh.on.ca/download"))){v,_->fmt(ClinicalMath.dash(p(v,0),p(v,1),quick))+" / 100"}
 }.toTypedArray(),
 Calc("lefs","LEFS",l("Функція нижньої кінцівки","Lower limb function"),(1..20).map{num("Бал відповіді $it (0–4)","Response $it (0–4)",0.0,4.0,true)},"Σ 20 responses (0–4) = 0–80",l("Введіть відповіді з оригінальної анкети. Вищий бал = краща функція. У первинному дослідженні MDC та MCID 9 балів; залежить від популяції. Без відсутніх відповідей.","Enter scores from original questionnaire. Higher = better function. Original study MDC and MCID 9 points; population dependent. No missing responses."),listOf(source("LEFS — RehabMeasures Database","https://www.sralab.org/rehabilitation-measures/lower-extremity-functional-scale"),source("Binkley et al., 1999","https://pubmed.ncbi.nlm.nih.gov/10201543/"))){v,_->ClinicalMath.lefs(v.map{it.toInt()}).toString()+" / 80"},
 Calc("rust","RUST",l("Рентгенологічне зрощення довгих кісток","Radiographic union of long bones"),listOf(pick("Кістка (діафіз)","Bone (shaft)",Choice("tibia",l("Великогомілкова","Tibia")),Choice("femur",l("Стегнова","Femur")),Choice("humerus",l("Плечова","Humerus")),Choice("radius",l("Променева","Radius")),Choice("ulna",l("Ліктьова","Ulna")),Choice("fibula",l("Малогомілкова","Fibula"))))+listOf(l("Медіальна (AP)","Medial (AP)"),l("Латеральна (AP)","Lateral (AP)"),l("Передня (LAT)","Anterior (LAT)"),l("Задня (LAT)","Posterior (LAT)")).map{Field(it,listOf(ch(1,"Лінія перелому, мозоля немає","Fracture line, no callus"),ch(2,"Мозоль із видимою щілиною","Callus with a visible gap"),ch(3,"Суцільний кістковий місток","Continuous bridging callus")))},"Σ four cortices, 1–3 each = 4–12",l("Вищий бал означає більше рентгенологічних ознак зрощення. Початково валідовано для діафізарних переломів великогомілкової кістки після інтрамедулярної фіксації. Для стегнової та плечової кісток є окремі дослідження надійності. Для променевої, ліктьової та малогомілкової — описова адаптація без встановлених порогів. Не для суглобових переломів чи прямого зрощення без мозоля.","Higher score indicates more radiographic healing. Originally validated for tibial shaft fractures after IM fixation. Reliability studies exist for femoral and humeral shafts. Radius, ulna and fibula use descriptive adaptation without established thresholds. Not for articular fractures or direct healing without callus."),listOf(source("Whelan et al., 2010","https://pubmed.ncbi.nlm.nih.gov/19996801/"),source("Bone & Joint Research · RUST, 2016","https://pmc.ncbi.nlm.nih.gov/articles/PMC5009237/"),source("Femoral shaft RUST reliability","https://pubmed.ncbi.nlm.nih.gov/34596748/"),source("Humeral shaft RUST reliability","https://pubmed.ncbi.nlm.nih.gov/32427814/"))){v,lang->ClinicalMath.rust(v.drop(1).map{it.toInt()}).toString()+" / 12\n"+rustContext(v[0],lang)},
 Calc("infant","WHO · 0–2",l("Маса тіла немовлят","Infant growth"),listOf(
  pick("Стать","Sex",Choice("1",l("Хлопчик","Boy")),Choice("2",l("Дівчинка","Girl"))),
  num("Вік, днів","Age, days",0.0,730.0,true),
  num("Маса, кг","Weight, kg",0.5,40.0),
  num("Довжина лежачи, см","Recumbent length, cm",45.0,110.0)
 ),"WHO 2006 LMS, WAZ and WLZ; restricted LMS outside ±3 SD",l("Для доношених дітей до 2 років, без набряків. Вік — у днях; день народження = 0. При недоношеності потрібна відповідна шкала або коригований вік. Медіана — референтне значення, не цільова маса.","For term children under 2 without oedema. Age in days; birth = day 0. Prematurity requires appropriate reference or corrected age. Median is a reference, not a target weight."),listOf(source("WHO weight-for-age","https://www.who.int/tools/child-growth-standards/standards/weight-for-age"),source("WHO weight-for-length","https://www.who.int/tools/child-growth-standards/standards/weight-for-length-height"),source("WHO Anthro data","https://github.com/WorldHealthOrganization/anthro/tree/master/data-raw/growthstandards"))){v,lang->
  val x=InfantGrowth.calculate(p(v,0),p(v,1),d(v,2),d(v,3))
  fun z(n:Double)=String.format(Locale.ROOT,"%+.2f",n)
  "WLZ = "+z(x.wlz)+"\nWAZ = "+z(x.waz)+"\n"+tr(lang,"Медіана за віком: ","Age median: ")+fmt(x.ageMedian)+tr(lang," кг"," kg")+"\n"+tr(lang,"Медіана за довжиною: ","Length median: ")+fmt(x.lengthMedian)+tr(lang," кг"," kg")
 },
 Calc("bmi","BMI · 20+",l("ІМТ дорослих","Adult body mass index"),listOf(num("Вік, повних років","Age, completed years",20.0,120.0,true),num("Маса тіла, кг","Body weight, kg",2.0,400.0),num("Зріст, см","Height, cm",30.0,250.0)),"BMI = kg / (height in metres)²",l("ІМТ — скринінговий показник, не прямий вимір жирової тканини. Для віку 2–19 років потрібен перцентиль за віком і статтю; дорослі пороги не застосовуються. Набряки, ампутації, вагітність та велика м’язова маса обмежують інтерпретацію.","BMI is a screening measure, not a direct measure of adiposity. Ages 2–19 require age- and sex-specific percentiles; adult thresholds do not apply. Edema, amputation, pregnancy and high muscle mass limit interpretation."),listOf(source("CDC adult BMI categories","https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html"),source("CDC child and teen BMI calculator","https://www.cdc.gov/bmi/child-teen-calculator/"))){v,_->
  val raw=ClinicalMath.bmi(d(v,1),d(v,2))
  val value=fmt(raw)
  // Rounding must never suggest that the next BMI category has been reached.
  val prefix=if(ClinicalMath.bmiCategory(value.toDouble())>ClinicalMath.bmiCategory(raw)) "<" else ""
  prefix+value+" kg/m²"
 },
 Calc("bmi_child","BMI · 2–19",l("ІМТ дітей та підлітків","Child and adolescent BMI"),listOf(
  pick("Стать для таблиці CDC","Sex for CDC reference",Choice("1",l("Хлопчик","Boy")),Choice("2",l("Дівчинка","Girl"))),
  num("Вік, повних років","Age, completed years",2.0,19.0,true),
  num("Додаткові місяці","Additional completed months",0.0,11.0,true),
  num("Маса тіла, кг","Body weight, kg",2.0,400.0),
  num("Зріст, см","Height, cm",30.0,250.0)
 ),"BMI = kg / m²; CDC 2000 monthly LMS; high BMI expressed as %P95",l("Нормативи CDC 2000, 2–19 років, за статтю та місяцем віку. При ІМТ ≥P95 показуємо %P95 замість екстрапольованого перцентиля. Для точного високого перцентиля використовуйте CDC Extended 2022. До 2 років — окремі нормативи маси до довжини тіла.","CDC 2000 reference by sex and month of age, ages 2–19. At BMI ≥P95 we display %P95 rather than an extrapolated percentile. Use CDC Extended 2022 for exact high percentiles. Under age 2 requires separate weight-for-length standards."),listOf(source("CDC LMS tables","https://www.cdc.gov/growthcharts/cdc-data-files.htm"),source("CDC child BMI categories","https://www.cdc.gov/bmi/child-teen-calculator/bmi-categories.html"),source("CDC extended charts","https://www.cdc.gov/growthcharts/extended-bmi-data-files.htm"))){v,lang->
  val x=PediatricBmi.calculate(p(v,0),p(v,1)*12+p(v,2),d(v,3),d(v,4))
  val bmi=if(x.bmi<35 && fmt(x.bmi)=="35") "<35" else fmt(x.bmi)
  val ranking=x.percentile?.let { p ->
   val value=fmt(p)
   val next=when(x.category){0->"5";1->"85";else->"95"}
   tr(lang,"Перцентиль ","Percentile ")+(if(value==next) "<" else "≈ ")+value
  } ?: run {
   val ratio=fmt(x.percentOfP95)
   "≥ P95 · "+(if(x.percentOfP95<120 && ratio=="120") "<" else "")+ratio+"% P95"
  }
  bmi+" kg/m²\n"+ranking
 },
 Calc("traction","Traction",l("Витяжіння кінцівки","Limb traction"),listOf(
  pick("Методика","Method",Choice("0",l("Дорослі · скелетне, діафіз стегна (AO)","Adults · skeletal, femoral shaft (AO)")),Choice("1",l("Діти · шкірне, діафіз стегна (RCH)","Children · skin, femoral shaft (RCH)"))),
  num("Маса тіла, кг","Body weight, kg",3.0,250.0),
  num("Максимум за протоколом, кг","Protocol maximum, kg",0.1,40.0)
 ),"m = 0.10 × body weight (kg)",l("AO: підтримувальне скелетне витяжіння. RCH: шкірне витяжіння, якщо не призначено інший вантаж. Контроль довжини, осі, шкіри та нейроваскулярного статусу. Не для шийного, Bryant/Gallows або 90/90.","AO: maintenance skeletal traction. RCH: skin traction unless another load is prescribed. Monitor length, alignment, skin and neurovascular status. Not for cervical, Bryant/Gallows or 90/90 traction."),listOf(source("AO Surgery Reference","https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/femoral-shaft/simple-oblique-middle-1-3-fractures/nonoperative-treatment-with-limited-resources"),source("RCH femoral shaft fractures","https://www.rch.org.au/clinicalguide/guideline_index/fractures/femoral_shaft_emergency/"),source("RCH skin traction","https://www.rch.org.au/rchcpg/hospital_clinical_guideline_index/skin_traction/"))){v,lang->
  val estimate=ClinicalMath.tractionLoadText(v[1])
  val load=(if(lang=="uk")estimate.replace('.',',')else estimate)+tr(lang," кг"," kg")
  if(overTractionLimit(v))tr(lang,"Не застосовувати\nРозрахунковий вантаж ","Do not apply\nCalculated load ")+load+
   tr(lang," перевищує межу "," exceeds the limit of ")+v[2]+tr(lang," кг."," kg.")
  else tr(lang,"Орієнтовний вантаж ","Reference load ")+load
 },
 Calc("follow","Follow-up planner",l("Дата контрольного огляду","Follow-up date"),listOf(Field(l("Дата травми / операції (YYYY-MM-DD)","Injury / surgery date (YYYY-MM-DD)"),date=true),num("Інтервал, днів","Interval, days",0.0,3650.0,true)),"Date + days",l("Плануйте огляд за типом перелому, стабільністю фіксації та станом рани. Окремо визначте термін контрольних знімків.","Set the review interval according to fracture pattern, fixation stability and wound status. Specify the timing of repeat imaging separately."),listOf(source("AO Surgery Reference — procedure-specific aftercare","https://surgeryreference.aofoundation.org/"))){v,_->ClinicalMath.followup(v[0],v[1].toLong()).toString()}
)
// Shared by Compose and the Kotlin/JS bridge. Unscorable responses
// carry a reason in both UIs, never a provisional numeric result.
private val advancedTrauma=setOf("triss","mrust","nuss")
private fun unionScale(id:String)=id=="rust" || id=="mrust"
private fun unionTotal(id:String,v:List<String>):Int {
 val scores = v.drop(1).map { it.toInt() }
 return if(id=="mrust") ClinicalMath.modifiedRust(scores) else ClinicalMath.rust(scores)
}
private fun trissReport(v:List<String>):Triss.Report {
 require(v.size==7 && v[6]=="measured")
 return requireNotNull(Triss.calculate(p(v,0),v[1],p(v,2),p(v,3),p(v,4),p(v,5)))
}
private fun trissCalc()=Calc("triss","TRISS",l("Виживання за моделлю MTOS 1995","Survival model · MTOS 1995"),
 listOf(age,pick("Механізм травми","Mechanism of injury",
  Choice("blunt",l("Тупа","Blunt")),Choice("penetrating",l("Проникна","Penetrating")),
  Choice("unknown",l("Змішана або невідома","Mixed or unknown"))),
  measured("ISS, бали","ISS, points",1,75),
  measured("Сума GCS, 3–15","Total GCS, 3–15",3,15),
  measured("Систолічний АТ, мм рт. ст.","Systolic BP, mmHg",0),
  measured("Частота спонтанного дихання, за хвилину","Spontaneous respiratory rate, breaths/min",0,150),
  pick("Якість вихідних даних","Admission data quality",
   Choice("measured",l("Достовірні показники при надходженні, без впливу седації чи ШВЛ",
    "Reliable admission values unaffected by sedation or assisted ventilation")),
   Choice("unreliable",l("Бракує надійних показників","Reliable observations unavailable")))),
 "Ps = 1 / (1 + exp(−b))\nb = b₀ + b₁ × RTS + b₂ × ISS + b₃ × A\nA = 0 (<55), 1 (≥55)\n"+
  "Blunt · −0.4499, 0.8085, −0.0835, −1.7430\nPenetrating · −2.5355, 0.9934, −0.0651, −1.1360",
 l("Історична модель MTOS 1995 на основі AIS-90. У цій формі лише для дорослих. Зважена RTS обчислюється без проміжного округлення. Інша редакція AIS і відмінності в популяції змінюють калібрування.",
   "Historic MTOS 1995 model based on AIS-90. This implementation is for adults. Weighted RTS is calculated without intermediate rounding. Calibration may differ with the AIS edition and case mix."),
 Triss.sources
){v,lang->
 val r=trissReport(v)
 val pct=decimalUnits(kotlin.math.round(r.probability*10000).toInt(),lang,2)
 tr(lang,"Модельне виживання · ","Modelled survival · ")+pct+"%\n"+
  tr(lang,"Зважена RTS","Weighted RTS")+" = "+decimalUnits(r.weightedUnits,lang)+" · ISS = "+v[2]+" · A = "+r.ageIndex
}

private fun modifiedRustCalc():Calc {
 val cortex=listOf(
  ch(1,"Лінія перелому видима, мозоля немає","Visible fracture line, no callus"),
  ch(2,"Мозоль є, кісткового містка немає","Callus present, no bridging"),
  ch(3,"Кістковий місток, лінію перелому ще видно","Bridging callus, fracture line still visible"),
  ch(4,"Перебудова кістки, лінії перелому не видно","Remodelled cortex, fracture line no longer visible"),
  Choice("X",l("Кортикальний шар не видно","Cortex obscured")))
 val site=pick("Локалізація та бік","Fracture site and side",
  Choice("tibia-l",l("Ліва великогомілкова кістка","Left tibia")),
  Choice("tibia-r",l("Права великогомілкова кістка","Right tibia")),
  Choice("femur-l",l("Ліва стегнова кістка, дистальний відділ","Left distal femur")),
  Choice("femur-r",l("Права стегнова кістка, дистальний відділ","Right distal femur")))
 val faces=listOf(l("Присередній шар · AP","Medial cortex · AP"),l("Бічний шар · AP","Lateral cortex · AP"),
  l("Передній шар · LAT","Anterior cortex · LAT"),l("Задній шар · LAT","Posterior cortex · LAT"))
 return Calc("mrust","mRUST",l("Модифікована оцінка зрощення","Modified radiographic union score"),
  listOf(site)+faces.map{Field(it,cortex)},"mRUST = AP₁ + AP₂ + LAT₁ + LAT₂\n4 × (1–4) = 4–16",
  l("Оцінюйте два взаємно перпендикулярні знимки. За абсолютної стабільности мозоль може бути малим. Дані про відтворюваність залежать від локалізації й способу фіксації.",
    "Use orthogonal AP and lateral views. Absolute stability may give little visible callus. Reliability depends on fracture site and fixation."),
  listOf(source("Litrenta et al. · J Orthop Trauma, 2015","https://pubmed.ncbi.nlm.nih.gov/26165265/"),
   source("Bone & Joint Open · modified RUST, 2021","https://pmc.ncbi.nlm.nih.gov/articles/PMC8558446/"))
 ){v,lang->
  "mRUST = "+unionTotal("mrust",v)+" / 16\n"+site.choices.first{it.value==v[0]}.name.get(lang)
 }
}

private fun nussCalc():Calc {
 val scope=pick("Застосовність NUSS","NUSS applicability",
  Choice("eligible",l("Вік понад 18 років, установлене незрощення довгої кістки, критерії дослідження виконано",
   "Age over 18, established long-bone non-union, study criteria met")),
  Choice("outside",l("Поза межами дослідження або невідомо","Outside study scope or uncertain")))
 val fields=NonunionScore.items.map { item->
  Field(l(item.uk,item.en),item.choices.mapIndexed { i,option->
   val prefix=if(option.points<0)"— " else option.points.toString()+" · "
   Choice(i.toString(),l(prefix+option.uk,prefix+option.en))
  })
 }
 return Calc("nuss","NUSS",l("Складність незрощення довгої кістки","Long-bone non-union complexity"),
  listOf(scope)+fields,"NUSS = 2 × Σ\nI · 0–25    II · 26–50    III · 51–75    IV · 76–100",
  l("Шкала Calori 2014. Кожен лабораторний показник та обидві групи препаратів враховують окремо. Збережено опубліковані ваги, зокрема за достатню стабільність і анатомічне положення. Риска позначає неоднозначну або відсутню категорію.",
   "Calori 2014. Laboratory findings and both drug classes are scored separately. Original weights include points for adequate stability and anatomical alignment. A dash indicates an ambiguous or undefined category."),
  NonunionScore.sources
 ){v,lang->
  require(v.first()=="eligible")
  val total=requireNotNull(NonunionScore.score(v.drop(1).map{it.toInt()}))
  val category=when{total<=25->"I";total<=50->"II";total<=75->"III";else->"IV"}
  "NUSS = $total / 100\n"+tr(lang,"Група ","Group ")+category
 }
}

private fun scoreIssue(id:String,i:Int,value:String):L? {
 if(value.isBlank())return null
 return when(id){
  "triss"->when{
   i==1 && value=="unknown"->l("Немає однозначного набору коефіцієнтів для цього механізму.","No unique coefficient set for this mechanism.")
   i==2 && !Triss.validIss(value.toIntOrNull())->l("Це значення ISS неможливе. Звірте суму квадратів AIS трьох ділянок і правило AIS 6.","Impossible ISS. Check the sum of squared AIS scores across three regions and the AIS 6 rule.")
   i==6 && value=="unreliable"->l("TRISS не визначається без достовірних показників при надходженні.","TRISS requires reliable admission observations.")
   else->null
  }
  "mrust"->if(value=="X")l("Для суми потрібні всі чотири видимі кортикальні шари. Пропущений шар не отримує бала.","All four cortices must be visible. An obscured cortex is not scored.")else null
  "nuss"->when{
   i==0&&value=="outside"->l("Критерії застосування не підтверджено. NUSS не обчислюється.","Eligibility not established. NUSS is unavailable.")
   i==3&&value=="0"->l("Без попереднього втручання неможливо оцінити його характер і стабільність за цією таблицею.","Without prior surgery the table cannot grade invasiveness or fixation stability.")
   i>0&&NonunionScore.items[i-1].choices.getOrNull(value.toIntOrNull()?:-1)?.points==-1->
    l("У таблиці Calori немає однозначного бала для цієї відповіді. Суму не визначено.","Calori's table does not assign this response a unique weight. No total is shown.")
   else->null
  }
  else->null
 }
}


private val assessments = JointScores.all +
 listOf(SpineTrauma.tlics,SpineTrauma.slic,RepeatFracture.form,FlapGeometry.form).associateBy { it.id }

private fun assessmentCalc(form:Assessment):Calc {
 val fields=form.fields.map { f ->
  val r=f.range
  if(r!=null)num(f.uk,f.en,r.first.toDouble(),r.last.toDouble(),true)
  else Field(l(f.uk,f.en),f.options.map { Choice(it.code,l(it.uk,it.en)) })
 }
 val formula=when(form.id) {
  "spadi" -> "(100 × P / (10 × n₁) + 100 × D / (10 × n₂)) / 2"
  "meps" -> "P + ROM + S + 5 × ADL · ROM <50° → 5, 50–100° → 15, >100° → 20"
  "mhhs" -> "mHHS = (P + G + ADL) × 1.1"
  "lysholm" -> "Lysholm = Σ (1–8)"
  "flap" -> "UW · TT   ≈ D/2   |   D + 10 mm\nUW · TF   D/2 + 10 mm   |   D/2 + 10 mm"
  "tlics" -> "TLICS = M + PLC + N"
  "slic" -> "SLIC = M + DLC + N + C"
  else -> "NOGG 2024 · UK · §§ 4, 7, 9"
 }
 return Calc(form.id,form.title,l(form.uk,form.en),fields,formula,l(form.noteUk,form.noteEn),form.sources){v,lang->
  val r=form.assess(v)
  check(!r.blocked)
  tr(lang,r.uk,r.en)
 }
}

private val infectionForms = listOf(
 FractureInfection.form, PeriprostheticInfection.form, Ebjis.form
).associateBy { it.id }

private fun infectionCalc(form:InfectionForm):Calc {
 val fields=form.fields.map { f ->
  Field(l(f.uk,f.en),f.options.map { Choice(it.code,l(it.uk,it.en)) })
 }
 val model=when(form.id){
  "fri-criteria"->"FRI Consensus Group · 2018 / 2020"
  "pji"->"Parvizi et al. · 2018"
  else->"EBJIS · 2021"
 }
 return Calc(form.id,form.title,l(form.uk,form.en),fields,model,l(form.noteUk,form.noteEn),form.sources){v,lang->
  val finding=form.evaluate(v)
  tr(lang,finding.summaryUk,finding.summaryEn)
 }
}

private data class Group(val name:L,val ids:List<String>)
private val groups=listOf(
 Group(l("Невідкладна оцінка","Emergency assessment"),listOf("shock","abi","api","delta","rts")),
 Group(l("Травма та зрощення","Trauma & healing"),listOf("gcs","iss","niss","triss","mess","rust","mrust","nuss","traction")),
 Group(l("Травма хребта","Spine trauma"),listOf("tlics","slic")),
 Group(l("Ампутації","Amputations"),listOf("flap")),
 Group(l("Загальні розрахунки","General calculations"),listOf("infant","bmi_child","bmi")),
 Group(l("Інфекція","Infection"),listOf("fri-criteria","pji","ebjis","lrinec")),
 Group(l("Ниркова функція","Renal function"),listOf("renal")),
 Group(l("Функціональні шкали","Functional scores"),listOf("spadi","meps","mhhs","lysholm","DASH","QuickDASH","lefs")),
 Group(l("Ризик та спостереження","Risk & follow-up"),listOf("refracture","caprini","follow"))
)
private fun catalogForUi():List<Calc>{
 val all=calculators.map{original->when(original.id){
  "DASH","QuickDASH","lefs"->functionalCounts(original)
  else->original
 }}
 val e=all.first{it.id=="egfr"};val c=all.first{it.id=="crcl"}
 val renal=Calc("renal","eGFR / CrCl",l("CKD-EPI 2021 · Cockcroft–Gault","CKD-EPI 2021 · Cockcroft–Gault"),c.fields,e.formula+"\n\n"+c.formula,c.note,(e.sources+c.sources).distinct()){v,lang->
  val result=e.result(v.take(3),lang)
  result+if(v[3].isBlank())"" else "\nCrCl: "+c.result(v,lang)
 }
 return all.filterNot{it.id=="egfr"||it.id=="crcl"}+listOf(renal,trissCalc(),modifiedRustCalc(),nussCalc())+infectionForms.values.map(::infectionCalc)+assessments.values.map(::assessmentCalc)
}
private fun fieldValid(calc:Calc,i:Int,v:String):Boolean{
 val f=calc.fields[i]
 if(((calc.id=="renal"&&i==3)||(calc.id=="traction"&&i==2))&&v.isBlank())return true
 return when{
  f.date->runCatching{ClinicalMath.followup(v,0)}.isSuccess
  f.choices.isNotEmpty()->f.choices.any{it.value==v}
  else->ClinicalMath.measurement(v,f.whole)?.let { it in f.min..f.max } == true
 }
}
private fun rustContext(bone:String,lang:String):String=when(bone){
 "tibia"->tr(lang,"Великогомілкова · оригінальний RUST","Tibia · original RUST")
 "femur"->tr(lang,"Стегнова · адаптація RUST, досліджена для діафіза","Femur · RUST adaptation studied in shaft fractures")
 "humerus"->tr(lang,"Плечова · адаптація RUST, досліджена для діафіза","Humerus · RUST adaptation studied in shaft fractures")
 else->tr(lang,"Описова оцінка 4 кортикальних поверхонь; пороги RUST для цієї кістки не встановлені.","Descriptive four-cortex assessment; RUST thresholds are not established for this bone.")
}
private fun groupIcon(id:String)=when(id){
 "shock"->R.drawable.ic_heart
 "abi"->R.drawable.ic_leg
 "api"->R.drawable.ic_vte
 "delta"->R.drawable.ic_mess
 "rts","triss"->R.drawable.ic_iss
 "gcs"->R.drawable.ic_brain
 "iss"->R.drawable.ic_iss
 "niss"->R.drawable.ic_niss
 "mess"->R.drawable.ic_mess
 "rust","mrust","nuss"->R.drawable.ic_bone
 "traction"->R.drawable.ic_traction
 "bmi"->R.drawable.ic_scale
 "bmi_child"->R.drawable.ic_growth
 "infant"->R.drawable.ic_infant
 "lrinec","fri-criteria","pji","ebjis"->R.drawable.ic_lab
 "renal"->R.drawable.ic_kidney
 "spadi","DASH"->R.drawable.ic_arm
 "meps"->R.drawable.ic_elbow
 "mhhs"->R.drawable.ic_hip
 "lysholm"->R.drawable.ic_knee
 "tlics","slic","refracture","flap"->R.drawable.ic_bone
 "QuickDASH"->R.drawable.ic_arm
 "lefs"->R.drawable.ic_leg
 "follow"->R.drawable.ic_calendar
 "caprini"->R.drawable.ic_vte
 else->R.drawable.ic_heart
}

internal fun clinicalToolIcon(id:String):Int=groupIcon(id)
internal fun clinicalToolList(lang:String):List<Triple<String,String,String>> =
 catalogForUi().map { Triple(it.id,it.title,it.subtitle.get(lang)) }

@OptIn(ExperimentalLayoutApi::class)
@Composable internal fun ClinicalCalculators(
 lang:String, insets:PaddingValues, selected:String?, bars:State<Float>, edge:ReaderEdge,
 query:String, onQuery:(String)->Unit, onDock:(Boolean)->Unit, onSelect:(String)->Unit,
 favoriteIds:Set<String>, onFavorite:(String)->Unit, onDirectBack:()->Unit,
 libraryItems:List<LibraryItem>, directoryState:androidx.compose.foundation.lazy.LazyListState,
 comparison:MutableState<List<String>?>, searchAssist:SearchAssist?
){
 val context=LocalContext.current
 val catalog=remember{catalogForUi()}
 val access=LocalAccess.current
 val pulse=LocalPulse.current
 val colors=MaterialTheme.colorScheme
 val byId=remember(catalog){catalog.associateBy { it.id }}
 val calc=selected?.let { byId[it] }
 fun t(uk:String,en:String)=tr(lang,uk,en)
 if(calc==null){
  TrackList(directoryState)
  val matchingIds=remember(query,libraryItems,catalog,searchAssist){
   when {
    query.isBlank() -> catalog.map { it.id }.toSet()
    libraryItems.isEmpty() -> catalog.filter {
     (it.title+" "+it.subtitle.uk+" "+it.subtitle.en).contains(query.trim(),ignoreCase=true)
    }.map { it.id }.toSet()
    else -> libraryItems.filter { it.guide==null }.matching(query, searchAssist?.exact(query).orEmpty()).map { it.key }.toSet()
   }
  }
  val pins=access.tools
  val visibleGroups=remember(pins,matchingIds,query.isBlank(),byId) {
   val order=if(query.isBlank() && pins.isNotEmpty()) {
    val pinned=pins.toSet()
    listOf(Group(l("Закріплені інструменти","Pinned tools"),pins)) +
      groups.map{it.copy(ids=it.ids-pinned)}
   } else groups
   order.map { group -> group.name to group.ids.filter { it in matchingIds }.mapNotNull(byId::get) }
  }
  Box(Modifier.fillMaxSize(), contentAlignment=Alignment.TopCenter) {
  LazyColumn(Modifier.widthIn(max=OrthoUi.ContentWidth).fillMaxSize().imePadding(),state=directoryState,contentPadding=orthoScrollPadding(insets),verticalArrangement=Arrangement.spacedBy(OrthoUi.CardGap)){
   item{DirectoryHeading(t("Клінічні калькулятори","Clinical calculators"),lang,onDirectBack)}
   item {
    OrthoSearchField(query, { onQuery(it); directoryState.requestScrollToItem(0) },
        t("Знайти шкалу","Find a score"), lang)
   }
   visibleGroups.forEach{ (name,matches) ->
    if(matches.isNotEmpty()){
     item(contentType="heading"){OrthoSectionHeading(name.get(lang))}
     items(matches,key={it.id},contentType={"calculator"}){c->
      OrthoListRow(groupIcon(c.id),c.title,c.subtitle.get(lang),accessory={
       Row {
        val pin = c.id in access.tools
        val label = if(pin)t("Відкріпити","Unpin") else t("Закріпити","Pin")
        IconToggleButton(checked=pin,onCheckedChange={
         pulse();access.pin(c.id)
        },colors=IconButtonDefaults.iconToggleButtonColors(contentColor=colors.primary,checkedContentColor=colors.primary,checkedContainerColor=colors.primaryContainer)){
         OrthoIcon(R.drawable.ic_pin,"$label · "+c.title)
        }
        FavoriteButton(c.title,c.id in favoriteIds,lang){onFavorite(c.id)}
       }
      }){onSelect(c.id)}
     }
    }
   }
   if(matchingIds.isEmpty())item{
    SearchHints(lang, query, searchAssist, articles = false) { onQuery(it); directoryState.requestScrollToItem(0) }
   }
  }
  }
 }else key(calc.id){
  var values by rememberSaveable{mutableStateOf<List<String>>(ArrayList(List(calc.fields.size){""}))}
  // A reference exam belongs only to this comparison, never to saved state or bookmarks.
  var rustBaseline by comparison
  var resetEpoch by rememberSaveable{mutableIntStateOf(0)}
  var details by rememberSaveable{mutableStateOf(false)}
  var showLimit by rememberSaveable{mutableStateOf(false)}
  val listState=rememberLazyListState()
  val scope=rememberCoroutineScope()
  TrackList(listState)
  LaunchedEffect(calc.id) { access.visit(calc.id) }
  ObserveDockScroll(listState, onDock)
  val requiredIndices=remember(calc,values.getOrNull(3)) {
   calc.fields.indices.filterNot { skipInfectionField(calc.id,values,it)||(calc.id=="renal"&&it==3)||(calc.id=="traction"&&it==2) }
  }
  // Validate each field once per edit. Moving the chrome does not recompute the score.
  val validity=remember(calc,values) { calc.fields.indices.map { fieldValid(calc,it,values[it]) } }
  val answered=requiredIndices.count { validity[it] && values[it].isNotBlank() }
  val valid=validity.all { it }
  val required=requiredIndices.size
  val issues=remember(calc,values) { values.mapIndexed{i,v->scoreIssue(calc.id,i,v)} }
  val joint=calc.id in JointScores.all
  val assessment=remember(calc,values,valid) { if(valid) assessments[calc.id]?.assess(values) else null }
  val problem=issues.firstOrNull { it!=null } ?: assessment?.takeIf{it.blocked}?.let{l(it.detailUk,it.detailEn)}
  val complete=valid && problem==null && countsComplete(calc.id,values)
  val result=remember(calc,values,lang) {
   if(complete)runCatching { calc.result(values,lang) }.getOrNull() else null
  }
  val density=LocalDensity.current
  val direction=LocalLayoutDirection.current
  val keyboardVisible=WindowInsets.ime.getBottom(density)>0
  val keyboard=androidx.compose.ui.platform.LocalSoftwareKeyboardController.current
  val focus=androidx.compose.ui.platform.LocalFocusManager.current
  val done=androidx.compose.foundation.text.KeyboardActions(onDone={ focus.clearFocus();keyboard?.hide() })
  val infection=calc.id in infectionForms
  val criteria=infection || calc.id=="refracture"
  val functional=calc.id=="DASH" || calc.id=="QuickDASH" || calc.id=="lefs"
  val extraCount=if(functional)1 else 0
  val caution=when {
   calc.id=="traction" -> t("Контроль: вісь, довжина, шкіра, нейроваскулярний статус.","Monitor alignment, length, skin and neurovascular status.")
   calc.id in assessments || calc.id in infectionForms || calc.id in advancedTrauma || calc.id in dutyTools || calc.id in setOf("gcs","mess","lrinec","renal","rust","caprini","infant") -> resultSafety(calc.id,lang)
   else -> ""
  }
  val interpretation=remember(calc,result,values,lang,rustBaseline) {
   if(result!=null){
    val delta=if(joint)rustBaseline?.let{JointScores.change(calc.id,it,values,lang=="uk")} else null
    resultMeaning(calc.id,values,lang)+(delta?.let{"\n"+it}?:"")
   }else ""
  }
  val resultIndex=2+calc.fields.size+extraCount
  val count="$answered / $required"
  val titleStyle=MaterialTheme.typography.titleMedium
  val countStyle=MaterialTheme.typography.labelSmall
  val measurer=rememberTextMeasurer()
  val titleWidth=remember(measurer,titleStyle,calc.title) {
   measurer.measure(calc.title, titleStyle, softWrap=false).size.width
  }
  val countWidth=remember(measurer,countStyle,required) {
   measurer.measure("$required / $required", countStyle, softWrap=false).size.width
  }
  BoxWithConstraints(Modifier.fillMaxSize()) {
   val panelWidth=(maxWidth-insets.calculateStartPadding(direction)-insets.calculateEndPadding(direction)
       -edge.start-edge.end-16.dp).coerceAtMost(560.dp)
   val room=toolLabelSpace(panelWidth,edge.gap)
   val showTitle=with(density) { room >= (titleWidth+countWidth).toDp()+10.dp &&
       titleStyle.lineHeight.toDp() <= 36.dp }
   val showCount=with(density) { room >= countWidth.toDp() && countStyle.lineHeight.toDp() <= 36.dp }
   val headingHeight=remember(listState){mutableIntStateOf(0)}
   val compactActions by rememberCompactActions(listState, headingHeight, insets, bars, edge)
   val fraction=animateFloatAsState(answered.toFloat()/required, tween(180),label="answered fields")
   val resultButton: @Composable () -> Unit = {
     IconButton(enabled=result!=null,colors=IconButtonDefaults.iconButtonColors(
      containerColor=colors.primary,contentColor=colors.onPrimary,
      disabledContainerColor=Color.Transparent,disabledContentColor=colors.onSurfaceVariant.copy(alpha=.48f)
     ),onClick={
      pulse();focus.clearFocus();keyboard?.hide()
      scope.launch {
       listState.animateScrollToItem(resultIndex)
       onDock(false)
      }
     }){OrthoIcon(R.drawable.ic_down,t("До результату","View result"))}
   }
   val resetButton: @Composable () -> Unit = {
     IconButton(colors=IconButtonDefaults.iconButtonColors(contentColor=colors.primary),onClick={
      pulse();focus.clearFocus();keyboard?.hide()
      values=ArrayList(List(calc.fields.size){""});resetEpoch++;showLimit=false;rustBaseline=null
      listState.requestScrollToItem(0)
      onDock(true)
     }){OrthoIcon(R.drawable.ic_reload,t("Скинути","Reset"))}
   }
   Box(Modifier.fillMaxSize(),contentAlignment=Alignment.TopCenter){
    // Keep the full heading and progress in the document. The compact row
    // only appears once these have scrolled past the reading position.
    LazyColumn(Modifier.widthIn(max=OrthoUi.ContentWidth).fillMaxSize().imePadding(),state=listState,
      contentPadding=orthoScrollPadding(insets,bottomGap=16.dp,includeBottom=!keyboardVisible),
      verticalArrangement=Arrangement.spacedBy(12.dp)){
    item{
     DetailHeading(headingHeight,compactActions,calc.subtitle.get(lang),lang,onDirectBack,bookmark={
      FavoriteButton(calc.title,calc.id in favoriteIds,lang){onFavorite(calc.id)}
     }) {
     Row(Modifier.fillMaxWidth().heightIn(min=OrthoUi.TouchTarget),
       verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(6.dp)){
      Column(Modifier.weight(1f),verticalArrangement=Arrangement.spacedBy(5.dp)){
       Row(Modifier.fillMaxWidth(),verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(8.dp)){
        OrthoIcon(groupIcon(calc.id),null,size=OrthoUi.SmallIcon,tint=colors.primary)
        Text(calc.title,Modifier.weight(1f),style=titleStyle)
        Text(count,style=countStyle,color=colors.primary)
       }
       Box(Modifier.fillMaxWidth().height(4.dp).clip(RoundedCornerShape(50)).background(colors.primary.copy(alpha=.14f))){
        Box(Modifier.fillMaxHeight().fillMaxWidth(fraction.value).background(colors.primary))
       }
      }
      resultButton()
      resetButton()
     }
     }
    }
    item{
     Column(verticalArrangement=Arrangement.spacedBy(8.dp)){
      Text(purposeFor(calc.id).get(lang),style=MaterialTheme.typography.bodyMedium,color=colors.onSurfaceVariant)
      CalculatorIntro(calc,lang,context)
      if(infection && answered in 1 until required){
       OutlinedButton(onClick={
        values=ArrayList(values.map { it.ifBlank { "u" } })
        scope.launch { listState.animateScrollToItem(resultIndex) }
       },modifier=Modifier.fillMaxWidth()){
        Text(t("Позначити незаповнені поля як невідомі","Mark unanswered fields as unknown"))
       }
      }
     }
     var showExample by rememberSaveable{mutableStateOf(false)};TextButton(onClick={showExample=!showExample}){OrthoIcon(R.drawable.ic_info,null,size=OrthoUi.SmallIcon);Spacer(Modifier.width(8.dp));Text(if(criteria)t("Клінічний приклад","Clinical example")else t("Приклад розрахунку","Worked example"));OrthoIcon(if(showExample)R.drawable.ic_up else R.drawable.ic_down,null,size=OrthoUi.SmallIcon)};AnimatedVisibility(showExample,enter=fadeIn(),exit=fadeOut()){Text(exampleFor(calc.id).get(lang),style=MaterialTheme.typography.bodyMedium,color=colors.onSurfaceVariant)}}
   items(calc.fields.size){i->
     val f=calc.fields[i]
     val action=if(i==calc.fields.lastIndex || (calc.id=="traction" && i==1 && !showLimit))
      ImeAction.Done else ImeAction.Next
     val units=ClinicalMath.labUnits(calc.id,i)
     val label=if(units!=null)f.label.get(lang).substringBefore(',') else f.label.get(lang)
     val set:(String)->Unit={v->
      values=if(calc.id==FlapGeometry.ID){
       if(i==0&&values[0]!=v)resetEpoch++
       ArrayList(FlapGeometry.edit(values,i,v))
      }else if(infection)ArrayList(infectionEdit(calc.id,values,i,v)) else ArrayList(values).apply{
       this[i]=v
       if(calc.id=="mess"&&i==1){if(v=="0")this[2]="0" else if(this[2]=="0")this[2]=""}
       if((unionScale(calc.id)||joint)&&i==0&&values[0].isNotBlank()&&values[0]!=v){
        rustBaseline=null
        for(j in 1..lastIndex)this[j]=""
       }
      }
     }
     if(!skipInfectionField(calc.id,values,i)) OrthoCard {
      if(calc.id!="traction"||i!=2)Text(label,style=MaterialTheme.typography.titleMedium,color=colors.onSurface) else if(values[i].isNotBlank())Text(t("Задана межа: ","Set limit: ")+values[i]+t(" кг"," kg"),style=MaterialTheme.typography.labelLarge,color=colors.onSurfaceVariant)
      if(functional&&(i==0||(calc.id!="lefs"&&responseMeaning(calc.id,i)!=responseMeaning(calc.id,i-1))))Text(responseMeaning(calc.id,i).get(lang),style=MaterialTheme.typography.bodySmall,color=colors.onSurfaceVariant)
      if((unionScale(calc.id)||joint) && i>0)rustBaseline?.let{prior->
       Text(t("Було","Before")+" · "+prior[i],style=MaterialTheme.typography.labelLarge,color=colors.primary)
      }
      issues[i]?.let{Text(it.get(lang),style=MaterialTheme.typography.bodyMedium,color=colors.error)}
      fieldHelp(calc.id,i)?.let{Text(it.get(lang),style=MaterialTheme.typography.bodySmall,color=colors.onSurfaceVariant)}
       if(calc.id=="mess"&&i==2&&values[1].isNotBlank()&&values[1]!="0"&&ClinicalMath.measurement(values[2])?.let{it>6}==true)Text(t("Ішемічний компонент ×2","Ischemia component ×2"),style=MaterialTheme.typography.labelLarge,color=colors.primary)
      if(calc.id=="traction"&&i==2){
       TextButton(onClick={showLimit=!showLimit}){Text(if(showLimit)t("Приховати межу","Hide limit")else t("Додати межу вантажу","Add load limit"));OrthoIcon(if(showLimit)R.drawable.ic_up else R.drawable.ic_down,null,size=OrthoUi.SmallIcon)}
       if(showLimit)NumberEntry(f,values[i],lang,set,true,action,done)
      }else if(f.date){
       OutlinedButton(onClick={
        val date=runCatching{java.time.LocalDate.parse(values[i])}.getOrDefault(java.time.LocalDate.now())
        android.app.DatePickerDialog(context,{_,y,m,d->set(java.time.LocalDate.of(y,m+1,d).toString())},date.year,date.monthValue-1,date.dayOfMonth).show()
       },modifier=Modifier.fillMaxWidth(),shape=RoundedCornerShape(OrthoUi.FieldRadius)){OrthoIcon(R.drawable.ic_calendar,null,size=OrthoUi.ActionIcon);Spacer(Modifier.width(10.dp));Text(values[i].ifBlank{t("Оберіть дату","Choose date")})}
      }else if(calc.id=="follow"&&i==1){
       FlowRow(horizontalArrangement=Arrangement.spacedBy(8.dp)){listOf(14 to t("2 тижні","2 weeks"),42 to t("6 тижнів","6 weeks"),90 to t("90 днів","90 days"),180 to t("180 днів","180 days")).forEach{(n,label)->OrthoChoiceChip(selected=values[i]==n.toString(),onClick={set(n.toString())},label={Text(label)})}}
       NumberEntry(f,values[i],lang,set,false,action,done)
      }else if(calc.id in setOf("iss","niss")){
       FlowRow(horizontalArrangement=Arrangement.spacedBy(6.dp)){(0..6).forEach{n->OrthoChoiceChip(selected=values[i]==n.toString(),onClick={set(n.toString())},label={Text(aisLabels[n].get(lang))})}}
      }else if(calc.id=="mess"&&i==2&&values[1]=="0"){
       Text(t("Ішемії немає — 0 год","No ischemia — 0 h"),style=MaterialTheme.typography.bodyMedium,color=colors.onSurfaceVariant)
      }else if(functional){
       FlowRow(horizontalArrangement=Arrangement.spacedBy(6.dp)){f.choices.forEach{choice->OrthoChoiceChip(selected=values[i]==choice.value,onClick={set(choice.value)},label={Text(choice.name.get(lang))})}
        if(values[i].isNotBlank()&&values[i]!="skip")Text(selectedResponse(calc.id,i,values[i],lang),style=MaterialTheme.typography.bodySmall,color=colors.primary)}
      }else if(calc.id=="caprini"){
       CountEntry(f,values[i],lang,set,action,done)
      }else if(f.choices.isNotEmpty()){
       if((calc.id=="renal"&&i==1)||joint){
        FlowRow(horizontalArrangement=Arrangement.spacedBy(8.dp)){f.choices.forEach{c->OrthoChoiceChip(selected=values[i]==c.value,onClick={set(c.value)},label={Text(c.name.get(lang))})}}
       }else f.choices.forEach{c->
        val active=values[i]==c.value
        Surface(shape=RoundedCornerShape(13.dp),color=if(active)colors.primaryContainer else colors.surfaceVariant.copy(alpha=.55f),contentColor=if(active)colors.onPrimaryContainer else colors.onSurface){
         Row(Modifier.fillMaxWidth().selectable(selected=active,onClick={set(c.value)},role=Role.RadioButton).heightIn(min=48.dp).padding(horizontal=10.dp,vertical=8.dp),verticalAlignment=Alignment.CenterVertically){
          OrthoIcon(if(active)R.drawable.ic_radio_on else R.drawable.ic_radio_off,null,tint=if(active)colors.primary else colors.onSurfaceVariant,size=OrthoUi.Radio);Spacer(Modifier.width(OrthoUi.ListIconGap));Text(c.name.get(lang),Modifier.weight(1f),style=MaterialTheme.typography.bodyLarge)
         }
        }
       }
      }else if(units!=null) key(resetEpoch){UnitEntry(units,f,values[i],lang,set,action,done)} else NumberEntry(f,values[i],lang,set,(calc.id=="renal"&&i==3)||(calc.id=="traction"&&i==2),action,done)
      if(calc.id=="lrinec"&&validity[i])Text(t("Бал цього показника: ","Points for this value: ")+labPoints(i,values[i].replace(',' , '.').toDouble()),style=MaterialTheme.typography.labelLarge,color=colors.primary)
     }
    }
    if(functional)item{Text(t("Враховано відповідей: ","Responses counted: ")+values.count{it.isNotBlank()&&it!="skip"}+" / "+calc.fields.size,style=MaterialTheme.typography.bodyMedium,color=colors.primary)}
    item{Surface(color=if(result!=null)colors.primaryContainer else colors.surfaceVariant,shape=RoundedCornerShape(OrthoUi.CardRadius),contentColor=colors.onSurface){Column(Modifier.fillMaxWidth().padding(16.dp),verticalArrangement=Arrangement.spacedBy(7.dp)){
     Text(t("Результат","Result"),style=MaterialTheme.typography.titleMedium)
     if(result!=null){
      val blocked=calc.id=="traction"&&overTractionLimit(values)
      Text(result.substringBefore("\n"),style=MaterialTheme.typography.headlineSmall,color=if(blocked)colors.error else colors.primary);val extra=result.substringAfter("\n","");if(extra.isNotBlank())Text(extra,style=MaterialTheme.typography.bodyMedium);if(interpretation.isNotBlank())Text(interpretation,style=MaterialTheme.typography.bodyMedium,color=if(blocked)colors.error else colors.onSurface)}
     else Text(problem?.get(lang) ?: when{complete->t("Перевірте введені значення","Check entered values");valid->t("Недостатньо відповідей","Not enough responses");else->t("Введіть дані","Enter data")},style=MaterialTheme.typography.bodyMedium)
      if(calc.id==FlapGeometry.ID && result!=null) FlapDimensions(values,lang)
      if(unionScale(calc.id)) {
       val previous=rustBaseline
       if(previous!=null && previous[0]==values[0]){
        Text(t("Попереднє → поточне обстеження","Previous → current examination"),style=MaterialTheme.typography.titleMedium)
        for(i in 1..4) {
         Text(calc.fields[i].label.get(lang)+"  "+previous[i]+" → "+values[i].ifBlank{"—"},style=MaterialTheme.typography.bodyMedium)
        }
        val before=unionTotal(calc.id,previous)
        val after=if(result!=null) unionTotal(calc.id,values).toString() else "—"
        Text(calc.title+"   $before → $after",style=MaterialTheme.typography.titleMedium)
       }
       if(result!=null){
        Text(t("Порівнюйте знімки тієї самої кістки з одного боку тіла. Попередні бали доступні лише до виходу зі шкали або скидання.", "Compare the same bone and side. Prior scores are temporary and cleared when you leave the tool or reset."),style=MaterialTheme.typography.bodySmall)
        OutlinedButton(onClick={
         rustBaseline=values.toList()
         values=arrayListOf(values[0],"","","","")
         scope.launch{listState.animateScrollToItem(3)}
        },modifier=Modifier.fillMaxWidth()){
         Text(if(previous==null)t("Взяти за основу","Use as baseline") else t("Замінити попереднє обстеження","Replace baseline"))
        }
       }
      }
      if(joint) {
       val prior=rustBaseline
       if(prior!=null && result==null) {
        Text(t("Попереднє обстеження","Previous assessment")+" · "+calc.result(prior,lang),style=MaterialTheme.typography.titleMedium)
       }
       if(result!=null){
        Text(t("Порівняння діє до зміни боку, виходу зі шкали або скидання.","Comparison clears on side change, exit or reset."),style=MaterialTheme.typography.bodySmall)
        OutlinedButton(onClick={
         rustBaseline=values.toList()
         values=ArrayList(List(calc.fields.size){ if(it==0)values[0] else "" })
         scope.launch{listState.animateScrollToItem(3)}
        },modifier=Modifier.fillMaxWidth()){
         Text(if(prior==null)t("Взяти за основу","Use as baseline") else t("Оновити основу","Update baseline"))
        }
       }
      }
      if(result!=null) CopyScore(lang=="uk",scoreText(calc.title,result,interpretation,caution))
    }}}
    item{if(caution.isNotEmpty())Text(caution,style=MaterialTheme.typography.bodySmall,color=colors.onSurfaceVariant)}
    item{TextButton(onClick={details=!details}){Text(if(criteria)t("Критерії та першоджерела","Criteria and references")else t("Формула та першоджерела","Formula and references"));Spacer(Modifier.width(8.dp));OrthoIcon(if(details)R.drawable.ic_up else R.drawable.ic_down,null,size=OrthoUi.SmallIcon)}}
    if(details)item{Text(if(criteria)t("Визначення","Definition")else t("Формула","Formula"),style=MaterialTheme.typography.titleMedium);Text(calc.formula,style=MaterialTheme.typography.bodyMedium);Spacer(Modifier.height(8.dp));Text(t("Застосування та обмеження","Use and limitations"),style=MaterialTheme.typography.titleMedium);Text(calc.note.get(lang),style=MaterialTheme.typography.bodyMedium,color=colors.onSurfaceVariant);Spacer(Modifier.height(8.dp));Text(t("Першоджерела","References"),style=MaterialTheme.typography.titleMedium);calc.sources.forEach{(label,url)->TextButton(onClick={runCatching{context.startActivity(Intent(Intent.ACTION_VIEW,url.toUri()))}}){Text(label)}}}
    }
    CompactActions(compactActions,insets,bars,edge,leading={
     OrthoBack(lang, onDirectBack, embedded = true)
     Column(Modifier.weight(1f).padding(horizontal=6.dp).semantics(mergeDescendants=true) {
      contentDescription=calc.title+" · "+count
     },verticalArrangement=Arrangement.spacedBy(4.dp)){
      if(showCount) Row(Modifier.fillMaxWidth(),verticalAlignment=Alignment.CenterVertically,
          horizontalArrangement=if(showTitle) Arrangement.SpaceBetween else Arrangement.Center){
       if(showTitle)Text(calc.title,style=titleStyle,maxLines=1)
       Text(count,style=countStyle,color=colors.primary,maxLines=1)
      }
      Box(Modifier.fillMaxWidth().height(4.dp).clip(RoundedCornerShape(50))
          .background(colors.primary.copy(alpha=.14f))) {
       Box(Modifier.fillMaxHeight().fillMaxWidth(fraction.value)
           .clip(RoundedCornerShape(50)).background(colors.primary))
      }
     }
    },trailing={
     resultButton()
     resetButton()
     FavoriteButton(calc.title,calc.id in favoriteIds,lang){onFavorite(calc.id)}
    })
   }
  }
 }
}

@Composable private fun FlapDimensions(v:List<String>,lang:String){
 val rows=remember(v){FlapGeometry.dimensions(v[0],v[1].toInt())}
 val span=rows.maxOf{it.halfMm}.toFloat()
 val colors=MaterialTheme.colorScheme
 Text(tr(lang,"Порівняння довжин","Relative lengths"),style=MaterialTheme.typography.titleMedium)
 rows.forEachIndexed{i,row->
  Column(Modifier.fillMaxWidth(),verticalArrangement=Arrangement.spacedBy(4.dp)){
   Text(row.name(lang=="uk"),style=MaterialTheme.typography.bodyMedium)
   Text(row.value(lang=="uk"),style=MaterialTheme.typography.titleSmall)
   Box(Modifier.fillMaxWidth().height(7.dp).clip(RoundedCornerShape(4.dp)).background(colors.onSurface.copy(alpha=.08f))){
    Box(Modifier.fillMaxHeight().fillMaxWidth(row.halfMm/span).background(if(i==0)colors.secondary else colors.primary))
   }
  }
 }
 Text(tr(lang,"Смуги показують співвідношення розмірів. Для розмітки на шкірі скористайтеся лінійкою.",
  "Bars show proportions only. Use a ruler for skin marking."),style=MaterialTheme.typography.bodySmall)
}

@OptIn(ExperimentalLayoutApi::class)
@Composable private fun UnitEntry(units:ClinicalMath.LabUnits,f:Field,value:String,lang:String,set:(String)->Unit,action:ImeAction,actions:KeyboardActions){
 var alt by rememberSaveable { mutableStateOf(false) }
 var raw by rememberSaveable { mutableStateOf<String?>(null) }
 val number=ClinicalMath.measurement(value,f.whole)
 val invalid=value.isNotEmpty() && (number==null || number !in f.min..f.max)
 fun display(n:Double):String {
  val s=String.format(Locale.ROOT,"%.6f",n).trimEnd('0').trimEnd('.')
  return if(lang=="uk") s.replace('.',',') else s
 }
 // Unit switches only change the display. Keep the user's alternate text
 // and the full-precision calculation value separate until the next edit.
 FlowRow(horizontalArrangement=Arrangement.spacedBy(8.dp)){
  OrthoChoiceChip(selected=!alt,onClick={alt=false},label={Text(units.base)})
  OrthoChoiceChip(selected=alt,onClick={alt=true},label={Text(units.alternate)})
 }
 val shown=when {
  alt -> raw ?: number?.let { display(units.toAlternate(it)) } ?: value
  raw!=null && number!=null -> display(number)
  else -> value
 }
 OutlinedTextField(value=shown,onValueChange={ text ->
  raw=if(alt) text else null
  set(if(alt) units.toBase(text) else text)
 },modifier=Modifier.fillMaxWidth(),singleLine=true,textStyle=MaterialTheme.typography.bodyLarge,
 isError=invalid,shape=RoundedCornerShape(OrthoUi.FieldRadius),
 placeholder={Text(tr(lang,"Введіть значення","Enter value"))},
 suffix={Text(if(alt)units.alternate else units.base)},
 keyboardOptions=KeyboardOptions(keyboardType=if((alt&&units.wholeAlternate)||(!alt&&f.whole))KeyboardType.Number else KeyboardType.Decimal,imeAction=action),keyboardActions=actions)
 if(invalid)Text(tr(lang,"Перевірте число та одиниці вимірювання","Check the value and units"),color=MaterialTheme.colorScheme.error,style=MaterialTheme.typography.bodySmall)
 else if(alt&&number!=null)Text(tr(lang,"Для формули ≈ ","For calculation ≈ ")+display(number)+" "+units.base,style=MaterialTheme.typography.bodySmall,color=MaterialTheme.colorScheme.onSurfaceVariant)
}
@Composable private fun NumberEntry(f:Field,value:String,lang:String,onChange:(String)->Unit,optional:Boolean,action:ImeAction,actions:KeyboardActions){
 val parsed=ClinicalMath.measurement(value,f.whole)
 val invalid=value.isNotBlank()&&(parsed==null||parsed !in f.min..f.max)
 val hint=if(f.whole)tr(lang,"Ціле число від ","Whole number from ")+f.min.toInt()+tr(lang," до "," to ")+f.max.toInt()
  else tr(lang,"Допустимий діапазон: ","Allowed range: ")+fmt(f.min)+"–"+fmt(f.max)
 OutlinedTextField(value=value,onValueChange=onChange,modifier=Modifier.fillMaxWidth(),singleLine=true,textStyle=MaterialTheme.typography.bodyLarge,shape=RoundedCornerShape(OrthoUi.FieldRadius),isError=invalid,placeholder={Text(if(optional)tr(lang,"Необов’язково","Optional")else tr(lang,"Введіть значення","Enter value"))},supportingText=if(invalid){{Text(hint)}}else null,keyboardOptions=KeyboardOptions(keyboardType=if(f.whole)KeyboardType.Number else KeyboardType.Decimal,imeAction=action),keyboardActions=actions)
}

private val aisLabels=listOf(l("0 — ушкодження відсутнє","0 — no injury"),l("1 — незначне","1 — minor"),l("2 — помірне","2 — moderate"),l("3 — серйозне","3 — serious"),l("4 — тяжке","4 — severe"),l("5 — критичне","5 — critical"),l("6 — максимальна тяжкість","6 — maximal severity"))
private fun countsComplete(id:String,v:List<String>):Boolean {
 if(id !in setOf("DASH","QuickDASH","lefs"))return true
 val n=v.count{it.toIntOrNull()!=null}
 return when(id){"DASH"->n in 27..30;"QuickDASH"->n in 10..11;else->n==20}
}
// Topic identifiers for transferring scores from the official forms, not replacement questionnaire items.
private val dashTopics=listOf(l("Відкривання банки","Jar opening"),
 l("Письмо","Handwriting"),
 l("Ключ у замку","Key manipulation"),
 l("Приготування їжі","Meal preparation"),
 l("Важкі двері","Heavy door"),
 l("Предмет над головою","Overhead reach"),
 l("Важка хатня робота","Strenuous housework"),
 l("Садові роботи","Gardening"),
 l("Застилання ліжка","Bed preparation"),
 l("Перенесення сумки","Bag carrying"),
 l("Перенесення важкого предмета","Heavy load carrying"),
 l("Лампочка над головою","Overhead lightbulb"),
 l("Догляд за волоссям","Hair care"),
 l("Гігієна спини","Back hygiene"),
 l("Одягання светра","Pullover dressing"),
 l("Нарізання їжі","Food cutting"),
 l("Легке дозвілля","Low-effort leisure"),
 l("Дозвілля з навантаженням на руку","Loaded upper-limb recreation"),
 l("Дозвілля з вільними рухами руки","Free arm motion recreation"),
 l("Пересування транспортом","Transport access"),
 l("Інтимна активність","Intimacy"),
 l("Соціальне життя","Social participation"),
 l("Робота та щоденні справи","Work and daily tasks"),
 l("Біль верхньої кінцівки","Upper-limb pain"),
 l("Біль при конкретній дії","Activity-related pain"),
 l("Парестезії","Paresthesia"),
 l("Слабкість","Weakness"),
 l("Скутість","Stiffness"),
 l("Сон через біль","Pain-related sleep"),
 l("Самооцінка можливостей","Perceived capability"))
private val quickDashTopics=listOf(l("Відкривання банки","Jar opening"),
 l("Важка хатня робота","Strenuous housework"),
 l("Перенесення сумки","Bag carrying"),
 l("Гігієна спини","Back hygiene"),
 l("Нарізання їжі","Food cutting"),
 l("Дозвілля з навантаженням на руку","Loaded upper-limb recreation"),
 l("Соціальне життя","Social participation"),
 l("Робота та щоденні справи","Work and daily tasks"),
 l("Біль верхньої кінцівки","Upper-limb pain"),
 l("Парестезії","Paresthesia"),
 l("Сон через біль","Pain-related sleep"))
private val lefsTopics=listOf(l("Робота, навчання, побут","Work, study, household"),
 l("Хобі та спорт","Recreation and sports"),
 l("Вхід і вихід з ванни","Bath transfer"),
 l("Ходьба в приміщенні","Indoor walking"),
 l("Взуття та шкарпетки","Footwear"),
 l("Присідання","Squat"),
 l("Піднімання предмета з підлоги","Floor lift"),
 l("Легка хатня робота","Light domestic tasks"),
 l("Важка хатня робота","Strenuous domestic tasks"),
 l("Посадка в автомобіль","Car transfer"),
 l("Ходьба: два квартали","Two-block distance"),
 l("Ходьба: одна миля","One-mile distance"),
 l("Сходи: десять сходинок","Ten steps"),
 l("Стояння: одна година","Hour of standing"),
 l("Сидіння: одна година","Hour of sitting"),
 l("Біг рівною поверхнею","Level-surface running"),
 l("Біг нерівною поверхнею","Uneven-surface running"),
 l("Зміна напрямку під час бігу","Running turns"),
 l("Підскоки","Hopping"),
 l("Перевертання в ліжку","Bed mobility"))
private fun functionalCounts(original:Calc):Calc{
 val lefs=original.id=="lefs";val total=if(lefs)20 else if(original.id=="QuickDASH")11 else 30
 val choices=(if(lefs)0..4 else 1..5).map{Choice(it.toString(),l(it.toString(),it.toString()))}+
  if(lefs) emptyList() else listOf(Choice("skip",l("Пропущено","Omitted")))
 val topics=when(original.id){"lefs"->lefsTopics;"QuickDASH"->quickDashTopics;else->dashTopics}
 val fields=(1..total).map{n->val topic=topics[n-1];Field(l("$n. "+topic.uk,"$n. "+topic.en),choices)}
 return original.copy(fields=fields,result={v,_->val scores=v.mapNotNull{it.toIntOrNull()};if(lefs){ClinicalMath.lefs(scores).toString()+" / 80"}else fmt(ClinicalMath.dash(scores.size,scores.sum(),original.id=="QuickDASH"))+" / 100"})
}
private fun purposeFor(id:String):L=when(id){
 in assessments->assessments.getValue(id).let{l(it.purposeUk,it.purposeEn)}
 "fri-criteria"->l("Оцініть інфекцію, пов’язану з переломом, із фіксатором або без нього. Відрізняйте глибокі зразки від поверхневих мазків.",
  "Assess infection related to a fracture with or without fixation. Distinguish deep specimens from superficial swabs.")
 "pji"->l("Критерії Parvizi 2018 для ендопротеза кульшового або колінного суглоба. Виберіть етап обстеження. Парні альтернативні показники враховано один раз.",
  "Parvizi 2018 criteria for hip or knee arthroplasty. Select the assessment stage. Alternative tests in one item contribute only once.")
 "ebjis"->l("Зіставте клінічні ознаки, аналізи й дослідження за EBJIS 2021. Окремо позначте чинники, що можуть спотворити результати.",
  "Review clinical findings and investigations under EBJIS 2021. Identify conditions that could confound interpretation.")
 "triss"->l("Зіставлення результатів лікування дорослих після травми. Введіть остаточний ISS та показники одного огляду при надходженні.",
  "Adult trauma outcome audit. Enter the definitive ISS and observations from the same initial assessment on arrival.")
 "mrust"->l("Оцініть кожен із чотирьох кортикальних шарів на прямому та бічному знимках. Порівнюйте той самий перелом у тих самих проєкціях.",
  "Grade four cortices on AP and lateral views. Compare the same fracture in matched projections.")
 "nuss"->l("Оцінка складности вже встановленого незрощення. Виберіть один варіянт у кожному полі. За відсутности даних залиште поле порожнім.",
  "Grade the complexity of established non-union. Choose one answer per field. Leave missing observations blank.")
 "shock"->l("Порівняйте одночасно виміряні ЧСС і систолічний АТ у дорослого з травмою.","Use simultaneous heart rate and systolic BP in an adult with trauma.")
 "abi"->l("Оцініть одну ногу в спокої лежачи. Введіть доплерівські систолічні тиски на цій стопі й обох руках.","Assess one leg at rest with the patient supine. Enter Doppler systolic pressures at that ankle and both arms.")
 "api"->l("Допоміжна оцінка за стабільної гемодинаміки. За ішемії або неконтрольованої кровотечі не чекайте розрахунку.",
    "Adjunct for stable patients. Never wait for a score in limb ischaemia or uncontrolled bleeding.")
 "delta"->l("Використовуйте одночасні вимірювання. За клінічно встановленого компартмент-синдрому не чекайте розрахунку.",
    "Use simultaneous pressures. Do not wait for a calculation if acute compartment syndrome is clinically established.")
 "rts"->l("Введіть фактичні показники з одного огляду. За відсутности надійної GCS або частоти спонтанного дихання не обчислюйте бал.",
    "Enter raw observations from one assessment. Do not calculate if GCS or spontaneous respiratory rate cannot be reliably assessed.")
 "infant"->l("ВООЗ: маса до довжини (WLZ) та маса до віку (WAZ).","WHO: weight-for-length (WLZ) and weight-for-age (WAZ).")
 "bmi_child"->l("Оцінка ІМТ з урахуванням статі й точного віку за таблицями CDC.","BMI assessment using sex and exact age in CDC reference tables.")
 "bmi"->l("Співвідношення маси тіла до квадрата зросту. Для дорослих від 20 років — категорії CDC; для дітей потрібні перцентилі.","Weight relative to squared height. CDC adult categories from age 20; children require percentiles.")
 "traction"->l("Орієнтовний вантаж 10% маси тіла для обраної методики витяжіння при діафізарному переломі стегна.","Reference load of 10% body weight for the selected femoral shaft traction method.")
 "gcs"->l("Оцінка рівня свідомості за трьома незалежними реакціями. 3–15 балів; NT не є нулем.","Level of consciousness using three independent responses. 3–15 points; NT is not zero.")
 "iss"->l("Анатомічна тяжкість травми в різних ділянках тіла. Потрібні встановлені коди AIS.","Anatomical injury severity across body regions. Established AIS codes are required.")
 "niss"->l("Тяжкість трьох найбільш серйозних ушкоджень незалежно від їх локалізації.","Severity of the three most serious injuries regardless of location.")
 "mess"->l("Оцінка тяжкого ушкодження кінцівки за станом тканин, перфузією, шоком і віком.","Assessment of severe limb injury using tissue injury, perfusion, shock and age.")
 "lrinec"->l("За підозри на некротизувальну інфекцію негайно залучіть хірурга. Не чекайте на результати аналізів або суму балів.","If necrotising infection is suspected, obtain immediate surgical review. Do not wait for laboratory results or the total score.")
 "renal"->l("Оцінка функції нирок у дорослих. eGFR нормована на площу поверхні тіла; CrCl — окрема оцінка кліренсу креатиніну.","Adult renal function. eGFR is indexed to body surface area; CrCl is a separate estimate of creatinine clearance.")
 "DASH","QuickDASH"->l("Самооцінка функції та симптомів верхньої кінцівки за офіційною анкетою. 0 — найкращий, 100 — найгірший результат.","Patient-reported upper-limb function and symptoms using the official form. 0 is best; 100 is worst.")
 "lefs"->l("Самооцінка функції нижньої кінцівки. 0 — найгірша, 80 — найкраща функція.","Patient-reported lower-limb function. 0 is worst; 80 is best.")
 "rust"->l("Динаміка зрощення діафізарного перелому довгої кістки за чотирма кортикальними поверхнями. Оберіть кістку.","Serial healing assessment of a long-bone shaft fracture using four cortices. Select the bone.")
 "caprini"->l("Підрахунок балів ризику венозної тромбоемболії за підтвердженими пунктами форми Caprini 2013.","Total VTE risk points from confirmed items on the Caprini 2013 worksheet.")
 else->l("Визначте дату огляду від дня травми, операції чи попереднього контролю.","Schedule review from the date of injury, operation or previous assessment.")
}
private fun selectedResponse(id:String,i:Int,value:String,lang:String):String{
 val n=value.toIntOrNull()?:return ""
 val quick=id=="QuickDASH";val item=i+1
 val labels=when{
  id=="lefs"->listOf(l("Неможливо або вкрай важко","Unable or extreme difficulty"),l("Значні труднощі","Considerable difficulty"),l("Помірні труднощі","Moderate difficulty"),l("Невеликі труднощі","Slight difficulty"),l("Без труднощів","No difficulty"))
  item==(if(quick)7 else 22)->listOf(l("Не заважає","No interference"),l("Трохи","Slight"),l("Помірно","Moderate"),l("Значно","Substantial"),l("Максимально","Extreme"))
  item==(if(quick)8 else 23)->listOf(l("Без обмежень","Unrestricted"),l("Легкі","Slight limitation"),l("Помірні","Moderate limitation"),l("Значні","Severe limitation"),l("Неможливо","Unable"))
  !quick&&item==30->listOf(l("Повністю не згоден","Strongly disagree"),l("Не згоден","Disagree"),l("Нейтрально","Neutral"),l("Згоден","Agree"),l("Повністю згоден","Strongly agree"))
  item in (if(quick)9..10 else 24..28)->listOf(l("Немає симптомів","No symptoms"),l("Легкі","Mild"),l("Помірні","Moderate"),l("Тяжкі","Severe"),l("Максимальні","Extreme"))
  item==(if(quick)11 else 29)->listOf(l("Без труднощів","No difficulty"),l("Легкі","Mild"),l("Помірні","Moderate"),l("Тяжкі","Severe"),l("Неможливо спати","Unable to sleep"))
  else->listOf(l("Без труднощів","No difficulty"),l("Легкі","Mild"),l("Помірні","Moderate"),l("Тяжкі","Severe"),l("Неможливо","Unable"))
 }
 return "$n — "+(labels.getOrNull(if(id=="lefs")n else n-1)?.get(lang)?:"")
}
private fun responseMeaning(id:String,i:Int):L{
 if(id=="lefs")return l("0 — неможливо / вкрай важко; 1 — значні; 2 — помірні; 3 — невеликі труднощі; 4 — без труднощів.","0 — unable/extreme difficulty; 1 — considerable; 2 — moderate; 3 — slight; 4 — no difficulty.")
 val n=i+1
 val quick=id=="QuickDASH"
 return when{
  n==(if(quick)7 else 22)->l("Соціальна активність: 1 — не заважає, 2 — трохи, 3 — помірно, 4 — значно, 5 — максимально.","Social activity: 1 — no interference, 2 — slight, 3 — moderate, 4 — substantial, 5 — extreme.")
  n==(if(quick)8 else 23)->l("Робота / повсякденна активність: 1 — без обмежень, 2 — легкі, 3 — помірні, 4 — значні, 5 — неможливо.","Work / daily activity: 1 — unrestricted, 2 — slight, 3 — moderate, 4 — substantial, 5 — unable.")
  n==(if(quick)11 else 29)->l("Сон: 1 — без труднощів, 2 — легкі, 3 — помірні, 4 — тяжкі, 5 — неможливо спати.","Sleep: 1 — no difficulty, 2 — mild, 3 — moderate, 4 — severe, 5 — unable to sleep.")
  !quick&&n==30->l("Самооцінка: 1 — повністю не згоден, 2 — не згоден, 3 — нейтрально, 4 — згоден, 5 — повністю згоден.","Self-perception: 1 — strongly disagree, 2 — disagree, 3 — neutral, 4 — agree, 5 — strongly agree.")
  n in (if(quick)9..10 else 24..28)->l("Вираженість симптомів: 1 — відсутні, 2 — легкі, 3 — помірні, 4 — тяжкі, 5 — максимальні.","Symptom intensity: 1 — none, 2 — mild, 3 — moderate, 4 — severe, 5 — extreme.")
  else->l("Труднощі виконання дії: 1 — немає, 2 — легкі, 3 — помірні, 4 — тяжкі, 5 — неможливо.","Activity difficulty: 1 — none, 2 — mild, 3 — moderate, 4 — severe, 5 — unable.")
 }
}
private fun labPoints(i:Int,x:Double):Int=ClinicalMath.lrinecComponent(i,x)
private fun resultSafety(id:String,lang:String):String=when(id){
 in assessments->assessments.getValue(id).let{tr(lang,it.noteUk,it.noteEn)}
 in infectionForms->tr(lang,"Відсутність підтвердження не виключає інфекції. Зіставте висновок із перебігом хвороби, якістю зразків і попереднім уживанням антибіотиків.",
  "Lack of confirmation does not exclude infection. Review the clinical course, specimen quality and prior antibiotic exposure.")
 "triss"->tr(lang,"Для аудиту груп пацієнтів. Не використовуйте для сортування, обмеження допомоги чи прогнозу конкретному пацієнтові.",
  "For cohort audit only. Do not use for triage, limits on care or individual prognosis.")
 "mrust"->tr(lang,"Бал сам собою не підтверджує зрощення й не визначає дозволеного навантаження.",
  "The score alone cannot confirm union or determine weight-bearing.")
 "nuss"->tr(lang,"NUSS не встановлює інфекції й не є показанням до ампутації чи конкретного способу лікування.",
  "NUSS cannot diagnose infection or determine amputation or a specific treatment.")
 "shock"->tr(lang,"Низький SI не виключає кровотечі чи шоку. У травмованих віком ≥65 років систолічний АТ <110 мм рт. ст. є ознакою високого ризику. Для рішення щодо трансфузії оцініть перфузію, ознаки крововтрати й відповідь на реанімаційні заходи.","Low SI cannot exclude bleeding or shock. In injured adults aged ≥65 years, systolic BP <110 mmHg is a high-risk finding. Assess perfusion, evidence of blood loss and response to resuscitation when deciding on transfusion.")
 "abi"->tr(lang,"ABI у спокої не виключає гострого травматичного ушкодження судин. За незагойної рани або підозри на хронічну ішемію, що загрожує кінцівці, терміново оцініть перфузію, зокрема пальцевий тиск і пальце-плечовий індекс із записом пульсових хвиль.","Resting ABI cannot rule out acute traumatic vascular injury. With a nonhealing wound or suspected chronic limb-threatening ischaemia, promptly assess perfusion including toe pressure and toe–brachial index with waveforms.")
 "api"->tr(lang,"Негайно зупиніть масивну кровотечу. За деформації й відсутнього пульсу відновіть вісь, шинуйте й повторіть судинний огляд. Не затримуйте реваскуляризацію.","Control major bleeding immediately. Realign and splint a deformed pulseless limb and repeat the vascular examination. Do not delay revascularisation.")
 "delta"->tr(lang,"Клінічно встановлений гострий компартмент-синдром потребує негайної декомпресії незалежно від ΔP.","Clinically established acute compartment syndrome requires immediate decompression regardless of ΔP.")
 "rts"->tr(lang,"Бал не визначає індивідуальної ймовірности виживання. Не відкладайте невідкладну допомогу.","This score does not predict individual survival. Never delay emergency care.")
 "infant"->tr(lang,"Для доношених дітей без набряків; при недоношеності — коригований вік або спеціальна шкала.","Term infants without oedema; for prematurity use corrected age or appropriate reference.")
 "gcs"->tr(lang,"Оцінювати після стабілізації; врахувати седацію й інтубацію.","Assess after stabilization; consider sedation and intubation.")
 "mess"->tr(lang,"Рішення про ампутацію не ґрунтується лише на MESS.","MESS alone does not determine amputation.")
 "lrinec"->tr(lang,"Низький бал не виключає некротизуючу інфекцію.","A low score does not exclude necrotizing infection.")
 "renal"->tr(lang,"Лише за стабільного креатиніну. Не застосовуйте при ГУН, вагітності чи діалізі. Для дозування звірте метод і одиниці з інструкцією препарату. Якщо eGFR близька до порога зміни дози, розгляньте уточнення за креатиніном і цистатином C.",
  "Stable creatinine only. Exclude AKI, pregnancy and dialysis. Match the estimate and units to the drug label. Near an eGFR dosing threshold, consider confirmation with combined creatinine–cystatin C eGFR.")
 "rust"->tr(lang,"Режим навантаження визначайте за динамікою зрощення, болем і стабільністю фіксації.","Base weight-bearing progression on serial healing, pain and fixation stability.")
 else->tr(lang,"Профілактика ВТЕ залежить від операції та ризику кровотечі.","VTE prophylaxis depends on procedure and bleeding risk.")
}
private fun resultMeaning(id:String,v:List<String>,lang:String):String=when(id){
 in assessments->assessments.getValue(id).assess(v).let{tr(lang,it.detailUk,it.detailEn)}
 in infectionForms->infectionForms.getValue(id).explanation(v,lang=="uk")
 "triss"->{
  val r=trissReport(v)
  val name=if(r.mechanism=="blunt")tr(lang,"Тупа травма","Blunt trauma")else tr(lang,"Проникна травма","Penetrating trauma")
  name+" · MTOS 1995 · "+tr(lang,"вікова межа 55 років. Коефіцієнти залежать від механізму травми.",
    "age cut-off 55 years. Coefficients depend on the injury mechanism.")
 }
 "mrust"->v.drop(1).joinToString(" + ")+" = "+unionTotal(id,v)+tr(lang,
  " · Кожен шар оцінюють від 1 до 4. Не порівнюйте суму зі звичайною RUST (4–12).",
  " · Each cortex is scored from 1 to 4. Do not compare totals with standard RUST (4–12).")
 "nuss"->{
  val scores=v.drop(1).mapIndexed{i,x->NonunionScore.items[i].choices[x.toInt()].points}
  val bone=scores.take(8).sum()
  val soft=scores[8]
  val patient=scores.drop(9).sum()
  tr(lang,"Кістка · $bone, м’які тканини · $soft, чинники пацієнта · $patient.",
   "Bone · $bone, soft tissue · $soft, patient factors · $patient.")+" 2 × ($bone + $soft + $patient) = "+scores.sum()*2
 }
 "shock"->if(p(v,1)<90)
  tr(lang,"Систолічний АТ <90 мм рт. ст. Високий ризик при травмі незалежно від SI. Негайно оцініть перфузію та зупиніть загрозливу кровотечу.",
   "Systolic BP <90 mmHg. High-risk trauma finding regardless of SI. Assess perfusion immediately and control life-threatening bleeding.")
 else if(p(v,0)>p(v,1))
  tr(lang,"ЧСС перевищує систолічний АТ за числовим значенням. Це ознака високого ризику при травмі. Негайно оцініть перфузію та можливу кровотечу.",
   "Heart rate exceeds systolic BP numerically, a high-risk field triage finding in adult trauma. Reassess perfusion and possible haemorrhage immediately.")
 else tr(lang,"ЧСС за числовим значенням не перевищує систолічний АТ. Оцініть ознаки гіпоперфузії та зміни в часі.",
   "Heart rate does not exceed systolic BP numerically. Assess for hypoperfusion and review serial readings.")
 "abi"->when(ankleIndex(v)){
  in 0..90 -> tr(lang,"≤0,90 · Патологічний результат. Можливе захворювання периферичних артерій.","≤0.90 · Abnormal. Consider peripheral artery disease.")
  in 91..99 -> tr(lang,"0,91–0,99 · Межовий результат. За симптомів під час ходьби розгляньте ABI після навантаження.","0.91–0.99 · Borderline. Consider exercise ABI for exertional symptoms.")
  in 100..140 -> tr(lang,"1,00–1,40 · Нормальний діапазон у спокої. За симптомів під час ходьби розгляньте ABI після навантаження.","1.00–1.40 · Normal resting range. Consider exercise ABI for exertional symptoms.")
  else -> tr(lang,">1,40 · Імовірна нестисливість артерій. За підозри на артеріальну хворобу визначте пальце-плечовий індекс із реєстрацією пульсових хвиль.",">1.40 · Likely noncompressible arteries. Obtain a toe–brachial index with waveforms if PAD is suspected.")
 }
 "api"->if(ClinicalMath.apiBelowCutoff(p(v,0),p(v,1)))
  tr(lang,"API <0,90 · Підозра на ушкодження артерії. Потрібна термінова судинна оцінка та візуалізація, якщо це не затримає невідкладного втручання.",
   "API <0.90 · Suspect arterial injury. Arrange urgent vascular assessment and imaging if this will not delay emergency intervention.")
 else tr(lang,"API ≥0,90 · Ушкодження артерії не виключено. Асиметрія пульсу або інші підозрілі ознаки потребують негайної судинної оцінки незалежно від API.",
   "API ≥0.90 · Arterial injury remains possible. Unequal pulses or other suspicious findings require immediate vascular evaluation regardless of API.")
 "delta"->{
  val delta=ClinicalMath.deltaPressure(p(v,0),p(v,1))
  val risk=when {
   delta<30 -> tr(lang,"ΔP <30 · Підвищений ризик гострого компартмент-синдрому. Негайно оцініть показання до фасціотомії з огляду на клінічну динаміку.","ΔP <30 · Increased risk of acute compartment syndrome. Assess the need for immediate fasciotomy in light of the clinical trajectory.")
   delta==30 -> tr(lang,"ΔP = 30 · Межове значення. За підозри негайно повторіть огляд і продовжуйте серійний контроль.","ΔP = 30 · Borderline. If suspicion persists, re-examine immediately and continue serial monitoring.")
   else -> tr(lang,"ΔP >30 · Окреме вимірювання не виключає компартмент-синдрому. Врахуйте динаміку симптомів.","ΔP >30 · A single measurement cannot exclude compartment syndrome. Assess the clinical trend.")
  }
  risk+if(p(v,1)>40) tr(lang,"\nТиск у ложі >40 мм рт. ст. За BOASt слід терміново розглянути декомпресію.","\nCompartment pressure >40 mmHg. BOASt advises considering urgent decompression.") else ""
 }
 "rts"->{
  val r=revised(v)
  tr(lang,"Коди GCS / АТ / ЧД","GCS / SBP / RR codes")+" · "+r.gcsCode+" / "+r.sbpCode+" / "+r.rrCode+
   tr(lang,"\nT-RTS застосовують для сортування, зважену RTS — для аналізу наслідків травми. Менший бал означає тяжчі фізіологічні порушення.",
    "\nT-RTS supports triage. Weighted RTS is used in outcome analysis. Lower scores indicate greater physiological derangement.")
 }
 "infant"->{val x=InfantGrowth.calculate(p(v,0),p(v,1),d(v,2),d(v,3));if(kotlin.math.abs(x.wlz)>5||x.waz< -6||x.waz>5)tr(lang,"Значення поза межами перевірки ВООЗ. Повторіть вимірювання.","Outside WHO plausibility flags. Repeat measurements.")else{val w=when{ x.wlz< -3->l("Тяжке виснаження","Severe wasting");x.wlz< -2->l("Помірне виснаження","Moderate wasting");x.wlz>3->l("Ожиріння","Obesity");x.wlz>2->l("Надлишкова маса","Overweight");x.wlz>1->l("Ризик надлишкової маси","Risk of overweight");else->l("Маса до довжини в межах нормативу","Weight-for-length within reference")};val a=when{x.waz< -3->l("Виражено низька маса за віком","Severely low weight-for-age");x.waz< -2->l("Низька маса за віком","Low weight-for-age");else->l("Немає низької маси за віком","No low weight-for-age")};"WLZ: "+w.get(lang)+"\nWAZ: "+a.get(lang)}}

 "bmi_child"->{val x=PediatricBmi.calculate(p(v,0),p(v,1)*12+p(v,2),d(v,3),d(v,4));when(x.category){0->tr(lang,"<P5 — недостатня маса","<P5 — underweight");1->tr(lang,"P5–<P85 — нормальна маса","P5–<P85 — healthy weight");2->tr(lang,"P85–<P95 — надлишкова маса","P85–<P95 — overweight");3->tr(lang,"≥P95 — ожиріння","≥P95 — obesity");else->tr(lang,"Тяжке ожиріння: ≥120% P95 або ІМТ ≥35.","Severe obesity: ≥120% P95 or BMI ≥35.")}}

 "bmi"->{val n=ClinicalMath.bmi(d(v,1),d(v,2));when(ClinicalMath.bmiCategory(n)){0->tr(lang,"<18,5 — недостатня маса тіла","<18.5 — underweight");1->tr(lang,"18,5–<25 — нормальна маса тіла","18.5–<25 — healthy weight");2->tr(lang,"25–<30 — надлишкова маса тіла","25–<30 — overweight");3->tr(lang,"30–<35 — ожиріння I класу","30–<35 — obesity class I");4->tr(lang,"35–<40 — ожиріння II класу","35–<40 — obesity class II");else->tr(lang,"≥40 — ожиріння III класу","≥40 — obesity class III")}}
 "traction"->{
  val method=if(v[0]=="0")
   tr(lang,"AO · Підтримувальне скелетне витяжіння. Контролюйте довжину й вісь стегна.","AO · Maintenance skeletal traction. Check femoral length and alignment.")
  else tr(lang,"RCH · Шкірне витяжіння. Вантаж має висіти вільно. Щогодини документуйте біль і нейроваскулярний статус.","RCH · Skin traction. Keep weights hanging freely. Document pain and neurovascular status hourly.")
  if(overTractionLimit(v)) tr(lang,"Межу перевищено. Не застосовуйте розрахований вантаж. Перевірте призначення.","Limit exceeded — do not apply the calculated load. Check the prescription.")
  else method
 }
 "gcs"->{
  val n=ClinicalMath.gcs(p(v,0),p(v,1),p(v,2))
  val assessment=when{
   n==null -> tr(lang,"Запишіть кожний компонент і причину NT. Не підставляйте 0 чи 1 для обчислення суми.","Record each component and why it was untestable. Do not substitute 0 or 1 to calculate a total.")
   n<=8 -> tr(lang,"ЧМТ · Тяжка (3–8). Негайно залучіть фахівця з розширеного забезпечення прохідности дихальних шляхів.","TBI · Severe (3–8). Involve a clinician skilled in advanced airway management immediately.")
   n<=12 -> tr(lang,"ЧМТ · Середньої тяжкости (9–12).","TBI · Moderate (9–12).")
   else -> tr(lang,"ЧМТ · Легкий ступінь за GCS (13–15). Оцініть також інші показання до КТ.","TBI · Mild range by GCS (13–15). Check other CT indications as well.")
  }
  val imaging=when {
   n==null || n==15 -> ""
   n<=12 -> tr(lang,"\nВід 16 років за початкової GCS ≤12 у приймальному відділенні виконайте КТ голови впродовж 1 год від виявлення критерію.","\nAge ≥16 with initial ED GCS ≤12 after head injury requires head CT within 1 hour of identifying this finding.")
   else -> tr(lang,"\nВід 16 років за GCS <15 через 2 год після травми голови виконайте КТ голови впродовж 1 год від виявлення критерію.","\nAge ≥16 with GCS <15 at 2 hours after head injury requires head CT within 1 hour of identifying this finding.")
  }
  assessment+imaging
 }
 "iss","niss"->{val scores=v.map{it.toInt()}.sortedDescending().take(3);val n=ClinicalMath.injury(v.map{it.toInt()});val equation=if(6 in scores)tAIS6(lang)else scores.joinToString(" + "){"$it²"}+" = "+n;equation+"\n"+tr(lang,"0 — немає закодованих травм; до 75 — найбільша анатомічна тяжкість. Це не фізіологічна оцінка чи індивідуальна ймовірність смерті.","0 = no coded injury; up to 75 = greatest anatomical severity. Not a physiological assessment or individual mortality probability.")}
 "mess"->{val ischemia=p(v,1)*(if(d(v,2)>6)2 else 1);val agePoints=if(p(v,4)<30)0 else if(p(v,4)<=50)1 else 2;val n=ClinicalMath.mess(p(v,0),p(v,1),d(v,2),p(v,3),p(v,4));tr(lang,"Тканини / ішемія / шок / вік: ","Tissue / ischemia / shock / age: ")+p(v,0)+" + "+ischemia+" + "+p(v,3)+" + "+agePoints+" = "+n+"\n"+tr(lang,"Поріг ≥7 історичний; рішення щодо реконструкції або ампутації не визначається лише балом.","Historical threshold ≥7; reconstruction or amputation cannot be determined by score alone.")}
 "lrinec"->{
  val points=v.indices.map { labPoints(it,d(v,it)) }
  val n=points.sum()
  val message=when {
   n>=8 -> tr(lang,"≥8 · Високий бал. За клінічної підозри негайно оцініть показання до хірургічної ревізії.","≥8 · High score. If clinically suspected, immediately assess the need for operative exploration.")
   n>=6 -> tr(lang,"6–7 · Підозра посилюється. Потрібен негайний огляд хірурга.","6–7 · Heightened suspicion. Arrange immediate surgical review.")
   else -> tr(lang,"0–5 · За клінічної підозри негайно залучіть хірурга навіть за низького бала.","0–5 · If clinical suspicion persists, obtain immediate surgical review despite the low score.")
  }
  message+"\n"+tr(lang,"СРБ / лейкоцити / Hb / Na / креатинін / глюкоза","CRP / WBC / Hb / Na / creatinine / glucose")+"\n"+points.joinToString(" + ")+" = "+n
 }
 "renal"->{val description=when(renalReport(v).category){"G1"->l("G1 — нормальна або висока","G1 — normal or high");"G2"->l("G2 — незначно знижена","G2 — mildly decreased");"G3a"->l("G3a — легко-помірно знижена","G3a — mildly to moderately decreased");"G3b"->l("G3b — помірно-значно знижена","G3b — moderately to severely decreased");"G4"->l("G4 — значно знижена","G4 — severely decreased");else->l("G5 — ниркова недостатність (категорія GFR)","G5 — kidney failure (GFR category)")};description.get(lang)+"\n"+tr(lang,"G1–G2 без інших ознак ураження не встановлюють ХХН. Для ХХН зміни мають тривати ≥3 місяців; оцінюйте також альбумінурію.","G1–G2 without other kidney damage markers do not establish CKD. CKD requires persistence for ≥3 months; also assess albuminuria.")}
 "DASH","QuickDASH"->tr(lang,"0 — найкраща функція, 100 — найбільші обмеження. Це не відсоток інвалідності; порівнюйте однакову шкалу в динаміці.","0 = best function; 100 = greatest limitation. Not a disability percentage; compare the same measure over time.")
 "lefs"->tr(lang,"0 — найгірша функція, 80 — найкраща. Зростання бала означає покращення.","0 = worst function; 80 = best. A rising score indicates improvement.")
 "rust"->v.drop(1).joinToString(" + ")+" = "+ClinicalMath.rust(v.drop(1).map{it.toInt()})+"\n"+tr(lang,"4 — без мозоля на всіх кортикальних поверхнях. 12 — місткова мозоль на кожній із чотирьох поверхонь. Порівнюйте знімки тієї самої кістки в однакових проєкціях.","4 = no callus at any cortex. 12 = bridging callus at all four cortices. Compare serial images of the same bone in matched projections.")
 "caprini"->{val counts=v.map{it.toInt()};counts.zip(listOf(1,2,3,5)).joinToString(" + "){(n,w)->"$n×$w"}+" = "+ClinicalMath.caprini(counts)+"\n"+tr(lang,"Сума за формою 2013. Категорія та профілактика залежать від популяції, операції, ризику кровотечі й протоколу.","2013 worksheet total. Category and prophylaxis depend on population, procedure, bleeding risk and protocol.")}
 else->tr(lang,"У плані огляду зазначте мету контролю й потрібні проєкції знімків.","Document the review objective and any required imaging views.")
}
private fun tAIS6(lang:String)=tr(lang,"AIS 6 → 75 за правилом шкали.","AIS 6 → 75 by scoring rule.")
private fun exampleFor(id:String):L=when(id){
 in assessments->assessments.getValue(id).let{l(it.exampleUk,it.exampleEn)}
 "fri-criteria"->l("Один позитивний посів глибокого зразка дає підставу запідозрити FRI. Той самий фенотип збудника у двох окремих глибоких зразках підтверджує FRI.",
  "One positive deep culture suggests FRI. Phenotypically identical organisms in two separate deep specimens confirm FRI.")
 "pji"->l("Перед операцією, без великих критеріїв, підвищені сироватковий СРБ, ШОЕ та кількість лейкоцитів синовіяльної рідини дають 2 + 1 + 3 = 6 балів.",
  "Preoperatively, without major criteria, elevated serum CRP, ESR and synovial white cell count contribute 2 + 1 + 3 = 6 points.")
 "ebjis"->l("За відсутности чинників, що спотворюють аналіз, та підтверджувальних ознак СРБ 15 мг/л і 2000 лейкоцитів/мкл синовіяльної рідини відповідають категорії ймовірної інфекції.",
  "Without confounding or confirmatory findings, serum CRP 15 mg/L and a synovial white cell count of 2,000/µL support the infection likely category.")
 "triss"->l("Тупа травма, 54 роки, ISS 25, GCS 12, систолічний АТ 85 мм рт. ст., 8 вдихів за хвилину. Зважена RTS 5,5898. За моделлю Ps 87,89%.",
  "Blunt trauma, age 54, ISS 25, GCS 12, systolic BP 85 mmHg, 8 breaths/min. Weighted RTS 5.5898. Model Ps 87.89%.")
 "mrust"->l("На прямому знимку 4 і 3, на бічному 2 і 1. Сума 10 із 16. Якщо один шар закриває пластина, суму не визначайте.",
  "AP scores 4 and 3, lateral scores 2 and 1. Total 10 out of 16. Withhold the total if a plate obscures a cortex.")
 "nuss"->l("Кістка 13 балів, м’які тканини 2, чинники пацієнта 0. NUSS = 2 × (13 + 2 + 0) = 30. Група II.",
  "Bone 13, soft tissue 2, patient factors 0. NUSS = 2 × (13 + 2 + 0) = 30. Group II.")
 "shock"->l("ЧСС 108/хв, систолічний АТ 90 мм рт. ст. SI = 108 / 90 = 1,20.","HR 108/min, systolic BP 90 mmHg. SI = 108 / 90 = 1.20.")
 "abi"->l("На стопі 96 і 108, на руках 120 і 115 мм рт. ст. ABI = 108 / 120 = 0,90.","Ankle pressures 96 and 108, arm pressures 120 and 115 mmHg. ABI = 108 / 120 = 0.90.")
 "api"->l("Дистально 96, на неушкодженій руці 120 мм рт. ст. API = 96 / 120 = 0,80.","Distal pressure 96, uninjured arm pressure 120 mmHg. API = 96 / 120 = 0.80.")
 "delta"->l("Діастолічний АТ 65, тиск у ложі 38 мм рт. ст. ΔP = 65 − 38 = 27 мм рт. ст.","Diastolic BP 65, compartment pressure 38 mmHg. ΔP = 65 − 38 = 27 mmHg.")
 "rts"->l("GCS 12, систолічний АТ 85 мм рт. ст., ЧД 8/хв. Коди 3, 3, 2. T-RTS = 8, зважена RTS = 5,5898.","GCS 12, systolic BP 85 mmHg, RR 8/min. Codes 3, 3, 2. T-RTS = 8, weighted RTS = 5.5898.")
 "infant"->l("Приклад: хлопчик, 180 днів, 7,8 кг, 67 см. Оцінюються обидва Z-score.","Example: boy, 180 days, 7.8 kg, 67 cm. Both z-scores are calculated.")
 "bmi_child"->l("Наприклад: хлопчик 10 років 6 місяців, 35 кг, 140 см. ІМТ 17,9 кг/м²; категорія визначається за віковою таблицею.","Example: boy aged 10 years 6 months, 35 kg, 140 cm. BMI 17.9 kg/m²; category is determined from the age-specific reference.")
 "bmi"->l("Дорослий 35 років, 80 кг, 180 см: 80 / 1,8² = 24,7 кг/м² (нормальна маса).","Adult age 35, 80 kg, 180 cm: 80 / 1.8² = 24.7 kg/m² (healthy weight).")
 "traction"->l("70 кг × 10% = 7 кг (AO). 15 кг × 10% = 1,5 кг (RCH).","70 kg × 10% = 7 kg (AO). 15 kg × 10% = 1.5 kg (RCH).")
 "gcs"->l("Очі на звук (3), сплутана мова (4), виконує команди (6): E3 V4 M6 = 13/15. Якщо вербальна відповідь не оцінюється через інтубацію, оберіть NT; загальну суму не визначають.","Eyes to sound (3), confused speech (4), obeys commands (6): E3 V4 M6 = 13/15. If intubation prevents verbal assessment, select NT; no total.")
 "iss"->l("За вже закодованими AIS: голова 3, грудна клітка 4, кінцівки 2, решта 0. ISS = 3² + 4² + 2² = 29.","Established AIS: head 3, chest 4, extremities 2, others 0. ISS = 3² + 4² + 2² = 29.")
 "niss"->l("Три окремі ушкодження AIS 4, 3, 3, навіть в одній ділянці: NISS = 16 + 9 + 9 = 34.","Three separate injuries with AIS 4, 3, 3, even within one region: NISS = 16 + 9 + 9 = 34.")
 "mess"->l("35 років (1), травма середньої енергії (2), ішемія 2 бали протягом 7 год (4), минуща гіпотензія (1): MESS = 8. Не є показанням до ампутації сам по собі.","Age 35 (1), medium-energy injury (2), ischemia 2 points for 7 h (4), transient hypotension (1): MESS = 8. Not an amputation indication alone.")
 "lrinec"->l("СРБ 180 мг/л, лейкоцити 18 ×10⁹/л, Hb 12 г/дл, Na 132 ммоль/л, креатинін 100 мкмоль/л, глюкоза 8 ммоль/л: 4+1+1+2+0+0 = 8. Не затримуйте хірургічну оцінку.","CRP 180 mg/L, WBC 18 ×10⁹/L, Hb 12 g/dL, Na 132 mmol/L, creatinine 100 µmol/L, glucose 8 mmol/L: 4+1+1+2+0+0 = 8. Do not delay surgical evaluation.")
 "renal"->l("Чоловік 60 років, стабільний креатинін 1 мг/дл (88,4 мкмоль/л), обрана маса 72 кг: eGFR близько 86 мл/хв/1,73 м²; CrCl 80 мл/хв. Це різні оцінки.","Man aged 60, stable creatinine 1 mg/dL (88.4 µmol/L), selected weight 72 kg: eGFR about 86 mL/min/1.73 m²; CrCl 80 mL/min. These are different estimates.")
 "DASH"->l("Якщо всі 30 відповідей мають 2 бали, сума 60: (60/30 − 1) × 25 = 25/100. Вищий бал означає більші обмеження.","If all 30 responses are scored 2, sum 60: (60/30 − 1) × 25 = 25/100. Higher means greater disability.")
 "QuickDASH"->l("10 відповідей по 2 бали, один пункт пропущено: (20/10 − 1) × 25 = 25/100.","Ten responses scored 2, one omitted: (20/10 − 1) × 25 = 25/100.")
 "lefs"->l("Усі 20 відповідей по 3 бали: 60/80. Вищий бал відповідає кращій функції.","All 20 responses scored 3: 60/80. Higher means better function.")
 "rust"->l("Медіальна 3, латеральна 2, передня 2, задня 1: RUST = 8/12. Оцінюйте також клінічну стабільність і біль.","Medial 3, lateral 2, anterior 2, posterior 1: RUST = 8/12. Also consider clinical stability and pain.")
 "caprini"->l("За заповненою формою: два фактори по 1 балу, один по 2, один по 3, нуль по 5: 2+2+3=7. Це приклад арифметики, не готовий профіль пацієнта.","Completed worksheet: two 1-point factors, one 2-point factor, one 3-point factor, zero 5-point factors: 2+2+3=7. Arithmetic example, not a patient profile.")
 else->l("Операція 2026-12-02. За інтервалу 14 днів контроль рани заплановано на 2026-12-16.","Surgery on 2026-12-02. A selected 14-day interval places wound review on 2026-12-16.")
}
private fun fieldHelp(id:String,i:Int):L?=when(id){
 "flap"->when(i){
  0->l("Зміна методики очищає вимір.","Changing the technique clears the measurement.")
  1->l("Введіть цілі міліметри або сантиметри до десятих. Межі введення 30–500 мм (3–50 см) захищають від помилок одиниць.",
   "Enter whole millimetres or centimetres to one decimal. Input guard 30–500 mm (3–50 cm) to reduce unit errors.")
  else->null
 }
 "triss"->when(i){
  2->l("Використовуйте ISS за трьома ділянками, не NISS. За AIS 6 підсумок 75.","Use ISS across three regions, not NISS. Any AIS 6 makes ISS 75.")
  3->l("За наявности компонента NT суму GCS не підставляйте.","Do not impute a GCS total for an untestable component.")
  4,5->l("Нуль означає підтверджену відсутність показника. Невідоме значення залиште порожнім.","Zero means observed absence. Leave unknown values blank.")
  else->null
 }
 "mrust"->if(i==0)l("Зміна локалізації або боку очищає обидва огляди.","Changing the site or side clears both examinations.") else null
 "nuss"->when(i){
  0->l("У дослідженні Calori виключали вагітність, незрілий скелет, медикаментозну імуносупресію, автоімунні та пухлинні захворювання й психічні розлади. Потрібна можливість подальшого спостереження.",
    "Calori excluded pregnancy, skeletal immaturity, immunosuppressive treatment, autoimmune disease, neoplasia and mental health conditions. Follow-up had to be feasible.")
  3->l("Враховуйте втручання для досягнення зрощення цієї кістки.","Count procedures intended to achieve union of this bone.")
  11->l("Межа HbA1c стосується лише цієї шкали. Це не ціль лікування.","The HbA1c boundary belongs to this score only. It is not a treatment target.")
  else->null
 }
 "shock"->if(i==1)l("Якщо тиск не вдається виміряти, не підставляйте число.","Do not impute an unmeasurable pressure.") else null
 "abi"->if(i==0)l("Перші два показники мають стосуватися однієї стопи.","Both ankle readings must come from the same foot.") else null
 "api"->if(i==0)l("Виміряйте систолічний тиск за допомогою доплера. Відсутній сигнал потребує невідкладної оцінки.","Measure Doppler systolic pressure. An absent signal requires urgent assessment.") else null
 "delta"->if(i==0)l("Введіть діастолічний тиск, не середній і не систолічний.","Enter the diastolic reading. Avoid using mean or systolic BP.") else null
 "rts"->if(i==0)l("За наявности компонента NT не підставляйте умовної суми.","Do not estimate a GCS total if any component is NT.") else l("Нуль означає відсутність показника під час огляду. Невідоме значення залиште порожнім.","Use zero only for an observed absence. Leave unknown measurements blank.")
 "infant"->when(i){0->l("Стать визначає референтну таблицю ВООЗ.","Sex selects the WHO reference table.");1->l("Календарні дні від народження (день народження = 0). 0–730 днів.","Calendar days since birth (birth = day 0). 0–730 days.");2->l("Фактично виміряна маса без одягу або з урахуванням тари. У кг, не грамах.","Measured weight without clothing or with tare deducted. kg, not grams.");3->l("Вимірювання лежачи, 45–110 см. Не підмінювати зростом стоячи.","Recumbent length, 45–110 cm. Do not substitute standing height.");else->null}
 "bmi_child"->when(i){0->l("Стать, за якою обирається референтна крива.","Sex used to select the reference curve.");1->l("Повні роки, від 2 до 19.","Completed years, 2 through 19.");2->l("Місяці після останнього дня народження, від 0 до 11.","Months since last birthday, 0 through 11.");3->l("Виміряна маса тіла у кг.","Measured weight in kg.");else->l("Виміряний зріст стоячи, у см.","Measured standing height in cm.")}
 "bmi"->when(i){0->l("Від 20 років. Для молодших оберіть окремий дитячий калькулятор.","From age 20. For younger patients select the separate child calculator.");1->l("Виміряна маса у кілограмах, наприклад 80.","Measured weight in kilograms, e.g. 80.");else->l("Зріст у сантиметрах, наприклад 180, не 1,80.","Height in centimetres, e.g. 180, not 1.80.")}
 "traction"->when(i){0->l("Витяжіння при переломі діяфіза стегнової кістки. У дорослих — підтримувальне скелетне, у дітей — шкірне.","Select the femoral shaft traction protocol. Adult maintenance skeletal traction or paediatric skin traction.");1->l("Виміряна маса тіла у кг. Орієнтир 10% коригуйте за довжиною, віссю кінцівки й станом м’яких тканин.","Measured body weight in kg. Adjust the 10% reference load to limb length, alignment and soft tissue status.");2->l("За наявности граничного вантажу в протоколі вкажіть його для перевірки розрахунку.","Enter any protocol load limit to flag an excessive calculated load.");else->null}
 "DASH","QuickDASH","lefs"->if(i==0)l("Переносьте оцінки з відповідних пунктів оригінальної анкети в тому самому порядку; не вгадуйте пропущені відповіді.","Transfer item scores from the matching original questionnaire in order; do not guess missing responses.")else null
 "iss"->l("Введіть найбільший AIS серед окремих ушкоджень саме цієї ділянки; 0 лише якщо ушкодження немає.","Enter the highest AIS among individual injuries in this region; use 0 only if there is no injury.")
 "niss"->l("Один код AIS для одного окремого ушкодження; одна ділянка може повторюватися. Якщо травм менше трьох — решта 0.","One AIS severity per distinct injury; the same region may recur. If fewer than three injuries, enter 0 for unused items.")
 "caprini"->listOf(
 l("Приклади: вік 41–60 років, ІМТ >25, варикоз. Порахуйте всі підтверджені пункти саме групи 1 за офіційною формою.","Examples: age 41–60, BMI >25, varicose veins. Count all confirmed group-1 items on the official form."),
 l("Приклади: вік 61–74 роки, злоякісна пухлина в анамнезі або зараз. Застосуйте уточнення офіційної форми.","Examples: age 61–74, past or current malignancy. Apply the official form's qualifications."),
 l("Приклади: вік ≥75 років, попередні ТГВ/ТЕЛА, сімейний анамнез тромбозу. Повторні події можуть рахуватися окремо за формою.","Examples: age ≥75, prior DVT/PE, family history of thrombosis. Separate events may count separately under form rules."),
 l("Приклади: перелом стегна, таза чи ноги; планове ендопротезування нижньої кінцівки. Перевірте строки, винятки та взаємозалежні пункти у формі.","Examples: hip, pelvis or leg fracture; elective lower-limb arthroplasty. Check timing, exclusions and overlapping items in the form.")
 ).getOrNull(i)
 "gcs"->when(i){0->l("Перевірте спонтанне відкривання очей, відповідь на звук і за потреби на тиск.","Assess spontaneous eye opening, response to sound and, if needed, pressure.");1->l("Оцініть орієнтацію та характер мовлення; при неможливості тестування — NT.","Assess orientation and speech; select NT if testing is impossible.");else->l("Оцініть найкращу рухову відповідь на команду або стандартизований стимул.","Assess the best motor response to command or standardized stimulus.")}
 "mess"->when(i){0->l("Оберіть один рівень за механізмом і фактичним ушкодженням тканин, а не лише за типом перелому.","Choose one level using mechanism and actual tissue injury, not fracture type alone.");1->l("Оцінюйте перфузію, чутливість і рухову функцію до та після репозиції; відсутній пульс не означає автоматично необоротну ішемію.","Assess perfusion, sensation and motor function before and after reduction; absent pulse alone does not prove irreversible ischemia.");3->l("Оберіть характер гіпотензії за серійними вимірюваннями, а не одне значення після інфузії.","Use serial blood pressure measurements to classify hypotension, not a single post-resuscitation reading.");2->l("Час від початку ішемії; понад 6 год подвоює тільки ішемічний компонент. Не затримуйте реваскуляризацію.","Time since ischemia began; >6 h doubles only the ischemia component. Do not delay revascularization.");4->l("Вік <30: 0; 30–50: 1; >50: 2 бали.","Age <30: 0; 30–50: 1; >50: 2 points.");else->null}
 "lrinec"->listOf(
  l("СРБ ≥150 мг/л (15 мг/дл) дає 4 бали.","CRP ≥150 mg/L (15 mg/dL) adds 4 points."),
  l("15–25 ×10⁹/л дає 1 бал, понад 25 ×10⁹/л — 2. Для /мкл вводьте ціле число без роздільників, наприклад 15000.","15–25 ×10⁹/L adds 1 point and >25 ×10⁹/L adds 2. For /µL enter whole digits without separators, e.g. 15000."),
  l("Hb 110–135 г/л (11–13,5 г/дл) дає 1 бал, нижче 110 г/л — 2.","Hb 110–135 g/L (11–13.5 g/dL) adds 1 point and <110 g/L adds 2."),
  l("Натрій <135 ммоль/л дає 2 бали.","Sodium <135 mmol/L adds 2 points."),
  l("Креатинін >141 мкмоль/л дає 2 бали. Мг/дл × 88,4 = мкмоль/л.","Creatinine >141 µmol/L adds 2 points. mg/dL × 88.4 = µmol/L."),
  l("Глюкоза >10 ммоль/л дає 1 бал. Мг/дл ÷ 18 ≈ ммоль/л.","Glucose >10 mmol/L adds 1 point. mg/dL ÷ 18 ≈ mmol/L.")
 ).getOrNull(i)
 "renal"->when(i){0->l("Повних років; тільки дорослі.","Completed years; adults only.");1->l("Стать для коефіцієнтів рівнянь CKD-EPI та Cockcroft–Gault.","Sex used for the coefficients in CKD-EPI and Cockcroft–Gault.");2->l("Креатинін сироватки. Оберіть одиниці лабораторії; 88,4 мкмоль/л = 1 мг/дл.","Serum creatinine. Select laboratory units; 88.4 µmol/L = 1 mg/dL.");3->l("Для CrCl виберіть масу за протоколом дозування. Для eGFR маса не потрібна.","Use the dosing protocol weight for CrCl. Weight is not required for eGFR.");else->null}
 "rust"->if(i==0)l("Для кісток передпліччя оцінюйте кожну кістку окремо. Не застосовуйте числові пороги зрощення великогомілкової кістки до інших локалізацій.","Score each forearm bone separately. Do not transfer tibial union thresholds to other sites.")else null
 "follow"->if(i==1)l("Інтервал у календарних днях включає вихідні. Для нестандартного терміну введіть число вручну.","The interval counts calendar days including weekends. Enter a custom interval when required.")else l("Початкова дата — день травми, операції або попереднього огляду, від якого рахуєте інтервал.","Reference date is the injury, surgery or previous visit from which you count.")
 else->null
}
@Composable private fun CalculatorIntro(calc:Calc,lang:String,context:android.content.Context){
 fun t(uk:String,en:String)=tr(lang,uk,en)
 val colors=MaterialTheme.colorScheme
 when(calc.id){
  "iss","niss"->{
   Text(t("AIS за однією редакцією; 0 — немає травми.","AIS from one edition; 0 = no injury."),style=MaterialTheme.typography.bodySmall)
   TextButton(onClick={runCatching{context.startActivity(Intent(Intent.ACTION_VIEW,"https://www.aaam.org/ais/about".toUri()))}}){Text(t("Довідка AIS (AAAM)","AIS reference (AAAM)"))}
  }
  "DASH","QuickDASH","lefs","caprini"->{
   Text(when(calc.id){"caprini"->t("Перенесіть кількість факторів з форми 2013, включно з нулем.","Enter factor counts from the 2013 form, including zero.");"DASH"->t("Перенесіть бали; мінімум 27 із 30.","Transfer scores; at least 27 of 30.");"QuickDASH"->t("Перенесіть бали; мінімум 10 із 11.","Transfer scores; at least 10 of 11.");else->t("Перенесіть усі 20 балів.","Transfer all 20 scores.")},style=MaterialTheme.typography.bodySmall)
   if(calc.id in setOf("DASH","QuickDASH","lefs"))Text(if(calc.id=="lefs")t("Оцінюється стан сьогодні. Назви пунктів — орієнтири для перенесення балів з оригіналу, а не заміна анкети.","Assess current function today. Topic labels identify scores to transfer from the original form, not a replacement questionnaire.")else t("Оцінюється останній тиждень. Назви пунктів — орієнтири для перенесення балів з офіційної форми, незалежно від того, якою рукою виконується дія.","Assess the past week. Topic labels identify scores from the official form, regardless of which arm performs the activity."),style=MaterialTheme.typography.bodySmall)
   val url=when(calc.id){"caprini"->"https://pmc.ncbi.nlm.nih.gov/articles/PMC6714938/";"lefs"->"https://www.emoryhealthcare.org/-/media/Project/EH/Emory/ui/pdfs/msk-pt-forms/hip-lefs.pdf";"QuickDASH"->"https://dash.iwh.on.ca/sites/dash/files/downloads/quickdash_questionnaire_2010.pdf";else->"https://dash.iwh.on.ca/sites/dash/files/downloads/DASH_questionnaire_2010.pdf"}
   FilledTonalButton(onClick={runCatching{context.startActivity(Intent(Intent.ACTION_VIEW,url.toUri())) }},modifier=Modifier.fillMaxWidth()){Text(t("Відкрити анкету та інструкції","Open questionnaire and instructions"))}
   if(calc.id=="DASH"||calc.id=="QuickDASH"){if(lang=="uk")TextButton(onClick={runCatching{context.startActivity(Intent(Intent.ACTION_VIEW,"https://dash.iwh.on.ca/translations".toUri()))}}){Text("Офіційні переклади IWH")};TextButton(onClick={runCatching{context.startActivity(Intent(Intent.ACTION_VIEW,"https://dash.iwh.on.ca/scoring-instructions".toUri()))}}){Text(t("Офіційні правила підрахунку IWH","Official IWH scoring instructions"))};}
  }
  "gcs"->Text(t("Оберіть найкращу зафіксовану відповідь для кожного компонента. NT — неможливо перевірити, не нуль балів.","Choose the best observed response for each component. NT means not testable, not zero points."),style=MaterialTheme.typography.bodyMedium)
  "lrinec"->Unit
  "rust","mrust"->Text(t("Дві ортогональні рентгенограми: AP і бічна. Якщо хоча б одна поверхня не оцінюється, залиште її без бала. При абсолютній стабільності мозоль може бути мінімальною.","Use AP and lateral orthogonal views. Leave an obscured cortex unscored. With absolute stability, callus may be minimal."),style=MaterialTheme.typography.bodyMedium)
  else->Unit
 }
}
@Composable private fun CountEntry(f:Field,value:String,lang:String,set:(String)->Unit,action:ImeAction,actions:KeyboardActions){
 val n=ClinicalMath.measurement(value,true)?.toInt()
 Row(Modifier.fillMaxWidth(),verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(8.dp)){
  OutlinedButton(onClick={set(((n?:0)-1).coerceAtLeast(0).toString())},enabled=n!=null&&n>0){Text("−")}
  OutlinedTextField(value=value,onValueChange={set(it)},modifier=Modifier.weight(1f),singleLine=true,textStyle=MaterialTheme.typography.bodyLarge,shape=RoundedCornerShape(OrthoUi.FieldRadius),placeholder={Text(tr(lang,"Кількість","Count"))},isError=value.isNotBlank()&&(n==null||n<0||n>f.max.toInt()),keyboardOptions=KeyboardOptions(keyboardType=KeyboardType.Number,imeAction=action),keyboardActions=actions)
  OutlinedButton(onClick={set(((n?:0)+1).coerceAtMost(f.max.toInt()).toString())},enabled=n==null||n<f.max.toInt()){Text("+")}
  TextButton(onClick={set("0")}){Text("0")}
 }
}
