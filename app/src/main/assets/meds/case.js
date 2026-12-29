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
   return add(badge,E('strong',t('＋ Новий випадок','＋ New case')),E('small',t('Вік і маса для кількох карток','Age and weight across drug cards')));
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
   const valid=p&&evaluation.status!=='invalid';
   check.disabled=!valid;
   apply.disabled=!valid||!check.checked;
   return valid?{...base,renal:Object.freeze(evaluation)}:null;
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
 return {banner,editor,weight,describe,renalCard,renalText};
};
