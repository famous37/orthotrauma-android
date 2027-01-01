'use strict';
// The reader owns all state. No identifiers, serialisation or bridge calls.
globalThis.RxCaseView=({active,save,M,t,L,f,E,add,btn,go,back,h1,h2,block,muted,input,root})=>{
 const kg=t(' кг',' kg');
 const units={days:t('дн.','days'),months:t('міс.','mo'),years:t('р.','yr')};
 const describe=c=>[c.age+' '+units[c.scale],f(M.num(c.kg))+kg].join(' · ');
 const title=t('Поточний випадок','Current case');
 function banner(){
  const badge=go(null,'case','rx-case-link');
  if(!active){
   badge.classList.add('rx-case-new');
   return add(badge,E('strong',t('＋ Новий випадок','＋ New case')),E('small',t('Вік, маса, алергії, ліки','Age, weight, allergies, medicines')));
  }
  return add(badge,add(E('span'),E('small',title),E('strong',describe(active))),
    E('span',t('Керувати','Manage'),'rx-case-action'));
 }
 function weight(form){
  if(!active)return;
  const field=form.elements.namedItem('kg');
  const use=btn(t('Взяти масу з випадку · ','Use case weight · ')+f(M.num(active.kg))+kg,()=>{
   field.value=active.kg;
   field.dispatchEvent(new Event('input',{bubbles:true}));
   field.focus();
  },'rx-case-weight');
  field.closest('label').after(use);
 }
 const renalLabel=t('Функція нирок','Kidney function');
 const renalText=r=>{
  if(r.status==='unknown')return t('Функцію нирок не вказано','Kidney function not recorded');
  if(r.status==='paediatric')return t('До 18 років потрібна окрема педіятрична оцінка','Under 18 · separate paediatric assessment required');
  if(r.status==='dialysis')return t('Діаліз · звірте метод і час процедури','Dialysis · review modality and timing');
  if(r.status==='unstable')return t('Нестабільна функція нирок · CrCl не обчислюється','Unstable renal function · no CrCl estimate');
  if(r.status==='outside')return t('Метод непридатний або поза межами форми','Method unsuitable or outside tool limits');
  if(r.status==='invalid')return t('Заповніть усі поля й перевірте одиниці.','Complete all fields and verify units.');
  const n=r.clearance,rounded=Number(n.toFixed(2));
  const op=Number.isInteger(rounded)&&n!==rounded?(n<rounded?' < ':' > '):' ≈ ';
  return 'CrCl'+op+f(rounded)+t(' мл/хв',' mL/min');
 };
 function renalCard(){
  if(!active)return null;
  const r=active.renal;
  const card=add(E('div',null,'rx-case-organ'),go(renalText(r),'case','rx-case-renal-link'));
  if(r.status==='estimated'){
   card.append(E('small',t('Кокрофт–Ґолт · ','Cockcroft–Gault · ')+
    (r.sex==='f'?t('жінка','female'):t('чоловік','male'))+' · '+f(M.num(r.cr))+' '+
    (r.unit==='mg'?t('мг/дл','mg/dL'):t('мкмоль/л','µmol/L'))+
    t('. Дози автоматично не коригуються. Звірте метод з інструкцією.','. No automatic dose adjustment. Check the method against the label.')));
  }
  return card;
 }
 function kidney(form,get){
  const panel=E('details',null,'rx-case-section');
  const summary=E('summary',renalLabel);
  const status=input('renalState',t('Стан','Status'),{
   unknown:t('Невідомо','Unknown'),stable:t('Стабільна, без діалізу','Stable, no dialysis'),
   unstable:t('Нестабільна або ГУН','Unstable or AKI'),dialysis:t('Діаліз','Dialysis'),outside:t('Метод непридатний','Method unsuitable')});
  const lab=add(E('div',null,'rx-fields'),input('sex',t('Стать для формули','Sex for equation'),{f:t('Жіноча','Female'),m:t('Чоловіча','Male')}),
    input('unit',t('Одиниці креатиніну','Creatinine units'),{mg:t('мг/дл','mg/dL'),umol:t('мкмоль/л','µmol/L')}),
    input('cr',t('Креатинін сироватки','Serum creatinine')));
  const appropriate=E('input');appropriate.type='checkbox';appropriate.name='suitable';
  const suitability=add(E('label',null,'rx-confirm'),appropriate,E('span',t(
   'Креатинін стабільний. Маса з цього випадку й метод придатні. За крайніх значень маси, втрати м’язів або ампутації потрібна окрема оцінка.',
   'Creatinine is stable. Case weight and method are appropriate. Review extremes of weight, muscle loss or amputation separately.')));
  const info=muted(t('Лише для дорослих, якщо інструкція вимагає CrCl за Кокрофтом–Ґолтом. Звірте свіжість аналізу. Не підставляйте індексовану рШКФ.',
   'Adults only, when the label specifies Cockcroft–Gault CrCl. Check how recent the sample is. Do not substitute indexed eGFR.'));
  const result=E('div',null,'rx-case-review');
  result.setAttribute('role','status');
  const links=E('div',null,'rx-case-refs');
  for(const [name,href] of [['NHS SPS','https://sps.nhs.uk/articles/calculating-kidney-function/'],
   ['NKF','https://www.kidney.org/professionals/kdoqi/cockcroft-gault-equation-estimating-creatinine-clearance']]){
   const a=E('a',name);a.href=href;a.rel='noopener noreferrer';if(!window.rxNative)a.target='_blank';links.append(a);
  }
  add(panel,summary,status,info,lab,suitability,result,links);
  form.append(panel);
  const state=get('renalState');
  const clear=()=>{
   for(const key of ['sex','unit','cr'])get(key).value='';
   appropriate.checked=false;
  };
  if(active?.renal){
   const r=active.renal;
   state.value=r.status==='estimated'?'stable':r.status;
   if(r.status==='estimated'){
    for(const key of ['sex','unit','cr'])get(key).value=r[key];
    appropriate.checked=true;
   }
  }
  return (p,changed)=>{
   if(['scale','age','kg','renalState'].includes(changed)){
    if(changed!=='renalState')state.value='';
    clear();
   }
   if(changed==='unit')get('cr').value='';
   if(['unit','cr','sex'].includes(changed))appropriate.checked=false;
   const adult=p&&p.months>=216;
   const stable=adult&&state.value==='stable';
   const fields={status:state.value,sex:get('sex').value,unit:get('unit').value,cr:get('cr').value.trim()};
   let r=M.caseRenal(p,fields);
   const show=stable&&r.status!=='outside';
   if(show&&r.status==='estimated'){
    if(!appropriate.checked)r={status:'invalid',field:'suitable'};
    else r={...fields,...r};
   }
   const error=r.status==='invalid'&&!!p;
   panel.hidden=!p;
   status.hidden=info.hidden=links.hidden=!adult;
   lab.hidden=suitability.hidden=!show;
   const unit=get('unit');
   get('cr').closest('label').firstChild.textContent=t('Креатинін','Creatinine')+
    (unit.value?', '+unit.selectedOptions[0].textContent:'');
   const text=r.field==='suitable'?t('Підтвердьте придатність методу.','Confirm suitability first.'):
    r.field==='cr'&&get('cr').value?t('Звірте діапазон і одиниці · ','Check range and units · ')+
    (unit.value==='mg'?t('0,1–35 мг/дл','0.1–35 mg/dL'):t('8,84–3000 мкмоль/л','8.84–3000 µmol/L')):renalText(r);
   result.textContent=text;
   result.classList.toggle('rx-case-invalid',error);
   summary.textContent=renalLabel+' · '+(error?t('не завершено','incomplete'):r.status==='unknown'?t('необов’язково','optional'):text);
   if(!adult)panel.open=false;
   if(error&&changed)panel.open=true;
   return r;
  };
 }
 const drugs=medCatalog.drugs;
 const names=new Map(drugs.map(d=>[d.id,L(d.name)]));
 const heading={renal:renalLabel,indication:t('Показання','Indication'),allergy:t('Алергія','Allergy'),duplicate:t('Повторний запис','Duplicate entry'),overlap:t('Дублювання дії','Overlapping therapy'),interaction:t('Взаємодія','Interaction')};
 const allergyTitle=t('Алергії на ліки','Drug allergies');
 const therapyTitle=t('Поточні препарати','Current medicines');
 function warning(item){
  const involved=[...new Set([...item.ids,item.allergyId].filter(Boolean))];
  const box=E('article',null,'rx-case-alert');
  box.dataset.issue=item.code;
  add(box,E('strong',heading[item.kind]+' · '+involved.map(id=>names.get(id)).join(' + ')),
   E('p',L(item.text)));
  const refs=add(E('details'),E('summary',t('Джерела','Sources')));
  for(const [label,url] of item.refs){
   const a=E('a',label);a.href=url;a.rel='noopener noreferrer';if(!window.rxNative)a.target='_blank';
   refs.append(a);
  }
  return add(box,refs);
 }
 const limitations=()=>add(E('details',null,'rx-case-limits'),
  E('summary',t('Що охоплює перевірка','What is checked')),muted(L(RxReview.scope)));
 const absent=t('Немає відомих алергій','No known drug allergies');
 const noDrugs=t('Не приймає ліків','No current medicines');
 const unknown=t('Невідомо','Unknown');
 const listed=t('Вибрати з каталогу','Select from catalogue');
 const partial=t('Є ліки поза каталогом','Includes other medicines');
 function statusLabel(group,isAllergy){
  if(group.status==='none')return isAllergy?absent:noDrugs;
  if(group.status==='unknown')return unknown;
  return String(group.ids.length)+(group.status==='partial'?' · '+partial:'');
 }
 // Neither a card nor a standalone tool can account for previous exposure
 // to a shared ingredient or for the combined toxicity of local anaesthetics.
 const blocksDose=w=>w.kind==='allergy'||w.kind==='duplicate'||
  w.code==='amoxicillin-component'||w.code==='local-anaesthetics'||w.code==='pcc-indication';
 // Adult absolute CrCl from the case only. Do not impute a value in children.
 function renalAlert(id,r){
  const c=r?.clearance;
  const unknown=['unstable','dialysis','outside','invalid'].includes(r?.status)||
   (r?.status==='estimated'&&(!Number.isFinite(c)||c<0));
  if(!unknown&&r?.status!=='estimated')return null;
  if(id==='cefazolin'){
   if(unknown)return [
    'Звірте наступні дози окремо за функцією нирок і методом діялізу. Стандартний час повторної профілактики може не підходити.',
    'Verify subsequent doses separately by kidney function and dialysis modality. Routine prophylactic redosing times may not apply.'];
   if(c<=30)return [
    'CrCl ≤30 мл/хв. Не застосовуйте стандартну схему лікування ускладненої інфекції кожні 8 год. За CrCl >29 і ≤30 мл/хв уточніть межу з фармацевтом. Для профілактики окремо звірте час повторного введення.',
    'CrCl ≤30 mL/min. Do not use the standard every 8 h schedule for complicated infection. At CrCl >29 and ≤30 mL/min clarify the boundary with pharmacy. Check prophylactic redosing separately.'];
  }
  if(id==='duloxetine')return [
   'Для дулоксетину звірте ШКФ окремо. CrCl за Кокрофтом–Ґолтом не підставляйте замість ШКФ. При ШКФ <30 мл/хв уникайте застосування.',
   'Assess GFR separately for duloxetine. Do not substitute Cockcroft–Gault CrCl for GFR. Avoid use at GFR <30 mL/min.'];
  if(id==='gabapentin'||id==='pregabalin'){
   if(r.status==='dialysis')return [
    'Для діялізу потрібна окрема схема. Звірте метод і час процедури. При гемодіялізі перевірте також додаткову дозу після сеансу.',
    'Dialysis requires a separate schedule. Check modality and timing. For haemodialysis also verify the post-session supplemental dose.'];
   if(unknown)return [
    'Стандартна схема потребує надійної оцінки функції нирок. Уточніть дозу й інтервал до призначення.',
    'Standard dosing requires a reliable kidney assessment. Review dose and interval before prescribing.'];
   if(c<60&&id==='gabapentin')return [
    'CrCl <60 мл/хв. Звірте дозу габапентину та інтервал за нирковою таблицею. Стандартна титрація цієї картки не підходить.',
    'CrCl <60 mL/min. Check gabapentin dose and interval in the renal table. The standard titration on this card does not apply.'];
   if(c<30)return [
    'CrCl <30 мл/хв. Жодна з наведених схем прегабаліну не підходить. Потрібна окрема корекція за показанням і нирковою таблицею.',
    'CrCl <30 mL/min. None of the displayed pregabalin schedules apply. Adjust separately by indication and the renal table.'];
   if(c<60)return [
    'CrCl від 30 до <60 мл/хв. Знижена схема прегабаліну в цій картці лише для діабетичної полінейропатії. Для інших показань звірте ниркову таблицю.',
    'CrCl 30 to <60 mL/min. The reduced pregabalin regimen here is for diabetic polyneuropathy only. Check the renal table for other indications.'];
  }
  const nsaids=['naproxen','etoricoxib','dexketoprofen','ketorolac'];
  if(unknown&&nsaids.includes(id))return [
   'Немає придатної оцінки CrCl. Перед застосуванням НПЗП окремо оцініть ниркову функцію й стан гідратації. Не використовуйте стандартну схему без звірки.',
   'No suitable CrCl estimate. Assess kidney function and hydration before NSAID use. Do not use the standard regimen without review.'];
  if(unknown)return null;
  if(id==='etoricoxib'&&c<30)return [
   'Еторикоксиб протипоказаний за CrCl <30 мл/хв. Звірте інший варіянт знеболення.',
   'Etoricoxib is contraindicated at CrCl <30 mL/min. Review alternative analgesia.'];
  if(id==='naproxen'&&c<30)return [
   'За CrCl <30 мл/хв застосування напроксену не рекомендовано.',
   'Naproxen is not recommended at CrCl <30 mL/min.'];
  if(id==='ketorolac'&&c<30)return [
   'За CrCl <30 мл/хв потрібна негайна звірка. При тяжкому порушенні функції нирок кеторолак протипоказаний. Знижена доза не усуває протипоказання.',
   'CrCl <30 mL/min requires immediate review. Ketorolac is contraindicated in advanced renal impairment, even at a reduced dose.'];
  if(id==='dexketoprofen'){
   if(c<=59)return ['Декскетопрофен протипоказаний за CrCl ≤59 мл/хв.','Dexketoprofen is contraindicated at CrCl ≤59 mL/min.'];
   if(c<60)return [
    'CrCl між 59 і 60 мл/хв. Не округлюйте до наступної категорії. Звірте тактику з фармацевтом.',
    'CrCl between 59 and 60 mL/min. Do not round up to the next band. Review with a pharmacist.'];
   if(c<=89)return ['За CrCl 60–89 мл/хв початкова межа декскетопрофену — 50 мг/добу.',
    'At CrCl 60–89 mL/min the initial dexketoprofen limit is 50 mg/day.'];
   if(c<90)return ['CrCl між 89 і 90 мл/хв. Не округлюйте вгору. Звірте початкову дозу.',
    'CrCl between 89 and 90 mL/min. Do not round up. Confirm the starting dose.'];
  }
  return null;
 }
 // A drug card previews this medicine against the recorded list. Viewing
 // an existing entry must never add a second copy or mutate the case.
 function review(id){
  if(!active)return null;
  const {medicines,allergies}=active;
  const already=medicines.ids.includes(id);
  const ids=already?medicines.ids:[...medicines.ids,id];
  const issues=RxReview.check(ids,allergies.ids).filter(w=>w.ids.includes(id));
  const renalNotice=renalAlert(id,active.renal);
  if(renalNotice){
   const sources=drugs.find(d=>d.id===id).refs;
   issues.push({kind:'renal',code:id+'-renal',ids:[id],
   refs:id==='cefazolin'?[sources[11],sources[0]]:[sources[0]],text:renalNotice});
  }
  if(id==='fondaparinux'&&active.renal?.status==='estimated'&&active.renal.clearance<30){
   issues.push({kind:'indication',code:'fondaparinux-clearance',ids:[id],refs:[drugs.find(d=>d.id===id).refs[0]],
    text:['За розрахованого у випадку CrCl <30 мл/хв ARIXTRA протипоказана для профілактики й лікування ВТЕ. Звірте альтернативу.',
     'Case CrCl is <30 mL/min. ARIXTRA is contraindicated for VTE prevention and treatment. Review alternatives.']});
  }
  if(id==='pcc'){
   // This INR table is only for warfarin reversal.
   const other=medicines.ids.filter(x=>['apixaban','dabigatran','rivaroxaban','edoxaban','argatroban','bivalirudin'].includes(x));
   const mismatch=medicines.status==='none'||(medicines.status==='listed'&&!medicines.ids.includes('warfarin'));
   if(already||other.length||mismatch)issues.push({
    kind:'indication',code:'pcc-indication',ids:[id,...new Set(other)],refs:drugs.find(d=>d.id===id).refs,
    text:already?['КПК уже в переліку. Перевірте попереднє введення. Повторну дозу KCENTRA не рекомендовано.',
     'PCC is already listed. Check prior administration. Repeat KCENTRA dosing is not recommended.']:
     ['Таблиця за МНВ стосується реверсії варфарину. Перелік ліків не підтверджує ізольованої дії варфарину. Негайно уточніть препарат, час введення й тактику з гематологом.',
      'This INR table is for warfarin reversal. The medication list does not establish isolated warfarin exposure. Urgently clarify the agent, timing and management with haematology.']
   });
  }
  // This calculator uses standard monitored increments only, never renal titration.
  if(id==='morphine'){
   const r=active.renal;
   const low=r?.status==='estimated'&&(!Number.isFinite(r.clearance)||r.clearance<30);
   if(low||['unstable','outside','dialysis','invalid'].includes(r?.status))issues.push({
    kind:'renal',code:'morphine-renal',ids:[id],refs:[drugs.find(d=>d.id===id).refs[2]],
    text:['За CrCl <30 мл/хв, діялізу чи непридатної оцінки стандартний розрахунок вимкнено. Метаболіти морфіну можуть накопичуватися. Потрібен індивідуальний добір препарату й дози з наглядом за диханням.',
     'Standard calculation disabled for CrCl <30 mL/min, dialysis or an unsuitable estimate. Morphine metabolites can accumulate. Individualise analgesia and dosing with respiratory monitoring.']
   });
  }
  // The case records drug IDs only. Route and timing cannot be inferred.
  if(id==='desmopressin'){
   const r=active.renal;
   const low=r?.status==='estimated'&&Number.isFinite(r.clearance)&&r.clearance<50;
   const uncertain=r&&(['unstable','dialysis','outside','invalid'].includes(r.status)||
    (r.status==='estimated'&&!Number.isFinite(r.clearance)));
   if(low||uncertain)issues.push({
    kind:'renal',code:'desmopressin-renal',ids:[id],refs:[drugs.find(d=>d.id===id).refs[0]],
    text:low?['В/в десмопресин протипоказаний при CrCl <50 мл/хв. Звірте дані випадку.',
     'IV desmopressin is contraindicated at CrCl <50 mL/min. Review case data.']:
     ['Немає надійної оцінки функції нирок для цієї схеми. Перед рішенням про введення потрібна окрема оцінка. При CrCl <50 мл/хв препарат протипоказаний.',
      'Renal function cannot be assessed reliably here. Assess separately before treatment. Contraindicated at CrCl <50 mL/min.']
   });
  }
  // Retain the alert for all ages. Only suppress a calculation which applies
  // to this patient's age and weight. Adult NSAID regimens are text-only.
  const nsaidConflict=issues.some(w=>w.code==='multiple-nsaids'||w.code==='ketorolac-nsaid')&&
   drugs.find(d=>d.id===id).doses.some(q=>q.calc&&M.eligible(q.calc,M.patient(active.kg,active.age,active.scale)));
  const blocked=issues.some(blocksDose)||nsaidConflict||
   (id==='morphine'&&issues.some(w=>w.code==='morphine-renal'||w.code==='morphine-linezolid'))||
   (id==='desmopressin'&&
   issues.some(w=>w.code==='desmopressin-renal'||w.code==='desmopressin-steroid'));
  const body=E('section',null,'rx-panel rx-case-findings');
  body.tabIndex=-1;
  add(body,h2(t('Звірка з випадком','Case review')),
   E('small',allergyTitle+' · '+statusLabel(allergies,true)),
   E('small',therapyTitle+' · '+statusLabel(medicines,false)));
  if(already)body.append(E('strong',t('Препарат уже є у списку. Звірте останнє введення.','Already listed. Check the last administration.')));
  for(const issue of issues)body.append(warning(issue));
  if(blocked)body.append(E('strong',t('Розрахунок дози в цій картці заблоковано. Звірте записи й клінічні обставини.','Dose calculation in this card is blocked. Review the entries and clinical circumstances.')));
  if(!issues.length)body.append(muted(t('Перевірка обмежена. Звірте алергії та всі ліки окремо.','Limited checks. Verify allergies and the complete medication list separately.')));
  body.append(limitations());
  const shortcut=btn(blocked?t('Розрахунок заблоковано · переглянути','Calculation blocked · review'):
   t('Застереження · ','Review alerts · ')+issues.length,()=>{
    body.focus({preventScroll:true});body.scrollIntoView({block:'start'});
   },'rx-case-end');
  return {body,blocked,renalNotice,shortcut:issues.length?shortcut:null};
 }
 function reconciliation(form,changed){
  const display=E('div',null,'rx-case-matches');
  const total=E('div',null,'rx-case-total');
  total.setAttribute('role','status');
  const norm=s=>s.toLowerCase().normalize('NFKC').replace(/ґ/g,'г').replace(/[’'ʼ‘`-]+/g,' ').trim();
  const index=drugs.map(d=>[d.id,norm([...d.name,d.id].join(' '))]).sort(([a],[b])=>names.get(a).localeCompare(names.get(b)));
  function list(key,isAllergy){
   const title=isAllergy?allergyTitle:therapyTitle;
   const summary=E('summary',title);
   const panel=add(E('details',null,'rx-case-section rx-case-'+key),summary);
   const status=input(key,t('Відомості','History'),{unknown,none:isAllergy?absent:noDrugs,listed,partial});
   const select=status.lastChild;
   const ids=active?[...active[key].ids]:[];
   select.value=active?active[key].status:'unknown';
   const search=E('input');
   search.type='search';search.autocomplete='off';search.spellcheck=false;
   search.placeholder=t('Пошук · UA / EN','Search · UA / EN');
   search.setAttribute('aria-label',search.placeholder);
   search.addEventListener('keydown',event=>{if(event.key==='Enter')event.preventDefault()});
   const pick=E('select');pick.setAttribute('aria-label',t('Препарат','Medicine'));
   const addDrug=btn(t('Додати','Add'),()=>{
    if(!pick.value)return;
    ids.push(pick.value);
    search.value='';render();changed();
    search.focus();
   },'rx-case-add');
   const buttons=E('div',null,'rx-case-list');
   const hint=E('small');hint.setAttribute('role','status');
   const controls=add(E('div',null,'rx-case-controls'),buttons,search,pick,addDrug,hint);
   add(panel,status,controls);
   form.append(panel);
   const filter=()=>{
    const query=norm(search.value).split(/\s+/);
    const matches=index.filter(([id,text])=>(!isAllergy||!ids.includes(id))&&query.every(word=>text.includes(word)));
    const empty=t('Немає збігів','No matches');
    pick.replaceChildren(new Option(matches.length?t('Оберіть препарат','Choose medicine'):empty,''));
    for(const [id] of matches)pick.append(new Option(names.get(id),id));
    if(matches.length===1)pick.value=matches[0][0];
    addDrug.disabled=!pick.value;
   };
   const render=()=>{
    buttons.replaceChildren();
    ids.forEach((id,i)=>{
     const remove=btn('×',()=>{
      ids.splice(i,1);render();changed();
      (buttons.children[i]?.lastChild||search).focus();
     });
     remove.setAttribute('aria-label',t('Вилучити ','Remove ')+names.get(id));
     buttons.append(add(E('div',null,'rx-line'),E('span',names.get(id)),remove));
    });
    for(const option of select.options)option.disabled=ids.length>0&&!['listed','partial'].includes(option.value);
    filter();
   };
   search.oninput=filter;
   pick.oninput=()=>{addDrug.disabled=!pick.value};
   select.oninput=()=>{search.value='';filter()};
   render();
   return ()=>{
    const value=select.value||'unknown';
    controls.hidden=!['listed','partial'].includes(value);
    const pending=!controls.hidden&&(!!search.value.trim()||!!pick.value);
    const missing=value==='listed'&&!ids.length;
    hint.textContent=pending?(pick.value?names.get(pick.value)+' · ':'')+t('Додайте препарат або очистіть вибір.','Add the medicine or clear your selection.'):
     missing?t('Додайте принаймні один препарат.','Add at least one medicine.'):
     ids.length?t('Щоб змінити статус на «немає» або «невідомо», спершу вилучіть записи.','Remove entries before choosing none or unknown.'):
     t('Ліки поза каталогом звірте вручну.','Check unlisted medicines manually.');
    const group=Object.freeze({status:value,ids:Object.freeze([...ids])});
    summary.textContent=title+' · '+(pending||missing?t('не завершено','incomplete'):statusLabel(group,isAllergy));
    return pending||missing?null:group;
   };
  }
  const allergy=list('allergies',true),therapy=list('medicines',false);
  add(form,total,display);
  let previous='';
  return ()=>{
   const allergies=allergy(),medicines=therapy();
   if(!allergies||!medicines){
    total.textContent=t('Завершіть вибір препаратів.','Complete the medication selection.');
    previous='';display.replaceChildren();
    return null;
   }
   const signature=JSON.stringify([allergies,medicines]);
   if(signature!==previous){
    previous=signature;
    const issues=RxReview.check(medicines.ids,allergies.ids);
    total.textContent=issues.length?t('Потребують перевірки · ','Review required · ')+issues.length:
     t('Перевірка охоплює лише вибрані поєднання.','Only selected combinations are checked.');
    display.replaceChildren(...issues.map(warning),limitations());
   }
   return {allergies,medicines};
  };
 }
 function guard(key,v,r){
  if(!active||r.excess)return '';
  const adult=active.scale==='years'&&Number(active.age)>=18;
  if(!adult&&['renal','local','iv-iron'].includes(key))return t('Ця форма призначена для дорослих. Перевірте вік у випадку.',
   'This form is for adults. Review the age in this case.');
  if(adult&&key==='daily')return t('Ця форма призначена для дітей. Перевірте вік у випадку.',
   'This form is for children. Review the age in this case.');
  if(['renal','local','iv-iron'].includes(key)&&M.num(v.kg)!==M.num(active.kg))return t(
   'Введена маса відрізняється від випадку. Звірте дані перед розрахунком.','Weight differs from the case. Verify the entries before calculation.');
  const drug=key==='local'?'lidocaine':key==='renal'?'enoxaparin':key==='iv-iron'?
   (v.product==='fc'?'ferric-carboxymaltose':'ferric-derisomaltose'):null;
  if(!drug)return '';
  const {medicines,allergies,renal}=active;
  const ids=medicines.ids.includes(drug)?medicines.ids:[...medicines.ids,drug];
  const issue=RxReview.check(ids,allergies.ids).find(w=>w.ids.includes(drug)&&blocksDose(w));
  if(issue)return L(issue.text);
  if(key==='renal'&&(renal.status!=='estimated'||M.num(v.age)!==M.num(active.age)||
     v.sex!==renal.sex||r.clearance!==renal.clearance))return t(
    'Потрібна відповідність підтвердженій оцінці CrCl у випадку. Звірте стан нирок, вік, стать, креатинін і одиниці.',
    'This tool requires a matching case CrCl. Verify renal status, age, sex, creatinine and units.');
  if(key==='iv-iron'&&renal.status==='dialysis')return t('Ця форма не застосовується під час діялізу.','This tool does not cover dialysis.');
  return '';
 }
 function editor(){
  const cancel=back('',t('Медикаменти','Medications'));
  const finish=data=>{
   if(!root.isConnected)return;
   save(data);
   cancel.click();
  };
  add(root,cancel,h1(active?title:t('Новий випадок','New case')));
  if(active){
   const end=btn(t('Завершити','End case'),()=>{
    question.hidden=false;
    confirmEnd.focus();
   },'rx-case-end');
   const confirmEnd=btn(t('Очистити дані','Clear case'),()=>finish(null),'rx-case-end');
   const stay=btn(t('Залишити','Keep case'),()=>{question.hidden=true;end.focus()});
   const question=add(E('div',null,'rx-case-question'),
    E('p',t('Очистити всі дані випадку й повернутися до довідника?','Clear all case data and return to reference mode?')),
    add(E('div',null,'rx-line'),stay,confirmEnd));
   question.hidden=true;
   root.append(block(add(E('div',null,'rx-line'),E('strong',describe(active)),end),question));
  }
  const form=E('form',null,'rx-case-editor');
  form.autocomplete='off';
  const details=add(E('div',null,'rx-fields'),
   input('scale',t('Вік у','Age in'),{days:t('днях · 0–27','days · 0–27'),months:t('місяцях · 1–215','months · 1–215'),years:t('роках · від 2','years · from 2')}),
   input('age',t('Повний вік','Completed age')),input('kg',t('Маса, кг','Weight, kg')));
  form.append(details);
  const get=k=>form.elements.namedItem(k);
  if(active)for(const key of ['scale','age','kg'])get(key).value=active[key];
  const feedback=E('div',null,'rx-case-review');
  feedback.setAttribute('role','status');
  form.append(feedback);
  const renal=kidney(form,get);
  const check=E('input');check.type='checkbox';check.autocomplete='off';
  const readLists=reconciliation(form,()=>{check.checked=false;update()});
  const ask=add(E('label',null,'rx-confirm'),check,E('span',t('Звірено дані цього пацієнта. Застосувати їх до карток препаратів.','Patient details verified. Use them in drug cards.')));
  const apply=E('button',active?t('Оновити випадок','Update case'):t('Почати випадок','Start case'),'rx-primary');
  apply.type='submit';
  const update=changed=>{
   const scale=get('scale').value,age=get('age').value.trim(),mass=get('kg').value.trim();
   const p=M.patient(mass,age,scale);
   const base=p?{scale,age:String(Number(age)),kg:String(p.kg)}:null;
   const gap=scale==='days'&&M.num(age,28,31,0)!=null;
   const incomplete=!scale||!age||!mass;
   feedback.textContent=p?describe(base):gap?
    t('Від 28 діб до першого повного місяця вік не округлюйте. Потрібна окрема перевірка схеми.','Do not round 28 days up to a completed month. Review the regimen separately.'):
    incomplete?t('До двох років оберіть дні або повні місяці.','Under two years, use days or completed months.'):
    t('Звірте вік, одиниці та масу. Потрібні повний вік і маса в кг до трьох десяткових знаків.','Check age, units and weight. Enter whole age units and kg with up to three decimal places.');
   feedback.classList.toggle('rx-case-invalid',!p&&(!incomplete||gap));
   const evaluation=renal(p,changed);
   const record=readLists();
   const valid=p&&evaluation.status!=='invalid'&&record;
   check.disabled=!valid;
   apply.disabled=!valid||!check.checked;
   return valid?{...base,...record,renal:Object.freeze(evaluation)}:null;
  };
  form.oninput=e=>{
   if(e.target===get('scale'))get('age').value='';
   if(e.target!==check)check.checked=false;
   update(e.target.name);
  };
  form.onsubmit=e=>{
   e.preventDefault();
   const data=update();
   if(!data||!check.checked)return;
   finish(Object.freeze(data));
  };
  add(form,ask,apply);
  add(root,block(h2(t('Вік і маса','Age and weight')),form),
   muted(t('У картках відбираються схеми за віком і масою. Перед кожним розрахунком окремо звіряйте показання, обмеження та розрахункову масу.','Drug cards filter regimens by age and weight. Verify the indication, restrictions and dosing weight for each calculation.')),
   muted(t('Дані залишаються в пам’яті цього розділу. Завершіть випадок перед зміною пацієнта. Вихід із розділу або перезавантаження очищає дані.','Data stay in memory in this section. End the case before switching patients. Leaving this section or reloading clears the data.')));
  update();
 }
 return {banner,editor,weight,describe,renalCard,review,guard};
};
