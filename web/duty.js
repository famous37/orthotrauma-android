// Loaded with the offline data. Case-specific values stay in memory.
function createDutyPanel(){
 const labels=[
  ['Накладання турнікета','Tourniquet application'],
  ['Уведення антибіотика','Antibiotic administration'],
  ['Ішемія','Ischaemia'],
  ['Нейроваскулярний огляд','Neurovascular reassessment'],
  ['Перегляд призначень','Medication review'],
  ['Контроль після репозиції','Post-reduction review']
 ];
 const lists=globalThis.orthoDutyLists.checklists;
 const timers=new Map(), checked=new Set();
 let expanded=false,selected='',showLists=false,clock=null,alertKey='';
 const banner=h('div',null,'duty-alert');
 banner.setAttribute('role','alert');
 banner.hidden=true;
 document.body.append(banner);
 const format=ms=>{
  const s=Math.max(0,Math.floor(ms/1000));
  return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(v=>String(v).padStart(2,'0')).join(':');
 };
 const count=list=>list.items.filter(item=>checked.has(list.id+'/'+item.id)).length;
 const active=()=>Boolean(timers.size||checked.size);
 const updateReset=()=>{if($('duty-reset'))$('duty-reset').hidden=!caseActive()};
 const reset=()=>{
  timers.clear();checked.clear();selected='';expanded=showLists=false;
  tick();
 };
 function tick(){
  const now=performance.now(),wall=Date.now(),due=[];
  let running=false;
  for(const [i,timer] of timers){
   const elapsed=timer.end??(now-timer.start);
   const stopped=timer.end!=null;
   running ||= !stopped;
   if(!stopped&&Math.abs(wall-timer.wall-elapsed)>5000)timer.drift=true;
   const remaining=timer.minutes*60000-elapsed;
   if(!stopped&&timer.minutes&&!timer.seen&&remaining<=0)due.push(i);
   const card=$('event-'+i);
   if(!card)continue;
   card.querySelector('time').textContent=format(elapsed);
   card.querySelector('.clock-warning').hidden=!timer.drift;
   card.querySelector('.review-status').textContent=stopped?t('Зупинено','Stopped'):
    !timer.minutes?'':timer.seen?t('Нагадування підтверджено','Acknowledged'):
    remaining<=0?t('Час перевірки','Review due'):t('До перевірки ','Review in ')+format(remaining+999);
  }
  if(!running&&clock!==null){clearInterval(clock);clock=null}
  if(running&&clock===null)clock=setInterval(tick,1000);
  due.sort((a,b)=>{
   const deadline=i=>timers.get(i).start+timers.get(i).minutes*60000;
   return deadline(a)-deadline(b);
  });
  const key=due.length?lang+due.join(','):'';
  if(key===alertKey)return;
  alertKey=key;
  banner.replaceChildren();banner.hidden=!key;
  if(key){
   const i=due[0];
   const msg=t('Час перевірки','Review due')+(due.length>1?' (1/'+due.length+')':'')+' · '+t(...labels[i]);
   append(banner,h('strong',msg),button(t('Підтвердити','Acknowledge'),()=>{
    const timer=timers.get(i);
    if(timer)timer.seen=true;
    tick();
   }));
  }
 }
 function timerPanel(){
  const box=h('details',null,'duty-box');
  box.open=expanded;
  box.ontoggle=()=>{if(box.isConnected)expanded=box.open};
  const summary=h('summary'),grid=h('div',null,'duty-events');
  append(box,summary,h('p',t(
   'Відлік від натискання «Старт». Нагадування діють лише на активній сторінці. Звіряйте час із записом у картці. Після перезавантаження дані зникнуть.',
   'Timing starts when you tap Start. Reminders work only in the active tab. Check times against the clinical record. Reloading clears all case data.'),'muted'),grid);
  function paint(){
   summary.textContent=t('Таймери','Timers')+(timers.size?' · '+timers.size:'');
   const drafts=new Map();
   for(const form of grid.querySelectorAll('form')){
    if(form.closest('details').open)drafts.set(form.closest('section').id,form.querySelector('input').value);
   }
   grid.replaceChildren();
   labels.forEach((pair,i)=>{
    const title=t(...pair),timer=timers.get(i);
    const card=append(h('section',null,'duty-event'),h('strong',title));
    card.id='event-'+i;
    grid.append(card);
    function action(uk,en,fn){
     const b=button(t(uk,en),fn);b.setAttribute('aria-label',t(uk,en)+' · '+title);return b;
    }
    if(!timer){
     card.append(action('Старт','Start',()=>{
      if(timers.has(i))return;
      timers.set(i,{start:performance.now(),wall:Date.now()});
      paint();
     }));
     return;
    }
    const time=h('time'),warning=h('p',t('Час на пристрої змінився або відлік переривався. Звірте час початку.','Clock change or interrupted timing. Verify the start time.'),'urgent clock-warning');
    warning.hidden=true;
    const start=new Date(timer.wall).toLocaleTimeString(lang==='uk'?'uk-UA':'en-GB',{hour12:false});
    append(card,time,h('small',t('Початок о ','Started at ')+start),warning,h('span',null,'review-status'));
    if(timer.end!=null){
     card.append(action('Очистити','Clear',()=>{
      if(confirm(t('Очистити таймер «','Clear timer “')+title+t('»?','”?'))){timers.delete(i);paint()}
     }));
     return;
    }
    const form=h('form',null,'duty-editor'),minutes=h('input');
    minutes.type='text';minutes.inputMode='numeric';minutes.pattern='[0-9]{1,4}';minutes.required=true;
    minutes.autocomplete='off';minutes.value=timer.minutes||'';
    const label=t('Перевірка через 1–1440 хв від старту','Review after 1–1440 min from start');
    const save=h('button',t('Застосувати','Apply'));save.type='submit';
    minutes.oninput=()=>minutes.setCustomValidity('');
    form.onsubmit=e=>{
     e.preventDefault();
     if(!/^[0-9]{1,4}$/.test(minutes.value)||+minutes.value<1||+minutes.value>1440){
      minutes.setCustomValidity(label);minutes.reportValidity();return;
     }
     timer.minutes=Number(minutes.value);timer.seen=false;edit.open=false;paint();
    };
    append(form,append(h('label',label),minutes),save);
    if(timer.minutes)form.append(button(t('Вимкнути','Disable'),()=>{delete timer.minutes;edit.open=false;paint()}));
    const edit=append(h('details'),h('summary',timer.minutes?t('Змінити нагадування','Edit reminder'):t('Нагадати','Set reminder')),form);
    if(drafts.has(card.id)){edit.open=true;minutes.value=drafts.get(card.id)}
    append(card,edit,action('Зупинити','Stop',()=>{
     if(confirm(t('Зупинити таймер «','Stop timer “')+title+t('»?','”?'))){
      timer.end=performance.now()-timer.start;paint();
     }
    }));
   });
   tick();updateReset();
  }
  paint();
  return box;
 }
 function listPanel(){
  const box=h('details',null,'duty-box');
  box.open=showLists;
  box.ontoggle=()=>{if(box.isConnected)showLists=box.open};
  const summary=h('summary'),body=h('div'),select=h('select');
  select.setAttribute('aria-label',t('Клінічна ситуація','Clinical situation'));
  select.append(new Option(t('Виберіть стан або травму','Choose a presentation'), ''));
  for(const list of lists)select.append(new Option(l(list.title),list.id));
  select.value=selected;
  function totals(){
   summary.textContent=t('Контрольні списки','Checklists')+' · '+lists.length;
   const used=lists.filter(list=>count(list)).length;
   if(used)summary.textContent+=t(' · розпочато ',' · started ')+used;
   lists.forEach((list,i)=>{
    const n=count(list);
    select.options[i+1].textContent=l(list.title)+(n?' ('+n+'/'+list.items.length+')':'');
   });
   updateReset();
  }
  function paint(){
   body.replaceChildren();
   const list=lists.find(s=>s.id===selected);
   if(!list)return;
   const progress=h('strong');
   function report(){progress.textContent=t('Позначено ','Marked ')+count(list)+' / '+list.items.length;totals()}
   append(body,h('h2',l(list.title)),h('p',l(list.caution),'urgent'),progress);
   for(const item of list.items){
    const id=list.id+'/'+item.id,check=h('input');
    check.type='checkbox';check.autocomplete='off';check.checked=checked.has(id);
    check.onchange=()=>{if(check.checked)checked.add(id);else checked.delete(id);report()};
    body.append(append(h('label',null,'duty-step'),check,h('span',l(item))));
   }
   const sources=append(h('details'),h('summary',t('Джерела','Sources')));
   for(const s of list.sources)sources.append(append(h('p'),link(s.label,s.url)));
   const guide=articles.find(a=>a.id===list.article);
   append(body,guide&&link(l(guide.title),'#duty/article/'+guide.id,'button'),sources);
   report();
  }
  select.onchange=()=>{selected=select.value;paint()};
  append(box,summary,select,body);totals();paint();
  return box;
 }
 document.addEventListener('visibilitychange',tick);
 window.addEventListener('pageshow',tick);
 window.addEventListener('beforeunload',event=>{
  if(caseActive()){event.preventDefault();event.returnValue=true}
 });
 return {active,reset,tick,mount:m=>{append(m,timerPanel(),listPanel());tick()}};
}
