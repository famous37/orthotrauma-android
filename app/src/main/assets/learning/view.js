// Shared offline self-assessment. No clinical entry fields or patient images.
;(function(global){
 'use strict';
 function el(tag,cls,text){
  const node=document.createElement(tag);
  if(cls)node.className='otl-'+cls;
  if(text!=null)node.textContent=text;
  return node;
 }
 function add(node,...children){
  node.append(...children.filter(Boolean));
  return node;
 }
 function button(cls,text,run){
  const node=el('button',cls,text);
  node.type='button';node.onclick=run;return node;
 }
 function symbol(name){
  const drawings={
   case:'M9 5H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-3 M9 3h6v4H9z M9 14h6 M12 11v6',
   image:'M3 4h18v16H3z M3 16l5-5 5 5 3-3 5 5 M17 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0',
   decision:'M12 21v-6c0-5 7-4 7-9V3m-4 4 4-4 4 4M5 3v3c0 5 7 4 7 9M1 7l4-4 4 4',
   anatomy:'M6.8 14.4a3 3 0 10-2.3 5.1 3 3 0 105.1-2.3l7.6-7.6a3 3 0 102.3-5.1 3 3 0 10-5.1 2.3z',
   fixation:'M7 7l10 10M9 5l10 10M5 9l10 10 5 1-1-5M3 7l4-4 2 2-4 4zM8 14l6-6m-3 9 6-6m-3 9 6-6',
   pitfall:'M10 5a2.3 2.3 0 014 0l8 13q1 3-2 3H4q-3 0-2-3zM12 10v4m0 3v.2',
   forward:'M4 12h16m-7-7 7 7-7 7',expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6'
  };
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
  svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','0 0 24 24');
  path.setAttribute('d',drawings[name]);svg.append(path);return svg;
 }
 function mount(host,config){
  const {library,topics,image}=config;
  const cards=global.OrthoLearningModel.build(library,topics);
  let storage;
  try{storage=global.localStorage}catch{}
  const log=global.OrthoLearningModel.progress(cards,storage);
  const categories={
   case:['Клінічні випадки','Clinical cases'],image:['Знимки й фото','Imaging and photos'],
   decision:['Вибір тактики','Decision making'],anatomy:['Анатомія','Anatomy'],
   fixation:['Остеосинтез','Fracture fixation'],pitfall:['Типові помилки','Pitfalls']
  };
  const modes={
   mixed:['Повторення й нові','Review and new'],due:['Час повторити','Due for review'],
   new:['Лише нові','New only'],all:['Усі картки','All cards']
  };
  let lang=config.lang,kind='',guide='',mode='mixed',limit=10,screen='menu',session=null,
      lightbox=null,confirm=false,notice='',active=true,refreshTimer;
  const root=el('div','root');
  host.append(root);
  const t=(uk,en)=>lang==='uk'?uk:en;
  const loc=pair=>pair?.[lang]||'';
  const locale=()=>t('uk-UA','en-GB');
  const time=stamp=>new Intl.DateTimeFormat(locale(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(stamp);
  const muted=text=>el('p','hint',text);
  const title=text=>el('h1','title',text);
  const sub=text=>el('h2','sub',text);
  const pick=()=>cards.filter(c=>(!kind||c.kind===kind)&&(!guide||c.guide===guide));
  const action=(label,fn)=>add(button('primary',label,fn),symbol('forward'));
  const group=(...children)=>add(el('div','group'),...children);
  const labels=()=>({again:t('Ще раз','Again'),hard:t('Складно','Hard'),good:t('Знаю','Got it')});
  function metric(value,description){
   return add(el('div','metric'),el('strong',null,value),el('span',null,description));
  }
  function delay(ms){
   const days=ms/86400000;
   if(days>=1)return days+t(' дн.',' d');
   return Math.round(ms/60000)+t(' хв',' min');
  }
  function storageWarning(){
   if(log.persistent)return null;
   const warning=muted(t('Не вдалося підтвердити збереження на пристрої. Зміни можуть зникнути після закриття.',
    'Unable to verify local storage. Changes may be lost when you leave.'));
   warning.setAttribute('role','alert');return warning;
  }
  function select(key,caption,values,current,change){
   const field=el('select',key);
   for(const [id,text] of values){
    const option=el('option',null,text);option.value=id;field.append(option);
   }
   field.value=current;
   field.onchange=()=>{change(field.value);draw(false,key)};
   return add(el('label','field'),el('span',null,caption),field);
  }
  function disclosure(caption,...children){
   return add(el('details','details'),el('summary',null,caption),...children);
  }
  function dashboard(){
   const overview=log.stats(),pool=pick(),stats=log.stats(pool);
   const unseen=stats.total-stats.seen;
   const available={mixed:unseen+stats.due,due:stats.due,new:unseen,all:stats.total}[mode];
   const first=Math.min(...pool.map(c=>log.get(c.id)?.due??Infinity).filter(d=>d>Date.now()));
   if(Number.isFinite(first))refreshTimer=setTimeout(()=>{
    if(document.hidden||confirm||!root.isConnected)return;
    const current=document.activeElement;
    const name=current?.tagName==='SELECT'?current.className.slice(4):current?.dataset.kind;
    draw(false,name);
   },Math.min(2147483647,Math.max(1000,first-Date.now()+100)));
   const overviewBox=add(el('div','overview'),
    metric(overview.seen+' / '+overview.total,t('Опрацьовано','Reviewed')),
    metric(overview.due,t('Повторити','Due now')),
    metric(overview.attempts,t('Спроб','Attempts')));
   const meter=el('progress','meter');
   meter.max=overview.total||1;meter.value=overview.seen;
   meter.setAttribute('aria-label',t('Опрацьовані картки','Cards reviewed'));
   const header=title(t('Навчання','Learning'));
   add(root,config.back?add(el('div','heading'),config.back(),header):header,
    add(el('section','hero'),overviewBox,meter),storageWarning());
   if(notice){
    const message=muted(notice);message.setAttribute('role','status');
    root.append(message);
   }
   if(session){
    const resume=action(t('Продовжити','Resume')+' · '+(session.n+1)+' / '+session.list.length,
      ()=>{screen='study';draw()});
    resume.dataset.resume='';root.append(resume,muted(t('Пауза діє до виходу з навчання. Виставлені оцінки зберігаються окремо.',
     'You can resume until you leave Learning. Ratings are saved separately.')));
   }
   const articles=library.articles.filter(a=>cards.some(c=>c.guide===a.id&&(!kind||c.kind===kind)))
      .map(a=>[a.id,loc(a.title)]).sort((a,b)=>a[1].localeCompare(b[1],locale()));
   const topic=select('guide',t('Тема','Topic'),[['',t('Усі теми','All topics')],...articles],guide,v=>guide=v);
   const filters=add(el('div','filters'),
    select('mode',t('Режим','Mode'),Object.entries(modes).map(([id,name])=>[id,t(...name)]),mode,v=>mode=v),
    select('limit',t('Карток','Cards'),[1,5,10,20].map(n=>[String(n),String(n)]),String(limit),v=>limit=Number(v)));
   const all=button('all',t('Усі','All'),()=>{kind='';draw(false,'all')});
   all.setAttribute('aria-pressed',String(!kind));
   const grid=el('div','grid');
   for(const [id,label] of Object.entries(categories)){
    const summary=log.stats(cards.filter(c=>c.kind===id&&(!guide||c.guide===guide)));
    const btn=button('tile',null,()=>{
     kind=kind===id?'':id;draw(false,id);
    });
    btn.disabled=!summary.total;
    btn.dataset.kind=id;
    btn.setAttribute('aria-pressed',String(kind===id));
    const detail=summary.seen+' / '+summary.total+(summary.due?t(' · повторити ',' · due ')+summary.due:'');
    add(btn,symbol(id),add(el('span'),el('strong',null,t(...label)),el('small',null,detail)));
    grid.append(btn);
   }
   const begin=action((session?t('Нове заняття','New session'):t('Почати','Start'))+' · '+Math.min(limit,available),()=>{
    const list=log.queue(pick(),mode,limit);
    if(list.length)start(list);else draw(false);
   });
   begin.dataset.start='';begin.disabled=!available;
   const info=muted(available?t('Спершу дайте відповідь подумки. Потім відкрийте розбір і оцініть себе.',
    'Answer from memory, then reveal the explanation and rate your recall.'):
    t('Для цього режиму немає карток. Виберіть «Усі картки».','No cards in this mode. Select “All cards”.'));
   info.setAttribute('role','status');
   if(!available&&mode!=='new'&&Number.isFinite(first))info.append(t(' Найближче повторення — ',' Next review · ')+time(first)+'.');
   add(root,group(sub(t('Напрям','Category')),all),grid,topic,filters,begin,info,statistics(overview));
  }
  function statistics(overview){
   const details=disclosure(t('Моя статистика','My progress'),
    muted(t('Оцінки відображають вашу самооцінку. Розклад повторень зберігається лише на цьому пристрої.',
     'Ratings reflect your own recall. The review schedule stays on this device.')));
   const counts={again:0,hard:0,good:0};
   const records=cards.map(c=>log.get(c.id)).filter(Boolean).sort((a,b)=>a.due-b.due);
   for(const r of records)counts[r.rating]++;
   add(details,sub(t('Остання оцінка кожної картки','Last rating per card')),results(counts));
   if(records.length){
    if(!overview.due)details.append(muted(t('Наступне повторення · ','Next review · ')+time(records[0].due)));
    const controls=el('div','controls');
    function reset(){
     confirm=true;
     const cancel=button('cancel',t('Скасувати','Cancel'),()=>{
      confirm=false;controls.replaceChildren(clear);clear.focus();
     });
     controls.replaceChildren(muted(t('Очистити всі навчальні оцінки й розклад повторень? Закладки й історія читання збережуться.',
      'Clear all ratings and review dates? Bookmarks and reading history will stay intact.')),
      group(cancel,button('confirm',t('Очистити','Clear'),()=>{
       const cleared=log.reset();session=null;confirm=false;
       notice=cleared?t('Прогрес навчання очищено.','Learning progress cleared.'):
        t('Прогрес у пам’яті очищено. Збережені дані могли лишитися на пристрої.',
         'In-memory progress cleared. Stored entries may remain on the device.');
       draw();
      })));
     cancel.focus();
    }
    const clear=button('reset',t('Очистити прогрес','Clear progress'),reset);
    controls.append(clear);details.append(controls);
   }
   return details;
  }
  function results(counts){
   return add(el('div','overview'),...Object.entries(labels()).map(([id,name])=>metric(counts[id],name)));
  }
  function start(list){
   notice='';confirm=false;
   session={list,n:0,revealed:false,counts:{again:0,hard:0,good:0},retry:[]};
   screen='study';draw();
  }
  function menu(){
   if(screen==='summary')session=null;
   screen='menu';draw();
  }
  function finish(){
   const {list,retry,counts}=session;
   const next=Math.min(...list.map(c=>log.get(c.id)?.due??Infinity));
   add(root,title(t('Заняття завершено','Session complete')),
    sub(t('Опрацьовано карток · ','Cards reviewed · ')+list.length),
    add(el('section','hero'),results(counts)),storageWarning(),
    Number.isFinite(next)?muted(t('Найближче повторення · ','Next review · ')+time(next)):null,
    retry.length?action(t('Повторити складні','Practise difficult cards')+' · '+retry.length,()=>start(retry)):null,
    button('done',t('До навчання','Back to learning'),menu));
  }
  function zoom(original){
   if(lightbox)return;
   const dialog=el('dialog','zoom'),frame=el('div','frame'),picture=original.cloneNode();
   const fit=t('Умістити','Fit'),close=t('Закрити','Close');
   dialog.setAttribute('aria-label',t('Перегляд зображення','Image viewer'));
   const tools=group();
   function scale(n){
    const x=(frame.scrollLeft+frame.clientWidth/2)/frame.scrollWidth;
    const y=(frame.scrollTop+frame.clientHeight/2)/frame.scrollHeight;
    picture.style.width=(100*n)+'%';
    picture.style.height=(100*n)+'%';
    frame.scrollLeft=x*frame.scrollWidth-frame.clientWidth/2;
    frame.scrollTop=y*frame.scrollHeight-frame.clientHeight/2;
    for(const b of tools.querySelectorAll('[data-scale]'))b.setAttribute('aria-pressed',String(+b.dataset.scale===n));
   }
   for(const n of [1,2,4]){
    const btn=button('scale',n===1?fit:n+'×',()=>scale(n));
    btn.dataset.scale=n;tools.append(btn);
   }
   const exit=button('close',close,()=>closeZoom());
   tools.append(exit);frame.append(picture);
   frame.tabIndex=0;
   add(dialog,tools,frame);root.append(dialog);lightbox=dialog;
   dialog.oncancel=e=>{e.preventDefault();closeZoom()};
   dialog.showModal();scale(1);
  }
  function closeZoom(){
   if(!lightbox)return;
   const dialog=lightbox;lightbox=null;
   dialog.close();dialog.remove();
  }
  function studyImage(study,revealed){
   const img=el('img');
   const enlarge=button('picture',null,()=>zoom(img));
   img.alt=revealed?loc(study.title):t('Зображення для самостійного розбору','Image for independent review');
   img.onerror=()=>{
    enlarge.disabled=true;
    enlarge.replaceChildren(muted(t('Зображення недоступне. Пропустіть картку без оцінки.',
     'Image unavailable. Skip this card without a rating.')));
   };
   img.src=image(study.id);
   add(enlarge,img,add(el('span'),symbol('expand'),document.createTextNode(t('Збільшити','Enlarge'))));
   return enlarge;
  }
  function references(card){
   const items=el('ol','citations'),study=card.study;
   for(const ref of card.sources){
    items.append(add(el('li'),el('span',null,ref.label),el('small',null,ref.url)));
   }
   return disclosure(t('Джерела','Sources'),study?el('p',null,study.author):null,items,
    study?el('p',null,loc(study.changes)):null,
    study?el('small',null,study.license+' · '+study.licenseUrl):null);
  }
  function explanation(card){
   const panel=el('section','answer'),study=card.study;
   const intro=sub(loc(card.heading));intro.tabIndex=-1;
   panel.append(intro);
   if(study){
    const operative=study.kind==='operative';
    add(panel,el('h3',null,operative?t('Етап','Step'):t('Методика','Technique')),el('p',null,loc(study.technique)),
     el('h3',null,t('Опис','Findings')),el('p',null,loc(study.findings)),
     el('h3',null,t('Висновок','Impression')));
   }
   add(panel,el('p','body',loc(card.answer)),references(card));
   return panel;
  }
  function study(){
   const {n,list,revealed}=session;
   const card=list[n],label=t(...categories[card.kind]);
   const meter=el('progress','meter');
   meter.max=list.length;meter.value=n;
   meter.setAttribute('aria-label',t('Завершено','Completed'));
   const exit=button('pause',t('Пауза','Pause'),menu);
   add(root,group(title(label),exit),meter,
    el('span','number',(n+1)+' / '+list.length+(card.study||card.kind==='case'?'':'  ·  '+loc(card.title))),
    sub(loc(card.prompt)),card.study?studyImage(card.study,revealed):null);
   if(!revealed){
    const reveal=action(t('Показати розбір','Show explanation'),()=>{
     session.revealed=true;draw(false);
     const target=root.querySelector('.otl-answer h2');
     target.focus({preventScroll:true});
     target.scrollIntoView({block:'start'});
    });
    reveal.dataset.reveal='';
    root.append(reveal);
    if(card.study)root.append(references(card));
   }else{
    const grades=el('div','grades');
    for(const [rating,name] of Object.entries(labels())){
     const btn=button('rate',null,()=>{
      if(!btn.isConnected||session?.list[n]!==card||session.n!==n||!session.revealed)return;
      if(!log.rate(card.id,rating))return;
      session.counts[rating]++;
      if(rating!=='good')session.retry.push(card);
      session.revealed=false;
      if(++session.n===list.length)screen='summary';
      draw();
     });
     btn.dataset.rating=rating;
     grades.append(add(btn,el('strong',null,name),el('small',null,delay(log.interval(card.id,rating)))));
    }
    add(root,explanation(card),storageWarning(),sub(t('Як ви відповіли?','How did you do?')),grades,
     muted(t('Час на кнопці вказує, коли картка повернеться для повторення.',
      'The interval shows when this card will be due again.')));
   }
   root.append(button('skip',t('Пропустити без оцінки','Skip without rating'),()=>{
    session.list.splice(n,1);session.revealed=false;
    if(!session.list.length){session=null;menu();return}
    if(n>=session.list.length)screen='summary';
    draw();
   }));
  }
  function draw(top=true,focus=''){
   if(!active)return;
   clearTimeout(refreshTimer);closeZoom();
   confirm=false;
   root.replaceChildren();root.dataset.screen=screen;root.lang=lang;
   if(screen==='menu')dashboard();
   else if(screen==='study')study();
   else finish();
   if(top){
    window.scrollTo(0,0);
    const heading=root.querySelector('h1');heading.tabIndex=-1;heading.focus({preventScroll:true});
   }else if(focus){
    const control=Object.prototype.hasOwnProperty.call(categories,focus)?root.querySelector('[data-kind="'+focus+'"]'):root.querySelector('.otl-'+focus);
    control?.focus({preventScroll:true});
   }
  }
  function back(){
   if(lightbox){closeZoom();return true}
   if(confirm){root.querySelector('.otl-cancel')?.click();return true}
   if(screen!=='menu'){menu();return true}
   return false;
  }
  function update(next){
   if(!active)return;
   if(next.lang===lang&&screen!=='menu')return;
   lang=next.lang;notice='';draw(false);
  }
  function refresh(){
   if(!document.hidden&&screen==='menu'&&!confirm&&root.isConnected)draw(false);
  }
  function destroy(){
   active=false;clearTimeout(refreshTimer);closeZoom();
   document.removeEventListener('visibilitychange',refresh);
   root.remove();session=null;
  }
  document.addEventListener('visibilitychange',refresh);
  draw(false);
  return {update,back,destroy};
 }
 global.OrthoLearning={mount};
})(globalThis);
