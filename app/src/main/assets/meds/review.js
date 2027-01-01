'use strict';
// A focused review of selected catalogue entries. No patient data are retained.
// Route-, product-, timing- and age-dependent conditions remain in the visible text.
globalThis.RxReview=(()=>{
 const known=new Set(medCatalog.drugs.map(d=>d.id));
 const amox='amoxicillin',combo='amoxicillin-clavulanate';
 const nsaid=['ibuprofen','naproxen','diclofenac','meloxicam','celecoxib','etoricoxib','indomethacin','aceclofenac','dexketoprofen'];
 const opioids=['morphine','fentanyl','tramadol','oxycodone','hydromorphone','buprenorphine'];
 const local=['lidocaine','bupivacaine','ropivacaine','mepivacaine'];
 const direct=['apixaban','rivaroxaban','dabigatran','edoxaban'];
 const bleedingGroup=[...direct,'warfarin','enoxaparin','dalteparin','fondaparinux','heparin'];
 const anticoagulants=[...bleedingGroup,'argatroban','bivalirudin'];
 const scope=[
  'Лише вибрані препарати й окремі взаємодії. Перевірка алергій зіставляє назви з каталогу й окремо враховує амоксицилін у комбінації з клавуланатом та гепарин у KCENTRA. Запис про реакцію на гепарин перевіряємо також для еноксапарину й далтепарину. Звірте перехресні реакції, інші складники, вік, дозу, шлях і час введення. Відсутність попередження не підтверджує безпечности.',
  'Selected medicines and interactions only. Allergy checks match catalogue entries and also check amoxicillin in co-amoxiclav and heparin in KCENTRA. A reported heparin reaction is also checked for enoxaparin and dalteparin. Verify other ingredients, cross-reactivity, age, dose, route and timing separately. Absence of a warning does not establish safety.'
 ];
 const label=(name,id)=>['DailyMed · '+name,'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid='+id];
 const leaflet=(name,id)=>['DailyMed · '+name,'https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid='+id+'&type=display'];
 const allergy=['NICE CG183 · 1.2.6','https://www.nice.org.uk/guidance/cg183/resources/drug-allergy-diagnosis-and-management-pdf-35109811020229#page=16'];
 const reconcile=['NICE NG5 · 1.3','https://www.nice.org.uk/guidance/ng5/resources/medicines-optimisation-the-safe-and-effective-use-of-medicines-to-enable-the-best-possible-outcomes-pdf-51041805253#page=18'];
 const coamox=leaflet('Amoxicillin / clavulanate','80be54ec-2a38-4125-a1a8-e58f50800dd2');
 const nsaidData=['Clinard et al. · Eur J Clin Pharmacol','https://pubmed.ncbi.nlm.nih.gov/15103437/'];
 const diclofenac=label('Diclofenac gel','11e230ba-9fc6-417c-b5c3-8d08dbad10fd');
 const tramadol=label('Tramadol · §7','6b0b95b2-ae4c-42e8-9f2e-bcdaffda62e2');
 const linezolid=label('Linezolid','3d630d3d-510d-43a4-8703-8b6234831564');
 const clopidogrel=label('Plavix · §7','de8b0b67-eb25-4684-83b5-7ad785314227');
 const sps=['NHS SPS · DOACs','https://sps.nhs.uk/articles/managing-interactions-with-direct-oral-anticoagulants-doacs/'];
 const warfarin=label('Jantoven · §7','19a69a72-ac5d-45d5-a94d-a5aaecbe4730');
 const anticoagulantRefs={
  apixaban:sps,rivaroxaban:sps,dabigatran:sps,edoxaban:sps,warfarin,
  enoxaparin:label('Lovenox · §7','5017a927-2a24-4f27-89f9-27c805bf7d59'),
  dalteparin:leaflet('Fragmin','23527b8b-9b28-4e6d-9751-33b143975ac7'),
  fondaparinux:label('Arixtra','d3b30c68-cf45-4b46-8ba6-72090f7ba01a'),
  heparin:label('Heparin sodium','a3041c04-0ea8-4d36-81ce-c5091c906316'),
  argatroban:label('Argatroban','514ad15b-d060-9d65-e063-6294a90a6188'),
  bivalirudin:label('Bivalirudin','50975be1-6d1f-497c-b989-1825a0fae1a7')
 };
 // A pair is unordered and always requires two distinct entries. Where the
 // two sides are the same group, membership of two different drugs suffices.
 const rules=[];
 const rule=(kind,code,left,right,uk,en,refs,byDrug={})=>{
  const all=[...new Set([...refs,...Object.values(byDrug)])];
  rules.push({kind,code,left,right,text:[uk,en],refs:all,common:refs,byDrug});
 };
 rule('overlap','amoxicillin-component',[amox],[combo],
  'Обидва препарати містять амоксицилін. Уточніть, чи це заміна препарату, та звірте сумарну дозу.',
  'Both products contain amoxicillin. Check for a switch and reconcile total exposure.',[coamox,reconcile]);
 const drugSource=(id,index)=>medCatalog.drugs.find(d=>d.id===id).refs[index];
 rule('interaction','vancomycin-piperacillin',['vancomycin'],['piperacillin-tazobactam'],
  'Звірте шлях введення. Внутрішньовенний ванкоміцин із піперациліном/тазобактамом підвищує ризик гострого ураження нирок. Перевірте креатинін, діурез і потребу в обох засобах.',
  'Confirm route. IV vancomycin with piperacillin/tazobactam increases acute kidney injury risk. Check creatinine, urine output and the need for both agents.',
  [drugSource('piperacillin-tazobactam',4)]);
 rule('interaction','gentamicin-vancomycin',['gentamicin'],['vancomycin'],
  'Перевірте шлях і час введення. За можливости уникайте одночасного чи послідовного системного введення через нефро- й ототоксичність. Звірте функцію нирок, слух та концентрації препаратів.',
  'Check route and timing. Avoid concurrent or sequential systemic use where possible because of nephrotoxicity and ototoxicity. Review kidney function, hearing and drug levels.',
  [drugSource('gentamicin',4)]);
 rule('interaction','quinolone-steroid',['ciprofloxacin','levofloxacin'],
  ['dexamethasone','prednisolone','hydrocortisone','methylprednisolone'],
  'Системні кортикостероїди підвищують ризик тендиніту й розриву сухожилка на тлі фторхінолону. Звірте шлях уведення й уникайте такого поєднання. За болю чи набряку припиніть фторхінолон, розвантажте кінцівку та негайно перегляньте лікування.',
  'Systemic corticosteroids increase tendon injury and rupture risk with fluoroquinolones. Verify route and avoid this combination. For tendon pain or swelling stop the fluoroquinolone, offload and urgently review therapy.',
  [drugSource('ciprofloxacin',0),drugSource('levofloxacin',1)]);
 rule('interaction','colchicine-erythromycin',['colchicine'],['erythromycin'],
  'Еритроміцин може посилити токсичність колхіцину. До наступної дози звірте попередні прийоми, функцію нирок і печінки та можливість заміни.',
  'Erythromycin may increase colchicine toxicity. Before the next dose review prior exposure, renal and hepatic function and alternatives.',
  [drugSource('erythromycin',0)]);
 rule('interaction','ceftriaxone-calcium',['ceftriaxone'],['calcium-gluconate'],
  'Ризик утворення осаду. У новонароджених віком ≤28 днів цефтріаксон протипоказаний, якщо потрібне чи передбачається в/в введення кальцію. У будь-якому віці не вводьте їх одночасно в/в. Перевірте точний вік у днях і схему інфузій.',
  'Precipitation risk. At ≤28 days ceftriaxone is contraindicated if IV calcium is needed or anticipated. Do not administer simultaneously by IV at any age. Verify exact age in days and the infusion plan.',
  [label('Ceftriaxone','85ce4f8b-77e0-48bf-9f57-93f1478befa2')]);
 rule('interaction','ibuprofen-aspirin',['ibuprofen'],['aspirin'],
  'Ібупрофен може послабити антиаґреґантну дію малих доз аспірину. Ризик залежить від форми, часу та кратности приймання. Звірте показання й розгляньте інше знеболення.',
  'Ibuprofen may attenuate the antiplatelet effect of low-dose aspirin. The interaction depends on formulation, timing and frequency. Review the indication and consider alternative analgesia.',
  [medCatalog.drugs.find(d=>d.id==='ibuprofen').refs[0]]);
 rule('interaction','ketorolac-nsaid',['ketorolac'],[...nsaid,'aspirin'],
  'Якщо пацієнт уже отримує аспірин або інший НПЗП, ін’єкційний кеторолак протипоказаний за інструкцією США. Звірте форму й час останньої дози.',
  'US labelling contraindicates injectable ketorolac in patients already receiving aspirin or another NSAID. Check formulation and last dose.',
  [leaflet('Ketorolac injection','99c06dde-f218-4d81-91e0-f37a748872d6')]);
 rule('interaction','colchicine-clarithromycin',['colchicine'],['clarithromycin'],
  'Кларитроміцин може спричинити смертельну токсичність колхіцину. Поєднання протипоказане за британською інструкцією кларитроміцину. Негайно звірте вже прийняті дози й функцію нирок та печінки.',
  'Clarithromycin can cause fatal colchicine toxicity. The UK clarithromycin SmPC contraindicates this combination. Urgently review prior doses and renal and hepatic function.',
  [['Clarithromycin · UK SmPC §§4.3–4.5','https://www.medicines.org.uk/emc/product/15000/smpc'],label('Colchicine','eb509994-6ecc-4599-b87a-98495fef6129')]);
 rule('interaction','tramadol-linezolid',['tramadol'],['linezolid'],
  'Лінезолід пригнічує МАО. Через ризик серотонінового синдрому й опіоїдної токсичности інструкція США забороняє трамадол під час приймання лінезоліду та впродовж 14 днів після його припинення.',
  'Linezolid inhibits MAO. Because of serotonin syndrome and opioid toxicity risk, US labelling precludes tramadol during linezolid treatment and for 14 days after it ends.',[tramadol]);
 rule('interaction','duloxetine-linezolid',['duloxetine'],['linezolid'],
  'Не починайте лікування дулоксетином на тлі лінезоліду. Якщо дулоксетин уже приймають, перед лінезолідом терміново узгодьте тактику й нагляд щодо серотонінового синдрому.',
  'Do not start duloxetine during linezolid treatment. If already taking duloxetine, urgently agree a management and monitoring plan for serotonin syndrome before linezolid.',
  [label('Duloxetine','31362045-201f-45f3-99f2-a5e322a0c30b'),linezolid]);
 rule('interaction','rifampicin-doac',['rifampicin'],direct,
  'Рифампіцин послаблює дію прямого перорального антикоаґулянту. Зростає ризик тромбозу. До спільного застосування узгодьте альтернативу з фахівцем. Не переривайте антикоаґуляції без узгодженого пляну.',
  'Rifampicin reduces direct oral anticoagulant exposure and may increase thrombosis risk. Review alternatives with a specialist before coadministration. Avoid an unplanned interruption of anticoagulation.',
  [sps],{apixaban:leaflet('Eliquis','a454cd24-0c6d-46e8-b1e4-197388606175'),rivaroxaban:label('Xarelto','10db92f9-2300-4a80-836b-673e1ae91610')});
 rule('interaction','desmopressin-steroid',['desmopressin'],
  ['dexamethasone','prednisolone','hydrocortisone','methylprednisolone','triamcinolone'],
  'В/в десмопресин протипоказаний при одночасному застосуванні системних чи інгаляційних глюкокортикоїдів через ризик тяжкої гіпонатріємії. Перелік не фіксує шляху введення. Якщо засіб застосовували місцево, звірте форму, шлях і час введення. До звірки автоматичний розрахунок десмопресину недоступний.',
  'IV desmopressin is contraindicated with concomitant systemic or inhaled glucocorticoids due to severe hyponatraemia risk. The list does not record route. For local therapy verify formulation, route and timing. Automated desmopressin dosing is withheld pending review.',
  [label('Desmopressin · §§4–5','1052a869-b64d-655d-e063-6294a90ad0e2')]);
 rule('interaction','clopidogrel-omeprazole',['clopidogrel'],['omeprazole'],
  'Омепразол послаблює антиаґреґантну дію клопідогрелю. Уникайте поєднання, перегляньте вибір засобу для захисту шлунка.',
  'Omeprazole reduces the antiplatelet effect of clopidogrel. Avoid coadministration and review the choice of gastroprotection.',[clopidogrel]);
 rule('overlap','local-anaesthetics',local,local,
  'Токсичні ефекти місцевих анестетиків додаються. Звірте всі попередні введення з анестезіологом. Не підсумовуйте окремих граничних доз.',
  'Local anaesthetic toxicity is additive. Review all prior administrations with the anaesthetist. Do not add individual dose ceilings.',
  [label('Lidocaine · §7.1','fa7dedcd-d78b-45f2-9dd7-f273043167d0'),label('Bupivacaine','49ef92f6-54d0-3d47-e063-6394a90aacec')]);
 rule('overlap','multiple-nsaids',nsaid,nsaid,
  'Кілька системних НПЗП підвищують ризик шлунково-кишкової кровотечі й гострого ушкодження нирок. Звірте форми, шляхи введення та можливу заміну одного засобу іншим.',
  'Multiple systemic NSAIDs increase gastrointestinal bleeding and acute kidney injury risk. Verify formulations, routes and any intended switch.',[nsaidData],{diclofenac});
 rule('overlap','multiple-anticoagulants',anticoagulants,anticoagulants,
  'Кілька антикоаґулянтів можуть підвищити ризик кровотечі. До наступної дози перевірте показання, час останнього введення та чи передбачене перекриття під час переходу між препаратами.',
  'Multiple anticoagulants may increase bleeding risk. Before the next dose check indication, last administration and whether overlap is intended during a switch.',[reconcile],anticoagulantRefs);
 rule('interaction','anticoagulant-bleeding',bleedingGroup,['aspirin','clopidogrel',...nsaid,'ketorolac'],
  'НПЗП або антиаґреґант з антикоаґулянтом можуть збільшити ризик кровотечі. Звірте шлях введення, потребу в поєднанні, ознаки кровотечі й плян нагляду.',
  'An NSAID or antiplatelet with an anticoagulant may increase bleeding risk. Verify route, indication for combined therapy, signs of bleeding and monitoring plan.',[],anticoagulantRefs);
 rule('interaction','warfarin-rifampicin',['warfarin'],['rifampicin'],
  'Рифампіцин може послабити дію варфарину. Узгодьте частий контроль МНВ на початку, при зміні дози й після припинення рифампіцину.',
  'Rifampicin can reduce the effect of warfarin. Arrange close INR monitoring when starting, changing or stopping rifampicin.',[warfarin]);
 rule('interaction','warfarin-inhibitor',['warfarin'],['metronidazole','trimethoprim-sulfamethoxazole','fluconazole','clarithromycin','erythromycin','ciprofloxacin'],
  'Можливе посилення дії варфарину та кровотеча. Узгодьте частий контроль МНВ при призначенні, зміні дози й припиненні протимікробної терапії.',
  'Warfarin effect and bleeding risk may increase. Arrange close INR monitoring when starting, changing or stopping the antimicrobial.',[warfarin]);
 rule('interaction','opioid-midazolam',opioids,['midazolam'],
  'Можливі глибока седація та пригнічення дихання. Перед введенням забезпечте моніторинґ вентиляції та готовність негайно підтримати дихання.',
  'Risk of profound sedation and respiratory depression. Verify ventilation monitoring and immediate access to respiratory support before coadministration.',
  [leaflet('Midazolam injection','78e28b13-414e-4c34-a42c-caf1c3ba1f54')]);
 rule('interaction','opioid-gabapentinoid',opioids,['gabapentin','pregabalin'],
  'Поєднання може пригнічувати дихання, особливо за порушеної функції легень або в літньому віці. Перегляньте потребу в поєднанні й забезпечте нагляд за диханням і рівнем седації.',
  'Respiratory depression is possible, particularly with impaired lung function or older age. Review the need for both medicines and monitoring of respiration and sedation.',
  [['FDA · Gabapentin / pregabalin','https://www.fda.gov/safety/medical-product-safety-information/neurontin-gralise-horizant-gabapentin-and-lyrica-lyrica-cr-pregabalin-drug-safety-communication']]);
 rule('interaction','tramadol-antidepressant',['tramadol'],['duloxetine','amitriptyline'],
  'Трамадол із цим антидепресантом може спричинити серотоніновий синдром. Перегляньте поєднання та нагляд, особливо на початку лікування й після зміни дози.',
  'Tramadol with this antidepressant can cause serotonin syndrome. Review the combination and monitoring, particularly at initiation and after dose changes.',[tramadol]);
 const morphine=medCatalog.drugs.find(d=>d.id==='morphine').refs[2];
 const opioidRefs=Object.fromEntries(opioids.map(id=>[id,medCatalog.drugs.find(d=>d.id===id).refs[{
  fentanyl:2,morphine:2,oxycodone:1,tramadol:0,hydromorphone:0,buprenorphine:0
 }[id]]]));
 rule('overlap','multiple-opioids',opioids,opioids,
  'Кілька опіоїдів у переліку. Звірте шлях, останню дозу й час, чи йдеться про заміну або одночасне застосування. Можливі глибока седація та пригнічення дихання.',
  'Multiple opioids listed. Check route, last dose and time, and whether this is a switch or concurrent treatment. Risk of profound sedation and respiratory depression.',
  [],opioidRefs);
 rule('interaction','morphine-linezolid',['morphine'],['linezolid'],
  'Лінезолід пригнічує МАО. За інструкцією США ін’єкційний морфін протипоказаний під час лікування лінезолідом та протягом 14 діб після його припинення. Негайно звірте знеболення з фахівцем.',
  'Linezolid inhibits MAO. US labelling contraindicates morphine injection during linezolid treatment and for 14 days after stopping it. Seek urgent specialist analgesia review.',[morphine,linezolid]);
 rule('interaction','linezolid-serotonergic',['linezolid'],['amitriptyline',...opioids.filter(id=>id!=='tramadol'&&id!=='morphine')],
  'Лінезолід із цими засобами може спричинити серотоніновий синдром. До введення узгодьте з фахівцем потребу в поєднанні та плян нагляду.',
  'Linezolid with these medicines may cause serotonin syndrome. Obtain specialist review of the combination and monitoring plan before use.',[linezolid]);
 rule('interaction','metamizole-aspirin',['metamizole'],['aspirin'],
  'Метамізол може послабити антиаґреґантну дію малих доз аспірину. Звірте показання до аспірину й вибір знеболення.',
  'Metamizole may reduce the antiplatelet effect of low-dose aspirin. Review the aspirin indication and choice of analgesia.',
  [medCatalog.drugs.find(d=>d.id==='metamizole').refs[2]]);
 rule('interaction','paracetamol-warfarin',['paracetamol'],['warfarin'],
  'Регулярне приймання парацетамолу може змінити МНВ. Звірте сумарну дозу й тривалість. За інструкцією ALTAN при 4 г/добу протягом ≥4 діб посильте контроль МНВ під час лікування й ще 1 тиждень після припинення.',
  'Regular paracetamol may alter INR. Check cumulative dose and duration. ALTAN labelling calls for closer INR monitoring at 4 g/day for ≥4 days, during coadministration and for 1 week afterwards.',
  [medCatalog.drugs.find(d=>d.id==='paracetamol').refs[0],warfarin]);
 rule('interaction','duloxetine-ciprofloxacin',['duloxetine'],['ciprofloxacin'],
  'Ципрофлоксацин може підвищити концентрацію дулоксетину через пригнічення CYP1A2. Уникайте поєднання. Якщо заміна неможлива, потрібен нагляд за ознаками токсичности дулоксетину.',
  'Ciprofloxacin inhibits CYP1A2 and may increase duloxetine exposure. Avoid this combination. If unavoidable, monitor for duloxetine toxicity.',
  [label('Ciprofloxacin · §7','f818ed31-c746-4171-afdf-57a75434e5f1'),medCatalog.drugs.find(d=>d.id==='duloxetine').refs[0]]);
 rule('overlap','gabapentinoids',['gabapentin'],['pregabalin'],
  'Габапентин і прегабалін можуть посилювати дію один одного. Звірте, чи запляновано перехід, останню дозу та ниркову функцію. Не підсумовуйте стандартних схем.',
  'Gabapentin and pregabalin may have additive effects. Verify any planned switch, the last dose and kidney function. Do not combine the standard regimens.',
  [['NHS SPS · Gabapentin and pregabalin','https://sps.nhs.uk/articles/switching-between-gabapentin-and-pregabalin-for-neuropathic-pain/'],
   medCatalog.drugs.find(d=>d.id==='pregabalin').refs[0]]);
 rule('interaction','opioid-baclofen',opioids,['baclofen'],
  'Баклофен і опіоїд можуть посилювати пригнічення ЦНС. Звірте дози й ниркову функцію. Контролюйте рівень свідомости, седацію та дихання.',
  'Baclofen and opioids may cause additive CNS depression. Review doses and renal function. Monitor alertness, sedation and ventilation.',
  [medCatalog.drugs.find(d=>d.id==='baclofen').refs[0]],opioidRefs);
 function check(ids,allergies){
  for(const entries of [ids,allergies]){
   if(!Array.isArray(entries))throw new TypeError('Expected a list of catalogue IDs');
   for(const id of entries)if(!known.has(id))throw new TypeError('Unknown medication ID');
  }
  const counts=new Map(),reported=new Set(allergies),warnings=[];
  for(const id of ids)counts.set(id,(counts.get(id)||0)+1);
  for(const id of counts.keys()){
   if(reported.has(id))warnings.push({
    kind:'allergy',code:'allergy-match',ids:[id],allergyId:id,refs:[allergy],
    text:['Препарат є в переліку алергій. До введення звірте склад, тип і тяжкість реакції з пацієнтом або його представником.',
     'The medicine is on the allergy list. Before administration verify ingredients, reaction type and severity with the patient or carer.']
   });
   if(reported.has('heparin')&&(id==='enoxaparin'||id==='dalteparin'))warnings.push({
    kind:'allergy',code:'allergy-heparin',ids:[id],allergyId:'heparin',
    refs:[allergy,medCatalog.drugs.find(d=>d.id===id).refs[0]],
    text:['Вказано реакцію на гепарин. Звірте тип реакції. За підтвердженої гіперчутливости до гепарину цей препарат протипоказаний.',
     'A heparin reaction is recorded. Clarify the reaction. Confirmed hypersensitivity to heparin is a contraindication to this medicine.']
   });
   // The causative component of a previous reaction cannot be inferred.
   if((id==='pcc'&&reported.has('heparin'))||(id==='heparin'&&reported.has('pcc')))warnings.push({
    kind:'allergy',code:'allergy-kcentra',ids:[id],allergyId:id==='pcc'?'heparin':'pcc',
    refs:[allergy,label('KCENTRA · §4','eee1afb8-324c-42e4-8bf0-f0c9da5e6d42')],
    text:['KCENTRA містить гепарин. Уточніть препарат, склад і характер попередньої реакції. За відомої гепарин-індукованої тромбоцитопенії KCENTRA протипоказаний.',
     'KCENTRA contains heparin. Verify the product, components and previous reaction. KCENTRA is contraindicated in known heparin-induced thrombocytopenia.']
   });
   // An allergy to the combination does not establish which component caused it.
   else if((id===combo&&reported.has(amox))||(id===amox&&reported.has(combo)))warnings.push({
    kind:'allergy',code:'allergy-amoxicillin',ids:[id],allergyId:id===combo?amox:combo,refs:[allergy,coamox],
    text:id===combo?
     ['У складі є амоксицилін, зазначений у переліку алергій. До введення уточніть попередню реакцію.',
      'Contains amoxicillin, which is on the allergy list. Clarify the prior reaction before administration.']:
     ['В анамнезі реакція на комбінацію з клавуланатом. До введення уточніть, який компонент спричинив реакцію.',
      'A reaction to co-amoxiclav is recorded. Establish the responsible component before administration.']
   });
  }
  for(const [id,count] of counts)if(count>1)warnings.push({
   kind:'duplicate',code:'repeated-entry',ids:[id],count,refs:[reconcile],
   text:['Препарат внесено кілька разів. Звірте форму, шлях, сумарну дозу й час введення, щоб уникнути ненавмисного повтору.',
    'Repeated medicine entry. Reconcile formulation, route, total dose and timing to prevent unintended duplication.']
  });
  for(const {kind,code,left,right,text,common,byDrug} of rules){
   const a=left.filter(id=>counts.has(id)),b=right.filter(id=>counts.has(id));
   if(!a.length||!b.length)continue;
   const matched=[...new Set([...a,...b])];
   if(matched.length<2)continue;
   const refs=[...new Set([...common,...matched.map(id=>byDrug[id]).filter(Boolean)])];
   warnings.push({kind,code,ids:matched,text,refs});
  }
  return warnings;
 }
 // Exposed definitions are shared across screens. A UI sort must never change a rule.
 function freeze(value){
  if(typeof value!=='object'||Object.isFrozen(value))return value;
  Object.values(value).forEach(freeze);
  return Object.freeze(value);
 }
 return freeze({check,rules,scope});
})();
