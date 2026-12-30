'use strict';
// Documentation prompts only. Each row is blank until the clinician records a value.
// Labels are paired in Ukrainian and English. IDs remain stable across languages.
globalThis.OrthoTemplates = (() => {
 const refs = {
  examination:['NICE NG37 · 1.3.7','https://www.nice.org.uk/guidance/ng37/resources/fractures-complex-assessment-and-managementpdf-1837397402053#page=15'],
  advice:['NICE NG38 · 1.6','https://www.nice.org.uk/guidance/ng38/resources/fractures-noncomplex-assessment-and-management-pdf-1837399081669#page=12'],
  reduction:['BOASt · Ankle fractures, 6–7','https://www.boa.ac.uk/resource/boast-12-pdf.html'],
  reporting:['ACR · Communication of diagnostic imaging findings','https://gravitas.acr.org/PPTS/DownloadPreviewDocument?DocId=74#page=3'],
  surgery:['Royal College of Surgeons of England · Good Surgical Practice, Domain 3','https://www.rcseng.ac.uk/standards-and-research/good-surgical-practice/domain-3/'],
  mobility:['BOASt · Mobilisation and weightbearing','https://www.boa.ac.uk/resource/mobilisation-and-weightbearing-after-orthopaedic-surgery-musculoskeletal-injury-boast.html'],
  medicines:['NICE NG5 · 1.2–1.3','https://www.nice.org.uk/guidance/ng5/resources/medicines-optimisation-the-safe-and-effective-use-of-medicines-to-enable-the-best-possible-outcomes-pdf-51041805253#page=18'],
  allergy:['NICE CG183 · 1.2','https://www.nice.org.uk/guidance/cg183/resources/drug-allergy-diagnosis-and-management-pdf-35109811020229#page=16'],
  discharge:['PRSB · eDischarge Summary Standard','https://theprsb.org/standards/edischargesummary/'],
  referral:['PRSB · Clinical Referral Information Standard','https://theprsb.org/standards/clinical-referral-information-standard/']
 };
 const field=(kind,id,uk,en,hint)=>({id,kind,label:[uk,en],...(hint?{hint}:{})});
 const line=(...args)=>field('text',...args);
 const area=(...args)=>field('area',...args);
 const choice=(id,uk,en,rows)=>({...field('choice',id,uk,en),
  options:rows.map(([key,u,e])=>({id:key,label:[u,e]}))});
 const important=f=>({...f,important:true});
 const section=(id,uk,en,...fields)=>({id,title:[uk,en],fields});
 const repeat=group=>({...group,repeatable:true});
 const template=(id,title,subtitle,sections,sources)=>({id,title,subtitle,sections,refs:sources.map(key=>refs[key])});

 const when=()=>important(line('when','Дата й час','Date and time'));
 const site=()=>important(line('site','Ділянка й рівень','Site and level'));
 const side=()=>important(choice('side','Бік','Side',[
  ['right','Праворуч','Right'],['left','Ліворуч','Left'],['both','З обох боків','Bilateral'],
  ['midline','По серединній лінії','Midline']
 ]));
 const problem=()=>important(area('diagnosis','Діягноз і ступінь певности','Diagnosis and degree of certainty'));
 const reactions=()=>important(area('reactions','Алергії та побічні реакції','Allergies and adverse reactions',
  ['Препарат, характер реакції, тяжкість і час. Алергію й непереносність зазначте окремо.',
   'Drug, reaction, severity and timing. Distinguish allergy from intolerance.']));
 const medicines=()=>area('medicines','Поточні ліки й останнє введення','Current medicines and last doses',
  ['Зокрема антикоаґулянти й антиаґреґанти','Include anticoagulants and antiplatelet agents']);
 const followUp=()=>important(area('follow-up','Наступний огляд','Follow-up',
  ['Коли, де й хто огляне, що перевірити','When, where, by whom and what to review']));
 const redFlags=()=>important(area('safety-net','Ознаки небезпеки та порядок звернення','Warning signs and how to seek help',
  ['Які зміни потребують термінового огляду, куди й коли звернутися',
   'Which changes need urgent review, where to seek help and when']));
 const nv=(id,uk,en)=>section(id,uk,en,
  important(line(id+'-time','Час огляду','Time examined')),
  important(area(id+'-flow','Кровопостачання','Perfusion',
   ['Пульс на названих артеріях з обох боків. Інший спосіб оцінки, якщо пульс недоступний',
    'Pulses at named arteries on both sides. Alternative assessment if inaccessible'])),
  important(area(id+'-sensory','Чутливість','Sensation',
   ['Нерви, перевірені ділянки шкіри та порівняння обох боків','Nerves, sensory territories tested and comparison of sides'])),
  important(area(id+'-motor','Рухова функція','Motor function',
   ['Нерви, рухи, сила за MRC з обох боків та обмеження огляду','Nerves, movements, bilateral MRC grades and examination limits'])));
 const loading=()=>section('mobility','Мобілізація й навантаження','Mobilisation and weightbearing',
  choice('loading','Навантаження на кінцівку','Weightbearing status',[
   ['none','Без навантаження','Non-weightbearing'],['limited','Обмежене','Limited weightbearing'],
   ['unrestricted','Без обмежень','Unrestricted weightbearing']]),
  area('limits','Кінцівка, межі й тривалість','Limb, limits and duration',
   ['Для кожної кінцівки окремо. Підстава, дозволені дії, етапи й умови перегляду',
    'For each limb separately. Rationale, permitted activities, stages and review criteria']),
  area('aids','Ортез, засоби опори та рухи','Orthosis, mobility aids and movement',
   ['Допомога під час пересування, обсяг рухів і вправи','Assistance needed, range of movement and exercises']));
 const handover=()=>area('handover','Передавання пацієнта','Handover',
  ['Кому, коли, що передано та які дії погоджено','Recipient, time, information relayed and agreed actions']);
 const plan=()=>important(area('plan','Подальші дії','Further management',
  ['Відповідальна команда, терміни й умови зміни тактики','Responsible team, timing and criteria for a change in management']));

 return [
  template('exam',['Огляд травматолога','Trauma assessment'],
   ['Механізм травми, стан кінцівки й подальші дії','History of injury, limb examination and plan'],[
    section('history','Травма й анамнез','Injury and history',
     when(),site(),side(),
     area('mechanism','Час і механізм травми','Time and mechanism of injury'),
     area('symptoms','Скарги й динаміка болю','Symptoms and pain trajectory'),
     area('baseline','Функція до травми й супутні стани','Pre-injury function and relevant conditions'),
     reactions(),medicines()),
    section('examination','Об’єктивний огляд','Examination',
     area('general','Загальний стан і супутні ушкодження','General condition and associated injuries'),
     area('skin','Шкіра, рани й м’які тканини','Skin, wounds and soft tissues',
      ['Локалізація, розміри, забруднення, набряк, натяг шкіри','Location, dimensions, contamination, swelling and skin tension']),
     area('limb','Кінцівка й суміжні суглоби','Limb and adjacent joints',
      ['Деформація, болючість, рухи, м’язові футляри й обмеження огляду',
       'Deformity, tenderness, movement, compartments and examination limits'])),
    repeat(nv('nv','Нейроваскулярний стан','Neurovascular assessment')),
    section('assessment','Висновок і тактика','Assessment and plan',
     area('tests','Обстеження та результати','Investigations and results'),problem(),
     area('treatment','Надана допомога та відповідь','Treatment given and response'),plan(),handover())
   ],['examination','allergy','surgery']),

  template('imaging',['Опис знимків','Imaging report'],
   ['Методика, знахідки, висновок','Technique, findings and impression'],[
    section('technique','Методика','Technique',
     when(),site(),side(),
     line('question','Клінічне питання','Clinical question'),
     important(area('study','Метод і проєкції','Modality and views',
      ['Пулюївські знимки, КТ, МРТ чи інший метод. Положення, навантаження, контрастування',
       'Radiography, CT, MRI or other modality. Position, loading and contrast use'])),
     area('quality','Якість, обмеження й попередні знимки','Quality, limitations and comparison studies',
      ['Дата й метод попереднього обстеження','Date and modality of the comparison study'])),
    section('findings','Знахідки','Findings',
     important(area('bones','Кістки та взаємне положення уламків','Bones and fracture alignment',
      ['Локалізація, морфологія, зміщення, кут, укорочення й одиниці виміру',
       'Location, morphology, displacement, angulation, shortening and measurement units'])),
     area('joints','Суглоби й суглобові поверхні','Joints and articular surfaces'),
     area('tissues','М’які тканини','Soft tissues'),
     area('fixation','Імплантати й динаміка зрощення','Implants and interval healing')),
    section('impression','Висновок','Impression',
     important(area('impression-text','Основна знахідка та можливі альтернативи','Principal finding and differential diagnosis')),
     area('correlation','Клінічне зіставлення й додаткові обстеження','Clinical correlation and further imaging'),
     area('critical','Передавання невідкладної інформації','Communication of urgent findings',
      ['Що, кому, коли й у який спосіб повідомлено','What was communicated, to whom, when and how']))
   ],['reporting']),

  template('reduction',['Репозиція або вправлення','Reduction record'],
   ['Огляд до і після, техніка та контроль','Pre- and post-reduction checks, technique and outcome'],[
    section('indication','Показання й підготовка','Indication and preparation',
     when(),site(),side(),problem(),
     area('consent','Показання, обговорені ризики та згода','Indication, risks discussed and consent'),
     area('before-skin','Шкіра й м’які тканини до втручання','Skin and soft tissues before intervention')),
    nv('before','До репозиції або вправлення','Before reduction'),
    section('procedure','Перебіг втручання','Procedure',
     area('analgesia','Знеболення, седація та нагляд','Analgesia, sedation and monitoring',
      ['Метод, препарати, дози, шляхи й час введення, реакції','Technique, drugs, doses, routes, times and reactions']),
     important(area('manoeuvre','Техніка й кількість спроб','Technique and number of attempts')),
     area('splint','Іммобілізація та положення кінцівки','Immobilisation and limb position'),
     area('events','Стан шкіри після втручання та ускладнення','Skin after intervention and complications')),
    nv('after','Після репозиції або вправлення та іммобілізації','After reduction and immobilisation'),
    section('result','Результат і контроль','Outcome and review',
     important(area('result-text','Результат та спосіб перевірки','Outcome and method of verification',
      ['Контрольні знимки, співвідношення, залишкове зміщення, стабільність',
       'Post-reduction imaging, congruence, residual displacement and stability'])),
     plan(),redFlags(),followUp())
   ],['examination','reduction','advice']),

  template('operation',['Протокол операції','Operative note'],
   ['Перебіг операції, імплантати й післяопераційне ведення','Procedure, implants and postoperative care'],[
    section('details','Операція та бригада','Operation and team',
     when(),site(),side(),
     choice('urgency','Терміновість операції','Operation category',[
      ['elective','Плянова','Elective'],['non-elective','Позаплянова','Non-elective']]),
     important(line('procedure-title','Виконана операція','Operation performed')),
     area('indication','Передопераційний діягноз, показання й згода','Preoperative diagnosis, indication and consent'),
     area('team','Операційна бригада й анестезія','Operating team and anaesthesia',
      ['Хірург, асистенти, анестезіолог, метод анестезії','Surgeon, assistants, anaesthetist and anaesthetic technique'])),
    section('preparation','Підготовка й доступ','Preparation and approach',
     area('position','Положення, підготовка поля й турнікет','Position, skin preparation and tourniquet',
      ['Ділянка, тиск і час накладення та зняття турнікета','Tourniquet site, pressure, inflation and release times']),
     area('prophylaxis','Антибіотикопрофілактика','Antibiotic prophylaxis',
      ['Препарат, доза, шлях, час і повторне введення','Agent, dose, route, time and redosing']),
     area('approach','Розтин і хірургічний доступ','Incision and surgical approach')),
    section('procedure','Операційні знахідки й техніка','Operative findings and technique',
     important(area('findings','Знахідки й операційний діягноз','Findings and operative diagnosis')),
     important(area('steps','Етапи операції','Operative steps',
      ['Робота з тканинами, репозиція, фіксація, додаткові втручання та їхні причини',
       'Tissues removed, added or altered, reduction, fixation and reasons for extra procedures'])),
     area('checks','Контроль положення й стабільности','Alignment and stability checks'),
     area('specimens','Зразки й дослідження','Specimens and investigations',
      ['Вид матеріалу, місце взяття й куди передано','Material, sampling site and destination'])),
    repeat(section('implant','Імплантат','Implant',
     line('implant-type','Виробник, система й модель','Manufacturer, system and model'),
     line('implant-size','Розмір, кількість і розташування','Size, quantity and location'),
     line('implant-code','Каталожний номер, партія й серійний номер виробу','Device catalogue, lot and serial numbers'))),
    section('closure','Завершення операції','Completion',
     area('blood-loss','Гемостаз і орієнтовна крововтрата, мл','Haemostasis and estimated blood loss, mL'),
     area('closure-details','Закриття рани, дренажі й пов’язка','Closure, drains and dressing'),
     important(area('complications','Ускладнення та вжиті заходи','Complications and actions taken')),
     area('recovery','Стан кінцівки й передавання після операції','Postoperative limb status and handover',
      ['Кровопостачання, чутливість, рухи, обмеження оцінки й час повторного огляду',
       'Perfusion, sensation, movement, assessment limits and time of reassessment'])),
    section('post-op','Післяопераційні призначення','Postoperative instructions',
     important(area('post-plan','Нагляд і лікування','Observations and treatment',
      ['Контроль стану кінцівки, рана, дренажі, знеболення, антибіотики та обстеження',
       'Limb checks, wound, drains, analgesia, antibiotics and investigations'])),
     area('thrombosis','Профілактика венозної тромбоемболії','Venous thromboembolism prophylaxis'),
     followUp()),
    loading()
   ],['surgery','mobility','examination']),

  template('orders',['Лікарські призначення','Treatment orders'],
   ['Окремий запис для кожного препарату й умови перегляду','Individual medicine entries, monitoring and review'],[
    section('context','Підстави для призначення','Clinical context',
     when(),problem(),
     area('dose-factors','Вік, маса й чинники дозування','Age, weight and dosing considerations',
      ['Одиниці віку, маса в кг, розрахункова маса, функція нирок і печінки, час аналізів',
       'Age units, weight in kg, dosing weight, renal and hepatic function, sample times']),
     reactions(),medicines()),
    repeat(section('medicine','Препарат','Medicine',
     important(line('agent','Міжнародна назва, форма й концентрація','Generic name, formulation and strength')),
     line('indication','Показання','Indication'),
     important(line('dose','Разова доза з одиницями','Dose per administration with units')),
     important(line('route','Шлях і спосіб введення','Route and method of administration')),
     important(line('schedule','Час початку й кратність','Start time and frequency')),
     important(line('duration','Тривалість або дата перегляду','Duration or review date')),
     area('infusion','Приготування й інфузія','Preparation and infusion',
      ['Розчинник, кінцева концентрація, об’єм, швидкість з одиницями, тривалість',
       'Diluent, final concentration, volume, rate with units and duration']),
     area('dose-limits','Умови введення, межі й нагляд','Administration criteria, limits and monitoring',
      ['Для введення за потреби зазначте показання, мінімальний інтервал і межу за 24 год',
       'For as-required doses, record the trigger, minimum interval and limit in 24 hours']))),
    section('other','Інші призначення','Other orders',
     area('care','Догляд, перев’язки та іммобілізація','Nursing care, dressings and immobilisation'),
     area('tests','Контрольні обстеження й нагляд','Repeat investigations and monitoring'),
     area('review','Умови припинення лікування й повторного огляду','Criteria for withholding treatment and reassessment'))
   ],['medicines','allergy','surgery']),

  template('discharge',['Виписка','Discharge summary'],
   ['Перебіг лікування, зміни ліків і наступні огляди','Clinical course, medicine changes and follow-up'],[
    section('stay','Перебування у стаціонарі','Admission and discharge',
     line('admitted','Дата госпіталізації','Admission date'),
     important(line('discharged','Дата й час виписки','Discharge date and time')),
     site(),side(),problem(),
     area('course','Перебіг, основні обстеження й ускладнення','Clinical course, key results and complications'),
     area('procedures','Операції, інші втручання й дати','Operations, other interventions and dates'),
     area('condition','Стан і місце перебування після виписки','Condition at discharge and destination',
      ['Рана, нейроваскулярний стан, функція та потреба в допомозі','Wound, neurovascular findings, function and support needs'])),
    section('medication','Ліки під час виписки','Medicines at discharge',
     reactions(),
     important(area('discharge-medicines','Препарати та схеми приймання','Medicines and regimens',
      ['Назва, форма, доза, шлях, кратність, тривалість, остання й наступна дози',
       'Name, form, dose, route, frequency, duration, last and next doses'])),
     area('changes','Зміни й обґрунтування','Changes and reasons',
      ['Що розпочато, змінено, припинено або тимчасово відкладено та коли переглянути',
       'What was started, changed, stopped or withheld and when to review'])),
    loading(),
    section('continuity','Подальше ведення','Continuing care',
     area('care','Догляд за раною, пов’язкою та іммобілізацією','Wound, dressing and immobilisation care'),
     area('pending','Очікувані результати','Pending results',
      ['Хто й коли перевірить результати та повідомить про них','Who will review and communicate results, and when']),
     followUp(),redFlags())
   ],['discharge','medicines','mobility','advice']),

  template('advice',['Рекомендації пацієнтові','Patient instructions'],
   ['Домашній догляд, дозволені дії й ознаки небезпеки','Home care, allowed activities and warning signs'],[
    section('summary','Що сталося','What happened',
     when(),site(),side(),
     important(area('condition','Ушкодження та проведене лікування','Injury and treatment received',
      ['Зрозумілою мовою без скорочень','In plain language without abbreviations']))),
    section('home','Удома','At home',
     area('care','Як доглядати за раною, пов’язкою або гіпсом','How to care for the wound, dressing or cast'),
     area('medication','Як приймати ліки','How to take medicines',
      ['Назва, для чого, скільки, як часто, до якого дня, які зміни важливі',
       'Name, purpose, amount, frequency, stop date and important changes']),
     important(area('activity','Як рухатися й навантажувати кінцівку','Moving around and using the limb',
      ['Що дозволено, чого уникати, як довго та з якою підтримкою','What is allowed, what to avoid, how long and what support is needed'])),
     area('rehab','Вправи й повернення до звичних занять','Exercises and return to usual activities')),
    section('review','Коли звернутися по допомогу','When to seek help',
     redFlags(),followUp(),line('contact','Як зв’язатися з відділенням','How to contact the department'))
   ],['advice','mobility','discharge']),

  template('referral',['Направлення','Referral letter'],
   ['Клінічне питання, терміновість і передавання пацієнта','Clinical question, urgency and handover'],[
    section('request','Мета направлення','Referral request',
     when(),line('services','Звідки й до якого відділення','Referring and receiving services'),
     important(area('question','Клінічне питання й очікувана допомога','Clinical question and care requested')),
     important(line('priority','Терміновість, обґрунтування й бажаний термін','Urgency, rationale and requested timeframe'))),
    section('clinical','Клінічні дані','Clinical information',
     site(),side(),
     area('history','Початок, механізм і перебіг','Onset, mechanism and progress'),
     area('context','Супутні стани й попередня функція','Relevant conditions and previous function'),
     area('findings','Огляд і динаміка нейроваскулярного стану','Examination and serial neurovascular findings',
      ['Час, шкіра, рана, пульс, чутливість і рухи з обох боків','Time, skin, wound, pulses, sensation and movement on both sides']),
     problem(),reactions(),medicines()),
    section('transfer','Лікування й передавання','Treatment and transfer',
     area('tests','Результати, знимки й додані матеріали','Results, images and attachments'),
     area('care','Надана допомога та відповідь','Treatment given and response',
      ['Час, препарати, дози, втручання й іммобілізація','Times, medicines, doses, procedures and immobilisation']),
     area('transport','Умови транспортування й нагляд у дорозі','Transfer requirements and monitoring in transit'),
     handover())
   ],['referral','examination','medicines'])
 ];
})();
