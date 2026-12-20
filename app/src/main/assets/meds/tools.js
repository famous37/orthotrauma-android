'use strict';
globalThis.RxTools=(t,via)=>{
 const kg=['kg',t('Маса тіла, кг','Body weight, kg')],amount=['amount',t('Доза, мг','Dose, mg')];
 const names={morphine:t('Морфін','Morphine'),oxycodone:t('Оксикодон','Oxycodone'),hydromorphone:t('Гідроморфон','Hydromorphone')};
 const steroids={hydrocortisone:t('Гідрокортизон','Hydrocortisone'),prednisolone:t('Преднізолон','Prednisolone'),methylprednisolone:t('Метилпреднізолон','Methylprednisolone'),dexamethasone:t('Дексаметазон','Dexamethasone')};
 const unit=t('мг','mg'),single=via==='mcg'?t('мкг','mcg'):via==='units'?t('ОД','units'):unit,ml=t('мл','mL');
 const caution=t('Використовуйте лише перевірене призначення для відповідного віку, маси й показання. Для новонароджених окремо звірте гестаційний та постнатальний вік.','Use only a verified prescription for this age, weight and indication. Check gestational and postnatal age separately in neonates.');
 const max=['max',t('Дозволений максимум за раз, мг','Prescribed ceiling per dose, mg')],conc=['conc',t('Концентрація, мг/мл · необов’язково','Strength, mg/mL · optional')];
 const vol=['final',t('Кінцевий об’єм, мл','Final volume, mL')];
 const show=(x,n)=>x+' '+n;
 const dose=(r,f)=>r.excess?t('Перевищено разову або добову межу. Перевірте призначення.','The single or daily limit is exceeded. Recheck the prescription.'):
  [show(f(r.amount),r.daily?unit:single)+t(' за раз',' per dose'),r.volume?show(f(r.volume),ml):'',r.daily?show(f(r.daily),unit)+t('/добу','/day'):''].filter(Boolean).join(' · ');
 return [
 ['single',t('Разова доза за масою','Single weight-based dose'),caution,[kg,['rate',t('За раз, ','Per dose, ')+single+t('/кг','/kg')],['max',t('Максимум за раз, ','Single-dose limit, ')+single],['conc',t('Концентрація, ','Strength, ')+single+t('/мл · необов’язково','/mL · optional')]],dose,
  t('Маса × норма на кг. Для об’єму поділіть дозу на концентрацію.','Weight × dose per kg. Divide by concentration to obtain volume.')],
 ['daily',t('Добова доза в дітей','Paediatric daily dose'),caution,[kg,['rate',t('Призначено, мг/кг/добу','Prescribed mg/kg/day')],['parts',t('Кількість рівних доз за 24 год','Equal doses per 24 h')],max,['dayMax',t('Максимум за 24 год, мг','Limit per 24 h, mg')],conc],dose,
  t('Маса × добова норма ÷ кількість доз. Звірте також максимальну добову дозу.','Weight × daily rate ÷ dose count. Also check the daily ceiling.')],
 ['renal',t('Кліренс і доза еноксапарину','Clearance and enoxaparin dose'),
  t('Профілактика після ендопротезування коліна або кульшового суглоба в дорослих за інструкцією США. Тільки стабільний креатинін. При ГУН, крайніх значеннях маси, ампутації чи діалізі потрібна окрема оцінка.','US prophylaxis regimen after adult knee or hip replacement. Stable creatinine only. Seek individual assessment for AKI, extreme weight, amputation or dialysis.'),
  [['age',t('Вік, повних років','Age in completed years')],['sex',t('Стать','Sex'),{f:t('Жіноча','Female'),m:t('Чоловіча','Male')}],kg,['unit',t('Одиниці креатиніну','Creatinine units'),{mg:t('мг/дл','mg/dL'),umol:t('мкмоль/л','µmol/L')}],['cr',t('Креатинін сироватки','Serum creatinine')]],
  (r,f)=>'CrCl ≈ '+f(r.clearance)+t(' мл/хв',' mL/min')+' · '+(r.band==='specialist'?t('Менше 15. Індивідуальна оцінка.','Below 15. Specialist assessment.'):r.band==='severe'?t('15–<30. 30 мг підшкірно кожні 24 год.','15–<30. 30 mg SC every 24 h.'):t('≥30. 30 мг підшкірно кожні 12 год.','≥30. 30 mg SC every 12 h.')),
  t('Cockcroft–Gault. Перша доза через 12–24 год лише після гемостазу. Звірте ризик кровотечі, ГІТ, нейроаксіальний катетер і місцеву інструкцію.','Cockcroft–Gault. First dose at 12–24 h only after haemostasis. Check bleeding, HIT, neuraxial catheter timing and local labelling.'),
  [['NHS SPS · Cockcroft–Gault','https://sps.nhs.uk/articles/calculating-kidney-function/'],['Lovenox · §§2.2–2.3','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59'],['Clexane · CrCl <15','https://www.medicines.org.uk/emc/product/1695/smpc']]],
 ['local',t('Лідокаїн без адреналіну','Plain lidocaine'),
  t('Межа для одноразової місцевої інфільтрації у здорового дорослого. Лише один анестетик. Не для блокад, ослаблених пацієнтів чи повторного введення.','Single infiltration ceiling for healthy adults using only one local anaesthetic. Excludes blocks, frailty and repeat dosing.'),
  [kg,['pct',t('Концентрація','Strength'),{'0.5':'0.5%','1':'1%','2':'2%'}],['used',t('Уже введено під час інфільтрації, мг','Already given during infiltration, mg')]],
  (r,f)=>r.excess?t('Межі досягнуто або перевищено. Зупиніть введення, оцініть токсичність.','Ceiling reached or exceeded. Stop and assess for toxicity.'):
  t('Верхня межа ','Upper limit ')+show(f(r.limit),unit)+t('. До межі лишилось ','. Remaining margin ')+show(f(r.remaining),unit)+' ≈ '+show(f(r.volume),ml),
  t('Менше з 4,5 мг/кг та 300 мг. Використовуйте найменшу ефективну дозу.','Lower of 4.5 mg/kg or 300 mg. Use the lowest effective dose.'),
  [['DailyMed · Lidocaine','https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=2c6107e2-adf9-4096-8385-299e14e3102b&type=display']]],
 ['infusion',t('Швидкість інфузії','Infusion rate'),caution,[kg,['rate',t('Призначено, мкг/кг/хв','Prescribed mcg/kg/min')],['stock',t('Загальна кількість препарату, мг','Total amount of drug, mg')],vol],
  (r,f)=>show(f(r.speed),t('мл/год','mL/h')),t('мкг/кг/хв × кг × 60 × мл ÷ (1000 × мг). Звірте межі помпи та концентрацію незалежно.','mcg/kg/min × kg × 60 × mL ÷ (1000 × mg). Check pump limits and concentration independently.')],
 ['dilute',t('Розведення розчину','Solution dilution'),t('Тільки для сумісних розчинів із відомою концентрацією. Перевірте розчинник і стабільність.','For compatible solutions of known strength only. Confirm diluent and stability.'),
  [['stock',t('Вихідна концентрація, мг/мл','Stock, mg/mL')],['target',t('Потрібна концентрація, мг/мл','Target, mg/mL')],vol],
  (r,f)=>t('Набрати ','Draw ')+show(f(r.draw),ml)+t(' · розчинник ≈ ',' · diluent ≈ ')+show(f(r.diluent),ml),
  t('C₁V₁ = C₂V₂. Довести до кінцевого об’єму. Для порошку врахувати витіснення.','C₁V₁ = C₂V₂. Make up to final volume. Account for powder displacement.')],
 ['mme',t('Морфіновий еквівалент','Morphine equivalent'),
  t('Оцінка добової експозиції одного перорального опіоїду в дорослих. Не використовуйте для ротації опіоїдів чи призначення іншого препарату.','Daily exposure for one oral opioid in adults. Never use MME for opioid rotation or to prescribe a replacement.'),
  [['drug',t('Пероральний опіоїд','Oral opioid'),names],['amount',t('Загалом за 24 год, мг','Total in 24 h, mg')]],
  (r,f)=>f(r.mme)+t(' MME/добу',' MME/day'),t('Морфін ×1, оксикодон ×1,5, гідроморфон ×5.','Morphine ×1, oxycodone ×1.5, hydromorphone ×5.'),
  [['CDC 2022 · MME','https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm']]],
 ['redose',t('Повторна антибіотикопрофілактика','Antibiotic redosing'),
  t('Тривала операція, дорослий із нормальною функцією нирок. При значній крововтраті перегляньте час раніше.','Prolonged surgery in adults with normal renal function. Reassess sooner with major blood loss.'),
  [['drug',t('Препарат','Drug'),{cefazolin:t('Цефазолін','Cefazolin'),clindamycin:t('Кліндаміцин','Clindamycin')}],['start',t('Початок останньої дози','Start of last dose'),'time']],
  r=>r.clock+(r.day?t(' наступного дня',' next day'):'')+' · '+r.interval+t(' год',' h'),
  t('Від початку введення, якщо операція ще триває. Цефазолін через 4 год, кліндаміцин через 6 год.','Count from administration start if surgery continues. Cefazolin at 4 h and clindamycin at 6 h.'),
  [['Stanford · Table 2','https://med.stanford.edu/content/dam/sm/bugsanddrugs/documents/clinicalpathways/SHC-Surgical-Prophylaxis-ABX-Guideline.pdf'],['ASHP','https://doi.org/10.2146/ajhp120568']]],
 ['xa',t('Перерва в прийомі інгібіторів Xa','Factor Xa inhibitor interruption'),
  t('Апіксабан, ривароксабан або едоксабан. Перерва в постійній терапії перед плановою операцією в дорослого, CrCl ≥30 мл/хв. Помірний ризик оцінюйте окремо. Для апіксабану за інструкцією США при помірному ризику перерва ≥48 год. Виключено невідкладні втручання, нейроаксіальну анестезію та глибокі блокади.','Apixaban, rivaroxaban or edoxaban. Interruption of chronic therapy for elective adult surgery, CrCl ≥30 mL/min. Assess moderate risk separately. The US apixaban label requires ≥48 h for moderate risk. Excludes emergencies, neuraxial procedures and deep blocks.'),
  [['risk',t('Ризик кровотечі','Bleeding risk'),{low:t('Низький','Low'),high:t('Високий','High')}],['elapsed',t('Годин від останньої дози','Hours since last dose')]],
  (r,f)=>r.min+'–'+r.max+t(' год. До нижньої межі ще ',' h. Time to lower bound ')+f(r.short)+t(' год',' h'),
  t('Орієнтир для планування. Рішення приймає операційна команда. Відновлення після гемостазу, зазвичай через 1–3 доби, не раніше 24 год.','Planning estimate only. Surgical team decides. Resume after haemostasis, usually at 1–3 days and never before 24 h.'),
  [['Eliquis · §2.4','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e9481622-7cc6-418a-acb6-c5450daae9b0'],['ACC 2024','https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2024/08/15/15/36/perioperative-management-of']]],
 ['steroid',t('Еквіваленти глюкокортикоїдів','Glucocorticoid equivalence'),
  t('Орієнтовна системна протизапальна активність. Виключено місцеве, депо- та внутрішньосуглобове введення.','Approximate systemic anti-inflammatory potency. Excludes topical, depot and intra-articular use.'),
  [['from',t('Початковий препарат','From'),steroids],amount,['to',t('Еквівалент','To'),steroids]],
  (r,f)=>'≈ '+show(f(r.amount),unit),t('Гідрокортизон 20 мг ≈ преднізолон 5 мг ≈ метилпреднізолон 4 мг ≈ дексаметазон 0,75 мг. Не визначає схему відміни.','Hydrocortisone 20 mg ≈ prednisolone 5 mg ≈ methylprednisolone 4 mg ≈ dexamethasone 0.75 mg. Does not determine taper.'),
  [['Endotext · Table 1','https://www.ncbi.nlm.nih.gov/books/NBK279156/table/adrenal_glucocorticoid-therapy-and-adrenal-suppression.T./']]]
 ];
};
