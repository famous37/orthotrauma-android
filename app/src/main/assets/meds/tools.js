'use strict';
globalThis.RxTools=(t,via)=>{
 const kg=['kg',t('Маса тіла, кг','Body weight, kg')],amount=['amount',t('Доза, мг','Dose, mg')];
 const names={morphine:t('Морфін','Morphine'),oxycodone:t('Оксикодон','Oxycodone'),hydromorphone:t('Гідроморфон','Hydromorphone')};
 const steroids={hydrocortisone:t('Гідрокортизон','Hydrocortisone'),prednisolone:t('Преднізолон','Prednisolone'),methylprednisolone:t('Метилпреднізолон','Methylprednisolone'),dexamethasone:t('Дексаметазон','Dexamethasone')};
 const unit=t('мг','mg'),single=via==='mcg'?t('мкг','mcg'):via==='units'?t('ОД','units'):unit,ml=t('мл','mL');
 const caution=t('Звірте показання, масу тіла, одиниці дози й концентрацію розчину. У новонароджених врахуйте гестаційний та постнатальний вік.','Verify indication, weight, dose units and solution concentration. In neonates account for gestational and postnatal age.');
 const max=['max',t('Максимальна разова доза, мг','Single-dose limit, mg')],conc=['conc',t('Концентрація, мг/мл · необов’язково','Strength, mg/mL · optional')];
 const vol=['final',t('Кінцевий об’єм, мл','Final volume, mL')];
 const strengths={mg:t('мг/мл','mg/mL'),mcg:t('мкг/мл','mcg/mL'),pct:t('% маса/об’єм','% w/v')};
 const steps=Object.fromEntries(['0.01','0.02','0.05','0.1','0.2','0.5','1','2','5'].map(n=>[n,t(n.replace('.',','),n)+' '+ml]));
 const show=(x,n)=>x+' '+n;
 const dose=(r,f)=>r.excess?(r.limit==='daily'?
  t('Перевищено добову межу. Звірте призначення та сумарну дозу за добу.','Daily limit exceeded. Recheck the prescription and cumulative daily dose.'):
  t('Перевищено разову межу. Звірте призначення й одиниці дози.','Single-dose limit exceeded. Recheck the prescription and dose units.')):
  [show(f(r.amount),r.daily?unit:single)+t(' за раз',' per dose'),r.volume?show(f(r.volume),ml):'',r.daily?show(f(r.daily),unit)+t('/добу','/day'):''].filter(Boolean).join(' · ');
 const binary=rows=>rows.map(([k,u,e])=>[k,t(u,e),{yes:t('Так','Yes'),no:t('Ні','No')}]);
 const cancer=['cancer','Лікування злоякісної пухлини зараз чи в останні 6 міс. або паліативна допомога з цього приводу','Malignancy treated now or within 6 months, or receiving palliative care for cancer'];
 const doseSource=[['Dose Calculation · NCBI Bookshelf','https://www.ncbi.nlm.nih.gov/sites/books/NBK430836/']];
 const wells=['NICE NG158 · Tables 1–2 and diagnostic pathways','https://www.nice.org.uk/guidance/ng158/resources/venous-thromboembolic-diseases-diagnosis-management-and-thrombophilia-testing-pdf-66141847001797#page=6'];
 const stable=t('Для гемодинамічно стабільних невагітних дорослих із підозрою на тромбоз. У стаціонарі й після травми точність шкали обмежена. За високої клінічної підозри не затримуйте візуалізацію.','For stable, non-pregnant adults with suspected thrombosis. Accuracy is limited in inpatients and after trauma. Do not delay imaging when clinical suspicion is high.');
 const interim=t('Перед тимчасовою антикоагуляцією в лікувальній дозі виключіть протипоказання, зокрема активну кровотечу. Після травми чи операції негайно узгодьте тактику з хірургом.','Check for contraindications including active bleeding before interim therapeutic anticoagulation. After trauma or surgery, agree a plan urgently with the surgical team.');
 const wellsResult=(r,f,pe)=>'Wells · '+f(r.score)+'\n'+(pe?
    r.likely?t('ТЕЛА ймовірна. Негайна КТ-ангіографія легеневих артерій. За алергії на контраст, CrCl <30 мл/хв або високого променевого ризику оцініть можливість V/Q ОФЕКТ або, за її відсутности, планарної V/Q-сцинтиграфії.','PE likely. Obtain immediate CT pulmonary angiography. For contrast allergy, CrCl <30 mL/min or high radiation risk, assess suitability for V/Q SPECT or planar V/Q imaging if SPECT is unavailable.'):
     t('ТЕЛА менш імовірна, але не виключена. Якщо алгоритм застосовний, визначте D-димер. Позитивний результат потребує візуалізації.','PE unlikely, but not excluded. When the pathway applies, obtain a D-dimer. A positive result requires imaging.'):
    r.likely?t('ТГВ імовірний. Організуйте компресійне УЗД проксимальних вен, за можливости з результатом у межах 4 год. Якщо тромбу не виявлено, визначте D-димер. За позитивного D-димеру повторіть проксимальне УЗД через 6–8 діб.','DVT likely. Arrange proximal compression ultrasound with a result within 4 h if possible. If negative, obtain a D-dimer. If the D-dimer is positive, repeat proximal ultrasound in 6–8 days.'):
     t('ТГВ менш імовірний, але не виключений. Якщо алгоритм застосовний, визначте D-димер. За позитивного результату потрібне УЗД.','DVT unlikely, but not excluded. If the pathway applies, obtain a D-dimer. A positive result requires ultrasound.'))+'\n'+
    (pe&&r.likely?t('Якщо негайне обстеження недоступне, запропонуйте тимчасову антикоагуляцію до візуалізації.','If immediate imaging is unavailable, offer interim therapeutic anticoagulation while awaiting imaging.'):
    r.likely?t('Якщо результат УЗД не буде доступний за 4 год, визначте D-димер, запропонуйте тимчасову антикоагуляцію та отримайте результат УЗД у межах 24 год.','If ultrasound results will take over 4 h, obtain a D-dimer, offer interim therapeutic anticoagulation and obtain an ultrasound result within 24 h.'):
    t('Якщо результат D-димеру не буде доступний за 4 год, запропонуйте тимчасову антикоагуляцію на час очікування.','If the D-dimer result will take over 4 h, offer interim therapeutic anticoagulation while awaiting the result.'))+' '+interim;
 return [
 ['trip-cast',t('TRiP(cast) · іммобілізація ноги','TRiP(cast) · leg immobilisation'),
  t('Профілактика у дорослих з ізольованою травмою. За підозри на ТГВ або ТЕЛА перейдіть до діягностики. Шкала не визначає дозу.',
   'Prevention after isolated adult injury. Suspected DVT or PE requires a diagnostic pathway. This score does not determine a dose.'),
  [
   ['setting',t('1. Умови застосування','1. Eligibility'),{
    eligible:t('Вік ≥18 років, без операції, іммобілізація ≥7 діб, без потреби в тривалій госпіталізації (>2 діб), без іншої причини госпіталізації та поточної антикоагуляції','Age ≥18, nonoperative immobilisation ≥7 days, no prolonged admission (>2 days), other inpatient indication or current anticoagulation'),
    other:t('Критерії не виконані або непевні','Outside scope or uncertain')}],
   ['trauma',t('2. Найтяжча з травм','2. Highest applicable injury'),{
    high:t('Перелом діяфіза великої чи малої гомілкової кістки, плато великогомілкової кістки або розрив ахіллового сухожилка','Tibial or fibular shaft fracture, tibial plateau fracture or ruptured Achilles tendon'),
    moderate:t('Перелом 2–3 кісточок або наколінка, вивих у гомілковостопному суглобі, травма Лісфранка, тяжке ушкодження зв’язок коліна з набряком чи гемартрозом або зв’язок гомілковостопного суглоба III ступеня','Bi- or trimalleolar or patellar fracture, ankle dislocation, Lisfranc injury, severe knee sprain with oedema or haemarthrosis, or grade III ankle sprain'),
    low:t('Ізольована кісточка, перелом кісток стопи, вивих наколінка, нетяжке ушкодження зв’язок коліна чи гомілковостопного суглоба або значна травма м’яза','Isolated malleolar or foot fracture, patellar dislocation, nonsevere knee or ankle sprain, or significant muscle injury')}],
   ['device',t('3. Іммобілізація','3. Immobilisation'),{
    thigh:t('Ґіпс вище коліна','Above-knee cast'),leg:t('Ґіпс до коліна','Below-knee cast'),
    foot:t('Стопа у ґіпсі з вільним гомілковостопним суглобом або напівжорстка фіксація без підошовної опори','Foot cast with free ankle or semi-rigid device without plantar support'),
    support:t('Інша фіксація чи ортез з підошовною опорою','Other cast or brace with plantar support')}],
   ['ageBand',t('Вік у роках','Age in years'),{young:'18–34',mid:'35–54',older:'55–74',oldest:'≥75'}],
   ['bmi',t('ІМТ, кг/м²','BMI, kg/m²'),{under:'<25',over:'25–<35',high:'≥35'}],
   ...binary([
    ['male','Чоловіча стать','Male sex'],
    ['family','ВТЕ у родича першого ступеня','First-degree relative with VTE'],
    ['prior','Перенесена ВТЕ чи встановлена тяжка тромбофілія','Previous VTE or known major thrombophilia'],
    ['hormone','Поточне застосування оральних контрацептивів або естрогенів','Current oral contraceptive use or oestrogen therapy'],
    ['cancer','Злоякісну пухлину діягностовано за останні 5 років','Cancer diagnosed in the past 5 years'],
    ['pregnant','Вагітність або післяпологовий період','Pregnancy or puerperium'],
    ['otherRest','Інша іммобілізація за 3 міс. (шпиталізація, ліжковий режим, переліт >6 год або параліч ноги)','Other immobility in the past 3 months (admission, bed rest, flight >6 h or leg paralysis)'],
    ['surgery','Операція за останні 3 міс.','Surgery in the past 3 months'],
    ['disease','Серцева недостатність, ревматоїдний артрит, ХХН, ХОЗЛ або запальна хвороба кишківника','Heart failure, rheumatoid arthritis, CKD, COPD or inflammatory bowel disease'],
    ['veins','Хронічна венозна недостатність або варикоз','Chronic venous insufficiency or varicose veins']])],
  r=>r.outside?t('Поза умовами CASTING. Потрібна окрема оцінка ризиків ВТЕ й кровотечі.','Outside CASTING eligibility. Assess VTE and bleeding risk individually.'):
   'TRiP(cast) · '+r.score+'\n'+t('Травма ','Injury ')+r.injury+t(' · фіксація ',' · device ')+r.device+t(' · чинники ризику ',' · patient ')+r.risks+'\n'+
   (r.special?t('Особлива група. Оцініть профілактику індивідуально незалежно від суми.','Special population. Assess prophylaxis individually regardless of the score.'):
    r.excess?t('≥7. Зіставте ризики тромбозу й кровотечі, ниркову функцію та план втручань. Рішення про профілактику індивідуальне.','≥7. Weigh thrombosis against bleeding, renal function and planned procedures. Individualise prophylaxis.'):
    t('<7. За умов CASTING можна утриматися від рутинної антикоагуляції. Перегляньте рішення при зміні мобільности чи плану операції.','<7. In the CASTING population, withholding routine anticoagulation is supported. Reassess after mobility or surgical plans change.')),
  t('Виберіть одну травму, один тип фіксації та заповніть 12 характеристик. Не зараховуйте поточну травму вдруге як попередню іммобілізацію.',
    'Select one injury and one device, then complete 12 patient characteristics. Do not count the current injury as previous immobility.'),
  [["Nemeth et al. · TRiP(cast), table 1","https://pmc.ncbi.nlm.nih.gov/articles/PMC7152815/"],["CASTING · Eligibility and exclusions","https://pmc.ncbi.nlm.nih.gov/articles/PMC8240567/"],["CASTING · Lancet 2024","https://pubmed.ncbi.nlm.nih.gov/38368901/"]]],
['four-ts',t('4Ts · імовірність ГІТ','4Ts · probability of HIT'),
  t('Варіант ASH із вікном 5–14 діб. Для неповного анамнезу терміново уточніть дані й урахуйте вищу можливу оцінку. Перераховуйте за зміни стану.',
   'ASH pocket guide variant using days 5–14. Retrieve missing data urgently and consider the higher plausible score. Reassess if the clinical picture changes.'),
  [
   ['platelets',t('Тромбоцити · спад від піка після початку гепарину, мінімум у × 10⁹/л','Platelets · fall from peak after starting heparin, nadir in × 10⁹/L'),{
    high:t('Спад >50% і мінімум ≥20','Fall >50% and nadir ≥20'),
    mid:t('Спад 30–50% із мінімумом ≥10 або спад >50% із мінімумом 10–19','Fall 30–50% with nadir ≥10 or fall >50% with nadir 10–19'),
    low:t('Спад <30% або мінімум <10','Fall <30% or nadir <10')}],
   ['timing',t('Перший день зниження','Onset of fall'),{
    high:t('Чітко на 5–14 добу або за ≤1 добу після експозиції у попередні 30 діб','Clearly days 5–14, or within 1 day with exposure in the previous 30 days'),
    mid:t('Можливо на 5–14 добу, після 14-ї або за ≤1 добу після експозиції 31–100 діб тому','Possibly days 5–14, after day 14, or within 1 day after exposure 31–100 days ago'),
    low:t('До 4-ї доби включно без недавньої експозиції','By day 4 without recent exposure')}],
   ['events',t('Тромбоз та інші прояви','Thrombosis and sequelae'),{
    high:t('Новий доведений тромбоз, некроз шкіри, системна реакція на в/в болюс гепарину або крововилив у наднирники','New confirmed thrombosis, skin necrosis, systemic reaction to IV heparin bolus or adrenal haemorrhage'),
    mid:t('Рецидив, прогресування, підозра на тромбоз або еритема без некрозу','Recurrent, progressive or suspected thrombosis or non-necrotic erythema'),
    low:t('Немає','None')}],
   ['alternative',t('Інша причина тромбоцитопенії','Another cause of thrombocytopenia'),{
    high:t('Не виявлено','None evident'),mid:t('Можлива','Possible'),low:t('Доведена','Definite')}]],
  r=>'4Ts · '+r.score+'/8\n'+(r.band==='low'?
    t('Низька ймовірність. За повних достовірних даних немає показань до рутинного тесту чи емпіричного лікування ГІТ.','Low probability. With reliable complete data avoid routine HIT assays and empirical HIT treatment.'):
    (r.band==='high'?t('Висока ймовірність. ','High probability. '):t('Проміжна ймовірність. ','Intermediate probability. '))+
    t('Припиніть усі джерела гепарину. Імуноаналіз PF4–гепарин. ','Stop all heparin and order a PF4–heparin immunoassay. ')+
    (r.band==='high'?t('Негайна лікувальна негепаринова антикоагуляція за відсутности протипоказань.','Immediate therapeutic non-heparin anticoagulation unless contraindicated.'):
     t('Негепаринова антикоагуляція. Профілактична інтенсивність лише за високого ризику кровотечі без іншого показання до лікувальної.','Use non-heparin anticoagulation. Prophylactic intensity only with high bleeding risk and no other therapeutic indication.'))),
  t('По 0–2 бали за кожну ознаку. Оцінка передтестова. За активної значної кровотечі негайно узгодьте гемостаз і антикоагуляцію.',
   'Each item scores 0–2. This is a pretest probability. Major active bleeding requires urgent coordination of haemostasis and anticoagulation.'),
  [["ASH · HIT pocket guide, 4Ts and dosing","https://www.hematology.org/-/media/hematology/files/education/clinicians/guidelines-quality/documents/ash_vte_hit_pocketguide.pdf#page=2"],["ASH · HIT recommendations 2–3","https://pmc.ncbi.nlm.nih.gov/articles/PMC6258919/"]]],
 ['iv-iron',t('Залізо в/в · перша інфузія','IV iron · first infusion'),
  t('Підтверджена залізодефіцитна анемія. Тільки новий курс у стабільного дорослого без діалізу, вагітности, активної інфекції, перевантаження залізом чи тяжкої реакції на парентеральне залізо.',
   'Confirmed iron deficiency anaemia. New courses only in stable adults without dialysis, pregnancy, active infection, iron overload or severe parenteral iron reaction.'),
  [['product',t('Форма й концентрація Fe','Product and Fe concentration'),{
    fc:t('Ferinject · 50 мг/мл','Ferinject · 50 mg/mL'),fd:t('Monofer · 100 мг/мл','Monofer · 100 mg/mL')}],
   ['kg',t('Маса, кг · 50–300','Weight, kg · 50–300')],['hb',t('Hb, г/л · 50–<130','Hb, g/L · 50–<130')],
   ['course',t('Критерії виконані, Fe у цьому курсі ще не вводили','Eligible and no iron yet given in this course'),{
    first:t('Так, перевірено','Yes, confirmed'),other:t('Ні або невідомо','No or unknown')}]],
  (r,f)=>r.outside?t('Перегляньте показання та вже введене залізо. Для повторного курсу розрахунок недоступний.','Review indications and previous doses. Repeat courses are outside this tool.'):
    r.product+' · '+t('повний курс ','total course ')+r.total+' '+unit+' Fe\n'+
    t('Перша інфузія · ','First infusion · ')+r.initial+' '+unit+' Fe ('+f(r.volume)+' '+ml+t(' препарату до розведення)',' before dilution)')+'\n'+
    (r.fc?t('Вводьте ≥15 хв.','Infuse over ≥15 min.'):r.initial>1000?t('Вводьте ≥30 хв.','Infuse over ≥30 min.'):t('Вводьте понад 15 хв.','Infuse over more than 15 min.'))+' '+
    t('Спостереження ≥30 хв.','Observe ≥30 min.')+'\n'+(r.remaining?
    t('Залишок · ','Outstanding · ')+r.remaining+' '+unit+t(' Fe. Не раніше ніж через 7 діб після повторної оцінки.',' Fe. Reassess before further dosing, at least 7 days apart.'):
    t('Розраховану потребу покриває перша інфузія.','The first infusion covers the calculated requirement.')),
  t('Hb вводьте у г/л. Наприклад, 9 г/дл = 90 г/л. Розрахунок за таблицею конкретної форми для в/в інфузії. Не застосовуйте для болюса чи інших солей. Повторно визначте Hb не раніше ніж через 4 тижні після останньої інфузії. Для Ferinject контролюйте фосфати за повторних високих доз, тривалого лікування чи ризику гіпофосфатемії.',
    'Enter Hb in g/L. For example 9 g/dL = 90 g/L. Uses product-specific IV infusion tables. Excludes bolus injection and other formulations. Recheck Hb at least 4 weeks after the final infusion. With Ferinject monitor phosphate for repeated high doses, prolonged use or hypophosphataemia risk.'),
  [["SmPC · Ferinject 50 mg/mL §§ 4.2–4.5","https://www.medicines.org.uk/emc/medicine/24167"],["SmPC · Monofer 100 mg/mL §§ 4.2–4.5","https://www.medicines.org.uk/emc/product/5676/smpc"]]],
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
  [['Apfel et al. · 1999','https://pubmed.ncbi.nlm.nih.gov/10485781/'],['PONV · 2025, recommendation 2.1','https://pmc.ncbi.nlm.nih.gov/articles/PMC13001765/']]],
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
    t('Помірна інфекція. Оцініть потребу в госпіталізації, особливо за артеріальної недостатности. Негайно залучіть хірурга за поширеної гангрени, підозри на некротизувальну інфекцію, підфасціальний абсцес, компартмент-синдром або тяжку ішемію.','Moderate infection. Assess need for admission, particularly with peripheral arterial disease. Obtain urgent surgical review for extensive gangrene, suspected necrotising infection, deep abscess, compartment syndrome or severe ischaemia.'),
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
  t('Маса × норма на кг. Для об’єму поділіть дозу на концентрацію.','Weight × dose per kg. Divide by concentration to obtain volume.'),doseSource],
 ['daily',t('Добова доза в дітей','Paediatric daily dose'),caution,[kg,['rate',t('Призначено, мг/кг/добу','Prescribed mg/kg/day')],['parts',t('Кількість рівних доз за 24 год','Equal doses per 24 h')],max,['dayMax',t('Максимум за 24 год, мг','Limit per 24 h, mg')],conc],dose,
  t('Маса × добова норма ÷ кількість доз. Звірте також максимальну добову дозу.','Weight × daily rate ÷ dose count. Also check the daily ceiling.'),doseSource],
 ['renal',t('Кліренс і доза еноксапарину','Clearance and enoxaparin dose'),
  t('Профілактика після ендопротезування коліна або кульшового суглоба в дорослих за інструкцією США. Тільки стабільний креатинін. За ГУН, крайніх значень маси тіла, ампутації чи діалізу не визначайте дозу за цим розрахунком.','US prophylaxis regimen after adult knee or hip replacement. Stable creatinine only. Do not select a dose from this estimate in AKI, extreme body weight, amputation or dialysis.'),
  [['age',t('Вік, повних років','Age in completed years')],['sex',t('Стать','Sex'),{f:t('Жіноча','Female'),m:t('Чоловіча','Male')}],kg,['unit',t('Одиниці креатиніну','Creatinine units'),{mg:t('мг/дл','mg/dL'),umol:t('мкмоль/л','µmol/L')}],['cr',t('Креатинін сироватки','Serum creatinine')]],
  (r,f)=>{
   const threshold=r.band==='specialist'?15:r.band==='severe'?30:null;
   const near=threshold&&Number(r.clearance.toFixed(6))===threshold;
   const estimate=near?'<'+threshold:'≈ '+f(r.clearance);
   return 'CrCl '+estimate+t(' мл/хв',' mL/min')+'\n'+(r.band==='specialist'?t('CrCl <15 мл/хв. Розрахунок дози припинено. Британська інструкція Clexane не рекомендує еноксапарин для цього показання.','CrCl <15 mL/min. No dose calculated. The UK Clexane SmPC advises against enoxaparin for this indication.'):r.band==='severe'?t('15–<30. Еноксапарин для профілактики за інструкцією США · 30 мг підшкірно кожні 24 год.','15–<30. US enoxaparin prophylaxis · 30 mg SC every 24 h.'):t('≥30. Еноксапарин для профілактики за інструкцією США · 30 мг підшкірно кожні 12 год.','≥30. US enoxaparin prophylaxis · 30 mg SC every 12 h.'));
  },
  t('Cockcroft–Gault. Перша доза через 12–24 год лише після гемостазу. Звірте ризик кровотечі, ГІТ, нейроаксіальний катетер і місцеву інструкцію.','Cockcroft–Gault. First dose at 12–24 h only after haemostasis. Check bleeding, HIT, neuraxial catheter timing and local labelling.'),
  [['NHS SPS · Cockcroft–Gault','https://sps.nhs.uk/articles/calculating-kidney-function/'],['Lovenox · §§2.2–2.3','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59'],['Clexane · CrCl <15','https://www.medicines.org.uk/emc/product/1695/smpc']]],
 ['local',t('Лідокаїн без адреналіну','Plain lidocaine'),
  t('Лише разова місцева інфільтрація у здорового дорослого. Виключіть блокади, повторні дози, підвищений ризик токсичности й інші місцеві анестетики. Звірте інструкцію до препарату.','One infiltration in a healthy adult only. Exclude blocks, repeat dosing, additional toxicity risks and other local anaesthetics. Check the product label.'),
  [['setting',t('Умови застосування','Clinical setting'),{plain:t('Разова інфільтрація · усі умови виконано','Single infiltration · all criteria met'),mixed:t('Інші анестетики','Other anaesthetics'),other:t('Інша ситуація','Other setting'),unknown:t('Дані неповні','Incomplete data')}],
   kg,
   ['priorUnit',t('У чому вказано вже введену кількість лідокаїну?','How is the prior amount of lidocaine recorded?'),{mg:unit,ml05:t('мл 0,5%','mL of 0.5%'),ml1:t('мл 1%','mL of 1%')}],
   ['used',t('Уже введено за цю інфільтрацію · 0, якщо не вводили','Already given in this infiltration · enter 0 if none')],
   ['pct',t('Концентрація для перевірки','Strength to check'),{'0.5':t('0,5% · 5 мг/мл','0.5% · 5 mg/mL'),'1':t('1% · 10 мг/мл','1% · 10 mg/mL')}],
   ['plan',t('Заплянований додатковий об’єм, мл · необов’язково','Proposed additional volume, mL · optional')]],
  (r,f)=>r.outside?r.outside==='mixed'?
    t('Токсичні ефекти місцевих анестетиків додаються. Окремі граничні дози не можна підсумовувати. Звірте всі введення з анестезіологом.','Local anaesthetic toxicity is additive. Do not add separate dose ceilings. Review all exposures with the anaesthetist.'):
    t('Ця форма непридатна. Уточніть анамнез, методику й усі попередні введення.','Outside this tool’s scope. Verify history, technique and all prior exposure.'):
   r.proposed?t('Не вводьте заплянованого об’єму. Сумарно вийде ','Do not give the proposed volume. The total would be ')+show(f(r.total),unit)+t(' при граничній дозі ',' against a ceiling of ')+show(f(r.limit),unit)+'.':
   r.excess?t('Межі досягнуто або перевищено. Зупиніть введення, оцініть токсичність.','Ceiling reached or exceeded. Stop and assess for toxicity.'):
   r.total!=null?t('Введено ','Given ')+show(f(r.given),unit)+t(' + запляновано ',' + proposed ')+show(f(r.increment),unit)+' = '+show(f(r.total),unit)+t('. Верхня межа ','. Ceiling ')+show(f(r.limit),unit)+'.':
   t('Верхня межа ','Upper limit ')+show(f(r.limit),unit)+t('. До межі лишилось ','. Remaining margin ')+show(f(r.remaining),unit)+' ≈ '+show(f(r.volume),ml),
  t('Менше з 4,5 мг/кг та 300 мг. Це межа, а не призначення. Токсичність можлива і за нижчої дози. Використовуйте найменшу ефективну дозу.','Lower of 4.5 mg/kg or 300 mg. A ceiling does not establish a safe dose. Toxicity may occur below it. Use the lowest effective dose.'),
  [['DailyMed · Lidocaine','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cffda6fc-7e85-4c48-9623-2551d3552d7d'],['DailyMed · §7.1','https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=cfbca641-aeee-4dc8-a340-30c53d3b023b&type=display'],['ASRA · LAST checklist','https://asra.com/news-publications/asra-updates/blog-landing/guidelines/2020/11/01/checklist-for-treatment-of-local-anesthetic-systemic-toxicity']]],
 ['infusion',t('Швидкість інфузії','Infusion rate'),
  t('Для безперервної інфузії за масою. Звірте призначення, загальну кількість препарату в готовому розчині й кінцевий об’єм. Перевірте межі помпи та схему окремо.',
   'Continuous weight-based infusion. Verify the prescription, total drug in the prepared solution and final volume. Check the pump limits and regimen separately.'),
  [kg,['doseUnit',t('Одиниці дози','Dose units'),{mcgMin:t('мкг/кг/хв','mcg/kg/min'),mcgHour:t('мкг/кг/год','mcg/kg/h'),mgHour:t('мг/кг/год','mg/kg/h')}],
   ['rate',t('Призначена доза','Prescribed dose')],['maxRate',t('Гранична доза · необов’язково','Dose limit · optional')],
   ['stockUnit',t('Одиниця маси препарату','Drug mass unit'),{mg:unit,mcg:t('мкг','mcg')}],
   ['stock',t('Усього препарату','Total drug')],vol,
   ['pump',t('Для звірки · помпа, мл/год · необов’язково','Cross-check pump setting, mL/h · optional')]],
  (r,f)=>r.limit==='rate'?t('Призначена доза перевищує вказану межу. Перевірте призначення та одиниці.','Prescribed dose exceeds the entered limit. Verify prescription and units.'):
   r.limit==='range'?t('Швидкість поза числовими межами форми. Звірте числа й одиниці.','Rate outside numeric input range. Check values and units.'):
   r.limit==='unsupported'?t('Точна звірка на цьому пристрої недоступна.','Exact comparison unavailable on this device.'):
   r.limit==='pump'?(r.higher?t('Вища швидкість помпи. ','Pump setting is higher. '):t('Нижча швидкість помпи. ','Pump setting is lower. '))+
    t('Немає точного збігу. Звірте концентрацію, одиниці, призначення й точність помпи.','No exact match. Check concentration, units, prescription and pump precision.'):
    show(f(r.speed),t('мл/год','mL/h'))+(r.checked?t(' · точний збіг із введеним значенням',' · exact match to entered setting'):t(' · розрахункове значення',' · calculated rate')),
  t('Доза за годину ÷ концентрація. Для мкг/кг/хв помножте на 60, для мг/кг/год переведіть мг у мкг. Перевірка помпи порівнює значення до округлення.',
   'Hourly drug amount divided by concentration. Multiply mcg/kg/min by 60, or convert mg/kg/h to mcg/kg/h. The pump check compares values before rounding.'),doseSource],
 ['dilute',t('Розведення розчину','Solution dilution'),
  t('Лише готовий розчин однієї речовини та сумісний розчинник без цієї речовини. Звірте концентрації, стабільність і спосіб приготування. Для відсотків використовуйте лише г на 100 мл.','One dissolved drug and a compatible diluent free of that drug. Verify strengths, stability and preparation instructions. Use percentages only for grams per 100 mL.'),
  [['solution',t('Розчин готовий і сумісність перевірено?','Liquid solution and compatibility verified?'),{ready:t('Так','Yes'),other:t('Ні або невідомо','No or unknown')}],
   ['stockUnit',t('Одиниця вихідного розчину','Stock unit'),strengths],['stock',t('Вихідна концентрація','Stock concentration')],
   ['targetUnit',t('Одиниця кінцевого розчину','Target unit'),strengths],['target',t('Потрібна концентрація','Target concentration')],
   vol,['step',t('Найменша поділка шприца','Smallest syringe graduation'),steps]],
  (r,f)=>r.outside?t('Уточніть сумісність та інструкцію. Для розчинення порошку ця форма непридатна.','Check compatibility and instructions. This form does not cover reconstitution of powders.'):
   r.unmeasurable?t('За такої поділки точно відміряти об’єми неможливо. Не округлюйте. Звірте обладнання та методику з фармацевтом.','These volumes cannot be measured exactly at this graduation. Do not round. Check equipment and technique with pharmacy.'):
   t('Вихідний розчин ','Stock ')+show(f(r.draw),ml)+t(' · розчинник ≈ ',' · diluent ≈ ')+show(f(r.diluent),ml)+t('. Довести до ','. Make up to ')+show(f(r.final),ml)+'.',
  t('C₁V₁ = C₂V₂. 1% маса/об’єм = 10 мг/мл. Вказано кінцевий об’єм разом із препаратом. Поділка не гарантує точности вимірювання.','C₁V₁ = C₂V₂. 1% w/v = 10 mg/mL. Final volume includes the drug solution. Graduations do not guarantee measurement accuracy.'),
  [['Gloucestershire Hospitals NHS · IV calculations','https://www.gloshospitals.nhs.uk/media/documents/IV_Drug_Calculation_Test_practice_papers.pdf#page=2'],['OpenStax · 3.3','https://openstax.org/books/chemistry-2e/pages/3-3-molarity']]],
 ['mme',t('Морфіновий еквівалент','Morphine equivalent'),
  t('Оцінка добової експозиції одного перорального опіоїду в дорослих. Не використовуйте для ротації опіоїдів чи призначення іншого препарату.','Daily exposure for one oral opioid in adults. Never use MME for opioid rotation or to prescribe a replacement.'),
  [['drug',t('Пероральний опіоїд','Oral opioid'),names],['amount',t('Загалом за 24 год, мг','Total in 24 h, mg')]],
  (r,f,v)=>names[v.drug]+' · '+f(r.mme)+t(' MME/добу',' MME/day'),t('Морфін ×1, оксикодон ×1,5, гідроморфон ×5.','Morphine ×1, oxycodone ×1.5, hydromorphone ×5.'),
  [['CDC 2022 · MME','https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm']]],
 ['redose',t('Повторна антибіотикопрофілактика','Antibiotic redosing'),
  t('Тривала операція, дорослий із нормальною функцією нирок. При значній крововтраті перегляньте час раніше.','Prolonged surgery in adults with normal renal function. Reassess sooner with major blood loss.'),
  [['drug',t('Препарат','Drug'),{cefazolin:t('Цефазолін','Cefazolin'),clindamycin:t('Кліндаміцин','Clindamycin')}],['start',t('Початок останньої дози','Start of last dose'),'time']],
  (r,f,v)=>(v.drug==='cefazolin'?t('Цефазолін','Cefazolin'):t('Кліндаміцин','Clindamycin'))+' · '+r.clock+(r.day?t(' наступного дня',' next day'):'')+' · '+r.interval+t(' год',' h'),
  t('Від початку введення, якщо операція ще триває. Цефазолін через 4 год, кліндаміцин через 6 год.','Count from administration start if surgery continues. Cefazolin at 4 h and clindamycin at 6 h.'),
  [['Stanford · Table 2','https://med.stanford.edu/content/dam/sm/bugsanddrugs/documents/clinicalpathways/SHC-Surgical-Prophylaxis-ABX-Guideline.pdf'],['ASHP','https://doi.org/10.2146/ajhp120568']]],
 ['xa',t('Перерва в прийомі інгібіторів Xa','Factor Xa inhibitor interruption'),
  t('Апіксабан, ривароксабан або едоксабан. Перерва в постійній терапії перед плановою операцією в дорослого, CrCl ≥30 мл/хв. Помірний ризик оцінюйте окремо. Для апіксабану за інструкцією США при помірному ризику перерва ≥48 год. Виключено невідкладні втручання, нейроаксіальну анестезію та глибокі блокади.','Apixaban, rivaroxaban or edoxaban. Interruption of chronic therapy for elective adult surgery, CrCl ≥30 mL/min. Assess moderate risk separately. The US apixaban label requires ≥48 h for moderate risk. Excludes emergencies, neuraxial procedures and deep blocks.'),
  [['risk',t('Ризик кровотечі','Bleeding risk'),{low:t('Низький','Low'),high:t('Високий','High')}],['elapsed',t('Годин від останньої дози','Hours since last dose')]],
  (r,f)=>r.min+'–'+r.max+t(' год. До нижньої межі ще ',' h. Time to lower bound ')+f(r.short)+t(' год',' h')+'\n'+(r.excess?t('Нижньої межі ще не досягнуто.','The minimum interval has not elapsed.'):t('Сплив часу сам по собі не підтверджує безпеки втручання.','Elapsed time alone cannot establish procedural safety.')),
  t('Після операції підтвердьте гемостаз і повторно оцініть ризик кровотечі та тромбозу. Терапію зазвичай відновлюють через 1–3 доби, не раніше ніж через 24 год.','Confirm haemostasis and reassess procedural bleeding risk and thrombotic risk. Resume therapy generally at 1–3 days postoperatively, never before 24 h.'),
  [['Eliquis · §2.4','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e9481622-7cc6-418a-acb6-c5450daae9b0'],['ACC 2024','https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2024/08/15/15/36/perioperative-management-of']]],
 ['steroid',t('Еквіваленти глюкокортикоїдів','Glucocorticoid equivalence'),
  t('Орієнтовна системна протизапальна активність. Виключено місцеве, депо- та внутрішньосуглобове введення.','Approximate systemic anti-inflammatory potency. Excludes topical, depot and intra-articular use.'),
  [['from',t('Початковий препарат','From'),steroids],amount,['to',t('Еквівалент','To'),steroids]],
  (r,f,v)=>steroids[v.from]+' → '+steroids[v.to]+' ≈ '+show(f(r.amount),unit),t('Гідрокортизон 20 мг ≈ преднізолон 5 мг ≈ метилпреднізолон 4 мг ≈ дексаметазон 0,75 мг. Не визначає схему відміни.','Hydrocortisone 20 mg ≈ prednisolone 5 mg ≈ methylprednisolone 4 mg ≈ dexamethasone 0.75 mg. Does not determine taper.'),
  [['Endotext · Table 1','https://www.ncbi.nlm.nih.gov/books/NBK279156/table/adrenal_glucocorticoid-therapy-and-adrenal-suppression.T./']]]
 ];
};
