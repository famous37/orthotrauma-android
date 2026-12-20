'use strict';
globalThis.RxTools=(t,via)=>{
 const kg=['kg',t('Маса тіла, кг','Body weight, kg')],amount=['amount',t('Доза, мг','Dose, mg')];
 const names={morphine:t('Морфін','Morphine'),oxycodone:t('Оксикодон','Oxycodone'),hydromorphone:t('Гідроморфон','Hydromorphone')};
 const steroids={hydrocortisone:t('Гідрокортизон','Hydrocortisone'),prednisolone:t('Преднізолон','Prednisolone'),methylprednisolone:t('Метилпреднізолон','Methylprednisolone'),dexamethasone:t('Дексаметазон','Dexamethasone')};
 const unit=t('мг','mg'),single=via==='mcg'?t('мкг','mcg'):via==='units'?t('ОД','units'):unit,ml=t('мл','mL');
 const caution=t('Звірте показання, масу тіла, одиниці дози й концентрацію розчину. У новонароджених врахуйте гестаційний та постнатальний вік.','Verify indication, weight, dose units and solution concentration. In neonates account for gestational and postnatal age.');
 const max=['max',t('Максимальна разова доза, мг','Single-dose limit, mg')],conc=['conc',t('Концентрація, мг/мл · необов’язково','Strength, mg/mL · optional')];
 const vol=['final',t('Кінцевий об’єм, мл','Final volume, mL')];
 const show=(x,n)=>x+' '+n;
 const dose=(r,f)=>r.excess?t('Перевищено разову або добову межу. Перевірте призначення.','The single or daily limit is exceeded. Recheck the prescription.'):
  [show(f(r.amount),r.daily?unit:single)+t(' за раз',' per dose'),r.volume?show(f(r.volume),ml):'',r.daily?show(f(r.daily),unit)+t('/добу','/day'):''].filter(Boolean).join(' · ');
 const binary=rows=>rows.map(([k,u,e])=>[k,t(u,e),{yes:t('Так','Yes'),no:t('Ні','No')}]);
 const cancer=['cancer','Лікування злоякісної пухлини зараз чи в останні 6 міс. або паліативна допомога з цього приводу','Malignancy treated now or within 6 months, or receiving palliative care for cancer'];
 const wells=['NICE NG158 · Tables 1–2 and diagnostic pathways','https://www.nice.org.uk/guidance/ng158/chapter/Recommendations'];
 const stable=t('Для гемодинамічно стабільних невагітних дорослих із підозрою на тромбоз. У стаціонарі й після травми точність шкали обмежена. За високої клінічної підозри не затримуйте візуалізацію.','For stable, non-pregnant adults with suspected thrombosis. Accuracy is limited in inpatients and after trauma. Do not delay imaging when clinical suspicion is high.');
 const wellsResult=(r,f,pe)=>'Wells · '+f(r.score)+'\n'+(pe?
    r.likely?t('ТЕЛА ймовірна. Негайна КТ-ангіографія легеневих артерій. За алергії на контраст, CrCl <30 мл/хв або високого променевого ризику оцініть можливість V/Q ОФЕКТ або, за її відсутности, планарної V/Q-сцинтиграфії.','PE likely. Obtain immediate CT pulmonary angiography. For contrast allergy, CrCl <30 mL/min or high radiation risk, assess suitability for V/Q SPECT or planar V/Q imaging if SPECT is unavailable.'):
     t('ТЕЛА менш імовірна, але не виключена. Якщо алгоритм застосовний, визначте D-димер. Позитивний результат потребує візуалізації.','PE unlikely, but not excluded. When the pathway applies, obtain a D-dimer. A positive result requires imaging.'):
    r.likely?t('ТГВ імовірний. Організуйте компресійне УЗД проксимальних вен, за можливости з результатом у межах 4 год.','DVT likely. Arrange proximal compression ultrasound with a result within 4 h if possible.'):
     t('ТГВ менш імовірний, але не виключений. Якщо алгоритм застосовний, визначте D-димер. За позитивного результату потрібне УЗД.','DVT unlikely, but not excluded. If the pathway applies, obtain a D-dimer. A positive result requires ultrasound.'));
 return [
 ['wells-dvt',t('Wells · тромбоз глибоких вен','Wells · deep vein thrombosis'),stable,
  binary([cancer,
   ['immobilised','Парез, параліч або нещодавня іммобілізація ноги в ґіпсі','Leg paresis, paralysis or recent plaster immobilisation'],
   ['bed','Нещодавно ліжковий режим ≥3 діб або велика операція під загальною чи регіонарною анестезією впродовж 12 тижнів','Recent bed rest ≥3 days or major surgery with general or regional anaesthesia in the last 12 weeks'],
   ['tender','Болючість уздовж глибоких вен','Local tenderness along the deep veins'],
   ['entire','Набряк усієї ноги','Swelling of the entire leg'],
   ['calf','На 10 см нижче горбистости великогомілкової кістки обвід гомілки на ≥3 см більший, ніж із безсимптомного боку','At 10 cm below the tibial tuberosity, calf circumference ≥3 cm greater than on the asymptomatic side'],
   ['oedema','Набряк із ямкою при натисканні лише на ураженій нозі','Pitting oedema limited to the symptomatic leg'],
   ['veins','Розширені поверхневі колатералі без варикозу','Visible non-varicose collateral veins'],
   ['prior','ТГВ у минулому підтверджено документально','Previously documented DVT'],
   ['alternative','Інший діягноз щонайменше так само ймовірний, як ТГВ','An alternative diagnosis is at least as likely as DVT']]),
  (r,f)=>wellsResult(r,f,false),
  t('Кожне «так» дає 1 бал, крім останнього критерію (−2). Від 2 балів ТГВ імовірний. Шкала не визначає потреби в тромбопрофілактиці.','Each yes adds 1 except the last criterion (−2). DVT is likely at ≥2. This score does not assess the need for thromboprophylaxis.'),
  [wells,['NHS Borders · Calf measurement','https://admin.rightdecisions.scot.nhs.uk/nhs-borders-clinical-guidelines/ambulatory-care/deep-venous-thrombosis-ambulatory-care-plan/'],['Silveira et al. · Inpatient limitations','https://pubmed.ncbi.nlm.nih.gov/25985219/']]],
 ['wells-pe',t('Wells · тромбоемболія легеневої артерії','Wells · pulmonary embolism'),
  t('Стабільні невагітні дорослі з підозрою на ТЕЛА. За шоку чи тяжкої гіпоксії невідкладна допомога має пріоритет. Після травми або операції не виключайте ТЕЛА за балом.','Stable, non-pregnant adults with suspected PE. Prioritise resuscitation in shock or severe hypoxia. Never rule out PE by the score after trauma or surgery.'),
  binary([
   ['leg','Клінічні ознаки ТГВ, щонайменше набряк ноги й болючість при пальпації глибоких вен','Signs of DVT including at least leg swelling and pain on deep venous palpation'],
   ['alternative','ТЕЛА ймовірніша за альтернативний діягноз','PE is more likely than an alternative diagnosis'],
   ['pulse','ЧСС >100/хв','Heart rate >100/min'],
   ['immobile','Іммобілізація >3 діб або операція в останні 4 тижні','Immobilisation >3 days or surgery within 4 weeks'],
   ['prior','ТГВ або ТЕЛА в анамнезі','Previous DVT or PE'],
   ['blood','Кровохаркання','Haemoptysis'],cancer]),
  (r,f)=>wellsResult(r,f,true),
  t('За «так» у перших двох пунктах по 3 бали, у наступних трьох по 1,5, в останніх двох по 1. ТЕЛА ймовірна при >4 балах.','Each yes scores 3 for the first two, 1.5 for the next three and 1 for the last two. PE is likely at >4.'),
  [wells,['Wells in trauma · clinical limitations','https://pubmed.ncbi.nlm.nih.gov/33608103/']]],
 ['apfel',t('Apfel · післяопераційна нудота й блювання','Apfel · postoperative nausea and vomiting'),
  t('Прогноз нудоти й блювання в дорослих перед загальною анестезією. Фактичний ризик змінюється залежно від анестезії та профілактики.','Estimates nausea and vomiting risk in adults before general anaesthesia. Actual risk varies with anaesthetic technique and prophylaxis.'),
  binary([['female','Жіноча стать','Female sex'],['prior','Нудота або блювання після попередньої операції чи захитування','Prior postoperative nausea or vomiting, or motion sickness'],['nonsmoker','Не курить','Non-smoker'],['opioids','Після операції заплановані опіоїди','Postoperative opioids planned']]),
  r=>'Apfel · '+r.score+'/4 · ≈ '+[10,21,39,61,79][r.score]+'%\n'+(r.excess?t('Високий ризик','High risk'):r.score===2?t('Помірний ризик','Moderate risk'):t('Низький ризик','Low risk'))+t('. При плануванні профілактики врахуйте метод анестезії та можливість зменшити потребу в опіоїдах.','. Base prophylaxis on risk, anaesthetic technique and opportunities for opioid-sparing analgesia.'),
  t('Кожне «так» дає 1 бал. Відсоток відповідає частоті у групі з такою самою сумою балів.','Each yes adds 1 point. The percentage estimates incidence in patients with this score.'),
  [['PONV · 2025, recommendation 2.1','https://pmc.ncbi.nlm.nih.gov/articles/PMC13001765/']]],
 ['dfi',t('Інфекція стопи · IWGDF/IDSA','Foot infection · IWGDF/IDSA'),
  t('Дорослі з цукровим діабетом. За підозри на сепсис, некротизувальну інфекцію, глибокий абсцес, гангрену або тяжку ішемію негайно оцініть показання до дренування та некректомії. За супутнього ураження артерій разом із судинним хірургом визначте черговість санації й реваскуляризації. Не відкладайте втручання для підрахунку балів.',
    'Adults with diabetes. Suspected sepsis, necrotising infection, deep abscess, gangrene or severe ischaemia warrants immediate surgical assessment for drainage and debridement. With arterial disease, determine the sequence of source control and revascularisation with vascular surgery. Do not delay intervention for grading.'),
  [['foot',t('Клінічна оцінка стопи','Clinical foot assessment'),{
   clear:t('Ознак інфекції немає','No evidence of infection'),
   doubt:t('Одна ознака або сумнівний діягноз','One sign or uncertain diagnosis'),
   skin:t('Інфекція шкіри й підшкірної клітковини, еритема <2 см або відсутня','Skin and subcutaneous infection, erythema <2 cm or absent'),
   deep:t('Інфекція з еритемою ≥2 см або глибше підшкірної клітковини','Infection with erythema ≥2 cm or deeper than subcutaneous tissue'),
   bone:t('Підтверджений остеомієліт','Confirmed osteomyelitis')}],
   ...[
    ['temperature',t('Температура >38 або <36 °C','Temperature >38 or <36 °C')],
    ['pulse',t('ЧСС >90/хв','Heart rate >90/min')],
    ['breathing',t('ЧД >20/хв або PaCO₂ <32 мм рт. ст.','Respiratory rate >20/min or PaCO₂ <32 mmHg')],
    ['cells',t('Лейкоцити >12 або <4 × 10⁹/л чи паличкоядерні >10%','WBC >12 or <4 × 10⁹/L or bands >10%')]
   ].map(([key,label])=>[key,label,{yes:t('Так','Yes'),no:t('Ні','No'),unknown:t('Невідомо','Unknown')}])],
  r=>{
   const prefix='SIRS · '+r.sirs+'/4'+(r.unknown?t(' · невідомо ',' · unknown ')+r.unknown:'')+'\n';
   if(!r.grade)return prefix+(r.sirs>=2?t('Системна запальна відповідь. Негайно оцініть сепсис і джерело. Інфекцію стопи не підтверджено.','Systemic inflammatory response. Assess for sepsis and the source now. Foot infection is unconfirmed.'):
     r.infected?t('Тяжку інфекцію не виключено. Терміново уточніть системні ознаки.','Severe infection remains possible. Complete systemic assessment urgently.'):
      t('Ступінь не визначено. Повторіть огляд та уточніть місцеві й системні ознаки.','Grade indeterminate. Reassess local and systemic findings.'));
   const result=[
    '', t('Ознак інфекції немає. Антибіотик для загоєння виразки не показаний.','Uninfected. Antibiotics are not indicated to heal an uninfected ulcer.'),
    t('Легка інфекція. Перевірте перфузію та можливість раннього контролю.','Mild infection. Check perfusion and ability to attend early review.'),
    t('Помірна інфекція. Оцініть потребу в дренуванні й госпіталізації, особливо при артеріальній недостатності.','Moderate infection. Assess need for drainage and admission, especially with peripheral arterial disease.'),
    t('Тяжка інфекція. Негайно госпіталізуйте, оцініть сепсис і перфузію. Терміново визначте обсяг хірургічної санації.','Severe infection. Admit immediately, assess for sepsis and impaired perfusion, and obtain an urgent surgical plan for source control.')
   ][r.grade];
   return prefix+'IWGDF/IDSA '+r.grade+(r.osteo?'(O)':'')+' · '+result;
  },
  t('Для інфекції м’яких тканин потрібні ≥2 ознаки без іншої причини — набряк або індурація, еритема >0,5 см від краю рани, болючість, місцеве тепло, гній. Врахуйте травму, подагру, стопу Шарко та венозний застій. Ішемія й нейропатія можуть маскувати прояви. За підтвердженого остеомієліту виберіть його навіть без місцевих ознак. SIRS не виключає і не встановлює сепсис.',
    'Soft tissue infection requires ≥2 findings without a better explanation — swelling or induration, erythema >0.5 cm from the wound edge, tenderness, warmth or pus. Consider trauma, gout, Charcot and venous stasis. Ischaemia and neuropathy can mask signs. Select proven osteomyelitis even without local signs. SIRS neither confirms nor excludes sepsis.'),
  [['IWGDF/IDSA 2023 · Table 1','https://academic.oup.com/view-large/461312610'],['IWGDF/IDSA · Recommendations 1, 2, 11, 18–20','https://www.idsociety.org/practice-guideline/diabetic-foot-infections/']]],
 ['ulcer',t('Площа виразки · 4 тижні','Ulcer area · 4 weeks'),
  t('Порівнюйте ту саму виразку, виміряну однаковим методом. За погіршення, інфекції або ішемії повторіть оцінку негайно, не чекайте 4 тижнів.','Compare the same ulcer measured with the same method. Deterioration, infection or ischaemia requires immediate reassessment. Do not wait 4 weeks.'),
  [['baseline',t('Початкова площа, см²','Initial area, cm²')],['week4',t('Площа через 4 тижні, см²','Area at 4 weeks, cm²')]],
  (r,f)=>{
   const amount=r.change!==50&&+Math.abs(r.change).toFixed(6)===50&&!r.larger?(r.excess?'<50':'>50'):f(Math.abs(r.change));
   const change=r.larger?t('Площа зросла на ','Area increased by '):t('Площа зменшилася на ','Area reduced by ');
   return (r.change===0?t('Площа не змінилася.','Area unchanged.'):change+amount+'%.')+'\n'+
    (r.excess?t('Погіршення або зменшення <50%. Перевірте перфузію, інфекцію, глікемію, розвантаження й догляд. За належного лікування залучіть судинного хірурга для оцінки реваскуляризації.','Worsening or <50% reduction. Reassess perfusion, infection, glucose, offloading and wound care. If care has been appropriate, consult vascular surgery about revascularisation.'):
     t('Зменшення ≥50% не виключає ішемії. Оцініть глибину, епітелізацію, перфузію та потребу в подальшому розвантаженні.','A reduction ≥50% does not exclude ischaemia. Review depth, epithelialisation, perfusion and ongoing offloading needs.'));
  },
  t('100 × (початкова площа − площа через 4 тижні) / початкова площа. Поріг є приводом для повторної оцінки.','100 × (initial area − week 4 area) / initial area. The threshold is a prompt for reassessment.'),
  [['IWGDF / ESVS / SVS · PAD 2023, recommendation 15','https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-05-PAD-Guideline.pdf#page=31']]],
 ['single',t('Разова доза за масою','Single weight-based dose'),caution,[kg,['rate',t('За раз, ','Per dose, ')+single+t('/кг','/kg')],['max',t('Максимум за раз, ','Single-dose limit, ')+single],['conc',t('Концентрація, ','Strength, ')+single+t('/мл · необов’язково','/mL · optional')]],dose,
  t('Маса × норма на кг. Для об’єму поділіть дозу на концентрацію.','Weight × dose per kg. Divide by concentration to obtain volume.')],
 ['daily',t('Добова доза в дітей','Paediatric daily dose'),caution,[kg,['rate',t('Призначено, мг/кг/добу','Prescribed mg/kg/day')],['parts',t('Кількість рівних доз за 24 год','Equal doses per 24 h')],max,['dayMax',t('Максимум за 24 год, мг','Limit per 24 h, mg')],conc],dose,
  t('Маса × добова норма ÷ кількість доз. Звірте також максимальну добову дозу.','Weight × daily rate ÷ dose count. Also check the daily ceiling.')],
 ['renal',t('Кліренс і доза еноксапарину','Clearance and enoxaparin dose'),
  t('Профілактика після ендопротезування коліна або кульшового суглоба в дорослих за інструкцією США. Тільки стабільний креатинін. За ГУН, крайніх значень маси тіла, ампутації чи діалізу не визначайте дозу за цим розрахунком.','US prophylaxis regimen after adult knee or hip replacement. Stable creatinine only. Do not select a dose from this estimate in AKI, extreme body weight, amputation or dialysis.'),
  [['age',t('Вік, повних років','Age in completed years')],['sex',t('Стать','Sex'),{f:t('Жіноча','Female'),m:t('Чоловіча','Male')}],kg,['unit',t('Одиниці креатиніну','Creatinine units'),{mg:t('мг/дл','mg/dL'),umol:t('мкмоль/л','µmol/L')}],['cr',t('Креатинін сироватки','Serum creatinine')]],
  (r,f)=>'CrCl ≈ '+f(r.clearance)+t(' мл/хв',' mL/min')+' · '+(r.band==='specialist'?t('CrCl <15 мл/хв. Розрахунок дози припинено. Британська інструкція Clexane не рекомендує еноксапарин для цього показання.','CrCl <15 mL/min. No dose calculated. The UK Clexane SmPC advises against enoxaparin for this indication.'):r.band==='severe'?t('15–<30. 30 мг підшкірно кожні 24 год.','15–<30. 30 mg SC every 24 h.'):t('≥30. 30 мг підшкірно кожні 12 год.','≥30. 30 mg SC every 12 h.')),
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
  t('Після операції підтвердьте гемостаз і повторно оцініть ризик кровотечі та тромбозу. Терапію зазвичай відновлюють через 1–3 доби, не раніше ніж через 24 год.','Confirm haemostasis and reassess procedural bleeding risk and thrombotic risk. Resume therapy generally at 1–3 days postoperatively, never before 24 h.'),
  [['Eliquis · §2.4','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e9481622-7cc6-418a-acb6-c5450daae9b0'],['ACC 2024','https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2024/08/15/15/36/perioperative-management-of']]],
 ['steroid',t('Еквіваленти глюкокортикоїдів','Glucocorticoid equivalence'),
  t('Орієнтовна системна протизапальна активність. Виключено місцеве, депо- та внутрішньосуглобове введення.','Approximate systemic anti-inflammatory potency. Excludes topical, depot and intra-articular use.'),
  [['from',t('Початковий препарат','From'),steroids],amount,['to',t('Еквівалент','To'),steroids]],
  (r,f)=>'≈ '+show(f(r.amount),unit),t('Гідрокортизон 20 мг ≈ преднізолон 5 мг ≈ метилпреднізолон 4 мг ≈ дексаметазон 0,75 мг. Не визначає схему відміни.','Hydrocortisone 20 mg ≈ prednisolone 5 mg ≈ methylprednisolone 4 mg ≈ dexamethasone 0.75 mg. Does not determine taper.'),
  [['Endotext · Table 1','https://www.ncbi.nlm.nih.gov/books/NBK279156/table/adrenal_glucocorticoid-therapy-and-adrenal-suppression.T./']]]
 ];
};
