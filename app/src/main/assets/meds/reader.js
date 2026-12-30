'use strict';
globalThis.MedicationReader=(()=>{
 const M=globalThis.RxMath;
 let activeCase=null;
 // A document may enter the back/forward cache. Clear values and results
 // together and rebuild the reader if this same document returns.
 window.addEventListener('pagehide',()=>{
  activeCase=null;
  const root=document.querySelector('.rx');
  if(root){root.replaceChildren();root.dataset.expired='true'}
 });
 window.addEventListener('pageshow',event=>{
  if(event.persisted&&document.querySelector('.rx[data-expired]'))location.reload();
 });
 const state={search:'',group:'',saved:false};
 const E=(type,text,cls)=>{const node=document.createElement(type);if(cls)node.className=cls;if(text!=null)node.textContent=text;return node};
 const add=(node,...children)=>{node.append(...children.filter(Boolean));return node};
 const btn=(text,fn,cls)=>{const b=E('button',text,cls);b.type='button';b.onclick=fn;return b};
 const go=(label,path,cls)=>{const a=E('a',label,cls);a.href='#meds'+(path?'/'+path:'');return a};
 const norm=s=>s.normalize('NFKC').toLowerCase().replaceAll('ґ','г').replace(/[’'ʼ‘`]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 // Medication names and indications are static. Do not renormalise the
 // entire bilingual catalogue or sort every row again on each keystroke.
 const directoryText=new WeakMap();
 const match=(query,...texts)=>{
  if(!query.trim())return true;
  const q=norm(query),index=norm(texts.flat(2).join(' '));
  return !!q&&q.split(' ').every(w=>index.includes(w));
 };
 function saved(){
  try{const data=JSON.parse(localStorage.getItem('ortho.medPins'));return new Set(Array.isArray(data)?data:[])}catch{return new Set()}
 }
 const pins=saved();
 // Home search and the embedded reader share one set of medicine and protocol IDs.
 function togglePin(key){
  if(!/^[pd]\/[a-z0-9-]+$/.test(key))return false;
  pins.has(key)?pins.delete(key):pins.add(key);
  try{localStorage.setItem('ortho.medPins',JSON.stringify([...pins]))}catch{}
  return pins.has(key);
 }
 function paint(host,language,route,exit){
  const {drugs,protocols,figures}=globalThis.medCatalog;
  const uk=language==='uk',t=(u,e)=>uk?u:e,L=x=>x[uk?0:1];
  const [type='',id='',via='']=route.split('/'),tools=RxTools(t,via);
  const f=n=>new Intl.NumberFormat(uk?'uk-UA':'en-GB',{maximumFractionDigits:n>0&&n<.0001?15:6,useGrouping:false}).format(n);
  const root=E('div',null,'rx');
  host.replaceChildren(root);
  const back=(target,label)=>target===null?btn('← '+label,exit,'rx-back'):go('← '+label,target,'rx-back');
  const title=t('Медикаменти','Medications'),drugTab=t('Препарати','Drugs'),protoTab=t('Протоколи','Protocols'),toolsTab=t('Розрахунки','Calculators');
  const h1=s=>E('h1',s),h2=s=>E('h2',s),p=(s,c)=>E('p',s,c),muted=s=>p(s,'rx-note'),warn=s=>p(s,'rx-warn');
  const block=(...items)=>add(E('section',null,'rx-panel'),...items);
  const row=(name,path,sub,tag)=>add(go(null,path,'rx-row'),add(E('span'),E('strong',name),sub&&E('small',sub)),E('span',tag||'›','rx-arrow'));
  const active=activeCase;
  const profile=RxCaseView({active,save:value=>{activeCase=value},M,t,L,f,E,add,btn,go,back,h1,h2,block,muted,input,root});
  if(type==='case'){profile.editor();return}
  function sources(items,review){
   const d=add(E('details',null,'rx-panel'),E('summary',t('Першоджерела','References')));
   if(review){
    const date=E('time',new Intl.DateTimeFormat(uk?'uk-UA':'en-GB',{
     day:'numeric',month:'long',year:'numeric',timeZone:'UTC'
    }).format(new Date(review.date)));
    date.dateTime=review.date;
    d.append(add(E('div',null,'rx-review-note'),
     add(E('strong'),t('Звірено з джерелами · ','Checked against sources · '),date),
     p(review.topic[uk?'uk':'en'])));
   }
   for(const [i,[label,link]] of items.entries()){
    const a=E('a',(i+1)+'. '+label);a.href=link;a.rel='noopener noreferrer';if(!window.rxNative)a.target='_blank';d.append(a)
   }
   return d
  }
  function paediatricCheck(id,getPatient,tick,result,disable){
   const label=input('egfr',t('рШКФ за Шварцом, мл/хв/1,73 м²','Schwartz eGFR, mL/min/1.73 m²'));
   const field=label.lastChild;
   const manual=input('renalVerified',t('Вікова межа функції нирок','Age-specific renal limit'),{
    verified:t('Звірено, відповідає','Checked and within limits'),
    outside:t('Поза межею або невідомо','Outside limits or unknown')
   });
   const select=manual.lastChild;
   const hint=muted('');
   hint.setAttribute('aria-live','polite');
   const panel=add(E('div'),label,manual,hint);
   const read=()=>M.paediatricRenal(id,getPatient(),label.hidden?select.value:field.value);
   function update(){
    tick.checked=false;disable();result.replaceChildren();
    const check=read();
    tick.disabled=!check?.ok;
    if(!check)return;
    let message;
    if(check.mode==='unassigned')message=t('До 1 тижня таблиця 12 ELIQUIS не визначає межі. Потрібна консультація дитячого гематолога.',
     'ELIQUIS Table 12 does not assign a limit before one week. Consult paediatric haematology.');
    if(check.mode==='postnatal')message=t('ELIQUIS, таблиця 12. Звірте точний вік. Для 2–8 тижнів рШКФ ≥12, після 8 тижнів ≥22 мл/хв/1,73 м².',
     'ELIQUIS Table 12. Verify exact age. At 2–8 weeks eGFR must be ≥12, after 8 weeks ≥22 mL/min/1.73 m².');
    if(check.mode==='creatinine')message=t('XARELTO, таблиця 4. Верхня межа креатиніну на 7–9-му місяці життя 0,34 мг/дл (30 мкмоль/л), на 10–12-му 0,36 мг/дл (32 мкмоль/л).',
     'XARELTO Table 4. Maximum serum creatinine in months 7–9 of life is 0.34 mg/dL (30 µmol/L), in months 10–12 it is 0.36 mg/dL (32 µmol/L).');
    if(check.mode==='egfr'){
     message=t('Для цієї схеми рШКФ ','This regimen requires eGFR ')+(check.exclusive?'>':'≥')+check.threshold+
      t(' мл/хв/1,73 м². Не вводьте CrCl.',' mL/min/1.73 m². Do not enter CrCl.');
     if(check.exclusive&&check.value===50)message=t('При рШКФ рівно 50 §2.4 PRADAXA не визначає групи. Звірте місцеву інструкцію з дитячим гематологом.',
      'PRADAXA §2.4 does not assign eGFR exactly 50 to a group. Check the local label with paediatric haematology.');
    }
    if(!check.ok&&(field.value||select.value))message+=t(' Розрахунок недоступний.',' Calculation unavailable.');
    hint.textContent=message;
   }
   field.oninput=select.onchange=update;
   function reset(){
    field.value=select.value='';
    const mode=M.paediatricRenal(id,getPatient(),'')?.mode;
    label.hidden=mode!=='egfr';
    manual.hidden=mode!=='creatinine'&&mode!=='postnatal';
    update();
   }
   return {panel,reset,ready:()=>read()?.ok===true};
  }
  function input(key,label,options){
   const select=options&&options!=='time',field=E(select?'select':'input');
   field.name=key;
   if(select){
    field.append(new Option(t('Оберіть','Select'),''));
    const choices=Object.entries(options);
    if(key==='step'||key==='pct')choices.sort(([a],[b])=>Number(a)-Number(b));
    choices.forEach(([value,name])=>field.append(new Option(name,value)));
   }else{
    field.type=options==='time'?'time':'text';
    if(!options)field.inputMode=['age','day','parts'].includes(key)?'numeric':'decimal';
    // Reject excess digits in RxMath. A maxlength would silently trim pasted numbers.
    field.autocomplete='off';field.spellcheck=false;
   }
   return add(E('label',label),field);
  }
  function pin(key,name){
   const b=btn('',()=>{
    togglePin(key);
    sync();
   },'rx-pin');
   function sync(){
    b.textContent=pins.has(key)?'★':'☆';b.setAttribute('aria-pressed',String(pins.has(key)));
    b.setAttribute('aria-label',t('Обране','Saved')+' · '+name);
   }
   sync();return b;
  }
  const dmTitle=t('Діабет і стопа','Diabetes & foot care');
  const dmTools=['dfi','ulcer'];
  const dmGroups=[
   [t('Огляд стопи','Foot assessment'),[
    ['dfu',t('Виразка стопи','Foot ulcer'),t('Огляд, обробка, розвантаження','Examination, wound care, offloading'),'foot'],
    ['dfi-mrsa',t('MRSA','MRSA'),t('Додаткове покриття та контроль','Add-on coverage and monitoring'),'shield'],
    ['dfi',t('Інфекція','Infection'),t('Тяжкість, дренування, антибіотики','Severity, drainage, antibiotics'),'cross'],
    ['dfpad',t('Ішемія','Ischaemia'),t('Перфузія та реваскуляризація','Perfusion and revascularisation'),'pulse'],
    ['dfo',t('Остеомієліт','Osteomyelitis'),t('Кісткова біопсія, резекція, лікування','Bone biopsy, resection, treatment'),'bone'],
    ['charcot',t('Гаряча стопа','Hot foot'),t('Підозра на стопу Шарко','Suspected Charcot foot'),'heat'],
    ['dfprevent',t('Профілактика','Prevention'),t('Скринінг, взуття та контроль','Screening, footwear and review'),'shield']
   ]],
   [t('Глікемія та біль','Glucose and pain'),[
    ['hypo',t('Гіпоглікемія','Hypoglycaemia'),t('Негайна корекція й повторний контроль','Rescue and recheck'),'drop'],
    ['dka',t('Кетоацидоз','Ketoacidosis'),t('ДКА, еуглікемічний ДКА','DKA, euglycaemic DKA'),'pulse'],
    ['dmperi',t('Операція','Surgery'),t('Ліки, голодування, моніторинг','Medication, fasting, monitoring'),'clock'],
    ['dmpain',t('Нейропатичний біль','Neuropathic pain'),t('Вибір препарату й титрування','Drug choice and titration'),'nerve']
   ]]
  ];
  const cards=new Map(dmGroups.flatMap(([,entries])=>entries.map(card=>[card[0],card])));
  const branches={
   dfu:['dfi','dfpad','charcot','dfprevent'],dfpad:['dfi','dfu','dfo'],dfi:['dfpad','dfo','dfu','nsti'],
   dfo:['dfi','dfpad','dfu'],charcot:['dfi','dfo','dfu','dfprevent'],dfprevent:['dfu','charcot','dmpain'],
   dmperi:['hypo','dka','surgical-prophylaxis'],hypo:['dmperi','dka'],dka:['dmperi','hypo'],dmpain:['dfpad','charcot','dfprevent'],
   osteomyelitis:['native-spine','pyomyositis','dfo','dfi'],nsti:['gas-fasciitis','vibrio-wound','pyomyositis','dfi'], 'surgical-prophylaxis':['dmperi']
  };
  const orthoTitle=t('Ортопедія і травма','Orthopaedics & trauma');
  const groups=[
   ['limb',t('Кінцівки','Limbs'),t('Травма кінцівок','Limb trauma'),[
    ['open-fracture',t('Відкритий перелом','Open fracture'),t('Рана, контамінація, профілактика','Wound, contamination, prophylaxis'),'bone'],
    ['ankle-fracture',t('Перелом кісточок','Ankle fracture'),t('Вилка, синдесмоз, опора','Mortise, syndesmosis, loading'),'foot'],
    ['compartment',t('Компартмент-синдром','Compartment syndrome'),t('Повторний огляд, тиск, фасціотомія','Serial exams, pressure, fasciotomy'),'pressure'],
    ['arterial-injury',t('Ушкодження артерії','Arterial injury'),t('Кровотеча, ішемія, шунтування','Bleeding, ischaemia, shunting'),'pulse'],
    ['knee-dislocation',t('Вивих коліна','Knee dislocation'),t('Вправлення, судини, нагляд','Reduction, perfusion, observation'),'joint'],
    ['hip-reduction',t('Вивих стегна','Hip dislocation'),t('Вправлення, КТ і сідничний нерв','Reduction, CT and sciatic nerve'),'joint'],
    ['elbow-reduction',t('Вивих ліктя','Elbow dislocation'),t('Стабільна дуга й ортез','Stable arc and bracing'),'joint'],
    ['achilles',t('Ахіллів сухожилок','Achilles rupture'),t('Шов, ортез, опора','Repair, boot and loading'),'foot'],
    ['occult-hip',t('Прихований перелом','Occult hip fracture'),t('Біль у пахвині, КТ і МРТ','Groin pain, CT and MRI'),'bone'],
    ['hip-fracture',t('Перелом стегна','Hip fracture'),t('Проксимальний відділ, операція й ходьба','Proximal femur, surgery, mobilisation'),'bone']
   ]],
   ['hand',t('Кисть','Hand'),t('Травми та інфекції кисті','Hand trauma and infection'),[
    ['distal-radius',t('Дистальний радіус','Distal radius'),t('Репозиція, стабільність, строки','Reduction, stability, timing'),'bone'],
    ['scaphoid',t('Човноподібна кістка','Scaphoid'),t('Прихований перелом і зрощення','Occult fracture and union'),'hand'],
    ['bite-hand',t('Укушена рана','Hand bite'),t('Укус людини або тварини','Human or animal bite'),'hand'],
    ['flexor-sheath',t('Гнійний теносиновіт','Flexor sheath infection'),t('Ознаки Канавела, дренування','Kanavel signs, drainage'),'heat'],
    ['flexor-tendon',t('Рана сухожилка','Flexor tendon injury'),t('Тести згиначів, шина, шов','Examination, splinting, repair'),'hand']
   ]],
   ['clot',t('Тромбоз','VTE'),t('Венозна тромбоемболія','Venous thromboembolism'),[
    ['dvt-workup',t('Підозра на ТГВ','Suspected DVT'),t('Wells, D-димер, УЗД','Wells, D-dimer, ultrasound'),'drop'],
    ['pe-workup',t('Підозра на ТЕЛА','Suspected PE'),t('Стабільність і візуалізація','Stability and imaging'),'lung'],
    ['vte-treatment',t('Лікування ВТЕ','VTE treatment'),t('Підтверджений проксимальний ТГВ чи ТЕЛА','Confirmed proximal DVT or PE'),'shield'],
    ['cast-vte',t('Іммобілізація','Immobilisation'),t('Гіпс, ортез і ризик ВТЕ','Cast, brace and VTE risk'),'shield'],
    ['hit',t('Підозра на ГІТ','Suspected HIT'),t('4Ts, PF4, антикоагуляція','4Ts, PF4 and treatment'),'drop'],
    ['tha-vte',t('Протез кульші','Hip replacement'),t('Планова операція · ВТЕ','Elective THA · VTE'),'joint'],
    ['tka-vte',t('Протез коліна','Knee replacement'),t('Планова операція · ВТЕ','Elective TKA · VTE'),'joint'],
    ['fragility-vte',t('Перелом стегна · ВТЕ','Hip fracture · VTE'),t('Затримка операції, старт','Surgical delay and timing'),'clock'],
    ['vte',t('Профілактика ВТЕ','VTE prevention'),t('Травма й ендопротезування','Trauma and arthroplasty'),'clock']
   ]],
   ['ward',t('Відділення','Ward'),t('До та після операції','Perioperative care'),[
    ['preop-iron',t('Анемія до операції','Preoperative anaemia'),t('Феритин, TSAT, пероральне Fe','Ferritin, TSAT and oral iron'),'drop'],
    ['iv-iron',t('Залізо в/в','IV iron'),t('Курс і перша інфузія','Course and first infusion'),'cross'],
    ['postop-hb',t('Анемія після операції','Postoperative anaemia'),t('Hb, крововтрата, трансфузія','Hb, blood loss and transfusion'),'drop'],
    ['cdi-first',t('Діарея · CDI','Diarrhoea · CDI'),t('Перший епізод після антибіотиків','First episode after antibiotics'),'cross'],
    ['cdi-recur',t('Рецидив CDI','Recurrent CDI'),t('Пульсова схема, перехід','Pulsed dosing and taper'),'clock'],
    ['cdi-shock',t('Фульмінантний коліт','Fulminant colitis'),t('CDI, шок, ілеус','CDI, shock and ileus'),'pressure'],
    ['decolonisation',t('Носійство S. aureus','S. aureus carriage'),t('Планове втручання, MRSA і MSSA','Elective surgery, MRSA and MSSA'),'shield'],
    ['ponv',t('Нудота й блювання','Nausea and vomiting'),t('Apfel, профілактика й лікування','Apfel, prophylaxis and rescue'),'cross'],
    ['delirium',t('Делірій','Delirium'),t('Гостра зміна поведінки, 4AT','Acute mental status change, 4AT'),'nerve'],
    ['opioid-constipation',t('Закреп при опіоїдах','Opioid constipation'),t('Виключення непрохідности, проносні','Exclude obstruction, review laxatives'),'clock']
   ]],
   ['joint',t('Суглоби','Joints'),t('Біль і запалення суглоба','Joint pain and inflammation'),[
    ['lyme-joint',t('Лайм-артрит','Lyme arthritis'),t('Випіт після перорального курсу','Effusion after oral therapy'),'joint'],
    ['candida-joint',t('Candida-артрит','Candida arthritis'),t('Дренування та зміна препарату','Drainage and step-down'),'heat'],
    ['septic-joint',t('Септичний артрит','Septic arthritis'),t('Пункція, посіви, санація','Aspiration, cultures, washout'),'heat'],
    ['gout-flare',t('Напад подагри','Gout flare'),t('Гострий моноартрит','Acute monoarthritis'),'joint'],
    ['gout-ult',t('Зниження уратів','Urate lowering'),t('Титрування й контроль','Titration and monitoring'),'drop'],
    ['hip-oa',t('Коксартроз','Hip osteoarthritis'),t('Функція й ендопротезування','Function and arthroplasty'),'joint'],
    ['knee-oa',t('Гонартроз','Knee osteoarthritis'),t('Вправи, знеболення, ендопротезування','Exercise, pain relief, arthroplasty'),'joint']
   ]],
   ['infection',t('Інфекції','Infection'),t('Кістки, суглоби та м’які тканини','Bone, joint and soft tissue infections'),[
    ['incision',t('Операційна рана','Surgical wound'),t('Глибина, посіви й ревізія','Depth, cultures, exploration'),'cross'],
    ['mrsa-skin',t('MRSA · м’які тканини','MRSA · soft tissues'),t('Вибір за CrCl і чутливістю','CrCl and susceptibility'),'shield'],
    ['nsti',t('Некротизуюча інфекція','Necrotising infection'),t('Емпірична терапія і санація','Empirical cover and source control'),'cross'],
    ['gas-fasciitis',t('Фасціїт GAS','GAS fasciitis'),t('Цільова терапія S. pyogenes','Directed S. pyogenes therapy'),'cross'],
    ['vibrio-wound',t('Морська рана','Marine wound'),t('Vibrio vulnificus, були й некроз','Vibrio vulnificus, bullae and necrosis'),'drop'],
    ['pyomyositis',t('Піоміозит','Pyomyositis'),t('Внутрішньом’язовий абсцес','Intramuscular abscess'),'heat'],
    ['osteomyelitis',t('Остеомієліт','Osteomyelitis'),t('Збудник і лікування','Pathogen and therapy'),'bone'],
    ['native-spine',t('Спондилодисцит','Spondylodiscitis'),t('Біопсія, декомпресія, антибіотики','Biopsy, decompression, antibiotics'),'bone'],
    ['gonococcal-joint',t('Гонококовий артрит','Gonococcal arthritis'),t('Дисемінація та санація','Dissemination and drainage'),'joint'],
    ['dair-acute',t('DAIR','DAIR'),t('Гостра інфекція ендопротеза','Acute prosthetic joint infection'),'joint'],
    ['candida-bone',t('Candida у кістці','Candida in bone'),t('Біопсія, санація та тривалість','Biopsy, surgery and duration'),'bone'],
    ['dfi-mrsa',t('Стопа · MRSA','Foot · MRSA'),t('Додаткове покриття, моніторинг','Add-on coverage and monitoring'),'foot'],
    ['clostridial-muscle',t('Міонекроз','Myonecrosis'),t('Клостридії, невідкладна ревізія','Clostridia, immediate exploration'),'cross'],
    ['cellulitis-limb',t('Целюліт і бешиха','Cellulitis and erysipelas'),t('Негнійна інфекція кінцівки','Nonpurulent limb infection'),'heat'],
    ['cellulitis-prevention',t('Рецидиви бешихи','Recurrent cellulitis'),t('Лімфедема й профілактика','Lymphoedema and prevention'),'shield']
   ]],
   ['acute',t('Гострі стани','Acute care'),t('Розчавлення та гострий біль','Crush injury and acute pain'),[
    ['crush',t('Розчавлення','Crush injury'),t('Рабдоміоліз і діурез','Rhabdomyolysis and urine output'),'pressure'],
    ['crush-k',t('Гіперкаліємія','Hyperkalaemia'),t('ЕКГ, інсулін, контроль K⁺','ECG, insulin, K⁺ monitoring'),'pulse'],
    ['acute-soft-pain',t('Гострий біль','Acute pain'),t('Забій або розтягнення','Contusion or sprain'),'cross']
   ]],
   ['bone',t('Кістка','Bone'),t('Метаболічні хвороби кістки','Metabolic bone disease'),[
    ['secondary-prevention',t('Повторний перелом','Repeat fracture'),t('Вторинна профілактика','Secondary prevention'),'shield'],
    ['spine-fragility',t('Перелом хребця','Vertebral fracture'),t('Профілактика після менопаузи','Postmenopausal prevention'),'bone'],
    ['denosumab-exit',t('Відміна деносумабу','Stopping denosumab'),t('Пропуск ін’єкції чи перехід','Missed injection or transition'),'clock'],
    ['paget-bone',t('Хвороба Педжета','Paget disease'),t('Кістковий біль, ремоделювання','Bone pain and remodelling'),'bone']
   ]]
  ];
  const pathways=new Map(groups.flatMap(([,name,title,items])=>items.map(item=>[item[0],item])));
  const measures={'dvt-workup':'wells-dvt','pe-workup':'wells-pe',ponv:'apfel',hit:'four-ts','cast-vte':'trip-cast'};
  const risks=Object.values(measures);
  const brief={'wells-dvt':t('Wells · ТГВ','Wells · DVT'),'wells-pe':t('Wells · ТЕЛА','Wells · PE'),apfel:'Apfel','four-ts':'4Ts · '+t('ГІТ','HIT'),'trip-cast':'TRiP(cast)','iv-iron':t('Залізо в/в','IV iron')};
  const buttonTitle=key=>cards.get(key)?.[1]||pathways.get(key)?.[1]||L(protocols.find(p=>p.id===key).title);
  function orthopaedics(){
   root.classList.add('rx-ortho');
   add(root,back('protocols',protoTab),h1(orthoTitle));
   const search=E('input');search.type='search';search.autocomplete='off';
   search.placeholder=t('Стан або препарат','Condition or drug');
   search.setAttribute('aria-label',t('Стан, симптом або препарат','Condition, symptom or medicine'));
   const nav=E('div',null,'rx-sections');
   nav.setAttribute('role','group');nav.setAttribute('aria-label',t('Клінічна група','Clinical group'));
   const body=E('div'),count=E('span',null,'rx-count');
   count.setAttribute('role','status');
   const tabs=[['',t('Усі','All')],...groups];
   for(const [id,name] of tabs){
    const el=btn(name,()=>{state.area=id;state.find='';search.value='';draw()});
    nav.append(el);
   }
   const fast=E('div',null,'rx-links rx-fast');
   const fastGroups={clot:['trip-cast','four-ts','wells-dvt','wells-pe'],ward:['iv-iron','apfel','four-ts']};
   add(root,search,nav,body);
   function draw(){
    const q=search.value.trim();
    const selected=state.area||'';
    [...nav.children].forEach((el,i)=>el.setAttribute('aria-pressed',String(tabs[i][0]===selected)));
    body.replaceChildren();
    let n=0;
    for(const [id,label,title,items] of groups){
     if(selected&&id!==selected)continue;
     const tiles=E('div',null,'rx-tiles');
     for(const [key,name,sub,glyph] of items){
      const p=protocols.find(x=>x.id===key);
      if(!p||!match(q,name,sub,p.id,p.title,p.scope,p.keywords||'',p.drugs,p.drugs.map(k=>{const d=drugs.find(x=>x.id===k);return d?[...d.name,d.keywords||'']:[]})))continue;
      tiles.append(shortcut('p/'+key+'/ortho',name,sub,glyph));
      n++;
     }
     if(tiles.childNodes.length){
      if(selected)tiles.setAttribute('aria-label',title);
      add(body,!selected&&h2(title),tiles);
     }
    }
    if(!n)body.append(p(t('Збігів немає. Виберіть «Усі» або змініть запит.','No matches. Choose All or edit the query.')));
    const quick=selected?fastGroups[selected]||[]:[...risks,'iv-iron'];
    const hits=quick.filter(k=>match(q,brief[k],k,tools.find(tool=>tool[0]===k)[1],
     k==='trip-cast'?'tripcast ортез гіпс':k==='four-ts'?'4Т 4T HIT PF4 гепарин':k==='iv-iron'?'Monofer Ferinject Fe Hb': ''));
    if(hits.length){
     if(!n)body.replaceChildren();
     fast.replaceChildren(...hits.map(k=>go(brief[k],'t/'+k+'/ortho')));
     if(selected||q)body.prepend(fast);
     else add(body,h2(t('Шкали й розрахунки','Scores and calculations')),fast);
    }
    if(q){
     const reset=btn(t('Скинути фільтри','Reset filters'),()=>{state.area='';state.find='';search.value='';draw();search.focus()},'rx-reset');
     count.textContent=protoTab+' · '+n+(hits.length?'  /  '+toolsTab+' · '+hits.length:'');
     body.prepend(add(E('div',null,'rx-line rx-total'),count,reset));
    }
   }
   search.value=state.find||'';
   search.oninput=()=>{state.find=search.value;state.area='';draw()};
   draw();
  }
  Object.assign(branches,{
   compartment:['arterial-injury','crush','open-fracture','knee-dislocation'],
   'arterial-injury':['haemorrhage','compartment','knee-dislocation','open-fracture'],
   'knee-dislocation':['arterial-injury','compartment','sedation'],
   'hip-fracture':['multimodal-analgesia','vte','delirium','secondary-prevention','dmperi'],
   'bite-hand':['flexor-sheath','flexor-tendon','septic-joint','tetanus','rabies','open-fracture'],
   'flexor-sheath':['bite-hand','septic-joint','nsti'], 'flexor-tendon':['bite-hand','flexor-sheath','tetanus'],
   'dvt-workup':['pe-workup','vte-treatment','vte'], 'pe-workup':['dvt-workup','vte-treatment','reversal'],
   'vte-treatment':['dvt-workup','pe-workup','reversal','vte'],vte:['dvt-workup','pe-workup','vte-treatment'],
   'gout-flare':['septic-joint','gout-ult','pji'],'gout-ult':['gout-flare','knee-oa'],
   'knee-oa':['hip-oa','septic-joint','gout-flare','dmperi','decolonisation'],
   'septic-joint':['gonococcal-joint','gout-flare','pji','bite-hand'],pji:['septic-joint','decolonisation'],
   decolonisation:['surgical-prophylaxis','pji','anaphylaxis'], 'surgical-prophylaxis':['decolonisation','dmperi'],
   ponv:['multimodal-analgesia','dmperi','opioid-constipation'],
   delirium:['hypo','opioid-overdose','hip-fracture','opioid-constipation'],
   'opioid-constipation':['multimodal-analgesia','ponv','delirium'],
   'multimodal-analgesia':['acute-soft-pain','ponv','opioid-constipation','opioid-overdose','compartment'],
   'native-spine':['osteomyelitis','pyomyositis','pji'],
   'gonococcal-joint':['septic-joint','flexor-sheath'],
   'gas-fasciitis':['nsti','pyomyositis','compartment'],
   'vibrio-wound':['nsti','open-fracture','tetanus','compartment'],
   pyomyositis:['nsti','native-spine','osteomyelitis','septic-joint'],
   'cellulitis-limb':['cellulitis-prevention','dvt-workup','nsti','dfi','vibrio-wound'],
   'cellulitis-prevention':['cellulitis-limb','dvt-workup','dfpad'],
   'crush-k':['crush','hypo','compartment'],
   'distal-radius':['scaphoid','compartment','open-fracture','secondary-prevention'],
   scaphoid:['distal-radius','acute-soft-pain'],
   'ankle-fracture':['open-fracture','arterial-injury','charcot','vte'],
   'hip-oa':['knee-oa','hip-fracture','septic-joint','decolonisation'],
   'acute-soft-pain':['compartment','multimodal-analgesia','scaphoid','ankle-fracture'],
   crush:['crush-k','compartment','arterial-injury'],haemorrhage:['arterial-injury','reversal'],
   'open-fracture':['compartment','arterial-injury','tetanus','fri'],reversal:['haemorrhage','vte-treatment']
  });
  const extensions={
   'occult-hip':['hip-fracture','hip-reduction','secondary-prevention'],
   'achilles':['cast-vte','ankle-fracture','acute-soft-pain'],
   'elbow-reduction':['sedation','arterial-injury','compartment'],
   hit:['vte','dvt-workup','pe-workup','vte-treatment'],
   'tha-vte':['vte','tka-vte','hip-oa','hit','fragility-vte'],
   'tka-vte':['vte','knee-oa','hit'],
   'fragility-vte':['hip-fracture','vte','hit','postop-hb'],
   'preop-iron':['iv-iron','postop-hb','hip-fracture','haemorrhage'],
   'iv-iron':['postop-hb','anaphylaxis'],
   'postop-hb':['haemorrhage','hip-fracture','reversal'],
   incision:['fri','pji','dair-acute','mrsa-skin','nsti','surgical-prophylaxis'],
   'mrsa-skin':['dfi-mrsa','cellulitis-limb','nsti','cdi-first'],
   'cdi-first':['cdi-recur','cdi-shock','fri','pji','opioid-constipation'],
   'cdi-recur':['cdi-shock'],
   'dfi-mrsa':['dfi','dfo','dfpad','nsti'], 'lyme-joint':['septic-joint','gonococcal-joint','gout-flare'],
   'candida-joint':['septic-joint','candida-bone','pji'], 'candida-bone':['osteomyelitis','native-spine'],
   'clostridial-muscle':['nsti','gas-fasciitis','compartment'], 'dair-acute':['pji','fri','decolonisation'],
   'cast-vte':['vte','ankle-fracture','dvt-workup','pe-workup'], 'hip-reduction':['hip-fracture','sedation','arterial-injury'],
   'spine-fragility':['secondary-prevention','hip-fracture'], 'denosumab-exit':['secondary-prevention','spine-fragility'],
   'paget-bone':['hip-oa','secondary-prevention']
  };
  // Keep each new decision linked in both directions, including from existing content.
  for(const [key,others] of Object.entries(extensions))for(const other of others){
   for(const [a,b] of [[key,other],[other,key]]){
    if(!branches[a])branches[a]=[];
    if(!branches[a].includes(b))branches[a].push(b);
   }
  }
  function icon(key){
   const paths={
    pressure:'M4 3v18M20 3v18M1 12h8l-3-3m3 3-3 3m17-3h-8l3-3m-3 3 3 3',
    hand:'M7 13V5a1.5 1.5 0 1 1 3 0v5-7a1.5 1.5 0 1 1 3 0v7-5.5a1.5 1.5 0 1 1 3 0V11 7a1.5 1.5 0 1 1 3 0v8c0 9-10 9-13 4l-4-6c-1-2 1-3 2-2l3 3',
    joint:'M8 2v4l-2 2a2.6 2.6 0 0 0 4 3q2-2 4 0a2.6 2.6 0 0 0 4-3l-2-2V2M9 22v-4l-2-2q-2-3 2-2h6q4-1 2 2l-2 2v4',
    lung:'M12 2v8l-4 4m4-4 4 4M9 7C6 4 2 13 2 18c0 4 6 2 7 0m6-11c3-3 7 6 7 11 0 4-6 2-7 0',
    foot:'M17 3v7c0 3 3 6 2 9-.4 1.3-1.6 2-3 2H5a2 2 0 0 1-.7-3.9l4.6-2C11 14 11 12 11 10V3 M15 15h.1',
    cross:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',pulse:'M2 12h5l3-8 4 16 3-8h5',
    bone:'M6.5 14 14 6.5C13 2 19 1 19 5c4 0 3 6-1.5 5L10 17.5C11 22 5 23 5 19c-4 0-3-6 1.5-5Z',
    heat:'M6 21c-6-7 5-10 0-17m6 16c-6-7 5-10 0-17m6 17c-6-7 5-10 0-17',
    shield:'M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5ZM8 12l3 3 5-6',
    drop:'M12 2C9 6 5 10 5 14a7 7 0 0 0 14 0c0-4-4-8-7-12ZM9 14a3 3 0 0 0 3 3',
    clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
    nerve:'M14 2 5 13h6l-1 9 9-12h-6z', ruler:'M3 16 16 3l5 5L8 21ZM7 12l3 3m1-7 3 3m1-7 3 3'
   };
   const make=tag=>document.createElementNS('http://www.w3.org/2000/svg',tag);
   const svg=make('svg'),path=make('path');
   svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
   path.setAttribute('d',paths[key]);return add(svg,path);
  }
  function shortcut(path,name,sub,key,cls='rx-tile'){
   return add(go(null,path,cls),icon(key),add(E('span'),E('strong',name),sub&&E('small',sub)));
  }
  function diabetes(){
   root.classList.add('rx-diabetes');
   add(root,back('protocols',protoTab),h1(dmTitle),
    warn(t('Дорослі. Сепсис, гангрена, тяжка ішемія або підозра на глибокий абсцес потребують негайної хірургічної оцінки. За ішемії залучіть судинного хірурга.',
     'Adults. Sepsis, gangrene, severe ischaemia or suspected deep abscess requires immediate surgical assessment. Involve vascular surgery for ischaemia.')),
    add(E('div',null,'rx-tiles rx-measures'),
     shortcut('t/dfi/diabetes','IWGDF/IDSA',t('Ступінь інфекції','Infection grade'),'pulse'),
     shortcut('t/ulcer/diabetes',t('Площа виразки','Ulcer area'),t('Зміна за 4 тижні','Change at 4 weeks'),'ruler')));
   for(const [name,entries] of dmGroups){
    const tiles=E('div',null,'rx-tiles');
    for(const [key,label,desc,glyph] of entries)
     tiles.append(shortcut('p/'+key+'/diabetes',label,desc,glyph));
    add(root,h2(name),tiles);
   }
   root.append(sources([['IWGDF / IDSA · 2023','https://www.idsociety.org/practice-guideline/diabetic-foot-infections/'],
    ['IWGDF · 2023','https://iwgdfguidelines.org/guidelines-2023/']]));
  }
  function rxChoices(key,label,options){
   const group=add(E('fieldset',null,'rx-options'),E('legend',label));
   const line=E('div',null,key==='foot'||Object.values(options).some(v=>v.length>28)?'rx-stacked':'rx-segments');
   for(const [value,caption] of Object.entries(options)){
    const rb=E('input');rb.type='radio';rb.name=key;rb.value=value;
    line.append(add(E('label'),rb,E('span',caption)));
   }
   return add(group,line);
  }
  function relatedLinks(ids){
   const links=E('div',null,'rx-links');
   for(const key of ids){
    const dest=protocols.find(a=>a.id===key);
    if(dest)links.append(go(buttonTitle(key),'p/'+key+(cards.has(key)?'/diabetes':pathways.has(key)?'/ortho':'')));
   }
   if(links.childNodes.length)add(root,h2(t('Суміжні протоколи','Related protocols')),links);
  }
  // Manual arithmetic stays alongside the source regimen. Neither the
  // prescription nor its limits can be inferred safely from free text.
  function tool(entry,manual=null){
   const [key,name,scope,fields,format,formula,refs]=entry;
   const unitKey=key==='single'?(manual?.unit??via):'mg';
   const readback=E('div',null,'rx-check');
   const unit=unitKey==='mcg'?t('мкг','mcg'):unitKey==='units'?t('ОД','units'):t('мг','mg');
   const mg=t('мг','mg'),kg=t('кг','kg'),ml=t('мл','mL');
   const describe=({kind,min,max,dec},value)=>{
    if(kind==='choice')return t('Оберіть варіант.','Select an option.');
    if(kind==='clock')return t('Вкажіть час початку введення.','Enter the administration start time.');
    if(kind==='dilution')return t('Потрібна концентрація має бути нижчою за вихідну.','Target must be lower than stock strength.');
    if(!value?.trim())return t('Заповніть це поле.','Complete this field.');
    if(value.trim().length>15)return t('Забагато символів. Перевірте введене число.','Too many characters. Check the entered number.');
    if(!/^\d+([.,]\d+)?$/.test(value.trim()))return t('Введіть число без одиниць виміру й пробілів. Для дробів починайте з нуля.','Enter a number without spaces or units. Use a leading zero for values below one.');
    const range=f(min)+'–'+f(max);
    return dec===0?t('Введіть ціле число в межах ','Enter a whole number in the range ')+range:
     t('Допустимі значення ','Allowed range ')+range+t('. Цифр після коми не більше ','. Maximum decimal places ')+dec+'.';
   };
   const review=(v,r)=>{
    const n=k=>f(M.num(v[k]));
    const chosen=k=>form.elements.namedItem(k).selectedOptions[0].textContent;
    const text=key==='infusion'?
     [n('kg')+' '+kg+' × '+n('rate')+' '+chosen('doseUnit'),
      n('stock')+' '+chosen('stockUnit')+' / '+n('final')+' '+ml+' ≈ '+f(r.concentration)+t(' мкг/мл',' mcg/mL'),
      r.maxRate==null?t('Граничну дозу не перевірено.','Dose limit not checked.'):t('Вказана межа ','Entered limit ')+n('maxRate')+' '+chosen('doseUnit'),
      r.checked?'':t('Налаштування помпи не звірено. Не округлюйте автоматично.','Pump setting not checked. Do not round automatically.')]:
     key==='single'||key==='daily'?
      [n('kg')+' '+kg+' × '+n('rate')+' '+unit+'/'+kg+(key==='daily'?t('/добу ÷ ','/day ÷ ')+n('parts'):''),
       t('Межа за раз ','Per-dose limit ')+n('max')+' '+unit+
        (key==='daily'?t(' · за добу ',' · daily ')+n('dayMax')+' '+unit:''),
       r.volume?t('Концентрація ','Strength ')+n('conc')+' '+unit+'/'+ml:'']:
     key==='dilute'?[f(r.stockMg)+' → '+f(r.targetMg)+' '+mg+'/'+ml,
      t('Кінцевий об’єм ','Final volume ')+f(r.final)+' '+ml+' · '+t('поділка ','graduation ')+n('step')+' '+ml,
      t('Усього препарату ','Total drug ')+(r.mass<1?f(r.mass*1000)+' '+t('мкг','mcg'):f(r.mass)+' '+mg)]:
     key==='local'?[n('kg')+' '+kg+' · '+n('pct')+'% · '+f(10*M.num(v.pct))+' '+mg+'/'+ml,
      t('Уже введено ','Already given ')+(v.priorUnit==='mg'?'':n('used')+' '+ml+' × '+(v.priorUnit==='ml05'?5:10)+' '+mg+'/'+ml+' = ')+f(r.given)+' '+mg,
      r.increment!=null?t('Запляновано ','Proposed ')+n('plan')+' '+ml:'']:
     key==='renal'?[n('age')+t(' р. · ',' yr · ')+(v.sex==='m'?t('чоловік','male'):t('жінка','female'))+' · '+n('kg')+' '+kg,
      t('Креатинін ','Creatinine ')+n('cr')+' '+(v.unit==='mg'?t('мг/дл','mg/dL'):t('мкмоль/л','µmol/L'))]:
     key==='iv-iron'?[n('kg')+' '+kg+' · Hb '+n('hb')+t(' г/л',' g/L'),
      r.fc?t('Лише Феринжект, 50 мг Fe/мл','Ferinject only, 50 mg Fe/mL'):t('Лише Монофер, 100 мг Fe/мл','Monofer only, 100 mg Fe/mL')]:
     null;
    if(text){
     if(active&&['single','daily','infusion'].includes(key)&&M.num(v.kg)!==M.num(active.kg)){
      readback.append(warn(t('Розрахункова маса відрізняється від маси у випадку. Перевірте підставу для цієї різниці.',
       'Dosing weight differs from case weight. Verify the reason for the difference.')));
     }
     readback.append(E('strong',t('Звірте дані','Cross-check')));
     for(const line of text)if(line)readback.append(E('div',line));
    }
   };
   const risk=risks.includes(key),grading=key==='dfi'||risk;
   const grid=E('div',null,grading?'rx-grading':'rx-fields');
   fields.forEach(field=>grid.append(grading?rxChoices(...field):input(...field)));
   const result=E('output');result.setAttribute('aria-live','polite');
   const form=E('form');form.autocomplete='off';
   // Never reinterpret a previous entry in a new unit or a different clinical setting.
   const dependent=key==='local'?{setting:['kg','priorUnit','used','pct','plan'],priorUnit:['used'],pct:['plan']}:
    key==='infusion'?{doseUnit:['rate','maxRate','pump'],stockUnit:['stock','pump']}:
    key==='dilute'?{solution:['stockUnit','stock','targetUnit','target','final','step'],stockUnit:['stock'],targetUnit:['target']}:null;
   const syncUnits=()=>{
    if(!dependent)return;
    const get=name=>form.elements.namedItem(name);
    const context=key==='local'?get('setting'):get('solution');
    const outside=!!context&&context.value!==''&&context.value!==(key==='local'?'plain':'ready');
    for(const [field,label] of fields){
     const el=get(field);
     if(el===context)continue;
     el.closest('label').hidden=el.disabled=outside;
     const source={used:'priorUnit',stock:'stockUnit',target:'targetUnit',rate:'doseUnit',maxRate:'doseUnit'}[field];
     if(source){
      const choice=get(source);
      el.closest('label').firstChild.textContent=label+(choice.value?' · '+choice.selectedOptions[0].textContent:'');
     }
    }
   };
   const trip=key==='trip-cast',iron=key==='iv-iron';
   const tracker=E('div',null,'rx-tracker'),meter=E('progress'),summary=E('span');
   const progress=()=>{
    if(!grading)return;
    const items=[...grid.querySelectorAll('fieldset')];
    const outside=trip&&form.elements.namedItem('setting').value==='other';
    let total=0,completed=0;
    for(const [i,el] of items.entries()){
     el.hidden=el.disabled=!!(outside&&i);
     if(el.disabled)continue;
     const answered=!!el.querySelector(':checked');
     el.classList.toggle('rx-done',answered);
     if(answered)completed++;
     total++;
    }
    meter.max=total;meter.value=completed;
    summary.textContent=t('Заповнено ','Completed ')+completed+' / '+total;
    meter.setAttribute('aria-label',summary.textContent);
   };
   if(grading)add(form,add(tracker,summary,meter));
   const resetState=()=>{
    result.replaceChildren();readback.replaceChildren();
    form.querySelector('.rx-incomplete')?.classList.remove('rx-incomplete');
    const previous=form.querySelector('[aria-invalid]');
    if(previous){
     previous.removeAttribute('aria-invalid');
     previous.removeAttribute('aria-describedby');
     form.querySelector('.rx-field-error')?.remove();
    }
   };
   form.oninput=e=>{
    if(dependent&&Object.prototype.hasOwnProperty.call(dependent,e.target.name)){
     for(const field of dependent[e.target.name])form.elements.namedItem(field).value='';
     syncUnits();
    }
    if(trip&&e.target.name==='setting')grid.querySelectorAll('fieldset:not(:first-child) input:checked').forEach(el=>{el.checked=false});
    if(iron&&e.target.name!=='course')form.elements.namedItem('course').value='';
    progress();resetState();
    if(e.target.name==='unit')form.elements.namedItem('cr').value='';
    // An amount or a start time may belong to the previously selected medicine.
    if((key==='mme'&&e.target.name==='drug')||(key==='steroid'&&e.target.name==='from'))form.elements.namedItem('amount').value='';
    if(key==='redose'&&e.target.name==='drug')form.elements.namedItem('start').value='';
   };
   form.onsubmit=e=>{
    e.preventDefault();
    const v=Object.fromEntries(new FormData(form));
    resetState();
    let issue;
    const r=M.compute(key,v,field=>{issue=field});
    if(r&&active){
     const warning=profile.guard(key,v,r);
     if(warning){
      result.className='rx-error';
      result.replaceChildren(E('span',warning),go(t('Переглянути випадок','Review case'),'case','rx-return-drug'));
      result.scrollIntoView({block:'nearest'});
      return;
     }
    }
    if(!grading&&issue){
     const field=form.elements.namedItem(issue.key);
     const error=E('small',describe(issue,v[issue.key]),'rx-field-error');
     error.id='rx-input-error';
     error.setAttribute('role','alert');
     field.setAttribute('aria-invalid','true');
     field.setAttribute('aria-describedby',error.id);
     field.after(error);
     field.focus({preventScroll:true});
     field.closest('label').scrollIntoView({block:'center'});
     return;
    }
    if(grading&&!r){
     const missing=fields.find(([k])=>!v[k]);
     if(missing){
      const field=form.elements.namedItem(missing[0]);
      field[0]?.closest('fieldset').classList.add('rx-incomplete');
      field[0]?.focus({preventScroll:true});
      field[0]?.closest('fieldset').scrollIntoView({block:'center'});
     }
    }
    result.textContent=r?format(r,f,v):risk?t('Заповніть усі пункти. Пропуски не зараховуються як «Ні».','Complete all items. Missing answers do not count as No.'):grading?t('Дайте відповідь у кожній групі. За браку даних оберіть «Невідомо».','Complete every group. Choose Unknown when data are unavailable.'):t('Перевірте всі поля, одиниці та межі значень.','Check all fields, units and ranges.');
    result.className=r&&!r.excess&&r.band!=='specialist'?'':'rx-error';
    if(r&&!r.excess){
     if(manual)result.prepend(E('small',t('За введеними даними · ','From entered values · ')+manual.name));
     review(v,r);
    }
    if(r&&key==='local'&&r.excess&&!r.proposed&&!r.outside)result.append(go(t('Підозра на системну токсичність · LAST','Suspected systemic toxicity · LAST'),'p/last','rx-return-drug'));
    if(r&&iron&&!r.outside){
     const product=r.fc?'ferric-carboxymaltose':'ferric-derisomaltose';
     result.append(go(t('Перевірити форму та обмеження','Review formulation and limits'),'d/'+product+'/iv-iron','rx-return-drug'));
    }
    if(!grading||r)result.scrollIntoView({block:'nearest'});
   };
   const run=E('button',risk?t('Оцінити','Get score'):grading?t('Оцінити','Grade infection'):t('Розрахувати','Calculate'),'rx-primary');run.type='submit';
   const clear=btn(t('Очистити','Clear'),()=>{form.reset();syncUnits();progress();resetState()});
   add(form,grid,add(E('div',null,'rx-line'),run,clear),result,readback);
   if(['single','daily','infusion'].includes(key))profile.weight(form);
   if(manual){
    form.prepend(muted(t('Введіть призначену дозу й перевірені межі. Відповідність схемі автоматично не перевіряється.','Enter the prescribed rate and verified limits. The tool does not validate these against the regimen.')));
    if(manual.weight!=null){
     const weight=form.elements.namedItem('kg');
     weight.closest('label').firstChild.textContent=t('Розрахункова маса, кг','Dosing weight, kg');
     const hint=E('small');
     weight.after(hint);
     const checkWeight=()=>{
      const entered=M.num(weight.value,.2,400,3);
      const differs=entered!=null&&entered!==manual.weight;
      hint.textContent=t('Маса у фільтрі · ','Filter weight · ')+f(manual.weight)+' '+kg+
       (differs?t('. Значення різні. Звірте розрахункову масу.','. Values differ. Verify dosing weight.'):'');
      hint.classList.toggle('rx-weight-mismatch',differs);
     };
     weight.addEventListener('input',checkWeight);
     form.addEventListener('reset',()=>queueMicrotask(checkWeight));
     checkWeight();
    }
    return form;
   }
   progress();
   // Resolve iron entry by the exact formulation. Never restore patient data across cards.
   const fromIron=iron&&({'ferric-carboxymaltose':'fc','ferric-derisomaltose':'fd'})[via];
   if(fromIron==='fc'||fromIron==='fd'){
    const field=form.elements.namedItem('product');
    const option=[...field.options].find(o=>o.value===fromIron);
    option.defaultSelected=true;field.value=fromIron;
   }
   const origin=(risk||iron||dmTools.includes(key))&&protocols.find(x=>x.id===via);
   const returnLink=(fromIron==='fc'||fromIron==='fd')?back('d/'+via+'/iv-iron',t('До препарату','Back to medicine')):origin?back('p/'+via,t('До протоколу','Back to protocol')):via==='diabetes'?back('diabetes',dmTitle):via==='ortho'?back('ortho',orthoTitle):back('tools',toolsTab);
   add(root,returnLink,h1(name),dmTools.includes(key)||iron||risk&&key!=='apfel'?warn(scope):muted(scope),
    grading?block(p(formula),form):block(form,p(formula)),refs&&sources(refs));
   if(key==='local')relatedLinks(['last']);
   if(key==='renal')relatedLinks(['tha-vte','tka-vte','hit']);
   if(key==='redose')relatedLinks(['surgical-prophylaxis']);
   if(key==='mme')relatedLinks(['opioid-overdose','multimodal-analgesia']);
   if(iron)relatedLinks(['iv-iron','preop-iron','postop-hb']);
   if(trip)relatedLinks(['cast-vte','dvt-workup','pe-workup']);
   if(risk&&!trip)relatedLinks([Object.keys(measures).find(k=>measures[k]===key)]);
   if(dmTools.includes(key))relatedLinks(grading?['dfi','dfo','dfpad']:['dfu','dfpad']);
  }
  function diagram(item){
   const [figure,svg]=item;
   const img=E('img');img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
   img.alt=figure.alt[language];img.width=360;
   const canvas=add(E('div',null,'rx-map'),img);
   const ring=E('i');canvas.append(ring);ring.hidden=true;
   const buttons=E('div',null,'rx-legend');
   let active=-1;
   figure.legend.forEach((x,i)=>{
    const b=btn((i+1)+' · '+x[language],()=>{
     active=active===i?-1:i;
     [...buttons.children].forEach((a,j)=>a.setAttribute('aria-pressed',String(j===active)));
     ring.hidden=active<0;
     ring.style.left=100*figure.markers[i][0]+'%';
     ring.style.top=100*figure.markers[i][1]+'%';
    });
    buttons.append(b);
   });
   return block(h2(figure.title[language]),canvas,buttons,muted(figure.alt[language]));
  }
  function protocol(a){
   add(root,add(E('div',null,'rx-line'),via==='diabetes'?back('diabetes',dmTitle):via==='ortho'?back('ortho',orthoTitle):back('protocols',protoTab),pin('p/'+a.id,L(a.title))),h1(L(a.title)),muted(L(a.scope)),warn(L(a.alert)));
   const actions=E('div',null,'rx-links rx-actions');
   if(pathways.has(a.id)&&via!=='ortho')actions.append(go(orthoTitle,'ortho'));
   const scale=a.id==='iv-iron'?'iv-iron':measures[a.id];
   if(scale)actions.append(go((scale==='iv-iron'?t('Розрахувати · ','Calculate · '):'')+brief[scale],'t/'+scale+'/'+a.id));
   if(cards.has(a.id)&&via!=='diabetes')actions.append(go(dmTitle,'diabetes'));
   if(['dfi','dfo','dfi-mrsa'].includes(a.id))actions.append(go(t('Оцінити за IWGDF/IDSA','Grade by IWGDF/IDSA'),'t/dfi/'+a.id));
   if(['dfu','dfpad'].includes(a.id))actions.append(go(t('Зміна площі виразки','Ulcer area change'),'t/ulcer/'+a.id));
   if(a.drugs.length)actions.append(btn(t('До схем лікування','View regimens'),()=>{
    const section=root.querySelector('.rx-regimens');
    section.focus({preventScroll:true});section.scrollIntoView({block:'start'});
   }));
   if(figures[a.id]){
    const see=btn(t('До схеми','View diagram'),()=>root.querySelector('.rx-map').scrollIntoView({block:'center'}),'rx-view-map');
    actions.append(see);
   }
   if(actions.childNodes.length)root.append(actions);
   const list=E('ol',null,'rx-steps');
   a.steps.forEach(s=>{
    const item=E('li'),copy=E('span'),text=L(s);
    const lead=text.match(/^([^.!?]{3,54}[.!?])\s+(.+)$/u);
    if(lead)add(copy,E('strong',lead[1]+' '),lead[2]);
    else copy.textContent=text;
    list.append(add(item,copy));
   });root.append(list);
   if(figures[a.id])root.append(diagram(figures[a.id]));
   if(a.drugs.length){
    const head=h2(t('Пов’язані схеми','Related regimens'));
    head.className='rx-regimens';head.tabIndex=-1;
    const antifungal=t('За ECMM 2025 оберіть один початковий препарат. Перехід на флуконазол залежить від відповіді й чутливости. Загальну тривалість рахують від початку активної терапії.','Under ECMM 2025 choose one initial agent. Step down to fluconazole by response and susceptibility. Count total duration from the start of active therapy.');
    const chooseProphylaxis=t('Оберіть один режим. Схема аспірину за NICE. Тривалість прямого антикоагулянта за інструкцією США. Перевірте гемостаз і нейроаксіальні обмеження.','Select one regimen. Aspirin follows NICE. Direct anticoagulant durations follow US labels. Check haemostasis and neuraxial restrictions.');
    const advice={
     'tha-vte':chooseProphylaxis,'tka-vte':chooseProphylaxis,
     'fragility-vte':t('Приклад за інструкцією США. Обмеження за масою, CrCl і строками введення стосуються саме фондапаринуксу.','US label example. Weight, CrCl and timing restrictions here are specific to fondaparinux.'),
     hit:t('Лише лікувальна інтенсивність. Виберіть одну інфузію. В аргатробану одиниці мкг/кг/хв, у бівалірудину мг/кг/год.','Therapeutic intensity only. Choose one infusion. Argatroban uses mcg/kg/min and bivalirudin uses mg/kg/h.'),
     'preop-iron':t('Виберіть одну сіль. Звірте кількість елементарного заліза в таблетці.','Choose one salt. Confirm elemental iron per tablet.'),
     'iv-iron':t('Виберіть один препарат. Калькулятор охоплює лише перше введення Ferinject чи Monofer у межах зазначених критеріїв.','Use one formulation. The calculator covers first infusions of Ferinject or Monofer only within specified limits.'),
     'cdi-first':t('Виберіть один засіб. Метронідазол допустимий лише за нетяжкого перебігу та недоступности обох інших препаратів.','Choose one. Reserve metronidazole for nonsevere disease when both other agents are unavailable.'),
     'cdi-recur':t('Альтернативні курси. Звірте препарат першого епізоду й дати кожного етапу.','Alternative courses. Check initial treatment and transition dates.'),
     'cdi-shock':t('Обидва засоби разом. Ванкоміцин ентерально, метронідазол в/в. Термінова хірургічна оцінка.','Use both together. Enteral vancomycin and IV metronidazole. Urgent surgical assessment.'),
     'mrsa-skin':t('Резервні альтернативи для ураження шкіри. Оберіть один препарат і режим за чутливістю та CrCl.','Reserve alternatives for skin infection. Select one drug and schedule by susceptibility and CrCl.'),
     'candida-bone':antifungal,'candida-joint':antifungal,
     'dfi-mrsa':t('Оберіть один додатковий препарат з урахуванням посіву та можливости моніторингу. Базовий спектр забезпечте окремо.','Choose one add-on guided by cultures and monitoring capacity. Provide background coverage separately.'),
     'clostridial-muscle':t('Обидва препарати застосовують разом після підтвердження збудника.','Use both agents together after pathogen confirmation.'),
     'lyme-joint':t('Спочатку оберіть один із трьох пероральних варіантів. В/в схема призначена для мінімальної відповіді.','Start with one of three oral options. Reserve the IV regimen for minimal response.'),
     'dair-acute':t('Початковий в/в препарат обирають за чутливістю. Наступна пара — приклад комбінації проти чутливих стафілококів.','Select initial IV therapy by susceptibility. The second pair is an example combination for susceptible staphylococci.'),
     'spine-fragility':t('Оцініть ризик перелому стегна, ВТЕ й можливість наступного антирезорбтивного лікування. Форми ібандронату взаємовиключні.','Assess hip fracture risk, VTE and follow-on antiresorptive options. Use only one ibandronate formulation.'),
     'paget-bone':t('Один бісфосфонат на курс. Відокремлено від схем лікування остеопорозу.','Choose one bisphosphonate. These regimens are specific to Paget disease.'),
     'native-spine':t('Виберіть одну схему за збудником і чутливістю. Стандартні дози передбачають збережену функцію нирок. При MRSA або культуронегативній інфекції потрібен окремий режим.','Select one regimen by isolate and susceptibility. Standard doses assume preserved renal function. MRSA or culture-negative disease requires a separate regimen.'),
     'crush-k':t('Обидва засоби доповнюють невідкладне лікування. Дози кальцію й інсуліну з глюкозою наведено разом із моніторингом у кроках 2–4.','Both drugs are adjuncts. Steps 2–4 give calcium and insulin–glucose dosing with required monitoring.'),
     'gas-fasciitis':t('Обидва препарати разом при підтвердженому GAS. Перегляньте терапію за результатами всіх глибоких посівів.','Combine both for confirmed GAS. Review therapy against all deep cultures.'),
     'pyomyositis':t('При підтвердженому MSSA оберіть один із двох препаратів після дренування.','For confirmed MSSA choose one of the two drugs after drainage.'),
     'gonococcal-joint':t('Цефтріаксон є основою лікування. Доксициклін додайте лише за супутнього або невиключеного хламідіозу.','Ceftriaxone is the primary treatment. Add doxycycline only for concomitant or unexcluded chlamydia.'),
     'vibrio-wound':t('Поєднайте цефтазидим з одним шляхом введення доксицикліну. При переході на таблетки врахуйте вже проведені дні лікування.','Combine ceftazidime with one route of doxycycline. Include prior treatment days when switching to oral therapy.'),
     'cellulitis-prevention':t('Оберіть один засіб. За алергії на пеніцилін перевірте QT і взаємодії еритроміцину.','Select one agent. For penicillin allergy check QT and erythromycin interactions.'),
     'hip-oa':t('Ацеклофенак застосовуйте за прийнятного ризику. Омепразол знижує ризик виразки, серцево-судинний і нирковий ризики залишаються.','Use aceclofenac if risk is acceptable. Omeprazole reduces ulcer risk. Cardiovascular and renal risks persist.'),
     'open-fracture':t('Виберіть антибіотик за типом перелому, контамінацією, віком та алергологічним анамнезом. Профілактику правця визначте окремо за характером рани та вакцинальним статусом.','Select antibiotic prophylaxis by injury pattern, contamination, age and allergy history. Determine tetanus prophylaxis separately from wound type and immunisation history.'),
     'surgical-prophylaxis':t('Зіставте препарат і час введення з часом розрізу й накладання турнікета. Врахуйте носійство MRSA та показання до повторної дози.','Time prophylaxis against incision and tourniquet inflation. Account for MRSA carriage and intraoperative redosing.'),
     osteomyelitis:t('Розрізняйте емпіричне покриття і цільову терапію. Після ідентифікації збудника звузьте спектр відповідно до антибіотикограми.','Distinguish empiric coverage from targeted treatment. Narrow to culture and susceptibility results.'),
     fri:t('За збереженого імплантата й чутливого стафілокока рифампіцин додають до активного антибіотика після герметичного закриття рани та видалення дренажів.','With retained hardware and susceptible staphylococci, add rifampicin to an active agent once the wound has sealed and drains are out.'),
     pji:t('Вибір залежить від збудника й стратегії щодо імплантата. За показаннями до рифампіцину оберіть активний препарат для комбінації.','Match treatment to microbiology and implant strategy. If rifampicin is indicated, select an active companion drug.'),
     'septic-joint':t('Нижче наведено дози для стафілококової інфекції. Емпіричне покриття визначте за результатом фарбування за Грамом та ризиком резистентних збудників.','The linked doses cover staphylococcal infection. Base empiric coverage on Gram stain and risk of resistant organisms.'),
     nsti:t('Для емпіричного покриття MRSA оберіть ванкоміцин або лінезолід. Додайте покриття грамнегативної й анаеробної флори за протоколом вище.','Choose vancomycin or linezolid for empiric MRSA coverage. Include Gram-negative and anaerobic coverage as detailed above.'),
     'multimodal-analgesia':t('Звірте сумарні дози за останні 24 год. Налоксон застосовують для усунення опіоїдної дихальної депресії.','Review cumulative doses over 24 h. Reserve naloxone for reversal of opioid-induced respiratory depression.'),
     'paediatric-analgesia':t('Вибір аналгетика та шляху введення залежить від віку, маси, інтенсивности болю і наявности венозного доступу. Налоксон — для реверсії опіоїдів.','Use age, weight, pain severity and IV access to select drug and route. Naloxone is for opioid reversal.'),
     vte:t('Це профілактичні дози. Оберіть одну схему для конкретного втручання з відповідними терміном початку та тривалістю.','Prophylaxis doses. Choose one procedure-specific regimen with its own start time and duration.'),
     haemorrhage:t('Для транексамової кислоти зважайте на час від травми й догоспітальне введення. Корекцію фібриногену та іонізованого кальцію проводьте за окремими показаннями.','Check injury time and prehospital tranexamic acid. Base fibrinogen and ionised calcium replacement on their respective indications.'),
     reversal:t('Варфарин потребує окремої схеми реверсії. Не застосовуйте таблицю доз КПК за МНВ до інгібіторів Xa. Ідаруцизумаб специфічний для дабігатрану.','Use the INR-based PCC table for warfarin only. Idarucizumab specifically reverses dabigatran.'),
     tetanus:t('Потребу в бустерній дозі вакцини й протиправцевому імуноглобуліні оцінюйте окремо. Для чистої малої рани імуноглобулін не показаний.','Assess vaccine booster and immune globulin indications separately. Clean minor wounds do not require tetanus immune globulin.'),
     rabies:t('Звірте попередню вакцинацію й імунний статус. Для першої дози вакцини та імуноглобуліну використовуйте різні шприци й анатомічні ділянки.','Check vaccination history and immune status. Use separate syringes and anatomical sites for immune globulin and the first vaccine dose.'),
     'secondary-prevention':t('Плануйте послідовність антиостеопоротичної терапії за ризиком переломів. До початку деносумабу визначте дату наступної дози й тактику при припиненні.','Sequence osteoporosis therapy by fracture risk. Before denosumab, document the next dose date and a transition plan if treatment stops.'),
     dmpain:t('Для старту оберіть один засіб. При титруванні повторно оцініть біль, сон, дистанцію ходьби й побічні ефекти.','Start with one agent. During titration reassess pain, sleep, walking distance and adverse effects.'),

     'bite-hand':t('Спершу відрізніть профілактику від лікування. За потреби поєднуйте доксициклін або цефуроксим із метронідазолом за відповідною схемою NICE.','Distinguish prophylaxis from treatment. Pair doxycycline or cefuroxime with metronidazole as specified in the applicable NICE regimen.'),
     'vte-treatment':t('Оберіть один антикоагулянт лише після перевірки гемостазу, функції нирок і нейроаксіальних процедур. Це лікувальні дози.','Treatment doses. Select one anticoagulant after checking haemostasis, renal function and neuraxial procedures.'),
     'gout-flare':t('Спочатку виключіть інфекцію. Оберіть один протизапальний засіб. Не поєднуйте два НПЗП. Омепразол потрібен лише за показаннями до гастропротекції.','Exclude infection first. Select one anti-inflammatory treatment. Do not combine NSAIDs. Omeprazole is for gastroprotection when indicated.'),
     'gout-ult':t('Алопуринол та фебуксостат — альтернативи. Колхіцин застосовують окремо для профілактики нападів.','Allopurinol and febuxostat are alternatives. Colchicine has a separate role in flare prevention.'),
     'knee-oa':t('Почніть із вправ. Не додавайте системний НПЗП до місцевого без перевірки сумарного ризику. Перед ін’єкцією виключіть інфекцію.','Start with exercise. Check cumulative risk before adding systemic NSAIDs to topical therapy. Exclude infection before injection.'),
     'opioid-constipation':t('Спочатку виключіть непрохідність. Перевірте сумісність конкретного препарату з іншими проносними.','Exclude obstruction first. Check whether the selected product can be combined with other laxatives.'),
     ponv:t('Звірте вже введені препарати. Для лікування після невдалої профілактики оберіть інший клас.','Review prior doses. Choose a different class for rescue after failed prophylaxis.'),
     decolonisation:t('Мазь — у передній відділ ніздрів. Мийний засіб — на неушкоджену шкіру нижче шиї з урахуванням заборонених ділянок.','Ointment goes inside the nostrils. Use the wash on intact skin below the neck, avoiding excluded areas.'),
     dfi:t('Врахуйте тяжкість і посіви. Цефтріаксон і метронідазол становлять одну комбіновану схему. Додаткове покриття MRSA залежить від ризику та чутливости.',
       'Use severity and cultures to choose treatment. Ceftriaxone with metronidazole is one combination regimen. Add MRSA coverage according to risk and susceptibility.'),
     dfo:t('Альтернативи лише для підтвердженої моноінфекції MSSA. Врахуйте стан країв резекції.','Alternatives for confirmed monomicrobial MSSA only. Check resection margins.'),
     dka:t('Регідратація, інсулін і контроль електролітів є частинами єдиного протоколу ДКА. До інсуліну перевірте калій.',
       'Fluids, insulin and electrolyte management are components of one DKA pathway. Check potassium before insulin.'),
     hypo:t('Шлях введення залежить від свідомости, безпеки ковтання й венозного доступу. Оберіть один засіб для початкової корекції.',
       'Choose one initial rescue option according to alertness, swallowing and IV access.')
    };
    root.append(head);
    if(advice[a.id])root.append(muted(advice[a.id]));
    const groupTitles={
     flucloxacillin:t('Легка інфекція','Mild infection'),
     'amoxicillin-clavulanate':t('Помірна інфекція','Moderate infection'),
     ceftriaxone:t('Помірна або тяжка · комбінація','Moderate or severe · combination'),
     'piperacillin-tazobactam':t('Ризик Pseudomonas','Pseudomonas risk'),linezolid:t('Додаткове покриття MRSA','Additional MRSA cover')
    };
    const organisms={
     oxacillin:'MSSA','penicillin-g':t('β-гемолітичні стрептококи','Beta-haemolytic streptococci'),
     cefepime:'Pseudomonas aeruginosa',ertapenem:'Enterobacterales'
    };
    const phases={
      'dair-acute':{cefazolin:t('Початкова терапія за посівом','Culture-directed induction'),rifampicin:t('Пероральна комбінація','Oral combination')},
      'lyme-joint':{doxycycline:t('Перший курс · один препарат','Initial course · choose one'),ceftriaxone:t('Мінімальна відповідь','Minimal response')},
      'candida-joint':{fluconazole:t('Азол','Azole'),micafungin:t('Індукція · один препарат','Induction · choose one')},
      'candida-bone':{fluconazole:t('Азол','Azole'),micafungin:t('Індукція · один препарат','Induction · choose one'),'liposomal-amb':t('Альтернативна індукція','Alternative induction')}
     };
    for(const key of a.drugs){
     if(a.id==='native-spine'&&organisms[key])root.append(E('h3',organisms[key],'rx-group-title'));
     if(phases[a.id]?.[key])root.append(E('h3',phases[a.id][key],'rx-group-title'));
     const d=drugs.find(x=>x.id===key);
     if(d){
      if(a.id==='dfi'&&groupTitles[key])root.append(E('h3',groupTitles[key],'rx-group-title'));
      const choices=d.doses.filter(q=>q.protocols?.includes(a.id));
      root.append(row(L(d.name),'d/'+key+'/'+a.id,choices.map(q=>L(q.for)).filter((v,i,a)=>a.indexOf(v)===i).join(' · ')));
     }
    }
   }
   if(branches[a.id])relatedLinks(branches[a.id]);
   root.append(sources(a.refs));
  }
  function paracetamolHistory(controls,getPatient,clear){
   const route=input('priorRoute',t('Парацетамол за попередні 24 год','Paracetamol in the preceding 24 h'),{
    none:t('Не вводили','None given'),PO:t('Лише перорально','Oral only'),
    IV:t('Лише в/в ALTAN','IV ALTAN only'),both:t('Перорально та в/в ALTAN','Oral and IV ALTAN'),
    unknown:t('Інший шлях або дані неповні','Other route or incomplete history')
   });
   const mg=input('priorMg',t('Усього за 24 год, мг','Total in 24 h, mg'));
   const count=input('priorCount',t('Кількість введень за 24 год','Doses in 24 h'));
   count.lastChild.inputMode='numeric';
   const fields=add(E('div',null,'rx-fields'),mg,count);
   const hint=muted('');hint.setAttribute('role','status');
   const panel=block(route,fields,hint);
   const read=q=>M.paracetamolTotal(q,getPatient(),{route:route.lastChild.value,mg:mg.lastChild.value,count:count.lastChild.value});
   function update(){
    const choice=route.lastChild.value;
    fields.hidden=!['PO','IV','both'].includes(choice);
    panel.hidden=!getPatient()||!controls.some(x=>!x.box.hidden);
    let complete=false;
    for(const x of controls){
     const check=read(x.q);
     x.tick.disabled=!check;
     if(!x.box.hidden&&check)complete=true;
    }
    hint.textContent=choice==='unknown'?t('Розрахунок недоступний. Звірте всі попередні дози та час введення.',
     'Calculation unavailable. Reconcile all previous doses and times.'):
     !complete&&!fields.hidden?t('Укажіть суму в мг, включно з комбінованими препаратами, і ціле число введень. Для обох шляхів — щонайменше два.',
     'Enter total mg including combination products and a whole dose count. Both routes require at least two doses.'):
     t('Врахуйте всі препарати. Інтервал до наступної дози перевірте окремо.','Include all products. Verify the interval before redosing separately.');
   }
   panel.oninput=e=>{
    if(e.target===route.lastChild)mg.lastChild.value=count.lastChild.value='';
    clear();update();
   };
   function reset(){route.lastChild.value=mg.lastChild.value=count.lastChild.value='';update()}
   return {panel,read,reset};
  }
  function drug(d){
   const review=profile.review(id);
   const previous=protocols.find(a=>a.id===via&&a.drugs.includes(id));
   if(previous&&d.context?.[via])d={...d,...d.context[via]};
   const doses=previous?d.doses.filter(q=>q.protocols?.includes(via)):d.doses;
   const head=add(E('div',null,'rx-line'),previous?back('p/'+via,t('До протоколу','Back to protocol')):back('',drugTab),pin('d/'+id,L(d.name)));
   const limits=warn(L(d.avoid));
   limits.prepend(E('strong',t('Протипоказання та застереження','Contraindications and precautions'),'rx-caution-label'));
   add(root,head,h1(L(d.name)),previous&&muted(L(previous.title)),p(L(d.use)),muted(L(d.forms)),
     limits,block(h2(t('Ниркова й печінкова функція','Renal and hepatic function')),profile.renalCard(),p(L(d.organ)),h2(t('Моніторинг','Monitoring')),p(L(d.watch))));
   const jump=btn(t('До дозування','Jump to doses'),()=>{
    const target=root.querySelector('.rx-dose-start');
    target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
   },'rx-jump');
   limits.after(jump);
   if(review)limits.before(review.body);
   if(id==='regular-insulin')root.append(row(t('Перевірити етапи лікування ДКА','Review DKA management steps'),'p/dka/diabetes'));
   const routes={Neb:'через небулайзер',IV:'в/в',IM:'в/м',SC:'п/ш',PO:'перорально',IN:'інтраназально',Local:'місцево',Perineural:'периневрально',IO:'внутрішньокістково',SL:'під язик',PR:'ректально',ID:'внутрішньошкірно',IA:'внутрішньосуглобово',Topical:'місцево',TD:'трансдермально'};
   const ages={adult:t('Дорослі','Adults'),child:t('Діти','Children'),neonate:t('Новонароджені','Neonates'),infant:t('Немовлята','Infants'),all:t('За показанням','By indication')};
   const doseStart=h2(t('Дози за показаннями','Doses by indication'));
   doseStart.className='rx-dose-start';doseStart.tabIndex=-1;root.append(doseStart);
   if(review?.shortcut)root.append(review.shortcut);
   if(review?.renalNotice)root.append(warn(L(review.renalNotice)));
   const routeName=r=>uk?r.split('/').map(k=>routes[k]||k).join(' / '):r==='Neb'?'Nebulised':r;
   let patient=null,partial=false,selected='',query='',recheck=()=>{};
   const controls=[],panels=[],filterButtons=[];
   let openManual;
   const closeManual=()=>{
    if(!openManual)return;
    openManual.button.setAttribute('aria-expanded','false');
    openManual.form.remove();
    openManual=null;
   };
   const auto=doses.some(q=>q.calc);
   const oralVte=['apixaban','rivaroxaban','dabigatran'].includes(id);
   const fits=(q,p)=>!partial&&(!p||M.fits(q,p,previous))&&
    (!selected||q.route.split('/').includes(selected))&&match(query,q.for,q.route,routeName(q.route),ages[q.age]);
   const summary=E('div',null,'rx-dose-count');
   summary.setAttribute('role','status');
   const clearResults=()=>{
    closeManual();
    for(const x of controls){
     if(x.rate)x.rate.value='';
     if(x.clearance)x.clearance.value='';
     if(x.kidney)x.kidney.reset();
     x.tick.checked=false;x.run.disabled=true;x.result.replaceChildren();
    }
   };
   const exposure=id==='paracetamol'&&auto&&!review?.blocked?
    paracetamolHistory(controls,()=>patient,clearResults):null;
   const repaint=()=>{
    let visible=0;
    for(const {q,panel} of panels){
     panel.hidden=!fits(q,patient);
     if(!panel.hidden)visible++;
    }
    for(const {q,box} of controls)box.hidden=!patient||!fits(q,patient);
    for(const [button,key] of filterButtons)button.setAttribute('aria-pressed',String(key===selected));
    summary.textContent=partial?t('Заповніть коректні дані або очистіть поля.','Complete valid inputs or clear the fields.'):
     visible?t('Видимі схеми · ','Visible regimens · ')+visible+' / '+doses.length:
     t('Збігів немає. Звірте вік, масу, додаткові поля й фільтри.','No matches. Review age, weight, required inputs and filters.');
    summary.classList.toggle('rx-empty',!visible);
   };
   const filter=E('div',null,'rx-dose-filter'),keys=[...new Set(doses.flatMap(q=>q.route.split('/')))];
   let search;
   const resetFilters=()=>{
    selected='';query='';if(search)search.value='';clearResults();recheck();repaint();
   };
   if(doses.length>=3||doses.length>1&&keys.length>1){
    if(doses.length>=3){
     search=E('input');search.type='search';search.autocomplete='off';
     search.placeholder=t('Вік або показання','Age or indication');
     search.setAttribute('aria-label',search.placeholder);
     search.oninput=()=>{query=search.value;clearResults();recheck();repaint()};
     filter.append(search);
    }
    if(keys.length>1){
     const strip=E('div',null,'rx-route');strip.setAttribute('role','group');
     strip.setAttribute('aria-label',t('Шлях введення','Route'));
     for(const key of ['',...keys]){
      const b=btn(key?routeName(key):t('Усі','All'),()=>{selected=key;clearResults();recheck();repaint()});
      b.dataset.route=key;strip.append(b);filterButtons.push([b,key]);
     }
     filter.append(strip);
    }
    add(filter,add(E('div',null,'rx-line'),summary,btn(t('Скинути фільтри','Reset filters'),resetFilters,'rx-reset')));
    root.append(filter);
   }
   if(active||auto||doses.some(q=>q.limits)){
    const grid=active?E('div',null,'rx-fields'):add(E('div',null,'rx-fields'),input('scale',t('Вік у','Age in'),{days:t('днях · 0–27','days · 0–27'),months:t('місяцях · 1–215','months · 1–215'),years:t('роках · від 2','years · from 2')}),input('age',t('Повний вік','Completed age')),input('kg',t('Маса, кг','Weight, kg')));
    if(id==='pcc')grid.append(input('inr',t('МНВ до введення','Pre-treatment INR')));
    if(id==='apixaban')grid.append(input('day',t('День лікування апіксабаном','Apixaban treatment day')));
    const form=add(E('form'),grid);form.autocomplete='off';form.onsubmit=e=>e.preventDefault();
    const note=muted('');
    note.setAttribute('aria-live','polite');
    const reset=btn(t('Очистити','Clear'),()=>{form.reset();resetFilters()});
    const heading=h2(''),frame=block(add(E('div',null,'rx-line'),heading,reset),form,note);
    if(active){
     form.hidden=reset.hidden=!grid.childElementCount;
     reset.textContent=t('Очистити поле','Clear field');
     heading.after(go(profile.describe(active),'case','rx-case-inline'));
    }
    const refresh=()=>{
     const data=Object.fromEntries(new FormData(form));
     if(active)Object.assign(data,{age:active.age,scale:active.scale,kg:active.kg});
     patient=M.patient(data.kg,data.age,data.scale,data.inr,data.day);
     const started=Object.values(data).some(v=>v!=='');
     partial=started&&!patient;
     const subset=doses.filter(q=>fits(q,null));
     // Keep the reset action available for entered data, even when no dose matches.
     frame.hidden=!started&&!subset.some(q=>q.calc||q.limits);
     heading.textContent=subset.some(q=>q.calc)?t('Розрахунок за масою','Weight-based calculation'):t('Відбір за віком і масою','Age and weight filter');
     repaint();clearResults();exposure?.reset();
     const visible=patient&&doses.some(q=>fits(q,patient));
     const dayMismatch=id==='apixaban'&&patient?.months<216&&!M.apixabanAgeFits(patient);
     note.textContent=!started?t('Без фільтра показано довідкові схеми. До 2 років вводьте вік у днях чи місяцях.','Unfiltered schedules are for reference. Under 2 years enter age in days or months.'):
      data.scale==='days'&&M.num(data.age,28,31,0)!=null?t('Вік у днях доступний лише до 27 діб включно. До першого повного місяця не округлюйте вік. Звірте схему з неонатологом.','Day-based entry ends at 27 completed days. Do not round up to a month. Verify dosing with neonatology.'):
      partial?t('Введіть масу та вік. До 2 років оберіть місяці, у перші 28 діб — дні.','Enter weight and age. Under 2 years select months, in the first 28 days select days.'):
      id==='heparin'&&patient.months===0?t('Новонародженим навантажувальний болюс НФГ не рекомендовано. Звірте тактику з дитячим гематологом.',
       'A UFH loading bolus is not recommended in neonates. Consult paediatric haematology.'):
      dayMismatch?t('Перевірте вік і день приймання апіксабану. День 1 починається після щонайменше 5 діб початкової антикоагуляції.','Check age and apixaban treatment day. Day 1 follows at least 5 days of initial anticoagulation.'):
      id==='pcc'&&(patient.inr==null||patient.inr<2)?t('Потрібне МНВ до введення КПК. За МНВ <2 ця таблиця не застосовується.','Enter the pre-treatment INR. This PCC table does not apply at INR <2.'):
      id==='tetanus-vaccine'&&patient.months===1?t('Звірте дату народження. Від 6 тижнів до 2 повних місяців перевірте показання до АКДП/АаКДП і конкретну вакцину вручну. Фільтр у повних місяцях не розрізняє цей вік.','Check the date of birth. From 6 weeks to under 2 months, verify DTaP eligibility and the product manually. Completed months cannot identify this interval.'):
      id==='rivaroxaban'&&patient.months<6?t('До 6 місяців автоматичне дозування недоступне. Звірте гестаційний вік, годування, масу й функцію нирок із дитячим гематологом.','Automated dosing is unavailable under 6 months. Review gestation, feeding, weight and renal function with paediatric haematology.'):
      id==='rivaroxaban'&&patient.months<216&&!doses.some(q=>q.calc&&M.eligible(q.calc,patient))?t('Маса поза доступними діапазонами. Не округлюйте її до сусідньої категорії. Звірте таблицю конкретної форми.','Weight outside available bands. Do not round into an adjacent band. Check the product-specific table.'):
      !visible?t('Немає схеми за введеними даними. Не екстраполюйте інші дози.','No regimen matches these inputs. Do not extrapolate.'):
      t('Відбір за віком і масою. Окремо звірте показання, функцію органів та інші обмеження.','Age and weight filter. Check indication, organ function and other restrictions separately.');
     for(const x of controls){
      x.confirm.textContent=(patient?f(patient.kg)+t(' кг · ',' kg · ')+data.age+' '+({days:t('дн.','d'),months:t('міс.','mo'),years:t('р.','yr')})[data.scale]+' · ':'')+(patient?.days!=null?t('Доношений новонароджений. Перевірено вік, показання та обмеження.','Term newborn. Age, indication and restrictions verified.'):
       t('Звірено показання, вік, масу, функцію органів та обмеження схеми.','Indication, age, weight, organ function and regimen restrictions verified.'));
      if(['ibuprofen','naproxen','meloxicam','celecoxib'].includes(id))x.confirm.textContent+=t(
       ' Перевірено показання, гідратацію, функцію нирок, кровотечу й попередні НПЗП.',
       ' Indication, hydration, renal function, bleeding risk and previous NSAIDs checked.');
      if(id==='celecoxib')x.confirm.textContent+=t(
       ' Стандартна схема придатна з огляду на функцію печінки та метаболізм CYP2C9.',
       ' Standard dosing is appropriate for liver function and CYP2C9 metabolism.');
      if(id==='morphine')x.confirm.textContent+=t(
       ' Перевірено всі попередні дози, дихання, свідомість, функцію нирок і печінки. Немає потреби в зменшенні дози. Інгібіторів МАО, включно з лінезолідом, протягом 14 діб не було. Забезпечено моніторинґ, вентиляцію та налоксон.',
       ' Previous doses, ventilation, alertness, renal and liver function checked. No dose reduction needed. No MAO inhibitor including linezolid in the last 14 days. Monitoring, ventilation support and naloxone ready.');
      if(id==='fentanyl')x.confirm.textContent+=t(
       ' Лише перша назальна доза, розчин 300 мкг/мл. Дитина без надмірної маси, UMSS 0–1. Звірено прохідність носа й попередні опіоїди. Забезпечено моніторинґ, вентиляцію та налоксон.',
       ' First intranasal dose only, 300 mcg/mL. Child not overweight, UMSS 0–1. Nasal patency and previous opioids checked. Monitoring, ventilation support and naloxone ready.');
      if(exposure)x.confirm.textContent+=t(' Звірено всі попередні дози й час введення. Виключено потребу в меншій дозі.',
       'All previous doses and times checked. No need for a lower dose identified.');
      if(id==='apixaban')x.confirm.textContent+=t(' Перевірено ≥5 діб початкової антикоагуляції та день приймання апіксабану.','Confirmed ≥5 days of initial anticoagulation and the day of apixaban therapy.');
      if(id==='heparin'){
       x.confirm.textContent+=t(' Дитячий гематолог погодив початковий болюс НФГ. Немає високого ризику кровотечі або ГІТ. Перевірено концентрацію.',
        'Paediatric haematology confirmed the initial UFH bolus. No high bleeding risk or HIT. Concentration verified.');
       if(patient?.months<12)x.confirm.textContent+=t(' Форма без консервантів.',' Preservative-free preparation.');
      }
      if(id==='fondaparinux')x.confirm.textContent+=t(' Підтверджено ВТЕ в дитини, нормальну функцію нирок і доступність визначення анти-Ха з калібруванням для фондапаринуксу.',
       'Confirmed paediatric VTE, normal renal function and availability of a fondaparinux-calibrated anti-Xa assay.');
      if(id==='rivaroxaban'&&patient){
       x.confirm.textContent+=t(' Перевірено ≥5 діб початкової парентеральної антикоагуляції та приймання з їжею.',
        'Confirmed ≥5 days of initial parenteral anticoagulation and administration with food.');
       if(patient.kg<30)x.confirm.textContent+=t(' Обрано суспензію 1 мг/мл.',' Selected 1 mg/mL suspension.');
      }
      if(id==='dabigatran')x.confirm.textContent+=t(' Перевірено ≥5 діб початкової парентеральної антикоагуляції. Дитина може ковтати капсули цілими.',
       'Confirmed ≥5 days of initial parenteral anticoagulation. The child can swallow intact capsules.');
      if(id==='desmopressin')x.confirm.textContent+=t(
       ' Підтверджено нормальний натрій, CrCl ≥50 мл/хв і відсутність петльових діуретиків, системних чи інгаляційних глюкокортикоїдів. Для дитини звірено функцію нирок за педіятричною методикою.',
       'Confirmed normal sodium, CrCl ≥50 mL/min and no loop diuretics or systemic or inhaled glucocorticoids. For children renal function has been assessed using a paediatric method.');
      if(id==='dalteparin'&&patient){
       x.confirm.textContent+=t(' Підтверджено початок лікування симптомної ВТЕ та відсутність тромбоцитопенії.',
        'Confirmed initial treatment of symptomatic VTE and no thrombocytopenia.');
       if(patient.months<24)x.confirm.textContent+=t(' Гестаційний вік при народженні ≥35 тижнів.',
        ' Gestational age at birth ≥35 weeks.');
       if(patient.months<12)x.confirm.textContent+=t(' Обрано форму без консервантів.',
        ' Preservative-free formulation selected.');
      }
      if(id==='pcc')x.confirm.textContent+=t(' Підтверджено варфарин, невідкладне показання, актуальне МНВ до введення й відсутність ГІТ, ДВЗ-синдрому та тяжкої реакції на складники KCENTRA. Це перша доза.','Confirmed warfarin, an urgent indication, current pre-dose INR and no HIT, DIC or severe reaction to KCENTRA components. This is the initial dose.');
     }
    };
    form.oninput=e=>{if(e.target.name==='scale')form.elements.namedItem('age').value='';refresh()};
    recheck=refresh;
    root.append(frame);
    if(exposure)root.append(exposure.panel);
   }
   for(const q of doses){
    const route=routeName(q.route);
    const panel=block(E('small',[ages[q.age],route].join(' · '),'rx-kicker'),h2(L(q.for)),p(L(q.dose)));
    panel.classList.add('rx-regimen');
    panels.push({panel,q});
    if(q.specialistSchedule)panel.append(muted(t('Вагова схема під моніторингом. Перевірте масу для розрахунку, ниркову функцію та етап лікування.','Monitored weight-based regimen. Verify dosing weight, renal function and treatment phase.')));
    if(q.calc&&!review?.blocked){
     const c=q.calc;
     const rateLabel=c.perMax?input('prescribed',t('Призначена початкова доза, ','Prescribed initial dose, ')+(c.unit==='mcg'?t('мкг/кг','mcg/kg'):t('мг/кг','mg/kg'))):null;
     const rate=rateLabel?.lastChild;
     const renal=c.renalSchedule?input('crcl',t('CrCl за Кокрофтом–Ґолтом, мл/хв','Cockcroft–Gault CrCl, mL/min')):null;
     const clearance=renal?.lastChild;
     const limit=renal?muted(t('Лише за стабільної функції нирок, без діалізу. Вводьте абсолютний CrCl, не індексовану рШКФ. За CrCl <15 мл/хв ця схема недоступна.',
      'Stable renal function, no dialysis. Use absolute CrCl, not indexed eGFR. This regimen is unavailable at CrCl <15 mL/min.')):null;
     const unit=c.unit==='units'?(id==='calcitonin'?t('ОД USP','USP units'):t('МО','IU')):(uk?{units:'ОД',mg:'мг',mcg:'мкг',mL:'мл'}:{units:'units'})[c.unit]||c.unit;
     const tick=E('input');tick.type='checkbox';
     const confirm=E('span');
     const result=E('output');result.setAttribute('aria-live','polite');
     const kidney=oralVte?paediatricCheck(id,()=>patient,tick,result,()=>{run.disabled=true}):null;
     const run=btn(t('Розрахувати дозу','Calculate dose'),()=>{
      if(kidney&&!kidney.ready())return;
      if(clearance&&active&&!M.matchesCaseRenal(active.renal,clearance.value)){
       result.replaceChildren(warn(t('CrCl не узгоджується з випадком або ця схема недоступна. Звірте аналіз, одиниці й межі до розрахунку.',
        'CrCl does not match this case or this regimen is unavailable. Review the lab result, units and thresholds first.')));
       return;
      }
      const dose=M.dose(c,clearance?{...patient,crcl:clearance.value}:patient,tick.checked&&fits(q,patient),rate?.value);
      if(!dose&&clearance){
       result.replaceChildren(warn(t('Перевірте CrCl у мл/хв. За CrCl <15 мл/хв, діалізу або нестабільної функції нирок узгодьте альтернативу.',
        'Check CrCl in mL/min. At CrCl <15 mL/min, on dialysis or with unstable renal function, agree an alternative.')));
       return;
      }
      if(!dose){
       result.replaceChildren(warn(t('Доза поза межами схеми. Звірте одиниці та дозу на кг.','Dose outside regimen limits. Verify units and dose per kg.')));
       return;
      }
      const total=exposure?.read(q);
      if(exposure&&!total?.ok){
       result.replaceChildren(warn(total?.exceeded?
        t('Уже перевищено межу цієї схеми за 24 год. Не вводьте чергової дози. Негайно оцініть ризик передозування й зверніться до токсиколога.',
         'The 24 h regimen limit has already been exceeded. Withhold further doses. Assess for overdose immediately and seek toxicology advice.'):
        t('Звірте попередні дози. За неповних даних, після 4 введень або при перевищенні добової межі розрахунок недоступний.',
         'Check prior doses. Calculation unavailable for incomplete history, after 4 doses or if the next dose would exceed the daily limit.')));
       return;
      }
      const component=clearance?t(' · кожні ',' · every ')+dose.interval+t(' год · CrCl ',' h · CrCl ')+clearance.value+t(' мл/хв',' mL/min'):c.component?' · '+L(c.component):'';
      const equation=c.bands?f(patient.kg)+t(' кг · за таблицею',' kg · weight band')+(dose.interval?t(' · кожні ',' · every ')+dose.interval+t(' год',' h'):''):
       f(id==='pcc'?Math.min(patient.kg,100):patient.kg)+' × '+f(dose.per)+' '+unit+t('/кг','/kg');
      const volume=c.strength?' · '+f(dose.amount/c.strength)+t(' мл при ',' mL at ')+f(c.strength)+' '+unit+t('/мл','/mL'):'';
      const prefix=c.ceiling?t('Верхня межа · ','Ceiling · '):c.initial?t('Початкова доза · ','Initial dose · '):'';
      const amount=f(dose.amount)+' '+unit;
      result.replaceChildren(E('strong',prefix+amount+' · '+route+volume+component),E('small',L(d.name)),
       E('small',equation+(c.roundToTenth?t(' · округлено до 0,1 мг',' · rounded to 0.1 mg'):'')+(dose.capped?t(' · застосовано максимальну дозу',' · capped at maximum'):'')+
       (!c.bands&&c.cap==null&&!c.totalPer&&!c.ceiling?t(' · окрему верхню межу не задано',' · no separate cap applied'):'') ));
      if(dose.daily)result.append(E('small',t('За 24 год при незмінній схемі · ','In 24 h at this schedule · ')+f(dose.daily)+' '+unit+
       t(' · звичайна емпірична межа ',' · usual empirical limit ')+f(c.usualDayMax)+' '+unit+t('. Корекція за AUC та функцією нирок.','. Adjust by AUC and renal function.')));
      if(dose.maintenance)result.append(E('small',t('Далі інфузія · ','Then infuse · ')+f(dose.maintenance)+t(' мг/год',' mg/h')));
      if(id==='ibuprofen'){
       const max=f(Math.min(patient.kg*30,2400));
       result.append(E('small',t('Межа за 24 год · ','Limit in 24 h · ')+max+' '+unit+
        t('. Врахуйте всі попередні дози й інтервал 6–8 год.','. Include prior doses and check the 6–8 h interval.')));
      }
      if(id==='morphine')result.append(E('small',t(
       'Одна початкова доза або частина дози. Не повторюйте автоматично. Пік дії на ЦНС може настати через 30 хв. Стежте за седацією й вентиляцією.',
       'One initial dose or increment. Do not repeat automatically. Peak CNS effects may take 30 min. Monitor sedation and ventilation.')));
      if(id==='fentanyl')result.append(E('small',t(
       'Розподіліть зазначений загальний об’єм між ніздрями. Об’єм для заповнення розпилювача дитині не вводьте. Не повторюйте за цим розрахунком.',
       'Divide the total volume between nostrils. Do not deliver the priming volume to the child. Never use this result for a repeat dose.')));
      if(id==='desmopressin'){
       const saline=patient.kg<=10?10:50;
       result.append(E('small',t('Розведіть дозу в ','Dilute the dose in ')+saline+
        t(' мл 0,9% NaCl. Інфузія за 15–30 хв. Не повторюйте автоматично.',
         ' mL of 0.9% saline. Infuse over 15–30 min. Do not repeat automatically.')));
      }
      if(id==='dalteparin'){
       result.append(E('small',t('Показано одну початкову дозу з двох за добу. Не застосовуйте для титрування. Кров на анти-Ха візьміть через 4 год після введення, ще до четвертої дози.',
        'One starting dose, given twice daily. Do not use for titration. Sample anti-Xa 4 h after administration, before dose four.')));
       if(patient.months<12)result.append(E('small',t('Лише форма без консервантів. Не використовуйте багатодозовий флакон із бензиловим спиртом.',
        'Use preservative-free FRAGMIN only. Avoid the multidose vial containing benzyl alcohol.')));
      }
      if(total){
       result.append(E('small',t('Сума з цією дозою за 24 год · ','24 h total including this dose · ')+
        f(total.previous)+' + '+f(dose.amount)+' = '+f(total.total)+' '+unit+
        t(' · межа ',' · limit ')+f(total.limit)+' '+unit+
        t(' · введення ',' · dose ')+(total.administrations+1)+t(' із 4.',' of 4.')+
        (total.change?t(' Застосовано нижчу межу для двох шляхів.',' Lower limit for both routes applied.') :'')));
       if(q.route==='IV'){
        if(patient.kg<=10)result.append(E('small',t('Відберіть вказаний об’єм до розведення шприцом на 5 або 10 мл. Не підвішуйте цілий пакет.',
         'Withdraw the stated volume before dilution with a 5 or 10 mL syringe. Never hang the entire bag.')));
        result.append(E('small',t('ALTAN в/в · до 4 доз за 24 год. Звірте інтервал за CrCl.',
         'IV ALTAN · at most 4 doses in 24 h. Check the interval against CrCl.')));
       }
       result.append(E('small',t('Звірте сумарну дозу парацетамолу всіма шляхами за 24 год, включно з комбінованими препаратами.',
        'Check the 24-hour total for all routes and combination products containing paracetamol.')));
      }
      if(id==='apixaban')result.append(E('small',t('Апіксабан, день ','Apixaban, day ')+patient.day+
       (patient.day<=7?t(' · дні 1–7',' · days 1–7'):t(' · від дня 8',' · from day 8'))));
      if(id==='pcc')result.append(E('small',t('МНВ до введення ','Pre-treatment INR ')+f(patient.inr)+
       t(' · МО фактора IX. Маса для розрахунку до 100 кг. Введіть вітамін К одночасно. Повторну дозу не рекомендовано.',' · factor IX IU. Dosing weight capped at 100 kg. Give vitamin K concurrently. Repeat dosing is not recommended.')));
      if(c.infusionPerMinute)result.append(E('small',t('Інфузія · ','Infusion · ')+f(patient.kg*c.infusionPerMinute)+t(' мл/хв. Загальна межа з болюсами · ',' mL/min. Total limit including boluses · ')+f(patient.kg*c.totalPer)+t(' мл',' mL')));
      if(id==='lipid-emulsion'){
       if(c.ceiling)result.append(E('small',t('Це сумарна межа, не болюс. Болюс ≈100 мл за 2–3 хв, далі ≈250 мл за 15–20 хв.','Cumulative ceiling only. Bolus ≈100 mL over 2–3 min, then ≈250 mL over 15–20 min.')));
       result.append(E('small',t('ASRA · Після гемодинамічної стабілізації продовжуйте інфузію >15 хв у межах 12 мл/кг сумарно. Якщо потрібен адреналін при LAST, почніть із <1 мкг/кг.','ASRA · Continue lipid infusion for >15 min after haemodynamic stability within the cumulative limit of 12 mL/kg. If epinephrine is needed for LAST, start with <1 mcg/kg.')));
      }
      result.scrollIntoView({block:'nearest'});
     },'rx-primary');
     for(const field of [rate,clearance])if(field)field.oninput=()=>{tick.checked=false;run.disabled=true;result.replaceChildren()};
     tick.onchange=()=>{closeManual();run.disabled=!tick.checked||tick.disabled;result.replaceChildren()};
     const renalReview=clearance&&active?profile.renalCard():null;
     if(renalReview&&!M.matchesCaseRenal(active.renal)){
      renalReview.append(warn(t('Перевірте дані випадку. Якщо за точности поля CrCl перетинає межу схеми, автоматичний розрахунок недоступний.','Review case suitability. Calculation is unavailable if CrCl crosses a regimen threshold at the available precision.')));
      clearance.disabled=tick.disabled=true;
     }
     const box=add(E('div'),rateLabel,renalReview,renal,limit,kidney?.panel,add(E('label',null,'rx-confirm'),tick,confirm),run,result);
     box.hidden=true;run.disabled=true;
     controls.push({q,box,tick,run,confirm,result,rate,clearance,kidney});panel.append(box);
    }
    if(!review?.blocked&&(id==='ferric-carboxymaltose'||id==='ferric-derisomaltose'))
     panel.append(row(t('Перша інфузія · розрахунок','First infusion calculator'),'t/iv-iron/'+id,t('Від 50 кг · Hb у г/л','From 50 kg · Hb in g/L')));
    if(id==='heparin'&&q.manual&&!review?.blocked){
     const label=input('ufhBolus',t('Призначений болюс НФГ, ОД/кг','Prescribed UFH bolus, units/kg'));
     const rate=label.lastChild;
     const tick=E('input');tick.type='checkbox';
     const confirm=E('span'),result=E('output');
     result.setAttribute('aria-live','polite');
     const run=btn(t('Перевірити болюс','Check bolus'),()=>{
      const amount=M.ufhBolus(patient,rate.value,tick.checked&&fits(q,patient));
      result.replaceChildren(amount===null?warn(t('Поза межами розрахунку. Звірте призначення з дитячим гематологом.',
       'Outside calculator limits. Review the order with paediatric haematology.')):
       E('strong',t('Початковий болюс НФГ · ','Initial UFH bolus · ')+f(amount)+t(' ОД в/в за 10 хв',' units IV over 10 min')));
     },'rx-primary');
     const clear=()=>{run.disabled=!tick.checked;result.replaceChildren()};
     tick.onchange=clear;
     rate.oninput=()=>{tick.checked=false;clear()};
     const box=add(E('div'),label,muted(t('Введіть лише разове призначення в межах 75–100 ОД/кг, до 5000 ОД загалом. Не вводьте швидкість інфузії. За високого ризику кровотечі болюс не рекомендовано.',
      'Enter a single order within 75–100 units/kg, up to 5000 units total. Do not enter an infusion rate. A bolus is not recommended at high bleeding risk.')),
      add(E('label',null,'rx-confirm'),tick,confirm),run,result);
     box.hidden=true;run.disabled=true;
     controls.push({q,box,tick,run,confirm,result,rate});panel.append(box);
    }else if(q.manual&&!review?.blocked){
     const [kind,unit='mg']=q.manual.split('/');
     const label=kind==='daily'?t('Добова доза','Daily dose'):t('Разова доза','Single dose');
     const symbol=unit==='units'?t('ОД','units'):unit==='mcg'?t('мкг','mcg'):t('мг','mg');
     const button=btn(label+' · '+symbol+t('/кг','/kg')+(kind==='daily'?t('/добу','/day'):''),()=>{
      if(openManual?.button===button){closeManual();return}
      clearResults();
      const entry=RxTools(t,unit).find(a=>a[0]===kind);
      const form=tool(entry,{unit,name:L(d.name)+' · '+route,weight:patient?.kg});
      button.after(form);button.setAttribute('aria-expanded','true');
      openManual={button,form};
      button.scrollIntoView({block:'start'});
     },'rx-manual');
     button.setAttribute('aria-expanded','false');
     panel.append(button);
    }
    const evidence=E('div',null,'rx-evidence');
    for(const ix of [q.ref,...(q.support||[])]){
     const [label,url]=d.refs[ix];
     const a=E('a',label,ix===q.ref?'rx-ref':'rx-support');
     a.href=url;a.rel='noopener noreferrer';if(!window.rxNative)a.target='_blank';
     evidence.append(a);
    }
    panel.append(evidence);root.append(panel);
   }
   recheck();repaint();
   const related={lidocaine:'local',enoxaparin:'renal',cefazolin:'redose',clindamycin:'redose',rivaroxaban:'xa',edoxaban:'xa',apixaban:'xa',
    oxycodone:'mme',morphine:'mme',hydromorphone:'mme',dexamethasone:'steroid',methylprednisolone:'steroid',prednisolone:'steroid',hydrocortisone:'steroid'}[id];
   if(previous)root.append(row(t('Повна картка препарату','Full drug monograph'),'d/'+id));
   if(!review?.blocked&&related&&(!previous||['surgical-prophylaxis','vte'].includes(via)))root.append(row(tools.find(x=>x[0]===related)[1],'t/'+related));
   root.append(sources(d.refs,d.review));
   const links=protocols.filter(x=>x.drugs.includes(id)&&x!==previous&&id!=='regular-insulin');
   if(links.length)add(root,h2(protoTab),...links.map(x=>row(L(x.title),'p/'+x.id)));
  }
  function putCase(){
   const heading=root.querySelector('h1');
   (heading.closest('.rx-line')||heading).after(profile.banner());
  }
  if(type==='ortho'){orthopaedics();if(active)putCase();return}
  if(type==='diabetes'){diabetes();if(active)putCase();return}
  const current=type==='d'?drugs.find(d=>d.id===id):type==='p'?protocols.find(p=>p.id===id):type==='t'?tools.find(a=>a[0]===id):null;
  if(current){
   ({d:drug,p:protocol,t:tool})[type](current);
   if(active||type==='d')putCase();
   return;
  }
  add(root,add(E('div',null,'rx-line'),back(null,t('Назад','Back')),h1(title)));
  const tabs=E('div',null,'rx-tabs');
  for(const [key,name] of [['',drugTab],['protocols',protoTab],['tools',toolsTab]]){
   const el=go(name,key);if(type===key)el.setAttribute('aria-current','page');tabs.append(el);
  }
  root.append(tabs,profile.banner());
  const launch=add(E('div',null,'rx-tiles rx-hubs'),
   shortcut('ortho',orthoTitle,null,'bone','rx-tile rx-feature'),
   shortcut('diabetes',dmTitle,null,'foot','rx-tile rx-feature'));
  if(type==='tools'){
   const sets=[
    [t('Клінічна оцінка','Clinical assessment'),[...risks,...dmTools]],
    [t('Доза й введення','Dose and administration'),['single','daily','renal','local','infusion','dilute','iv-iron']],
    [t('Операція та перерахунок доз','Perioperative care and dose conversion'),['redose','xa','mme','steroid']]
   ];
   for(const [label,keys] of sets){
    root.append(h2(label));
    for(const key of keys)root.append(row(tools.find(t=>t[0]===key)[1],'t/'+key));
   }
   return;
  }
  const list=E('div'),protocolList=type==='protocols';
  const query=E('input');query.type='search';query.autocomplete='off';
  query.placeholder=protocolList?t('Знайти протокол','Find a protocol'):t('Назва або показання','Name or indication');
  query.setAttribute('aria-label',query.placeholder);
  const prop=protocolList?'proto':'search';query.value=state[prop]||'';
  const categories={
   ortho:[...pathways.keys()],hand:['scaphoid','distal-radius','bite-hand','flexor-sheath','flexor-tendon'],clot:['hit','tha-vte','tka-vte','fragility-vte','cast-vte','dvt-workup','pe-workup','vte-treatment','vte','reversal'],ward:['preop-iron','iv-iron','postop-hb','incision','cdi-first','cdi-recur','cdi-shock','hip-fracture','delirium','opioid-constipation','ponv','multimodal-analgesia','dmperi'],joint:['hip-reduction','lyme-joint','dair-acute','candida-joint','hip-oa','gonococcal-joint','gout-flare','gout-ult','knee-oa','septic-joint','pji'],
   infection:['incision','mrsa-skin','cdi-first','cdi-recur','cdi-shock','dfi-mrsa','candida-bone','candida-joint','dair-acute','clostridial-muscle','lyme-joint','native-spine','gas-fasciitis','vibrio-wound','gonococcal-joint','pyomyositis','cellulitis-limb','cellulitis-prevention','bite-hand','flexor-sheath','decolonisation','open-fracture','surgical-prophylaxis','osteomyelitis','fri','pji','septic-joint','nsti','dfi','dfo'],
   urgent:['occult-hip','elbow-reduction','achilles','cdi-shock','hit','hip-reduction','clostridial-muscle','crush-k','gas-fasciitis','vibrio-wound','acute-soft-pain','ankle-fracture','distal-radius','compartment','arterial-injury','knee-dislocation','pe-workup','dvt-workup','delirium','flexor-sheath','haemorrhage','crush','nsti','anaphylaxis','last','opioid-overdose','reversal','hypo','dka'],
   surgery:['tha-vte','tka-vte','fragility-vte','incision','preop-iron','postop-hb','dair-acute','hip-reduction','distal-radius','ankle-fracture','scaphoid','decolonisation','ponv','hip-fracture','surgical-prophylaxis','multimodal-analgesia','sedation','vte','reversal','dmperi'],
   bone:['secondary-prevention','spine-fragility','denosumab-exit','paget-bone'],prevention:['tha-vte','tka-vte','fragility-vte','spine-fragility','denosumab-exit','cast-vte','cellulitis-prevention','decolonisation','tetanus','rabies','secondary-prevention','dfprevent','vte'],diabetes:[...cards.keys()]
  };
  const group=input('group','',protocolList?{
   ortho:orthoTitle,hand:t('Кисть','Hand'),clot:t('Тромбоз і ТЕЛА','DVT and PE'),ward:t('Відділення','Ward'),joint:t('Суглоби','Joints'),
   bone:t('Метаболізм кістки','Bone metabolism'),diabetes:dmTitle,urgent:t('Невідкладні стани','Emergencies'),infection:t('Інфекції','Infections'),
   surgery:t('Операційна','Perioperative care'),prevention:t('Профілактика','Prevention')
  }:{ward:t('Кишківник','Bowel care'),diabetes:t('Глікемія й рідини','Glucose and fluids'),'pain':t('Біль','Pain'),antibiotics:t('Протимікробні засоби','Antimicrobials'),hemostasis:t('Гемостаз і тромбоз','Haemostasis and thrombosis'),emergency:t('Анестезія і невідкладна допомога','Anaesthesia and emergencies'),bone:t('Кістка та запалення','Bone and inflammation'),prevention:t('Профілактика','Prevention')}).lastChild;
  const groupKey=protocolList?'clinicalGroup':'group',savedKey=protocolList?'savedProtocols':'saved';
  group.firstChild.textContent=t('Усі групи','All groups');group.value=state[groupKey]||'';
  group.setAttribute('aria-label',t('Група','Group'));
  const fav=btn('★ '+t('Обране','Saved'),()=>{state[savedKey]=!state[savedKey];update()});
  const namesById=new Map(drugs.map(d=>[d.id,d.name]));
  const entries=protocolList?protocols:[...drugs].sort((a,b)=>L(a.name).localeCompare(L(b.name),uk?'uk':'en'));
  function indexed(entry){
   let result=directoryText.get(entry);
   if(!result){
    const fields=protocolList?
     [entry.id,entry.title,entry.scope,entry.keywords||'',entry.drugs,entry.drugs.map(k=>namesById.get(k)||[])]:
     [entry.name,entry.id,entry.use,entry.keywords||'',entry.doses.map(d=>d.for)];
    result={names:[...(entry.title||entry.name),entry.id].map(norm),text:norm(fields.flat(2).join(' '))};
    directoryText.set(entry,result);
   }
   return result;
  }
  function update(){
   const onlySaved=!!state[savedKey];
   fav.setAttribute('aria-pressed',String(onlySaved));
   const search=query.value.trim();
   launch.hidden=!!(onlySaved||group.value||search);
   const token=norm(search),words=token.split(' ').filter(Boolean);
   const exact=[],prefix=[],rest=[];
   // A symbols-only query is not the same as clearing the search box.
   for(const item of search&&!token?[]:entries){
    if(onlySaved&&!pins.has((protocolList?'p/':'d/')+item.id))continue;
    if(group.value&&!(protocolList?categories[group.value].includes(item.id):group.value===item.group))continue;
    if(!token){rest.push(item);continue}
    const {names,text}=indexed(item);
    if(!words.every(w=>text.includes(w)))continue;
    if(names.includes(token))exact.push(item);
    else if(names.some(k=>k.startsWith(token)))prefix.push(item);
    else rest.push(item);
   }
   const found=exact.concat(prefix,rest);
   const total=muted((protocolList?protoTab:drugTab)+' · '+found.length);
   total.setAttribute('role','status');
   const clear=btn(t('Скинути фільтри','Reset filters'),()=>{
    state[prop]=query.value='';state[groupKey]=group.value='';state[savedKey]=false;update();query.focus();
   },'rx-reset');
   const fragment=document.createDocumentFragment();
   fragment.append(add(E('div',null,'rx-line rx-total'),total,launch.hidden&&clear));
   for(const item of found){
    const path=(protocolList?'p/':'d/')+item.id;
    fragment.append(row(L(item.name||item.title),path,protocolList?(cards.get(item.id)||pathways.get(item.id))?.[2]:item.name[uk?1:0],pins.has(path)?'★':'›'));
   }
   if(!found.length)fragment.append(p(t('Немає збігів за цими умовами.','No matches for these filters.')));
   list.replaceChildren(fragment);
  }
  query.oninput=()=>{state[prop]=query.value;update()};
  group.onchange=()=>{state[groupKey]=group.value;update()};
  add(root,query,add(E('div',null,'rx-filter'),group,fav),launch,list);update();
 }
// Paths match the 24 dp Android vector resources.
const vectors={
 back:'M20.5 12H3.5M11 4.5L3.5 12L11 19.5',
 search:'M3 10.5A7.5 7.5 0 1 1 18 10.5A7.5 7.5 0 1 1 3 10.5ZM15.9 15.9L21 21',
 bookmark:'M5 5.5Q5 2.8 7.7 2.8H16.3Q19 2.8 19 5.5V20Q19 21.7 17.6 20.8L12 17.1L6.4 20.8Q5 21.7 5 20Z'
};
function glyph(name){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
 svg.setAttribute('viewBox','0 0 24 24');
 svg.setAttribute('aria-hidden','true');
 svg.classList.add('native-icon');
 path.setAttribute('d',vectors[name]);svg.append(path);return svg;
}
 let disposeHeading=()=>{};
 function navigation(host,lang){
  disposeHeading();
  const root=host.firstElementChild,back=root.querySelector('.rx-back'),title=root.querySelector('h1');
  const line=back.closest('.rx-line'),heading=E('div',null,'rx-heading'),slot=E('div',null,'rx-heading-slot');
  const label=lang==='uk'?'Назад':'Back';
  back.setAttribute('aria-label',label);
  back.replaceChildren(glyph('back'));
  heading.append(back,title);
  const pin=root.querySelector('.rx-pin');
  if(pin){
   const sync=()=>pin.replaceChildren(glyph('bookmark'));
   sync();pin.addEventListener('click',sync);heading.append(pin);
  }
  if(line&&!line.childElementCount)line.remove();
  root.prepend(add(slot,heading));
  for(const a of root.querySelectorAll('.rx-actions a')){
   if(a.hash===back.hash || a.hash===location.hash)a.remove();
  }
  if(!/^#meds\/(d|p|t)\//.test(location.hash))return;
  root.classList.add('rx-detail');
  // Preserve one h1 and the original control nodes. On a centred cutout
  // keep semantic title fragments on either side of the physical camera.
  if(globalThis.rxNative){
   const name=title.textContent;
   const sep=name.includes(' · ')?' · ':' ';
   const index=name.indexOf(sep);
   if(index>0){
    title.replaceChildren(E('span',name.slice(0,index),'rx-lead'),E('span',sep,'rx-sep'),
      E('span',name.slice(index+sep.length),'rx-tail'));
   }else title.replaceChildren(E('span',name,'rx-lead'));
  }
  const webBar=document.querySelector('body > header');
  let frame=0,compact=false,threshold=Infinity,inlineHeight=0;
  function update(){
   frame=0;
   // Only compare offsets when scrolling. Re-measure on changes to
   // the viewport or the title, never on every frame of a fling.
   const next=scrollY>0 && scrollY>=threshold;
   if(next===compact)return;
   compact=next;
   slot.style.height=next?inlineHeight+'px':'';
   heading.classList.toggle('rx-compact',next);
  }
  function measure(){
   if(!slot.isConnected)return;
   const box=slot.getBoundingClientRect();
   const header=webBar?webBar.offsetHeight:parseFloat(document.documentElement.style.getPropertyValue('--header'))||0;
   inlineHeight=box.height;
   // The inline row scrolls under the expanded brand. Its threshold
   // must not bounce when that brand animates out of view.
   threshold=Math.max(1,Math.round(box.top+scrollY+box.height/2-header-24));
   schedule();
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update)}
  const observer=window.ResizeObserver?new ResizeObserver(measure):null;
  observer?.observe(slot);
  if(webBar)observer?.observe(webBar);
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',measure);
  window.addEventListener('rxinsets',measure);
  measure();
  disposeHeading=()=>{
   observer?.disconnect();
   window.removeEventListener('scroll',schedule);
   window.removeEventListener('resize',measure);
   window.removeEventListener('rxinsets',measure);
   cancelAnimationFrame(frame);
   disposeHeading=()=>{};
  };
 }
 return {paint,togglePin,hasPin:key=>pins.has(key),navigation,glyph,leave:inside=>{disposeHeading();if(!inside)activeCase=null}};
})();
