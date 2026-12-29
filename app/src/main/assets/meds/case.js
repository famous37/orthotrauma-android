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
  const check=E('input');check.type='checkbox';check.autocomplete='off';
  const ask=add(E('label',null,'rx-confirm'),check,E('span',t('Звірено дані цього пацієнта. Застосувати їх до карток препаратів.','Patient details verified. Use them in drug cards.')));
  const apply=E('button',active?t('Оновити випадок','Update case'):t('Почати випадок','Start case'),'rx-primary');
  apply.type='submit';
  const update=()=>{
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
   check.disabled=!p;
   apply.disabled=!p||!check.checked;
   return base;
  };
  form.oninput=e=>{
   if(e.target===get('scale'))get('age').value='';
   if(e.target!==check)check.checked=false;
   update();
  };
  form.onsubmit=e=>{
   e.preventDefault();
   const data=update();
   if(!data||!check.checked)return;
   finish(Object.freeze(data));
  };
  add(form,feedback,ask,apply);
  add(root,block(h2(t('Вік і маса','Age and weight')),form),
   muted(t('У картках відбираються схеми за віком і масою. Перед кожним розрахунком окремо звіряйте показання, обмеження та розрахункову масу.','Drug cards filter regimens by age and weight. Verify the indication, restrictions and dosing weight for each calculation.')),
   muted(t('Дані залишаються в пам’яті цього розділу. Завершіть випадок перед зміною пацієнта. Вихід із розділу або перезавантаження очищає дані.','Data stay in memory in this section. End the case before switching patients. Leaving this section or reloading clears the data.')));
  update();
 }
 return {banner,editor,weight,describe};
};
