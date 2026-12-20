'use strict';
globalThis.MedicationReader=(()=>{
 const M=globalThis.RxMath;
 const state={search:'',group:'',saved:false};
 const E=(type,text,cls)=>{const node=document.createElement(type);if(cls)node.className=cls;if(text!=null)node.textContent=text;return node};
 const add=(node,...children)=>{node.append(...children.filter(Boolean));return node};
 const btn=(text,fn,cls)=>{const b=E('button',text,cls);b.type='button';b.onclick=fn;return b};
 const go=(label,path,cls)=>{const a=E('a',label,cls);a.href='#meds'+(path?'/'+path:'');return a};
 const norm=s=>s.toLowerCase().replaceAll('ґ','г').replace(/[’'ʼ-]/g,'');
 const match=(query,...texts)=>norm(query).trim().split(/\s+/).every(w=>norm(texts.flat(2).join(' ')).includes(w));
 const aliases={paracetamol:'acetaminophen ацетамінофен panadol панадол',ibuprofen:'nurofen нурофен',adrenaline:'epinephrine епінефрин',noradrenaline:'norepinephrine норепінефрин',enoxaparin:'lovenox clexane клексан',rivaroxaban:'xarelto ксарелто',apixaban:'eliquis еліквіс',aspirin:'acetylsalicylic acid ацетилсаліцилова кислота',metamizole:'dipyrone анальгін',lidocaine:'lignocaine xylocaine',pcc:'4f pcc кпк', 'tranexamic-acid':'txa транексам', 'vitamin-k':'phytonadione фітоменадіон', 'tetanus-immunoglobulin':'TIG', 'rabies-immunoglobulin':'HRIG'};
 function saved(){
  try{const data=JSON.parse(localStorage.getItem('ortho.medPins'));return new Set(Array.isArray(data)?data:[])}catch{return new Set()}
 }
 let pins=saved();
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
  function sources(items){
   const d=add(E('details',null,'rx-panel'),E('summary',t('Першоджерела','References')));
   for(const [i,[label,link]] of items.entries()){
    const a=E('a',(i+1)+'. '+label);a.href=link;a.rel='noopener noreferrer';if(!window.rxNative)a.target='_blank';d.append(a)
   }
   return d
  }
  function input(key,label,options){
   const select=options&&options!=='time',field=E(select?'select':'input');
   field.name=key;
   if(select){
    field.append(new Option(t('Оберіть','Select'),''));
    Object.entries(options).forEach(([value,name])=>field.append(new Option(name,value)));
   }else{
    field.type=options==='time'?'time':'text';
    if(!options)field.inputMode='decimal';
    field.autocomplete='off';field.spellcheck=false;field.maxLength=15;
   }
   return add(E('label',label),field);
  }
  function pin(key,name){
   const b=btn('',()=>{
    pins.has(key)?pins.delete(key):pins.add(key);
    try{localStorage.setItem('ortho.medPins',JSON.stringify([...pins]))}catch{}
    sync();
   },'rx-pin');
   function sync(){
    b.textContent=pins.has(key)?'★':'☆';b.setAttribute('aria-pressed',String(pins.has(key)));
    b.setAttribute('aria-label',t('Обране','Saved')+' · '+name);
   }
   sync();return b;
  }
  function tool(entry){
   const [key,name,scope,fields,format,formula,refs]=entry;
   const grid=E('div',null,'rx-fields');
   fields.forEach(field=>grid.append(input(...field)));
   const result=E('output');result.setAttribute('aria-live','polite');
   const form=E('form');form.autocomplete='off';
   form.oninput=e=>{
    result.replaceChildren();
    if(e.target.name==='unit')form.elements.namedItem('cr').value='';
   };
   form.onsubmit=e=>{
    e.preventDefault();
    const v=Object.fromEntries(new FormData(form));
    const r=M.compute(key,v);
    result.textContent=r?format(r,f):t('Перевірте всі поля, одиниці та межі значень.','Check all fields, units and ranges.');
    result.className=r&&!r.excess?'':'rx-error';
    result.scrollIntoView({block:'nearest'});
   };
   const run=E('button',t('Розрахувати','Calculate'),'rx-primary');run.type='submit';
   const clear=btn(t('Очистити','Clear'),()=>{form.reset();result.replaceChildren()});
   add(form,grid,add(E('div',null,'rx-line'),run,clear),result);
   add(root,back('tools',toolsTab),h1(name),muted(scope),block(form,p(formula)),refs&&sources(refs));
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
   add(root,add(E('div',null,'rx-line'),back('protocols',protoTab),pin('p/'+a.id,L(a.title))),h1(L(a.title)),muted(L(a.scope)),warn(L(a.alert)));
   const list=E('ol',null,'rx-steps');
   a.steps.forEach(s=>list.append(E('li',L(s))));root.append(list);
   if(figures[a.id])root.append(diagram(figures[a.id]));
   if(a.drugs.length){
    root.append(h2(t('Пов’язані схеми','Related regimens')),muted(t('Перевірте показання кожної схеми. Це окремі варіанти, не перелік одночасних призначень.','Check each indication. These are separate options, not a list of concurrent orders.')));
    for(const key of a.drugs){
     const d=drugs.find(x=>x.id===key);
     if(d){
      const choices=d.doses.filter(q=>q.protocols?.includes(a.id));
      root.append(row(L(d.name),'d/'+key+'/'+a.id,choices.length===1?L(choices[0].for):null));
     }
    }
   }
   root.append(sources(a.refs));
  }
  function drug(d){
   const previous=protocols.find(a=>a.id===via&&a.drugs.includes(id));
   const doses=previous?d.doses.filter(q=>q.protocols?.includes(via)):d.doses;
   const head=add(E('div',null,'rx-line'),previous?back('p/'+via,t('До протоколу','Back to protocol')):back('',drugTab),pin('d/'+id,L(d.name)));
   add(root,head,h1(L(d.name)),previous&&muted(L(previous.title)),p(L(d.use)),muted(L(d.forms)),
     warn(L(d.avoid)),block(h2(t('Нирки й печінка','Kidney and liver')),p(L(d.organ)),h2(t('Контроль','Monitoring')),p(L(d.watch))));
   const routes={IV:'в/в',IM:'в/м',SC:'п/ш',PO:'перорально',IN:'інтраназально',Local:'місцево',Perineural:'периневрально',IO:'внутрішньокістково',SL:'під язик',PR:'ректально',ID:'внутрішньошкірно',IA:'внутрішньосуглобово',Topical:'місцево',TD:'трансдермально'};
   const ages={adult:t('Дорослі','Adults'),child:t('Діти','Children'),neonate:t('Новонароджені','Neonates'),infant:t('Немовлята','Infants'),all:t('За показанням','By indication')};
   root.append(h2(t('Дози за показаннями','Doses by indication')));
   let patient=null;
   const controls=[],panels=[];
   const fits=(q,p)=>{
    if(!p)return true;
    if(q.age==='all'&&!q.calc&&id==='paracetamol'&&p.kg<=50)return false;
    if(p.months<(previous?.minMonths??0)||p.months>=(previous?.maxMonths??1560))return false;
    if(q.calc)return M.eligible(q.calc,p);
    return q.age==='all'||(q.age==='adult'?p.months>=216:q.age==='neonate'?p.days!=null:q.age==='infant'?p.months<12:p.months<216);
   };
   if(doses.some(q=>q.calc)){
    const grid=add(E('div',null,'rx-fields'),input('scale',t('Вік у','Age in'),{days:t('днях · 0–27','days · 0–27'),months:t('місяцях · 1–215','months · 1–215'),years:t('роках · від 1','years · from 1')}),input('age',t('Повний вік','Completed age')),input('kg',t('Маса, кг','Weight, kg')));
    if(id==='pcc')grid.append(input('inr',t('МНВ до введення','Pre-treatment INR')));
    if(id==='apixaban')grid.append(input('day',t('День лікування апіксабаном','Apixaban treatment day')));
    const form=add(E('form'),grid);form.onsubmit=e=>e.preventDefault();
    const note=muted(t('Вкажіть вік і масу. Для дітей до 2 років використовуйте дні або місяці.','Enter age and weight. Under age 2 use days or months.'));
    const reset=btn(t('Очистити','Clear'),()=>{form.reset();refresh()});
    const refresh=()=>{
     const data=Object.fromEntries(new FormData(form));
     patient=M.patient(data.kg,data.age,data.scale,data.inr,data.day);
     const ok=patient&&controls.some(x=>fits(x.q,patient));
     for(const {q,panel} of panels)panel.hidden=!fits(q,patient);
     note.textContent=ok?t('Оберіть відповідне показання нижче. Звірте протипоказання та функцію органів.','Select the matching indication below. Check contraindications and organ function.'):
       patient?t('Немає автоматичної схеми для цього віку й маси. Не екстраполюйте інші дози.','No automated regimen for this age and weight. Do not extrapolate.'):
       t('Перевірте вік і масу. До 1 місяця автоматичний розрахунок обмежений першими 28 днями.','Enter a valid age and weight. Before one month, calculations are limited to the first 28 days.');
     for(const x of controls){
      x.box.hidden=!patient||!fits(x.q,patient);
      if(x.rate)x.rate.value='';
      x.tick.checked=false;x.run.disabled=true;x.result.replaceChildren();
      x.confirm.textContent=(patient?f(patient.kg)+t(' кг · ',' kg · ')+data.age+' '+({days:t('дн.','d'),months:t('міс.','mo'),years:t('р.','yr')})[data.scale]+' · ':'')+(patient?.days!=null?t('Доношений новонароджений. Перевірено вік, показання та обмеження.','Term newborn. Age, indication and restrictions verified.'):
       t('Звірено показання, вік, масу, функцію органів та обмеження схеми.','Indication, age, weight, organ function and regimen restrictions verified.'));
     }
    };
    form.oninput=e=>{if(e.target.name==='scale')form.elements.namedItem('age').value='';refresh()};
    root.append(block(add(E('div',null,'rx-line'),h2(t('Розрахунок за масою','Weight-based calculation')),reset),form,note));
   }
   for(const q of doses){
    const route=uk?q.route.split('/').map(r=>routes[r]||r).join(' / '):q.route;
    const panel=block(E('small',[ages[q.age],route].join(' · '),'rx-kicker'),h2(L(q.for)),p(L(q.dose)));
    panels.push({panel,q});
    if(q.calc){
     const c=q.calc;
     const rateLabel=c.perMax?input('prescribed',t('Призначена початкова доза, ','Prescribed initial dose, ')+(c.unit==='mcg'?t('мкг/кг','mcg/kg'):t('мг/кг','mg/kg'))):null;
     const rate=rateLabel?.lastChild;
     const unit=c.unit==='units'?(id==='calcitonin'?t('ОД USP','USP units'):t('МО','IU')):(uk?{units:'ОД',mg:'мг',mcg:'мкг',mL:'мл'}:{units:'units'})[c.unit]||c.unit;
     const tick=E('input');tick.type='checkbox';
     const confirm=E('span');
     const result=E('output');result.setAttribute('aria-live','polite');
     const run=btn(t('Розрахувати дозу','Calculate dose'),()=>{
      const dose=M.dose(c,patient,tick.checked,rate?.value);
      if(!dose){
       result.replaceChildren(warn(t('Звірте призначену дозу з межами схеми.','Check the prescribed dose against this regimen.')));
       return;
      }
      const component=c.component?' · '+L(c.component):'';
      const equation=c.bands?f(patient.kg)+t(' кг · за таблицею',' kg · weight band')+(dose.interval?t(' · кожні ',' · every ')+dose.interval+t(' год',' h'):''):
       f(patient.kg)+' × '+f(dose.per)+' '+unit+t('/кг','/kg');
      const volume=c.strength?' · '+f(dose.amount/c.strength)+t(' мл при ',' mL at ')+f(c.strength)+' '+unit+t('/мл','/mL'):'';
      const prefix=c.ceiling?t('Верхня межа · ','Ceiling · '):c.initial?t('Початкова доза · ','Initial dose · '):'';
      const amount=f(dose.amount)+' '+unit;
      result.replaceChildren(E('strong',prefix+amount+' · '+route+volume+component),E('small',L(d.name)),
       E('small',equation+(c.roundToTenth?t(' · округлено до 0,1 мг',' · rounded to 0.1 mg'):'')+(dose.capped?t(' · застосовано максимальну дозу',' · capped at maximum'):'')+
       (!c.bands&&c.cap==null&&!c.totalPer&&!c.ceiling?t(' · окрему верхню межу не задано',' · no separate cap applied'):'') ));
      if(dose.maintenance)result.append(E('small',t('Далі інфузія · ','Then infuse · ')+f(dose.maintenance)+t(' мг/год',' mg/h')));
      if(c.infusionPerMinute)result.append(E('small',t('Інфузія · ','Infusion · ')+f(patient.kg*c.infusionPerMinute)+t(' мл/хв. Загальна межа з болюсами · ',' mL/min. Total limit including boluses · ')+f(patient.kg*c.totalPer)+t(' мл',' mL')));
      result.scrollIntoView({block:'nearest'});
     },'rx-primary');
     if(rate)rate.oninput=()=>{tick.checked=false;run.disabled=true;result.replaceChildren()};
     tick.onchange=()=>{run.disabled=!tick.checked;result.replaceChildren()};
     const box=add(E('div'),rateLabel,add(E('label',null,'rx-confirm'),tick,confirm),run,result);
     box.hidden=true;run.disabled=true;
     controls.push({q,box,tick,run,confirm,result,rate});panel.append(box);
    }
    if(q.manual){
     const tool=tools.find(a=>a[0]===q.manual.split('/')[0]);
     panel.append(row(t('Розрахунок за призначенням','Calculate from prescription'),'t/'+q.manual,tool[1]));
    }
    const source=E('a',t('Джерело ','Source ')+(q.ref+1),'rx-ref');
    source.href=d.refs[q.ref][1];source.rel='noopener noreferrer';if(!window.rxNative)source.target='_blank';
    panel.append(source);root.append(panel);
   }
   const related={lidocaine:'local',enoxaparin:'renal',cefazolin:'redose',clindamycin:'redose',rivaroxaban:'xa',edoxaban:'xa',apixaban:'xa',
    oxycodone:'mme',morphine:'mme',hydromorphone:'mme',dexamethasone:'steroid',methylprednisolone:'steroid',prednisolone:'steroid',hydrocortisone:'steroid'}[id];
   if(previous)root.append(row(t('Повна картка препарату','Full drug monograph'),'d/'+id));
   if(related&&(!previous||['surgical-prophylaxis','vte'].includes(via)))root.append(row(tools.find(x=>x[0]===related)[1],'t/'+related));
   root.append(sources(d.refs));
   const links=protocols.filter(x=>x.drugs.includes(id));
   if(links.length)add(root,h2(protoTab),...links.map(x=>row(L(x.title),'p/'+x.id)));
  }
  const current=type==='d'?drugs.find(d=>d.id===id):type==='p'?protocols.find(p=>p.id===id):type==='t'?tools.find(a=>a[0]===id):null;
  if(current){({d:drug,p:protocol,t:tool})[type](current);return}
  add(root,add(E('div',null,'rx-line'),back(null,t('Назад','Back')),h1(title)));
  const tabs=E('div',null,'rx-tabs');
  for(const [key,name] of [['',drugTab],['protocols',protoTab],['tools',toolsTab]]){
   const el=go(name,key);if(type===key)el.setAttribute('aria-current','page');tabs.append(el);
  }
  root.append(tabs);
  if(type==='tools'){
   for(const [key,name] of tools)root.append(row(name,'t/'+key));
   return;
  }
  const list=E('div'),protocolList=type==='protocols';
  const query=E('input');query.type='search';query.autocomplete='off';
  query.placeholder=protocolList?t('Знайти протокол','Find a protocol'):t('Назва або показання','Name or indication');
  query.setAttribute('aria-label',query.placeholder);
  const prop=protocolList?'proto':'search';query.value=state[prop]||'';
  const group=input('group','',{'pain':t('Біль','Pain'),antibiotics:t('Антибіотики','Antibiotics'),hemostasis:t('Гемостаз і тромбоз','Haemostasis and thrombosis'),emergency:t('Анестезія і невідкладна допомога','Anaesthesia and emergencies'),bone:t('Кістка та запалення','Bone and inflammation'),prevention:t('Імунопрофілактика','Immunisation')}).lastChild;
  group.firstChild.textContent=t('Усі групи','All groups');group.value=state.group;
  group.setAttribute('aria-label',t('Група','Group'));
  const fav=btn('★ '+t('Обране','Saved'),()=>{state.saved=!state.saved;update()});
  function update(){
   fav.setAttribute('aria-pressed',String(state.saved));
   const found=protocolList?protocols.filter(p=>(!state.saved||pins.has('p/'+p.id))&&match(query.value,p.title,p.scope,p.drugs)):
    drugs.filter(d=>(!state.saved||pins.has('d/'+d.id))&&(!state.group||state.group===d.group)&&match(query.value,d.name,d.id,d.use,aliases[d.id]||'')).sort((a,b)=>L(a.name).localeCompare(L(b.name),uk?'uk':'en'));
   list.replaceChildren(muted((protocolList?protoTab:drugTab)+' · '+found.length));
   for(const item of found){
    const path=(protocolList?'p/':'d/')+item.id;
    list.append(row(L(item.name||item.title),path,protocolList?null:item.name[uk?1:0],pins.has(path)?'★':'›'));
   }
   if(!found.length)list.append(p(t('Немає збігів за цими умовами.','No matches for these filters.')));
  }
  query.oninput=()=>{state[prop]=query.value;update()};
  group.onchange=()=>{state.group=group.value;update()};
  add(root,query,add(E('div',null,'rx-filter'),!protocolList&&group,fav),list);update();
 }
 return {paint};
})();
