'use strict';
const $=id=>document.getElementById(id);
const api=globalThis.orthoClinical;
const site='https://www.drshlemko.com/';
const repo='https://github.com/famous37/orthotrauma-android';
const play='https://play.google.com/store/apps/details?id=com.drshlemko.orthotrauma';
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('ortho.'+k))??d}catch{return d}};
const put=(k,v)=>{try{localStorage.setItem('ortho.'+k,JSON.stringify(v))}catch{}};
let lang=get('lang',navigator.language.startsWith('uk')?'uk':'en'),theme=get('theme','system'),font=get('font',100),saved=get('saved',[]),icons=globalThis.orthoIcons||{},active='',draft=[];
const requestedLang=new URLSearchParams(location.search).get('lang');
if(['uk','en'].includes(requestedLang))lang=requestedLang;
saved=Array.isArray(saved)?[...new Set(saved.filter(key=>typeof key==='string'))]:[];
if(!['system','light','dark','amoled'].includes(theme))theme='system';
font=Number.isFinite(font)?Math.max(85,Math.min(130,font)):100;
if(!['uk','en'].includes(lang))lang='en';
const t=(uk,en)=>lang==='uk'?uk:en;
const l=o=>o?.[lang]||'';
const h=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
const append=(p,...nodes)=>{p.append(...nodes.filter(Boolean));return p};
const link=(txt,url,cls)=>{const a=h('a',txt,cls);a.href=url;if(/^https:/.test(url)){a.target='_blank';a.rel='noopener noreferrer'}return a};
const button=(txt,fn)=>{const b=h('button',txt);b.type='button';b.addEventListener('click',fn);return b};
// One encoded mask per shared vector, reused across searches and route changes.
const masks=new Map();
function image(name){
 const e=h('span',null,'glyph');
 e.setAttribute('aria-hidden','true');
 const svg=icons[name]||icons.ic_atlas||icons.ic_bone;
 if(svg){
  if(!masks.has(svg))masks.set(svg,'url("data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)+'")');
  e.style.setProperty('--icon',masks.get(svg));
 }
 return e;
}
const media=matchMedia('(prefers-color-scheme: dark)');
let transparency=get('panelTransparency',34);
if(!Number.isFinite(transparency)||transparency<0||transparency>60)transparency=34;
function panelFinish(){
 const style=document.documentElement.style;
 style.setProperty('--pane-opacity',(100-transparency)+'%');
 style.setProperty('--pane-blur',transparency?'18px':'0px');
}
function appearance(){
 panelFinish();
 const root=document.documentElement;
 const palette=theme==='system'?(media.matches?'dark':'light'):theme;
 root.dataset.theme=palette;
 root.lang=lang;
 root.style.fontSize=Math.max(85,Math.min(130,font))+'%';
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',
  palette==='amoled'?'#000000':palette==='dark'?'#0c1721':'#f4f7fa');
}
media.addEventListener?.('change',appearance);
const sections=[
 ['clinical','Клінічні теми','Clinical Topics','p/dr.html','nav_clinical'],
 ['ao','Бібліотека','Library','p/blog-page.html','nav_ao'],
 ['rehab','Реабілітація','Rehabilitation','search/label/'+encodeURIComponent('Реабілітація'),'nav_rehab'],
 ['anatomy','Анатомія людини','Human Anatomy','p/human-anatomy-atlas-muscles-vessels.html','nav_anatomy'],
 ['games','Ігри з ортопедії','Orthopaedic Games','search/label/Games','nav_games'],
 ['quiz','Інтерактивні тести','Interactive Tests','p/blog-page_19.html','nav_quiz']
];
const iconMap={flap:'ic_bone',tlics:'ic_bone',slic:'ic_bone',refracture:'ic_bone',meps:'ic_elbow',spadi:'ic_arm',mhhs:'ic_hip',lysholm:'ic_knee','fri-criteria':'ic_lab',pji:'ic_lab',ebjis:'ic_lab',shock:'ic_heart',abi:'ic_leg',api:'ic_vte',delta:'ic_mess',rts:'ic_iss',triss:'ic_iss',nuss:'ic_bone',mrust:'ic_bone',gcs:'ic_brain',iss:'ic_iss',niss:'ic_niss',mess:'ic_mess',rust:'ic_bone',traction:'ic_traction',infant:'ic_infant',bmi:'ic_scale',bmi_child:'ic_growth',lrinec:'ic_lab',renal:'ic_kidney',DASH:'ic_arm',QuickDASH:'ic_arm',lefs:'ic_leg',caprini:'ic_vte',follow:'ic_calendar'};
const catalog=api?.catalog||[],all=catalog.flatMap(g=>g.items);
function row(title,sub,url,icon){const a=link('',url,'row');const label=append(h('span'),h('strong',title),sub?h('small',sub):null);append(a,append(h('span',null,'icon-well'),image(icon)),label,image(a.target?'ic_external':'ic_chevron'));return a}
function searchBox(placeholder,onInput){const i=h('input');i.type='search';i.placeholder=placeholder;i.setAttribute('aria-label',placeholder);i.addEventListener('input',()=>onInput(i.value));return i}

const library=globalThis.orthoLibrary;
const articles=library?.articles || [];
const queries={home:'',saved:'',website:'', library:'', calculators:'',duty:'',atlas:''};
// Keep the user's original spelling visible. Only searchable index tokens are expanded.
const foldSearch=s=>s.normalize('NFKC').toLowerCase().replace(/ґ/g,'г')
 .replace(/[’ʼ'‘`]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const radiography=/(^| )(рентген[а-яіїє]*|пулю[йїя][а-яіїє]*|x *rays?|radiograph[a-z]*)(?= |$)/gu;
const normalize=s=>foldSearch(s).replace(radiography,'$1$2 xray');
function catalogSearch(q){
 const folded=foldSearch(q);
 const words=[...new Set(folded.replace(radiography,'$1xray').split(' '))];
 const blank=!q.trim();
 const test=text=>blank||Boolean(folded&&text&&words.every(w=>w==='xray'?/(?:^| )xray(?: |$)/.test(text):text.includes(w)));
 return {test,rank:item=>item.names.includes(folded)?0:test(item.title)?1:item.kind==='article'?3:2};
}
// A previous cached library may lack aliases during an offline upgrade.
const searchAssist=globalThis.makeSearchAssist?.(globalThis.orthoSearchTerms?.entries||[],foldSearch)
 || {exact:()=>new Set(),suggestions:()=>[]};
const both=x=>[x.uk,x.en].join(' ');
const scoreIndex=new Map(all.map(c=>[c.id,normalize([
 c.id,c.title,both(c.subtitle),...(library?.tools?.[c.id]||[])
].join(' '))]));
const guideStudies=a=>a.studies??(a.imaging?[a.imaging]:[]);
const articleIndex=new Map(articles.map(a=>[a.id,normalize([
 a.id,both(a.title),...a.keywords,...a.decision.map(both),...(a.onCall||[]).map(both),
 ...(a.pivot||[]).flatMap(p=>[both(p.trigger),both(p.action)]),...a.sections.flatMap(s=>[
  both(s.title),both(s.body),...(s.figure?[both(s.figure.title),both(s.figure.alt),...s.figure.legend.map(both)]:[])
 ]),...guideStudies(a).flatMap(im=>['title','technique','findings','impression'].map(key=>both(im[key]))),
 ...(a.case?[both(a.case.question),both(a.case.answer)]:[])
].join(' '))]));
function scoreRow(c){return row(c.title,l(c.subtitle),'#calc/'+c.id,iconMap[c.id])}
function articleRow(a){
 const figures=a.sections.filter(s=>s.figure).length+guideStudies(a).length;
 const meta=[a.sections.length+' '+t('розд.','sections')];
 if(figures)meta.push(t('Ілюстрації','Figures')+' · '+figures);
 return row(l(a.title),meta.join('  /  '),'#article/'+a.id,'ic_library');
}
function resource(key){
 if(cxByKey.has(key))return cxLink(cxByKey.get(key));
 if(key==='radiology')return row(radTitle(),t('Порівняння знимків і вимірювання','Compare and measure images'),'#radiology','ic_compare');
 const system=atlas.systems.find(s=>'atlas:'+s.id===key);
 if(system)return systemRow(system);
 const c=all.find(c=>c.id===key);
 if(c)return scoreRow(c);
 const article=articles.find(a=>'article:'+a.id===key);
 if(article)return articleRow(article);
 const s=sections.find(s=>'site:'+s[0]===key);
 if(s)return row(t(s[1],s[2]),t('Браузер','Browser'),site+s[3],s[4]);
 return null;
}
function backLink(text,url){
 const a=link(text,url,'back-link');
 a.setAttribute('aria-label',text||t('Назад','Back'));
 a.prepend(image('ic_back'));
 return a;
}
function star(key,title=''){
 const b=button('',()=>{toggle(key);sync()});
 function sync(){
  const isSaved=saved.includes(key);
  b.replaceChildren(image(isSaved?'ic_bookmark_on':'ic_bookmark'),isSaved?t('Збережено','Saved'):t('Зберегти','Save'));
  b.setAttribute('aria-pressed',String(isSaved));
  b.setAttribute('aria-label',title?t('Закладка — ','Bookmark — ')+title:t('У закладках','Bookmarked'));
 }
 sync(); return b;
}
// Labeled controls stay available to keyboard and screen-reader users on compact screens.
function iconButton(icon,label,action){
 const b=append(button(null,action),image(icon));
 b.className='icon-action';
 b.setAttribute('aria-label',label);
 b.title=label;
 return b;
}
function sectionHeading(m,title,back='#home',action=null){
 const a=backLink('',back);
 a.setAttribute('aria-label',t('Назад','Back'));
 append(m,append(h('div',null,'section-heading'),a,h('h1',title),action));
}
function pinRow(a,key){
 const title=a.querySelector('strong').textContent;
 const pin=star(key,title);
 pin.classList.add('pin');
 a.lastElementChild.remove();
 return append(h('div',null,'entry-row'),a,pin);
}
function searchField(input,local=true){
 const field=append(h('div',null,'search-field'),image('ic_search'),input);
 if(!local)return field;
 field.classList.add('local-search');
 const clear=iconButton('ic_close',t('Очистити пошук','Clear search'),()=>{
  input.value='';
  input.dispatchEvent(new Event('input',{bubbles:true}));
  input.focus({preventScroll:true});
 });
 clear.classList.add('clear-search');
 const sync=()=>{clear.hidden=!input.value};
 input.addEventListener('input',sync);
 input.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  if(e.key==='Enter'){e.preventDefault();input.blur()}
  if(e.key==='Escape'&&input.value){e.preventDefault();clear.click()}
 });
 sync();field.append(clear);
 return field;
}
function searchView(m,id,label,filter){
 const body=h('div',null,'results'), status=h('span',null,'sr-only');
 status.setAttribute('role','status');
 const input=searchBox(label,refresh);
 if(id==='home')input.placeholder=t('Пошук на пристрої','Search on device');
 input.autocomplete='off';
 input.value=queries[id];
 function refresh(q){
  queries[id]=q;
  body.replaceChildren();
  const count=filter(body,q.trim());
  if(q.trim()&&!count&&['home','library','calculators'].includes(id)){
   const options=searchAssist.suggestions(q,key=>id==='home'||(id==='library')===key.startsWith('article:'));
   if(options.length){
    const bar=h('div',null,'search-suggestions');
    const title=t('Можливо, ви мали на увазі','Did you mean');
    bar.setAttribute('role','group');bar.setAttribute('aria-label',title);
    append(bar,h('strong',title),...options.map(label=>button(label,()=>{
     input.value=label;
     input.dispatchEvent(new Event('input',{bubbles:true}));
     input.focus({preventScroll:true});
    })));
    body.replaceChildren(bar);
    status.textContent=title+' '+options.join(', ');
    return;
   }
  }
  status.textContent=q.trim()?t('Знайдено — ','Results — ')+count:'';
 }
 append(m,searchField(input),status,body);
 if(id==='home')globalThis.OrthoVoice?.attach(input,lang,image('ic_voice'));
 refresh(input.value);
}
// Gestures supplement real buttons. Leave screen edges to browser navigation,
// reject multiple fingers and never intercept scrolling or pinch zoom.
function horizontalSwipe(area,move){
 let start=null;
 area.classList.add('swipeable');
 area.onpointerdown=e=>{
  start=e.pointerType==='touch'&&e.isPrimary&&e.clientX>32&&e.clientX<innerWidth-32&&
   (window.visualViewport?.scale||1)<=1 ?
   {x:e.clientX,y:e.clientY,id:e.pointerId,time:e.timeStamp}:null;
 };
 area.onpointercancel=()=>{start=null};
 area.onpointerup=e=>{
  const first=start;start=null;
  if(!first||first.id!==e.pointerId||e.timeStamp-first.time>700)return;
  const dx=e.clientX-first.x,dy=e.clientY-first.y;
  if(Math.abs(dx)<66||Math.abs(dx)<2.5*Math.abs(dy))return;
  // A swipe starting on an option must never select that option on release.
  const skip=event=>{if(event.detail&&event.pointerType!=='mouse'){event.preventDefault();event.stopPropagation()}};
  area.addEventListener('click',skip,{capture:true,once:true});
  setTimeout(()=>area.removeEventListener('click',skip,true),300);
  move(dx>0?-1:1);
 };
}

const atlas=globalThis.orthoAtlas||{systems:[],regions:[]};
const atlasRegion=s=>atlas.regions.find(r=>r.id===s.region);
const populationLabel=id=>id==='adult'?t('Дорослі','Adults'):id==='child'?t('Діти','Children'):t('Усі','All');
const atlasIndex=new Map(atlas.systems.map(s=>[s.id,normalize([
 s.name,s.id,both(s.title),both(atlasRegion(s)),...s.keywords,
 s.population==='child'?'child children pediatric paediatric діти дитячий дитячі':'дорослі adult'
].join(' '))]));
// Cache the searchable metadata once per load. Build DOM rows only for matches.
function catalogEntry(kind,key,titles,index){
 return {kind,key,index,title:normalize(titles.join(' ')),names:[key,...titles].map(foldSearch)};
}
const directory=[
 catalogEntry('atlas','radiology',['Рентґенологічний атлас','Radiographic atlas'],normalize('рентґенологічний рентген рентґенограма атлас знімки знимки Пулюївські КТ radiology radiographic atlas x-ray compare landmarks вимірювання кут Кобба Бауманна Белера Ґіссана калібрування механічна вісь measure measurements angle Cobb Baumann Böhler Bohler Gissane TAD MAD HKA')),
 ...all.map(c=>catalogEntry('score',c.id,[c.title],scoreIndex.get(c.id))),
 ...articles.map(a=>catalogEntry('article','article:'+a.id,[a.title.uk,a.title.en],articleIndex.get(a.id))),
 ...atlas.systems.map(s=>catalogEntry('atlas','atlas:'+s.id,[s.name],atlasIndex.get(s.id)))
];
const byResource=new Map(directory.map(item=>[item.key,item]));
// Persist only known resource keys and article geometry. Never serialize a visit,
// a URL, free text, input values, classification answers or examination state.
function knownList(name,allowed){
 const list=get(name,[]);
 return Array.isArray(list)?[...new Set(list.filter(key=>allowed.has(key)))]:[];
}
let track=get('remember',true)!==false;
let recent=track?knownList('recent',byResource).slice(0,12):[];
let pins=knownList('pins',scoreIndex);
const marks=new Map();
const rawMarks=get('reading',[]);
if(track&&Array.isArray(rawMarks))for(const mark of rawMarks){
 if(!Array.isArray(mark)||![4,5].includes(mark.length))continue;
 if(mark.length===5&&(!Number.isInteger(mark[4])||mark[4]<-1||mark[4]>255))continue;
 const [id,index,ratio,y]=mark;
 if(articleIndex.has(id)&&Number.isInteger(index)&&index>=0&&index<256&&
   Number.isInteger(ratio)&&ratio>=0&&ratio<=1000&&Number.isInteger(y)&&y>0&&y<=1000000)
  marks.set(id,mark);
}
let leftHand=get('left',false)===true,feedback=get('feedback',true)===true;
const canPulse=typeof navigator.vibrate==='function';
function pulse(){
 if(feedback&&canPulse&&document.visibilityState==='visible'){
  try{navigator.vibrate(9)}catch{}
 }
}
document.addEventListener('click',event=>{
 if(event.isTrusted&&event.target.closest('#nav a,#language,.pin,.pin-tool,.score-reset,.score-progress button,.toolbar button[aria-pressed]'))pulse();
},true);
function applyHand(){document.body.classList.toggle('left-hand',leftHand)}
function visitResource(key){
 if(!track||!byResource.has(key)||recent[0]===key)return;
 recent=[key,...recent.filter(id=>id!==key)].slice(0,12);
 put('recent',recent);
}
let readingTimer=0;
function resumeSection(blocks,index){
 for(let i=index;i>=0;i--){
  const section=blocks[i]?.dataset.resumePart;
  if(section!==undefined)return Number(section);
 }
 return -1;
}
function recordPosition(){
 clearTimeout(readingTimer);
 const text=document.querySelector('article[data-guide]');
 if(!track||!text)return;
 const id=text.dataset.guide;
 if(scrollY<2){
  if(!marks.delete(id))return;
 }else{
  const edge=document.querySelector('.reader-tools').getBoundingClientRect().bottom+12;
  const blocks=Array.from(text.children);
  let index=blocks.findIndex(child=>child.getBoundingClientRect().bottom>edge);
  if(index<0)index=blocks.length-1;
  const rect=blocks[index].getBoundingClientRect();
  const ratio=Math.round(1000*Math.max(0,Math.min(1,(edge-rect.top)/Math.max(1,rect.height))));
  marks.delete(id);
  marks.set(id,[id,index,ratio,Math.round(scrollY),resumeSection(blocks,index)]);
 }
 put('reading',[...marks.values()]);
}
function restoreReading(){
 const text=document.querySelector('article[data-guide]');
 const mark=text&&marks.get(text.dataset.guide);
 if(!mark||!track)return false;
 let node=text.children[mark[1]];
 const shifted=mark.length===5&&mark[4]>=0&&(!node||resumeSection(text.children,mark[1])!==mark[4]);
 if(shifted)node=text.querySelector('[data-resume-part="'+mark[4]+'"]');
 if(!node)return false;
 const edge=document.querySelector('.reader-tools').getBoundingClientRect().bottom+12;
 const rect=node.getBoundingClientRect();
 const y=scrollY+rect.top+(shifted?0:rect.height*mark[2]/1000)-edge;
 window.scrollTo(0,Math.max(0,!shifted&&mark[2]===0?Math.min(y,mark[3]):y));
 lastY=scrollY;travel=0;
 updateReader();
 return true;
}
window.addEventListener('pagehide',recordPosition);
document.addEventListener('visibilitychange',()=>{if(document.hidden)recordPosition()});
function clearRecent(){
 clearTimeout(readingTimer);
 marks.clear();recent=[];
 for(const key of ['recent','reading'])try{localStorage.removeItem('ortho.'+key)}catch{}
}
let expandRecent=false;
function quickHome(body,shortcuts){
 const resume=track?[...marks.keys()].pop():null;
 if(resume){
  const guide=articles.find(a=>a.id===resume);
  const part=marks.get(resume)[4];
  const section=guide.sections[part];
  const detail=section?' · '+(part+1)+'/'+guide.sections.length+' · '+l(section.title):
   part===guide.sections.length?' · '+t('Клінічний випадок','Clinical case'):
   part===guide.sections.length+1?' · '+t('Першоджерела','References'):'';
  const link=row(t('Продовжити читання','Continue reading'),l(guide.title)+detail,'#article/'+resume,'ic_library');
  link.classList.add('continue-guide');
  if(resumeFirst)body.prepend(link);else body.append(link);
 }
 if(pins.length){
  const quick=h('div',null,'pinned-tools links');
  for(const id of pins){
   const item=all.find(c=>c.id===id);
   quick.append(link(item.title,'#calc/'+id,'button'));
  }
  append(body,h('h2',t('Закріплені інструменти','Pinned tools')),quick);
 }
 const items=recent.filter(key=>key!=='article:'+resume&&!pins.includes(key)&&!shortcuts.includes(key));
 if(items.length){
  const group=h('section',null,'recent-items');
  const title=h('h2',t('Нещодавно відкриті','Recently opened'),'shortcut-heading');
  function show(){
   group.replaceChildren(title,...items.slice(0,expandRecent?items.length:3).map(resource));
   if(items.length>3){
    more.textContent=expandRecent?t('Згорнути','Show less'):t('Усі','View all');
    more.setAttribute('aria-expanded',String(expandRecent));
   }
  }
  const more=button(null,()=>{expandRecent=!expandRecent;show();more.focus({preventScroll:true})});
  if(items.length>3)title.append(more);
  show();
  body.append(group);
 }
}
// The local list contains stable IDs only. Preserve every destination after upgrades.
const homeTitles={
 duty:['Чергування','On call'],radiology:['Рентґенологічний атлас','Radiographic atlas'],
 notes:['Медична документація','Clinical documentation'],atlas:['Атлас класифікацій','Classification atlas'],
 calculators:['Клінічні калькулятори','Clinical calculators'],library:['Статті','Articles']
};
const homeDefault=Object.keys(homeTitles);
function knownModules(order){
 return [...new Set([...(Array.isArray(order)?order.filter(key=>homeDefault.includes(key)):[]),...homeDefault])];
}
let homeOrder=knownModules(get('homeOrder',[]));
let compactHome=get('compactHome',false)===true;
let resumeFirst=get('resumeFirst',false)===true;
let fixedPanels=get('fixedPanels',false)===true;
function homeSettings(){
 const box=h('section',null,'settings-card home-settings');
 const details=h('details'),title=h('summary',t('Порядок розділів','Section order'));
 const list=h('ol',null,'module-order');
 const status=h('span',null,'sr-only');
 status.setAttribute('role','status');
 const reset=button(t('Відновити початковий порядок','Restore default order'),()=>{
  homeOrder=homeDefault.slice();save();title.focus({preventScroll:true});
 });
 reset.className='order-reset';
 function save(key,delta){
  put('homeOrder',homeOrder);
  draw();
  if(key){
   const row=list.querySelector('[data-module="'+key+'"]');
   const choice=row.querySelector('[data-move="'+delta+'"]:enabled')||row.querySelector('button:enabled');
   choice.focus({preventScroll:true});choice.scrollIntoView({block:'nearest'});
  }
  const saved=get('homeOrder',null);
  status.className=Array.isArray(saved)&&saved.join()===homeOrder.join()?'sr-only':'muted';
  status.textContent=status.className==='muted'?t('Зміни діють лише до закриття сторінки.',
    'Changes apply only while this page is open.'):
    key?t(...homeTitles[key])+' · '+(homeOrder.indexOf(key)+1)+' / '+homeOrder.length:
    t('Початковий порядок відновлено','Default order restored');
 }
 function draw(){
  list.replaceChildren();
  homeOrder.forEach((key,i)=>{
   const name=t(...homeTitles[key]),row=h('li');
   row.dataset.module=key;
   const move=delta=>{
    const target=i+delta,dir=delta<0?t('Вище','Move up'):t('Нижче','Move down');
    const b=iconButton(delta<0?'ic_up':'ic_down',dir+' · '+name,()=>{
     if(target<0||target>=homeOrder.length)return;
     homeOrder.splice(i,1);homeOrder.splice(target,0,key);save(key,delta);
    });
    b.dataset.move=delta;b.disabled=target<0||target>=homeOrder.length;
    return b;
   };
   list.append(append(row,h('span',name),append(h('div',null,'order-arrows'),move(-1),move(1))));
  });
  reset.disabled=homeOrder.every((key,i)=>homeDefault[i]===key);
 }
 draw();
 append(details,title,h('p',t('Під час активного огляду «Чергування» тимчасово стоїть першим.',
  'On call moves to the top while an assessment is active.'),'muted'),list,reset,status);
 function toggle(id,label,checked,onChange){
  const field=h('input');field.type='checkbox';field.id=id;field.setAttribute('role','switch');field.checked=checked;
  field.onchange=()=>{onChange(field.checked);put(id,field.checked)};
  return append(h('label',null,'quick-switch'),h('span',label),field);
 }
 return append(box,h('h2',t('Головний екран','Home screen')),
  toggle('compactHome',t('Лише назви розділів','Section titles only'),compactHome,v=>compactHome=v),
  toggle('resumeFirst',t('Продовження читання під пошуком','Resume reading below search'),resumeFirst,v=>resumeFirst=v),
  details);
}

function quickSettings(){
 const section=append(h('section',null,'settings-card quick-settings'),h('h2',t('Керування','Controls')));
 function option(name,title,value,apply,disabled=false){
  const input=h('input');input.type='checkbox';input.id=name;
  input.checked=value;input.disabled=disabled;
  input.setAttribute('role','switch');
  input.onchange=()=>apply(input.checked);
  section.append(append(h('label',null,'quick-switch'),h('span',title),input));
 }
 option('left-hand',t('Режим лівої руки','Left-handed mode'),leftHand,on=>{
  leftHand=on;put('left',on);applyHand();
 });
 option('fixedPanels',t('Панелі завжди видимі під час читання','Keep controls visible while reading'),fixedPanels,on=>{
  fixedPanels=on;put('fixedPanels',on);resetDock(readingScroll);
 });
 option('feedback',t('Тактильний відгук','Haptic feedback'),feedback&&canPulse,on=>{
  feedback=on;put('feedback',on);if(on)pulse();
 },!canPulse);
 section.append(h('small',canPulse?t('Вібрація залежить від пристрою та браузера.','Vibration depends on your device and browser.'):
  t('Цей браузер не підтримує вібрацію.','This browser does not support vibration.'),'muted'));
 const clear=button(t('Очистити недавні матеріали','Clear recent items'),()=>{
  if(confirm(t('Очистити історію матеріалів і позиції читання?','Clear recent items and reading positions?'))){
   clearRecent();clear.disabled=true;
  }
 });
 clear.id='clear-recent';
 clear.disabled=!recent.length&&!marks.size;
 option('remember-recent',t('Недавні матеріали й позиція читання','Recent items and reading position'),track,on=>{
  track=on;put('remember',on);
  if(!on){clearRecent();clear.disabled=true}
 });
 return append(section,h('small',t('Лише на цьому пристрої. Вимкнення очистить історію матеріалів і позиції читання. Закладки та закріплені шкали залишаться.',
  'Only on this device. Turning this off clears recent items and reading positions. Bookmarks and pinned tools stay.'),'muted'),clear);
}
function toolRow(c){
 const item=pinRow(scoreRow(c),c.id);
 const pinned=pins.includes(c.id);
 const name=(pinned?t('Відкріпити','Unpin'):t('Закріпити','Pin'))+' · '+c.title;
 const pin=iconButton('ic_pin',name,()=>{
  pins=pinned?pins.filter(id=>id!==c.id):[c.id,...pins];
  put('pins',pins);
  const y=scrollY;
  const input=document.querySelector('main input[type=search]');
  input.dispatchEvent(new Event('input'));
  window.scrollTo(0,y);
  const next=document.querySelector('[data-tool-pin="'+c.id+'"]');
  next?.focus({preventScroll:true});
  if(next?.matches(':focus-visible'))next.scrollIntoView({block:'nearest'});
 });
 pin.classList.add('pin-tool');pin.dataset.toolPin=c.id;
 pin.setAttribute('aria-pressed',String(pinned));
 item.lastElementChild.before(pin);
 return item;
}
function relatedTools(text,id,fromDuty){
 const links=h('div',null,'links related-tools');
 for(const key of globalThis.orthoShortcuts?.[id]||[]){
  if(key==='exam')links.append(append(link('','#exam','button'),image('ic_exam'),t('Нейроваскулярний огляд','Neurovascular exam')));
  else if(key.startsWith('atlas:')){
   const s=atlas.systems.find(s=>'atlas:'+s.id===key);
   if(s)links.append(append(link('','#atlas/'+s.id,'button'),image('ic_atlas'),s.name));
  }else{
   const c=all.find(c=>c.id===key);
   if(c)links.append(append(link('',(fromDuty?'#duty/calc/':'#calc/')+key,'button'),image(iconMap[key]),c.title));
  }
 }
 if(procedureGuide&&['dislocations','distal-radius'].includes(id))
  links.append(append(link('','#procedure/ketamine','button'),image('ic_exam'),t('Кетамін · седація при репозиції','Ketamine · sedation for reduction')));
 if(links.childElementCount)text.append(links);
}
function scoreCopy(c,r){
 const title=t('Копіювати результат','Copy result');
 const caution=c.id==='traction'?t('Контроль: вісь, довжина, шкіра, нейроваскулярний статус.','Monitor alignment, length, skin and neurovascular status.'):r.safety;
 const text=[...new Set([c.title,r.result,r.meaning,caution].filter(Boolean))].join('\n');
 const copy=button('',async()=>{
  if(!copy.isConnected)return;
  let ok=false;
  try{await navigator.clipboard.writeText(text);ok=true}catch{
   if(!copy.isConnected)return;
   const area=h('textarea');area.value=text;area.readOnly=true;
   area.className='copy-fallback';area.setAttribute('aria-label',title);
   copy.after(area);area.select();
   try{ok=document.execCommand('copy')}catch{}
   if(ok){area.remove();copy.focus({preventScroll:true})}
   else{copy.disabled=true;area.focus();area.select()}
  }
  if(!copy.isConnected)return;
  if(ok)pulse();
  copy.replaceChildren(image('ic_copy'),ok?t('Скопійовано','Copied'):t('Скопіюйте виділений текст','Copy the selected text'));
  if(ok)setTimeout(()=>{if(copy.isConnected)copy.replaceChildren(image('ic_copy'),title)},1800);
 });
 copy.className='copy-score';
 return append(copy,image('ic_copy'),title);
}

const atlasTitle=()=>t('Атлас класифікацій','Classification atlas');
const filters={region:'all',population:'all'};
let branch=null;
function systemRow(s){
 const a=row(s.name,l(s.title)+' · '+populationLabel(s.population),'#atlas/'+s.id,atlasRegion(s).icon);
 a.dataset.system=s.id;
 return a;
}
const radTitle=()=>t('Рентґенологічний атлас','Radiographic atlas');
const radRow=()=>primaryRow(radTitle(),t('Порівняння знимків, позначення й вимірювання','Compare images, landmarks and measurements'),'#radiology','ic_compare');
const radState={};
let radViewer=null,radReturn=null,radOrigin='#home';
function closeRadiology(){
 if(!radViewer)return;
 radViewer.destroy();radViewer=null;
 document.documentElement.classList.remove('rad-lock');
 document.removeEventListener('keydown',radKey);
}
function radKey(e){
 if(e.key==='Escape'&&radViewer&&radViewer.back())e.preventDefault();
}
function radiology(m,id){
 if(radState.id!==id){radState.compare='';radState.marks=false}
 Object.assign(radState,{id,lang,font,theme:document.documentElement.dataset.theme,fullscreen:false});
 const host=h('div');host.id='rad-host';m.append(host);
 const shadow=host.attachShadow({mode:'open'}),root=h('div');
 append(shadow,h('style',globalThis.orthoRadCSS),root);
 shadow.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(a?.hash.startsWith('#article/'))radReturn={detail:a.hash,source:location.hash};
 });
 radViewer=OrthoRad.mount(root,{
  state:radState,articles,normal:globalThis.orthoNormal,
  src:f=>f.file?globalThis.orthoNormalImages[f.id]:globalThis.orthoStudies[f.id],
  guide:slug=>'#article/'+slug,exit:()=>{location.hash=radOrigin},
  route:next=>{
   const hash='#radiology'+(next?'/'+next:'');
   if(next&&location.hash.startsWith('#radiology/')){
    history.replaceState(history.state,'',hash);radState.id=next;
    radViewer.render();window.scrollTo(0,0);document.title=root.querySelector('h1').textContent+' · OrthoTrauma';
   }else if(!next&&history.state?.fromRadiology)history.back();
   else location.hash=hash;
  },
  full:()=>{
   radState.fullscreen=!radState.fullscreen;
   document.documentElement.classList.toggle('rad-lock',radState.fullscreen);
   radViewer.size();
  }
 });
 document.addEventListener('keydown',radKey);
}

function atlasList(m){
 sectionHeading(m,atlasTitle());
 m.append(radRow());
 const input=searchBox(t('Назва або ділянка','Name or region'),refresh);
 input.autocomplete='off';input.value=queries.atlas;
 const status=h('strong');status.setAttribute('role','status');
 const list=h('div',null,'atlas-list');
 const controls=[];
 function group(key,title,items){
  const parent=h('div',null,'atlas-'+key);
  parent.setAttribute('role','group');parent.setAttribute('aria-label',title);
  for(const item of items){
   const b=button('',()=>{filters[key]=item.id;refresh()});
   b.dataset[key]=item.id;
   if(item.icon)b.append(image(item.icon));
   const label=l(item);
   // Keep search, accessible names and the shared JSON free of discretionary hyphens.
   b.setAttribute('aria-label',label);
   b.append(h('span',label.replace('Гомілковостопний','Гомілково\u00adстопний').replace('Кульшовий','Кульшо\u00adвий')));
   controls.push({key,b});
   parent.append(b);
  }
  return parent;
 }
 const clear=button(t('Скинути','Clear filters'),()=>{
  filters.region=filters.population='all';input.value='';input.dispatchEvent(new Event('input'));input.focus();
 });
 clear.id='atlas-clear';
 function refresh(){
  queries.atlas=input.value;
  for(const {key,b} of controls)b.setAttribute('aria-pressed',String(b.dataset[key]===filters[key]));
  const search=catalogSearch(input.value);
  const available=atlas.systems.filter(s=>(filters.population==='all'||filters.population===s.population)&&
   search.test(atlasIndex.get(s.id)));
  const totals=new Map([['all',available.length]]);
  for(const system of available)totals.set(system.region,(totals.get(system.region)||0)+1);
  const found=available.filter(s=>filters.region==='all'||filters.region===s.region);
  status.textContent=t('Класифікації','Classifications')+' · '+found.length;
  clear.disabled=!queries.atlas&&filters.region==='all'&&filters.population==='all';
  for(const {key,b} of controls){
   if(key!=='region')continue;
   let count=b.querySelector('.region-total');
   if(!count){count=h('small',null,'region-total');b.append(count)}
   count.textContent=totals.get(b.dataset.region)||0;
   b.setAttribute('aria-label',b.querySelector('span:not(.glyph)').textContent.replaceAll('\u00ad','')+' · '+count.textContent);
  }
  list.replaceChildren(...found.map(s=>pinRow(systemRow(s),'atlas:'+s.id)));
  if(!found.length)list.append(h('p',t('Збігів немає. Змініть ділянку, вік або пошуковий запит.',
   'No matches. Try another region, age group or search term.'),'muted'));
 }
 append(m,searchField(input),
  group('population',t('Вікова група','Age group'),['all','adult','child'].map(id=>({id,[lang]:populationLabel(id)}))),
  group('region',t('Ділянка','Region'),[{id:'all',icon:'ic_atlas',uk:'Усі ділянки',en:'All regions'},...atlas.regions]),
  append(h('div',null,'atlas-count'),status,clear),list);
 refresh();
}
function atlasDetail(m,id){
 const s=atlas.systems.find(item=>item.id===id);
 if(!s){branch=null;return atlasList(m)}
 visitResource('atlas:'+id);
 if(branch?.id!==id)branch={id,path:[]};
 const path=branch.path;
 const area=h('section',null,'atlas-surface');
 const history=h('section',null,'atlas-history');
 const safety=h('p',l(s.safety),'urgent');
 const pitfall=append(h('section',null,'atlas-pitfall'),
  h('h2',t('Типова помилка','Common pitfall')),h('p',l(s.pitfall)));
 const refs=append(h('details'),h('summary',t('Джерела онлайн','Online references')),
  h('p',t('Дата перегляду — ','Reviewed on ')+s.reviewed,'muted'));
 for(const source of s.sources)if(source.url.startsWith('https://'))refs.append(append(h('p'),link(source.label,source.url)));
 const title=append(h('div',null,'atlas-heading'),image(atlasRegion(s).icon),
  append(h('div'),h('small',l(atlasRegion(s))+' · '+populationLabel(s.population)),h('h1',s.name)));
 const intro=append(h('div',null,'atlas-intro'),title,h('strong',l(s.title)),h('p',l(s.scope)));
 const imaging=append(h('div',null,'atlas-imaging'),h('h2',t('Візуалізація','Imaging')),h('p',l(s.imaging)));
 const toolbar=append(h('div',null,'toolbar'),backLink(t('Атлас','Atlas'),'#atlas'),star('atlas:'+s.id));
 append(m,toolbar,intro,safety,imaging,area,history,pitfall,refs,
  h('p',t('Відповіді очищаються після виходу з класифікації. Закладка зберігає лише назву системи.',
   'Leaving the classification clears your answers. Bookmarks save only the system.'),'muted'));
 function revise(index){
  path.splice(index);paint(true);
 }
 function paint(focus){
  area.replaceChildren();history.replaceChildren();
  const last=path[path.length-1],current=last?last.option?.to:'start';
  const step=s.steps.find(item=>item.id===current);
  const result=s.results.find(item=>item.id===current);
  const header=h('div',null,'atlas-progress');
  const previous=button(t('Назад','Back'),()=>revise(path.length-1));
  previous.prepend(image('ic_back'));previous.id='atlas-back';previous.disabled=!path.length;
  const reset=iconButton('ic_reload',t('Спочатку','Restart'),()=>revise(0));
  reset.id='atlas-reset';reset.disabled=!path.length;
  append(header,previous,h('strong',step?t('Крок ','Step ')+(path.length+1):t('Висновок','Outcome')),reset);
  area.append(header);
  const heading=h('h2');heading.tabIndex=-1;
  const unsure=t('Не можу визначити','Cannot determine');
  if(step){
   heading.id='atlas-question';heading.dataset.step=step.id;
   heading.textContent=l(step.question);
   append(area,heading,h('p',l(step.hint),'atlas-hint'));
   function choose(option){path.push({step,option});paint(true)}
   const choices=h('div',null,'atlas-choices');
   step.options.forEach((option,i)=>{
    const b=button('',()=>choose(option));
    b.dataset.choice=String(i);
    const number=h('span',String(i+1));number.setAttribute('aria-hidden','true');
    choices.append(append(b,number,h('span',l(option.label))));
   });
   const unknown=button(unsure,()=>choose(null));unknown.id='atlas-unsure';
   append(area,choices,unknown);
  }else{
   heading.id='atlas-result';
   heading.dataset.code=result?.code||'?';
   heading.textContent=result?(result.code==='?'?'':result.code+' · ')+l(result.title):
    t('Недостатньо даних для класифікації','Insufficient information to classify');
   const why=result?l(result.why):l(last.step.question)+' — '+unsure+'.';
   const check=result?l(result.check):l(last.step.hint)+' '+l(s.imaging);
   append(area,heading,h('h3',t('Обґрунтування','Rationale')),h('p',why),
    h('h3',t('Подальша оцінка','Further assessment')),h('p',check),
    h('p',l(s.safety),'urgent'));
  }
  // Keep urgent guidance visible at the outcome without duplicating the text.
  safety.hidden=!step;
  if(path.length){
   history.append(h('h2',t('Переглянути відповіді','Review answers')));
   for(const [i,entry] of path.entries()){
    const b=button('',()=>revise(i));
    b.dataset.revise=String(i);
    const label=entry.option?l(entry.option.label):unsure;
    append(b,append(h('span'),h('small',(i+1)+' · '+l(entry.step.question)),h('strong',label)),
     h('span',t('Змінити','Edit')));
    history.append(b);
   }
   history.append(h('p',t('Проведіть праворуч по блоку запитання або висновку, щоб повернутися на крок.',
    'Swipe right on the question or outcome to go back one step.'),'touch-hint muted'));
  }
  if(focus){heading.focus({preventScroll:true});area.scrollIntoView({block:'start'})}
 }
 horizontalSwipe(area,direction=>{if(direction===-1&&path.length)revise(path.length-1)});
 paint(false);
}

// Medication results open their own offline reader. Its stars live in ortho.medPins.
const diabetesPath='meds/diabetes';
const orthoPath='meds/ortho';
const clinicalTools=[
 ['wells-dvt','ic_vte','Wells DVT ТГВ тромбоз глибоких вен Веллс Веллса Велс Велса Уеллс Уеллса Уелс Уелса ймовірність нижніх кінцівок deep venous thrombosis'],
 ['wells-pe','ic_vte','Wells PE ТЕЛА Веллс Веллса Велс Велса Уеллс Уеллса Уелс Уелса легенева емболія pulmonary thromboembolism'],
 ['trip-cast','ic_vte','TRiP cast tripcast гіпс ґіпс іммобілізація ризик тромбозу orthosis brace VTE risk'],
 ['four-ts','ic_score','4Ts 4T 4Т ГІТ HIT гепарин тромбоцити тромбоцитопенія heparin platelet fall thrombocytopenia PF4'],
 ['iv-iron','ic_score','Ferinject Monofer Hb Fe залізо заліза ферінжект монофер анемія карбоксимальтоза деризомальтоза iron anaemia anemia infusion ferric carboxymaltose derisomaltose calculator'],
 ['apfel','ic_score','Apfel Апфель Апфеля PONV ПОНБ ПНБ ризик блювота після операції risk post operative nausea vomiting'],
 ['dfi','ic_ankle','DFI IWGDF IDSA ступінь інфекції діабетична стопа інфекція тяжкість класифікація diabetic foot infection grade SIRS'],
 ['ulcer','ic_score','виразка площа рани діабетична стопа динаміка загоєння ulcer area wound area diabetic foot healing progress'],
 ['single','ic_score','одна доза маса вага разової дози single dose max maximum weight', ['Маса й межа разової дози','Weight and per-dose limit'], ['мг/кг разово','mg/kg per dose']],
 ['daily','ic_score','педіатрія діти дитяча добова доза pediatric paediatric children divided doses 24h', ['Дитячі дози за 24 години','Divided doses over 24 hours'], ['мг/кг/добу','mg/kg/day']],
 ['renal','ic_score','renal dose enoxaparin lovenox clexane клексан еноксапарин доза дозування профілактика ендопротезування нирки', ['Профілактика після ендопротезування','Prophylaxis after hip or knee replacement'], ['еноксапарин кліренс','enoxaparin CrCl']],
 ['local','ic_score','local anesthesia lignocaine plain максимальна доза лідокаїн інфільтрація місцева анестезія infiltration ceiling maximum', ['Інфільтраційна анестезія в дорослих','Adult infiltration anaesthesia'], ['ліміт лідокаїну','lidocaine limit']],
 ['infusion','ic_score','швидкість інфузія мкг кг хв мл год інфузійна помпа mcg kg min ml h hour rate syringe driver', ['Від мкг/кг/хв до мл/год','From mcg/kg/min to mL/h'], ['інфузомат','infusion pump']],
 ['dilute','ic_score','dilute solution concentration stock diluent C1V1 C2V2 розчинник концентрація розчину мг мл', ['Початкова й кінцева концентрації','Stock and target concentrations'], ['розведення','dilution']],
 ['mme','ic_score','морфін морфіну еквівалент опіоїди опіоїдів morphine equivalent opioid oral OME', ['Добова експозиція перорального опіоїду','Daily oral opioid exposure'], ['ММЕ','MME']],
 ['redose','ic_score','антибіотики повторне введення антибіотика повторна доза інтраопераційна профілактика antibiotic prophylaxis surgical intraoperative repeat', ['Час наступної профілактичної дози','Timing of the next prophylactic dose'], ['повторна профілактика','redose']],
 ['xa','ic_score','апіксабан ривароксабан едоксабан антикоагулянти ПОАК перерва операція Xa DOAC interruption apixaban rivaroxaban edoxaban surgery hold', ['Планова операція в дорослих','Elective adult surgery'], ['перерва Xa','DOAC interruption']],
 ['steroid','ic_score','стероїди глюкокортикоїди кортикостероїди перерахунок дози glucocorticoids steroids corticosteroid equivalence conversion', ['Системна протизапальна дія','Systemic anti-inflammatory potency'], ['еквівалент стероїдів','steroid conversion']]
];
// The independent article reader can run without the pharmacy bundle.
const toolNames=typeof globalThis.RxTools==='function'?
 [0,1].map(i=>new Map(RxTools((...pair)=>pair[i]).map(([id,name])=>[id,name]))):[];
const medIndex=globalThis.medCatalog?[
 catalogEntry('hub',orthoPath,['Ортопедія і травма','Orthopaedics & trauma','ортопедія','травма','травматологія','orthopaedics','orthopedics','ortho','trauma'],
  normalize('Ортопедія і травма травматологія ортопедія та травматологія невідкладна допомога операція операційна відділення чергування стаціонар переломи протоколи orthopaedics orthopedics orthopaedic orthopedic trauma ortho emergency emergencies surgery ward care on call inpatient fractures protocols')),
 catalogEntry('hub',diabetesPath,['Діабет і стопа','Diabetes & foot care','діабетична стопа','діабет','цукровий діабет','diabetic foot','diabetes','цд'],
  normalize('Діабет і стопа Diabetes & foot care діабетична стопа діабетичної стопи цукровий діабет diabetic foot diabetes цд iwgdf')),
 ...clinicalTools.filter(([id])=>toolNames.length===2&&toolNames.every(m=>m.has(id))).map(([id,icon,aliases,subtitle,exact])=>{
  const titles=toolNames.map(m=>m.get(id));
  const names=exact||aliases.split(' ').filter(a=>/^[A-ZА-ЯІЇЄ]{2,}$/.test(a));
  const kind=subtitle?'калькулятор розрахунок calculator':'шкала score';
  const index=normalize([...titles,id,...names,aliases,kind].join(' '));
  return {...catalogEntry('rx-tool','meds/t/'+id,[...titles,id,...names],index),titles,icon,subtitle};
 }),
 ...['protocols','drugs'].flatMap(kind=>(globalThis.medCatalog?.[kind]||[]).map(item=>{
  const titles=item.title||item.name;
  const key='meds/'+(item.title?'p/':'d/')+item.id;
  return {...catalogEntry(kind,key,[...titles,item.id],normalize([...titles,item.id,item.keywords||''].join(' '))),titles};
 }))
]:[];
function medicationRow(item){
 if(item.key===orthoPath)return row(t('Ортопедія і травма','Orthopaedics & trauma'),
  t('Невідкладна допомога, операція, відділення','Emergencies, surgery and ward care'),'#'+orthoPath,'ic_bone');
 if(item.kind==='rx-tool')return row(t(...item.titles),item.subtitle?t(...item.subtitle):t('Клінічний інструмент','Clinical tool'),'#'+item.key,item.icon);
 if(item.key===diabetesPath)return row(t('Діабет і стопа','Diabetes & foot care'),
  t('Виразка, інфекція, ішемія та глікемія','Ulcers, infection, ischaemia and glucose'),'#'+diabetesPath,'ic_ankle');
 const title=t(...item.titles),key=item.key.slice('meds/'.length);
 const a=row(title,item.kind==='protocols'?t('Протокол','Protocol'):t('Препарат','Medicine'),'#'+item.key,'nav_bottom_meds');
 if(!globalThis.MedicationReader?.hasPin)return a;
 const pin=button('',()=>{MedicationReader.togglePin(key);sync()});
 pin.className='pin';
 function sync(){
  const active=MedicationReader.hasPin(key);
  pin.replaceChildren(image(active?'ic_bookmark_on':'ic_bookmark'));
  pin.setAttribute('aria-pressed',String(active));
  pin.setAttribute('aria-label',t('Обране в медикаментах · ','Saved in Medications · ')+title);
  pin.title=active?t('Прибрати з обраного в медикаментах','Remove from saved medications'):t('Зберегти в медикаментах','Save in Medications');
 }
 sync();
 a.lastElementChild.remove();
 return append(h('div',null,'entry-row'),a,pin);
}
// The browser receives the same Kotlin data, reference indices and dose ceiling
// as the Android screens. Keep transient numeric input out of navigation state.
const procIds=['safety','digit','radius','shoulder','hand','hip','child','review','ketamine','last'];
const procedureGuide=api?.procedures?{uk:api.procedures('uk'),en:api.procedures('en')}:null;
const procedureLinks=procedureGuide?[
 ...procIds.map((id,i)=>{
  const a=procedureGuide.uk.topics[i],b=procedureGuide.en.topics[i];
  const names=[a.title,b.title];
  return catalogEntry('procedure','procedure/'+id,names,normalize([id,...names,a.area,b.area,
   'блокада блокади аналгезія знеболення block analgesia reduction',i===8?'седація sedation кетаміну доза дозування калькулятор dose calculator':i===5?'бупівакаїн ропівакаїн bupivacaine ropivacaine':'' ].join(' ')));
 }),
 catalogEntry('procedure','procedure/tourniquet',['Травматичний джгут','Trauma tourniquet'],
  normalize('джгут турнікет гемостаз кровотеча tourniquet trauma haemorrhage hemorrhage windlass')),
 catalogEntry('procedure','procedure/dose',['Доза лідокаїну','Lidocaine dose'],
  normalize('доза лідокаїну лідокаїн lidocaine lignocaine dose ceiling'))
]:[];
function procedureRow(item){
 const id=item.key.split('/')[1],topic=procedureGuide[lang].topics[procIds.indexOf(id)];
 const label=id==='dose'?t('Доза лідокаїну','Lidocaine dose'):t('Джгут при травмі','Trauma tourniquet');
 return row(topic?.title||label,topic?.area||t('Чергування','On call'),'#'+item.key,
  id==='dose'?'ic_scale':id==='tourniquet'?'ic_heart':'ic_exam');
}
function doseCeiling(m){
 const box=h('div',null,'procedure-card'),out=h('output');
 out.setAttribute('aria-live','polite');
 append(box,h('h2',t('Лідокаїн без адреналіну','Plain lidocaine')),h('p',t(
  'Для цієї схеми межа 3 мг/кг, сумарно до 200 мг. Лише для маси 10–250 кг. Врахуйте інфільтрацію шкіри та всі місця введення. При ожирінні визначте розрахункову масу за протоколом.',
  'Ceiling for this pathway 3 mg/kg, 200 mg total. Dosing weight 10–250 kg. Include skin infiltration and every site. In obesity use the protocol dosing weight.')),
  h('p',t('Не застосовуйте за підвищеного ризику токсичности, невідомої попередньої дози чи після інших місцевих анестетиків.',
   'Do not use with increased toxicity risk, an unknown prior dose or other local anaesthetics.'),'urgent'));
 const fields=[t('Маса, кг','Weight, kg'),t('Уже введено, мг','Already given, mg')].map(name=>{
  const input=h('input');
  input.inputMode='decimal';input.autocomplete='off';
  input.addEventListener('input',update);
  box.append(append(h('label',name),input));
  return input;
 });
 function update(){
  const [kg,mg]=fields.map(el=>/^[0-9]{1,4}(?:[.,][0-9]{1,2})?$/.test(el.value)?Number(el.value.replace(',','.')):NaN);
  const left=api.lidocaineLeft(kg,mg);
  const vol=d=>String(Math.floor(left*10/d)/10).replace('.',t(',','.'));
  out.classList.toggle('urgent',left===0);
  out.textContent=left==null?t('Перевірте обидва значення. Введіть 0 лише за підтвердженої відсутности попередніх доз.',
   'Check both values. Enter zero only if you confirmed that no previous dose was given.'):
   left===0?t('Більше не вводьте. Перевірте сумарну дозу й ознаки LAST.','Do not give more. Check cumulative dose and signs of LAST.'):
   t('Залишок до межі ≤ '+left+' мг. 1% ≤ '+vol(10)+' мл АБО 2% ≤ '+vol(20)+' мл.',
     'Remaining ceiling ≤ '+left+' mg. 1% ≤ '+vol(10)+' mL OR 2% ≤ '+vol(20)+' mL.');
 }
 update();
 append(box,out,h('p',t('1% = 10 мг/мл. 2% = 20 мг/мл. Обирайте найменший дієвий об’єм. Не додавайте обидва варіянти.',
  '1% = 10 mg/mL. 2% = 20 mg/mL. Use the smallest effective volume. Do not add the alternatives.')));
 m.append(box);
}
// Inline tools use the same immutable form definitions and validation as Compose.
function articleTool(...ids){
 const forms=ids.map(id=>api.articleForm(id,lang));
 const title=ids.length===1?forms[0].title:t('Кетамін · початкова доза','Ketamine · initial dose');
 const trigger=button('',()=>{
  const sheet=h('dialog',null,'article-calculation'),pane=h('div',null,'calculation-body');
  sheet.setAttribute('aria-label',title);
  const close=iconButton('ic_close',t('Закрити','Close'),()=>sheet.close());
  const bar=append(h('div',null,'calculation-title'),h('strong',title),close);
  const inputs=h('div');
  function choose(index){
   const meta=forms[index],id=ids[index];
   const form=h('form'),out=h('output');
   form.autocomplete='off';
   out.setAttribute('aria-live','polite');
   function clear(){
    out.replaceChildren();out.hidden=true;
   }
   if(meta.phases){
    const list=h('ol',null,'txa-steps');
    for(const phase of meta.phases)list.append(h('li',phase));
    form.append(list);
   }
   form.append(h('p',meta.note,'calculation-note'));
   const fields=meta.fields.map(field=>{
    const input=h(field.options.length?'select':'input');
    if(field.options.length){
     input.append(new Option(t('Оберіть','Choose'),''));
     for(const value of field.options)input.append(new Option(value,value));
    }else{
     input.inputMode=field.whole?'numeric':'decimal';input.placeholder=field.range;
     input.autocomplete='off';input.spellcheck=false;
    }
    form.append(append(h('label',field.label),input));
    return input;
   });
   const confirm=h('input');confirm.type='checkbox';
   if(meta.confirm)form.append(append(h('label',null,'calculation-check'),confirm,h('span',meta.confirm)));
   const submit=h('button',t('Розрахувати','Calculate'),'calculation-run');
   submit.type='submit';
   const reset=button(t('Скинути','Reset'),()=>{form.reset();clear();fields[0].focus()});
   append(form,append(h('div',null,'calculation-actions'),submit,reset),out);
   function changed(event){
    clear();
    if(event.target!==confirm)confirm.checked=false;
   }
   form.addEventListener('input',changed);
   form.addEventListener('change',changed);
   form.onsubmit=e=>{
    e.preventDefault();
    const result=api.articleResult(id,lang,fields.map(el=>el.value),confirm.checked);
    clear();out.hidden=false;out.classList.toggle('invalid',!result.valid);
    if(result.valid)out.append(h('strong',result.value));
    if(result.band){
     const band=result.band,track=h('span',null,'urine-axis'),target=h('i'),dot=h('b');
     track.setAttribute('aria-hidden','true');
     target.style.left=band.low*100+'%';target.style.width=(band.high-band.low)*100+'%';
     dot.style.left=band.observed*100+'%';
     append(out,append(track,target,dot),h('small',t(
      'Смуга — цільовий діурез. Точка — виміряний, мл/год.',
      'Band shows the urine target. Dot shows measured output in mL/h.')));
    }
    out.append(h('span',result.detail));
    submit.focus({preventScroll:true});
    out.scrollIntoView({block:'nearest'});
   };
   clear();
   form.dataset.calculation=id;
   if(meta.url)form.append(link(meta.source,meta.url,'calculation-source'));
   inputs.replaceChildren(form);
  }
  if(ids.length>1){
   const choices=h('div',null,'calculation-routes');
   choices.setAttribute('role','group');
   choices.setAttribute('aria-label',t('Шлях введення','Route'));
   forms.forEach((meta,i)=>{
    const option=button(meta.title,()=>{
     if(option.getAttribute('aria-pressed')==='true')return;
     [...choices.children].forEach(b=>b.setAttribute('aria-pressed',String(b===option)));
     choose(i);
    });
    option.setAttribute('aria-pressed','false');
    choices.append(option);
   });
   append(pane,h('p',t('Оберіть показання і шлях введення','Select indication and route')),choices);
  }else choose(0);
  pane.append(inputs);
  append(sheet,bar,pane);
  sheet.addEventListener('close',()=>{
   sheet.remove();
   if(trigger.isConnected)trigger.focus({preventScroll:true});
  },{once:true});
  $('main').append(sheet);
  sheet.showModal();
 });
 trigger.className='article-tool';
 trigger.dataset.tools=ids.join(' ');
 trigger.setAttribute('aria-haspopup','dialog');
 append(trigger,image('nav_bottom_calc'),h('span',title),image('ic_chevron'));
 return trigger;
}
function ketamineTiming(){
 const figure=h('figure',null,'procedure-card sedation-bands');
 figure.append(h('figcaption',t('Діти · час дії кетаміну','Children · ketamine timing')));
 for(const chart of api.sedationCharts(lang)){
  figure.append(h('strong',chart.title));
  for(const row of chart.rows){
   const track=h('span',null,'time-axis'),range=h('i');
   track.setAttribute('aria-hidden','true');
   range.style.left=(100*row.low/chart.limit)+'%';
   range.style.width=(100*(row.high-row.low)/chart.limit)+'%';
   figure.append(append(h('div'),h('span',row.route),append(track,range),h('span',row.label)));
  }
 }
 figure.append(h('p',t('RCH · орієнтовний час. Рішення про додаткову дозу залежить від повторної оцінки.',
  'RCH · approximate times. Reassess clinically before considering a further dose.'),'muted'));
 return figure;
}
function procedures(m,id){
 const data=procedureGuide?.[lang];
 if(!data)return onCall(m);
 const i=procIds.indexOf(id),topic=data.topics[i];
 const title=t('Знеболення при репозиції','Analgesia for reduction');
 const tq=id==='tourniquet',dose=id==='dose';
 sectionHeading(m,tq?t('Джгут при травмі','Trauma tourniquet'):dose?t('Доза лідокаїну','Lidocaine dose'):
  topic?.title||title,tq||!topic&&!dose?'#duty':'#procedure');
 const nav=h('div',null,'quick-tools');
 if(!tq&&id!=='last'&&id!=='ketamine'){
  if(!dose)nav.append(link(t('Доза лідокаїну','Lidocaine dose'),'#procedure/dose'));
  nav.append(link('LAST','#procedure/last','urgent'));
  m.append(nav);
 }
 function sources(refs){
  m.append(h('h2',t('Джерела','References')));
  for(const ref of refs)m.append(row(ref.label,'',ref.href,'ic_external'));
 }
 function picture(box,key,alt){
  const img=h('img'),show=button('',()=>openIllustration(box,img,alt));
  img.alt=alt;
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(globalThis.orthoProcedures[key]);
  show.setAttribute('aria-label',t('Збільшити','Enlarge')+' · '+alt);
  show.className='procedure-image';
  box.append(append(show,img));
 }
 if(tq){
  const steps=data.tourniquet.map(s=>{
   const box=append(h('section',null,'procedure-card'),h('h2',s.title,s.alert?'urgent':''));
   if(s.image)picture(box,s.image,s.alt);
   return append(box,h('p',s.body));
  });
  for(const j of [4,5,6,7])nav.append(button(data.tourniquet[j].title,()=>steps[j].scrollIntoView({block:'start'})));
  append(m,nav,...steps);
  return sources(data.sources);
 }
 if(dose){
  doseCeiling(m);
  return sources(data.topics[2].sources.slice(0,1));
 }
 if(!topic){
  m.append(h('p',t('Перед блокадою задокументуйте нейроваскулярний статус. Не затримуйте реперфузію.',
   'Document neurovascular status before the block. Never delay reperfusion.'),'urgent'));
  for(const j of [0,8,1,2,3,4,5,6,7])m.append(procedureRow(procedureLinks[j]));
  return;
 }
 m.append(h('p',topic.area,'muted'));
 for(const fig of topic.plates){
  const box=append(h('section',null,'procedure-card'),h('h2',fig.title));
  picture(box,fig.id,fig.title);
  append(box,h('p',fig.legend,'procedure-legend'),h('p',fig.path),h('p',fig.child,'muted'));
  m.append(box);
 }
 const cards=h('div',null,'procedure-steps');
 function draw(indices){
  cards.replaceChildren(...indices.map(n=>{
   const [heading,body]=topic.parts[n];
   const part=append(h('section',null,'procedure-card'),h('h2',heading,id==='last'||i===8&&n===9?'urgent':''),h('p',body));
   if(id==='hip'&&n===2)part.append(articleTool('hip-adult'));
   if(id==='hip'&&n===3)part.append(articleTool('hip-child'));
   if(id==='last'&&n===1)part.append(articleTool('last'));
   if(id==='ketamine'&&n===11)part.append(articleTool('pain'));
   return part;
  }));
 }
 if(i===8){
  const choices=t(['Безпека','Дорослі','Діти','Дихальні шляхи'],['Safety','Adults','Children','Airway rescue']);
  const tabs=choices.map((label,j)=>button(label,()=>activate(j)));
  const warning=h('p',t('Спершу перевірте безпеку, моніторинг, готовність до вентиляції та наявність окремого лікаря для седації.',
   'Check safety, monitoring, ventilation readiness and the presence of a dedicated sedation clinician first.'),'urgent');
  const calculator=h('div');
  function activate(n){
   tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));
   warning.hidden=n!==1&&n!==2;
   draw(data.sedation[n]);
   calculator.replaceChildren();
   if(n===1)calculator.append(articleTool('adult-iv','adult-im'));
   if(n===2){
    calculator.append(articleTool('child-iv','child-im'));
    cards.children[1].after(ketamineTiming());
   }
  }
  append(m,append(nav,...tabs),warning,calculator);
  activate(0);
 }else draw(topic.parts.map((_,j)=>j));
 m.append(cards);
 sources(topic.sources);
}

const notesIndex=normalize(['документація документ шаблони огляду протокол операції направлення опис знимків виписка виписки призначення рекомендації clinical documentation templates examination procedure operation report orders referral discharge advice docx pdf',
 ...(globalThis.OrthoTemplates||[]).flatMap(item=>[...item.title,...item.subtitle])].join(' '));
function notesRow(){
 return primaryRow(t('Медична документація','Clinical documentation'),
  t('Огляд, протоколи, виписка й направлення','Examination, procedures, discharge and referral'),'#notes','ic_exam');
}
function learningRow(){
 return primaryRow(t('Навчання','Learning'),t('Клінічні випадки, знимки й повторення','Clinical cases, images and review'),'#learning','ic_brain');
}
let lesson=null;
function learning(m){
 if(!globalThis.OrthoLearning||!globalThis.orthoTopics){
  sectionHeading(m,t('Навчання','Learning'));
  m.append(h('p',t('Оновіть сторінку, щоб відкрити навчальні матеріяли.','Reload to open the learning material.')));
  return;
 }
 if(!lesson){
  const container=h('div');
  m.append(container);
  const ui=OrthoLearning.mount(container,{lang,library,topics:globalThis.orthoTopics,
   back:()=>backLink('',history.state?.orthoParent==='#library'?'#library':'#home'),
   image:id=>globalThis.orthoStudies[id]});
  lesson={container,ui};
 }else{
  m.append(lesson.container);
  lesson.ui.update({lang});
 }
}
function home(m){
 append(m,h('h1',t('Клінічний довідник','Clinical reference')),
  h('p',t('Ортопедія та травматологія','Orthopaedic & trauma surgery'),'muted'));
 searchView(m,'home',t('Шкала, стаття, класифікація, препарат або протокол','Score, article, classification, medicine or protocol'),(body,q)=>{
  if(q){
   const search=catalogSearch(q);
   const keys=searchAssist.exact(q);
   const rank=item=>keys.has(item.key)?0:search.rank(item);
   const hits=directory.concat(medIndex,procedureLinks).filter(item=>keys.has(item.key)||search.test(item.index)).sort((a,b)=>rank(a)-rank(b));
   const term=foldSearch(q);
   const dictionaryHit=/^(словник[иа]?|офлайн словники|glossary|(?:offline )?dictionar(?:y|ies))$/.test(term);
   const directoryHit=dictionaryHit||/^(книжки|книги|бібліотека|статті й книжки|books|library|articles and books)$/.test(term);
   const cxHit=directoryHit||cx.items.some(item=>search.test(cxIndex.get(item.id)))||cxTerms().some(term=>search.test(term.index));
   const training=search.test('навчання навчальні картки повторення самоперевірка learning flashcards training self assessment');
   const notesHit=search.test(notesIndex),count=hits.length+Number(notesHit)+Number(cxHit)+Number(training);
   if(count){
    const rows=hits.map(item=>item.kind==="procedure"?procedureRow(item):item.key.startsWith("meds/")?medicationRow(item):pinRow(resource(item.key),item.key));
    // A hit inside an article or term must not pre-empt an exact clinical destination.
    if(cxHit){
     let at=0;
     if(!directoryHit)while(at<hits.length&&rank(hits[at])===0)at++;
     rows.splice(at,0,cxLaunch(directoryHit?'':q,dictionaryHit));
    }
    append(body,h('h2',t('На пристрої','On device')+' · '+count),
     ...(training?[learningRow()]:[]),...(notesHit?[notesRow()]:[]),...rows);
   }
   else body.append(h('p',t('Збігів немає. Спробуйте іншу назву або скорочення.',
     'No matches. Try a different term or abbreviation.'),'muted'));
   return count;
  }
  const ongoing=caseActive();
  const launchGroup=(label,cls,...rows)=>{
   const heading=h('h2',label);
   heading.id=cls+'-title';
   const group=append(h('div',null,'home-group '+cls),...rows);
   group.setAttribute('role','group');
   group.setAttribute('aria-labelledby',heading.id);
   append(body,heading,group);
  };
  const modules=[
   primaryRow(t('Чергування','On call'),ongoing?t('Продовжити поточний випадок','Resume current case'):t('Невідкладні стани й огляд кінцівок','Emergencies and limb assessment'),'#duty','ic_heart'),
   radRow(),
   notesRow(),
   primaryRow(atlasTitle(),t('Переломи в дорослих і дітей','Adult and paediatric fractures'),'#atlas','ic_atlas'),
   primaryRow(t('Клінічні калькулятори','Clinical calculators'),t('Шкали, індекси й розрахунки','Scores, indices and calculations'),'#calculators','nav_calc'),
   primaryRow(t('Статті','Articles'),t('Техніка операцій і реабілітація','Surgical techniques and rehabilitation'),'#library','ic_library')];
  const ordered=ongoing?knownModules(['duty',...homeOrder]):homeOrder;
  const destinations=new Map(modules.map(a=>[a.hash.slice(1),a]));
  if(compactHome)for(const [key,a] of destinations){
   if(key!=='duty'||!ongoing)a.querySelector('small')?.remove();
  }
  launchGroup(t('Клінічна практика','Clinical practice'),'launchers',...ordered.map(k=>destinations.get(k)));
  body.querySelector('.launchers').classList.toggle('compact-home',compactHome);
  body.append(learningRow());
  if(medIndex.length)launchGroup(t('Протоколи й дози','Protocols and doses'),'home-medications',
   row(t('Медикаменти','Medications'),t('Дози, протоколи й розрахунки','Doses, protocols and calculations'),'#meds','nav_bottom_meds'),
   medicationRow(medIndex[0]),medicationRow(medIndex[1]));
  const resume=track?'article:'+[...marks.keys()].pop():null;
  const shortcuts=saved.filter(key=>byResource.has(key)&&!pins.includes(key)&&key!==resume);
  quickHome(body,shortcuts.slice(0,4));
  if(shortcuts.length){
   const title=h('h2',t('Обране','Saved'),'shortcut-heading');
   if(saved.length>4)title.append(link(t('Усі','View all'),'#saved'));
   append(body,title,...shortcuts.slice(0,4).map(resource));
  }
  return 0;
 });
}
function articleList(m){
 sectionHeading(m,t('Статті','Articles'));
 if(cx.items.length)m.append(cxLaunch());
 m.append(learningRow());
 if(!articles.length){
  m.append(h('p',t('Бібліотека недоступна. Оновіть сторінку.','Library unavailable. Reload the page.'),'warning'));
  return;
 }
 searchView(m,'library',t('Знайти статтю','Find an article'),(body,q)=>{
  const search=catalogSearch(q);
  const keys=searchAssist.exact(q);
  const found=articles.filter(a=>keys.has('article:'+a.id)||search.test(articleIndex.get(a.id)));
  if(q){
   const rank=a=>keys.has('article:'+a.id)?0:search.rank(byResource.get('article:'+a.id));
   found.sort((a,b)=>rank(a)-rank(b));
  }
  if(found.length)append(body,h('h2',t('На пристрої','On device')+' · '+found.length),
   ...found.map(a=>pinRow(articleRow(a),'article:'+a.id)));
  else body.append(h('p',t('Нічого не знайдено','No matches'),'muted'));
  return found.length;
 });
}
function guideParagraph(section){
 const raw=l(section.body),p=h('p',null,'prose');
 const spans=(section.emphasis||[]).map(l).map(label=>({label,at:raw.indexOf(label)}))
   .filter(span=>span.at>=0 && span.label).sort((a,b)=>a.at-b.at);
 let cursor=0;
 for(const {label,at} of spans){
  if(at<cursor)continue;
  p.append(raw.slice(cursor,at),h('strong',label));
  cursor=at+label.length;
 }
 p.append(raw.slice(cursor));
 return p;
}
function zoomPane(img,title){
 const picture=img.cloneNode();
 picture.loading='eager';
 picture.draggable=false;
 picture.alt=title;
 const pane=append(h('div',null,'study-scroll'),picture);
 pane.tabIndex=0;
 pane.setAttribute('aria-label',title);
 let zoom=1;
 let focus=null;
 const fit=t('Умістити','Fit'),enlarge=t('Збільшити 2×','Zoom 2×');
 const resize=iconButton('ic_zoom_in',enlarge,()=>setZoom(zoom>1?1:2));
 // Coordinates refer to the visible image, excluding the letterbox area.
 function setZoom(value,x,y){
  const w=pane.clientWidth,h=pane.clientHeight;
  if(!picture.naturalWidth||!w||!h)return;
  const scale=Math.min(w/picture.naturalWidth,h/picture.naturalHeight);
  const width=picture.naturalWidth*scale,height=picture.naturalHeight*scale;
  // Button and keyboard zoom keep the selected number in view. Touch gestures
  // keep their own focal point, even if a landmark is selected.
  const target=x===undefined && focus;
  x??=w/2;
  y??=h/2;
  const px=target?width*focus[0]:(pane.scrollLeft+x-Math.max(0,w-width*zoom)/2)/zoom;
  const py=target?height*focus[1]:(pane.scrollTop+y-Math.max(0,h-height*zoom)/2)/zoom;
  zoom=Math.max(1,Math.min(5,value));
  picture.style.width=width*zoom+'px';
  picture.style.height=height*zoom+'px';
  pane.scrollLeft=px*zoom-x;
  pane.scrollTop=py*zoom-y;
  const magnified=zoom>1;
  if(magnified!==pane.hasAttribute('data-zoomed')){
   pane.toggleAttribute('data-zoomed',magnified);
   resize.replaceChildren(image(magnified?'ic_exit_fullscreen':'ic_zoom_in'));
   resize.title=magnified?fit:enlarge;
   resize.setAttribute('aria-label',resize.title);
  }
 }
 const points=new Map();
 let tap=null;
 const distance=()=>{
  const [a,b]=points.values();
  return Math.hypot(a.x-b.x,a.y-b.y);
 };
 pane.onpointerdown=e=>{
  if(e.button!==0 || points.size>=2)return;
  pane.setPointerCapture(e.pointerId);
  points.set(e.pointerId,{x:e.clientX,y:e.clientY,moved:false});
  if(points.size===2){
   for(const p of points.values())p.moved=true;
   tap=null;
  }
 };
 pane.onpointermove=e=>{
  const p=points.get(e.pointerId);
  if(!p)return;
  const dx=e.clientX-p.x,dy=e.clientY-p.y;
  if(!p.moved && Math.hypot(dx,dy)<4)return;
  p.moved=true;
  const before=points.size===2?distance():0;
  p.x=e.clientX;p.y=e.clientY;
  if(before>0){
   const [a,b]=points.values(),rect=pane.getBoundingClientRect();
   setZoom(zoom*distance()/before,(a.x+b.x)/2-rect.left,(a.y+b.y)/2-rect.top);
  }else if(zoom>1){
   pane.scrollBy(-dx,-dy);
  }
 };
 pane.onlostpointercapture=pane.onpointercancel=e=>points.delete(e.pointerId);
 pane.onpointerup=e=>{
  const p=points.get(e.pointerId);
  points.delete(e.pointerId);
  if(!p||p.moved){tap=null;return}
  if(tap&&e.timeStamp-tap.time<340&&Math.hypot(p.x-tap.x,p.y-tap.y)<26){
   const rect=pane.getBoundingClientRect();
   setZoom(zoom>1?1:2,p.x-rect.left,p.y-rect.top);
   tap=null;
  }else tap={...p,time:e.timeStamp};
 };
 const keydown=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='+'||e.key==='=')setZoom(zoom*1.3);
  else if(e.key==='-')setZoom(zoom/1.3);
  else if(e.key==='0')setZoom(1);
  else return;
  e.preventDefault();
 };
 const observer=new ResizeObserver(()=>setZoom(zoom));
 picture.addEventListener('load',()=>setZoom(zoom),{once:true});
 observer.observe(pane);
 return {pane,resize,keydown,reset:(point=focus)=>{focus=point;setZoom(1)},dispose:()=>observer.disconnect()};
}
function openIllustration(box,img,title,legend,markers,initial=-1){
 const viewer=h('dialog',null,'study-viewer');
 viewer.setAttribute('aria-label',title);
 const first=zoomPane(img,title),{pane,resize}=first;
 let second=null;
 viewer.onkeydown=e=>{
  if(e.target.closest('select'))return;
  const active=second?.pane.contains(e.target)?second:first;
  active.keydown(e);
 };
 const close=iconButton('ic_close',t('Закрити','Close'),()=>viewer.close());
 const controls=append(h('div',null,'study-controls'),resize);
 if(legend){
  const key=legend.cloneNode(true);
  key.hidden=true;
  key.id='viewer-key';
  key.className='viewer-key';
  key.tabIndex=0;
  key.prepend(h('strong',title));
  const picture=pane.querySelector('img');
  // The ring shares the diagram's coordinate system during zoom and pan.
  const layer=h('div',null,'marker-canvas'),ring=h('span',null,'landmark-ring');
  picture.replaceWith(layer);
  ring.hidden=true;
  append(layer,picture,ring);
  let active=-1;
  const choices=[...key.querySelectorAll('button')];
  function select(index){
   active=index===active?-1:index;
   choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
   ring.hidden=key.hidden||active<0;
   if(active>=0){
    const [x,y]=markers[active];
    ring.style.left=x*100+'%';
    ring.style.top=y*100+'%';
   }
   first.reset(ring.hidden?null:markers[active]);
  }
  choices.forEach((b,i)=>b.onclick=()=>select(i));
  const labels=button(t('Підписи','Labels'),()=>{
   key.hidden=!key.hidden;
   ring.hidden=key.hidden||active<0;
   labels.setAttribute('aria-expanded',String(!key.hidden));
   first.reset(ring.hidden?null:markers[active]);
  });
  labels.setAttribute('aria-controls',key.id);
  key.hidden=initial<0;
  labels.setAttribute('aria-expanded',String(!key.hidden));
  if(initial>=0){
   select(initial);
   requestAnimationFrame(()=>choices[initial]?.scrollIntoView({block:'nearest'}));
  }
  controls.append(labels);
  viewer.append(key);
 }
 const compare=iconButton('ic_compare',t('Порівняти','Compare'),toggleComparison);
 compare.setAttribute('aria-pressed','false');compare.classList.add('compare-images');
 controls.append(compare,close);
 viewer.prepend(controls,pane);
 const key=viewer.querySelector('.viewer-key'),labels=controls.querySelector('[aria-controls]');
 function toggleComparison(){
  if(second){
   second.dispose();second=null;
   viewer.classList.remove('comparing');
   viewer.querySelector('.paired').replaceWith(pane);
   compare.setAttribute('aria-pressed','false');
   compare.title=t('Порівняти','Compare');
   if(labels)labels.hidden=false;
  }else{
   if(key){if(!key.hidden)labels.click();labels.hidden=true}
   const list=h('select',null,'image-choice');
   list.setAttribute('aria-label',t('Друге зображення','Second image'));
   const sorted=[...articles].sort((a,b)=>Number(b.id===img.dataset.guide)-Number(a.id===img.dataset.guide));
   for(const a of sorted){
    const group=h('optgroup');group.label=l(a.title);
    const studies=guideStudies(a);
    const ordered=a.sections.flatMap(s=>[s.figure,...(s.step?studies.filter(m=>m.afterStep===s.step):[])]);
    for(const item of [...ordered,...studies.filter(m=>!m.afterStep)].filter(Boolean)){
     if(item.id===img.dataset.image)continue;
     if(!globalThis.orthoFigures?.[item.id]&&!globalThis.orthoStudies?.[item.id])continue;
     group.append(new Option(l(item.title),item.id));
    }
    if(group.childElementCount)list.append(group);
   }
   if(!list.options.length)return;
   const pair=h('div',null,'paired');
   const display=h('span');
   const chooser=append(h('label',null,'paired-choice'),display,image('ic_down'),list);
   const right=append(h('div'),chooser);
   pane.replaceWith(pair);
   append(pair,append(h('div'),append(h('div',null,'paired-title'),h('span',title)),pane),right);
   function change(){
    second?.dispose();second?.pane.remove();second?.resize.remove();
    const next=h('img');
    next.src=globalThis.orthoStudies?.[list.value]||'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(globalThis.orthoFigures[list.value]);
    display.textContent=list.title=list.selectedOptions[0].textContent;
    second=zoomPane(next,list.title);
    second.resize.classList.add('second-zoom');
    second.resize.setAttribute('aria-description',list.title);
    controls.insertBefore(second.resize,close);
    right.append(second.pane);
   }
   viewer.classList.add('comparing');
   list.onchange=change;change();
   compare.setAttribute('aria-pressed','true');
   compare.title=t('Одне зображення','Single image');
  }
  first.reset(null);
  compare.setAttribute('aria-label',compare.title);
 }
 viewer.addEventListener('close',()=>{first.dispose();second?.dispose();viewer.remove()},{once:true});
 box.append(viewer);
 viewer.showModal();
 first.reset();
}
function appendGuidePlate(root,plate){
 const svg=globalThis.orthoFigures?.[plate.id];
 if(!svg)return;
 const img=h('img');
 img.dataset.image=plate.id;
 img.decoding='async';
 // The adjacent visible description and numbered key carry the accessible text.
 img.alt='';
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 const entries=h('ol');
 for(const [i,label] of plate.legend.entries()){
  const pick=button(l(label),()=>openIllustration(panel,img,l(plate.title),caption,plate.markers,i));
  pick.setAttribute('aria-label',(i+1)+' · '+l(label));
  entries.append(append(h('li'),pick));
 }
 const caption=append(h('figcaption'),entries,h('p',l(plate.alt),'muted'));
 const panel=h('figure',null,'guide-plate');
 img.width=Number(svg.match(/width="(\d+)"/)?.[1]||360);
 img.height=Number(svg.match(/height="(\d+)"/)?.[1]||233);
 const open=button(null,()=>openIllustration(panel,img,l(plate.title),caption,plate.markers));
 open.className='plate-open';
 open.setAttribute('aria-label',t('Збільшити схему','Enlarge diagram')+' · '+l(plate.title));
 const badge=image('ic_zoom_in');
 badge.classList.add('plate-zoom');
 badge.setAttribute('aria-hidden','true');
 const zoom=button(l(plate.title),()=>openIllustration(panel,img,l(plate.title),caption,plate.markers));
 zoom.className='plate-title';
 zoom.setAttribute('aria-label',open.getAttribute('aria-label'));
 zoom.append(append(h('span',null,'zoom-well'),badge));
 const heading=append(h('h3'),zoom);
 open.append(img);
 root.append(append(panel,heading,open,caption));
}
function appendGuideCase(root,a){
 const example=a.case;
 const details=append(h('details'),h('summary',t('Тактика й обґрунтування','Management and rationale')),h('p',l(example.answer)));
 const setLabel=()=>{details.querySelector('summary').textContent=details.open?t('Згорнути розбір','Collapse discussion'):t('Тактика й обґрунтування','Management and rationale')};
 const refs=h('div',null,'case-evidence');
 for(const index of a.caseEvidence||[]){
  const ref=a.sources[index];
  if(ref?.url.startsWith('https://'))refs.append(append(link('',ref.url),h('span',String(index+1)),h('span',ref.label),image('ic_external')));
 }
 if(refs.childElementCount)details.append(refs);
 details.ontoggle=setLabel;
 setLabel();
 root.append(append(h('section',null,'guide-case'),h('h2',t('Клінічний випадок','Clinical case')),h('p',l(example.question)),details));
}
function appendStudy(root,study){
 const uri=globalThis.orthoStudies?.[study.id];
 if(!uri)return;
 const box=h('section',null,'study');
 const img=h('img');
 const dimensions=globalThis.orthoStudySizes?.[study.id];
 if(dimensions){
  [img.width,img.height]=dimensions;
  img.loading='lazy';
 }
 img.decoding='async';
 img.dataset.image=study.id;
 img.src=uri;
 img.alt=l(study.technique);
 const zoomLabel=t('Збільшити знімок','Enlarge image');
 const open=button(null,()=>openIllustration(box,img,l(study.title)));
 open.className='study-open';
 open.setAttribute('aria-label',zoomLabel+' · '+l(study.technique));
 append(open,img,h('span',zoomLabel));
 append(box,h('h2',l(study.title)),open);
 const labels=study.kind==='operative'
  ?[t('Етап','Stage'),t('Орієнтири','Landmarks'),t('Контроль втручання','Intraoperative checks')]
  :[t('Техніка','Technique'),t('Знахідки','Findings'),t('Висновок','Impression')];
 for(const [index,key] of ['technique','findings','impression'].entries()){
  const label=labels[index];
  box.append(append(h('p'),h('strong',label+' '),l(study[key])));
 }
 const credits=h('details',null,'image-credit');
 append(credits,h('summary',t('Джерело ілюстрації','Image source')),
  link(study.author,study.url),link(study.license,study.licenseUrl),h('p',l(study.changes),'muted'));
 box.append(credits);
 root.append(box);
}
// One index drives the reader controls, contents sheet and language switch.
function goToPart(heading,keepExpanded=false){
 heading.focus({preventScroll:true});
 const bar=document.querySelector('.reader-tools');
 // Direct jumps use the final inset. Arrow direction is independent of scroll gestures.
 const first=heading.tagName==='H1';
 if(readingScroll&&!fixedPanels){
  bar.classList.add('reader-jump');
  document.body.classList.toggle('dock-away',!first&&!keepExpanded);
 }
 const inset=parseFloat(getComputedStyle(bar).top)+bar.offsetHeight+12;
 if(first)window.scrollTo(0,0);
 else window.scrollBy(0,heading.getBoundingClientRect().top-inset);
 lastY=scrollY;travel=0;
 updateReader();
 bar.classList.remove('reader-jump');
}
function readingPart(headings){
 if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-2)return headings.length-1;
 const edge=(document.querySelector('.reader-tools')?.getBoundingClientRect().bottom||0)+24;
 // Headings stay in document order even with a case or image expanded.
 let lo=0,hi=headings.length;
 while(lo+1<hi){
  const mid=(lo+hi)>>1;
  if(headings[mid].getBoundingClientRect().top<=edge)lo=mid;
  else hi=mid;
 }
 return lo;
}
// In-article searches stay in this dialog. Bind results to real headings so that
// operative studies interleaved between steps never change jump destinations.
function readerDirectory(text,parts,a){
 const rows=new Map();
 function add(heading,fields,media=null){
  if(!heading)return;
  const index=normalize([heading.textContent,...fields.filter(Boolean).map(both)].join(' '));
  rows.set(heading,{index,media});
 }
 const heading=Array.from(text.querySelectorAll(':scope > h2'));
 add(parts[0],[a.title,...a.decision,...(a.onCall||[]),...(a.pivot||[]).flatMap(p=>[p.trigger,p.action])]);
 a.sections.forEach((s,i)=>{
  const f=s.figure;
  add(heading[i],[s.title,s.body,f?.title,f?.alt,...(f?.legend||[])],f);
 });
 const studies=guideStudies(a);
 for(const panel of text.querySelectorAll('.study')){
  const im=studies.find(s=>s.id===panel.querySelector('img').dataset.image);
  if(im)add(panel.querySelector('h2'),[im.title,im.technique,im.findings,im.impression],im);
 }
 if(a.case)add(text.querySelector('.guide-case h2'),[a.case.question,a.case.answer]);
 const refs=a.sources.map(s=>s.label).join(' ');
 add(parts.at(-1),[{uk:refs,en:''}]);
 return parts.map((part,i)=>({heading:part,number:i,...rows.get(part)}));
}
function showDirectory(text,parts,a,title){
 const sheet=h('dialog',null,'reader-sheet');
 sheet.setAttribute('aria-label',title);
 const close=iconButton('ic_close',t('Закрити','Close'),()=>sheet.close());
 const list=h('div',null,'reader-index');
 const current=readingPart(parts);
 const rows=readerDirectory(text,parts,a);
 let gallery=false;
 const label=t('Ілюстрації','Figures')+' · '+rows.filter(row=>row.media).length;
 const toggle=button(label,()=>{
  gallery=!gallery;
  toggle.setAttribute('aria-pressed',String(gallery));
  paint();
 });
 toggle.className='gallery-switch';
 toggle.setAttribute('aria-pressed','false');
 const field=searchBox(t('Пошук у статті','Search this guide'),paint);
 field.autocomplete='off';
 field.spellcheck=false;
 function paint(){
  const search=catalogSearch(field.value);
  const matches=rows.filter(row=>(!gallery||row.media)&&search.test(row.index));
  list.replaceChildren();
  list.classList.toggle('gallery',gallery);
  for(const {number,heading,media} of matches){
   const item=button(null,()=>{
    if(gallery){
     // Use the original control to retain labels, comparison, and credits.
     text.querySelector('img[data-image="'+media.id+'"]').closest('button').click();
    }else{
     sheet.close();
     goToPart(heading);
    }
   });
   item.dataset.part=String(number);
   if(gallery){
    const preview=h('img');
    preview.alt='';preview.decoding='async';
    preview.src=text.querySelector('img[data-image="'+media.id+'"]').src;
    item.setAttribute('aria-haspopup','dialog');
    append(item,preview,h('span',l(media.title)),image('ic_zoom_in'));
   }else{
    const num=h('span',number?String(number).padStart(2,'0'):null);
    if(!number)num.append(image('ic_up'));
    num.setAttribute('aria-hidden','true');
    append(item,num,h('span',number?heading.textContent:t('На початок','Back to top')));
    if(number===current)item.setAttribute('aria-current','location');
   }
   list.append(item);
  }
  if(!matches.length){
   const empty=h('p',t('Збігів немає','No matches'),'muted');
   empty.setAttribute('role','status');list.append(empty);
  }
  list.scrollTop=0;
 }
 field.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.isComposing&&list.querySelectorAll('button').length===1){
   e.preventDefault();list.querySelector('button').click();
  }
 });
 paint();
 append(sheet,append(h('div',null,'sheet-title'),h('strong',title),toggle,close),
  append(h('div',null,'reader-find'),field),list);
 sheet.addEventListener('close',()=>sheet.remove(),{once:true});
 text.append(sheet);
 sheet.showModal();
 const active=list.children[current];
 active.focus({preventScroll:true});
 active.scrollIntoView({block:'nearest'});
}
function readerControls(toolbar,text,a){
 const parts=[...text.querySelectorAll('h1,h2')];
 parts.forEach(heading=>heading.tabIndex=-1);
 const back=toolbar.firstElementChild,save=toolbar.lastElementChild;
 toolbar.setAttribute('role','group');
 toolbar.setAttribute('aria-label',t('Навігація статтею','Article navigation'));
 back.setAttribute('aria-label',back.textContent);
 const title=t('Зміст','Contents');
 const chooser=button(null,()=>showDirectory(text,parts,a,title));
 chooser.className='reader-contents';
 chooser.setAttribute('aria-haspopup','dialog');
 const count=h('span',null,'reader-count');
 append(chooser,h('span',title),count);
 const step=(offset,label)=>{
  const b=button(null,()=>{
   const next=parts[readingPart(parts)+offset];
   if(next)goToPart(next);
  });
  b.append(image('ic_chevron'));
  b.className='reader-move';
  b.setAttribute('aria-label',label);
  return b;
 };
 const prev=step(-1,t('Попередній розділ','Previous section'));
 const next=step(1,t('Наступний розділ','Next section'));
 toolbar.className='toolbar reader-tools';
 toolbar.addEventListener('transitionend',e=>{if(e.propertyName==='top')updateReader()});
 toolbar.replaceChildren(back,prev,chooser,next,save);
 let last=-1;
 function update(){
  const index=readingPart(parts);
  if(index===last)return;
  last=index;
  count.textContent=index?index+' / '+(parts.length-1):'';
  chooser.setAttribute('aria-label',title+' · '+parts[index].textContent);
  prev.hidden=index===0;
  next.hidden=index===parts.length-1;
  toolbar.classList.toggle('first-part',prev.hidden);
  toolbar.classList.toggle('last-part',next.hidden);
  toolbar.style.setProperty('--read',100*index/(parts.length-1)+'%');
 }
 update();
 return update;
}
function updateReader(){
 document.querySelector('.reader-tools')?.updatePart();
}
let readerFrame=0;
function scheduleReader(){
 if(readerFrame || $('main').dataset.view!=='reader')return;
 readerFrame=requestAnimationFrame(()=>{readerFrame=0;updateReader()});
}
window.addEventListener('resize',scheduleReader);
function decisionSummary(rows){
 const dl=h('dl',null,'guide-decision');
 const labels=[t('Первинна оцінка','Initial assessment'),t('Тактика','Management'),t('Контроль','Reassessment')];
 rows.forEach((pair,i)=>dl.append(append(h('div'),h('dt',labels[i]),h('dd',l(pair)))));
 return dl;
}
// References are indexed per guide. Keeping them next to a decision also works offline.
function guideSources(a,indices){
 const list=(indices||[]).filter(i=>/^https:\/\//.test(a.sources[i]?.url));
 if(!list.length)return null;
 const sources=h('details',null,'guide-evidence');
 sources.append(h('summary',t('Джерела','Sources')+' · '+list.length));
 for(const i of list){
  const ref=a.sources[i];
  sources.append(append(link('',ref.url),h('span',String(i+1)),h('span',ref.label),image('ic_external')));
 }
 return sources;
}
// Same four source-linked actions as the Android guide. The full overview is
// kept in the document so that print and accessible text preserve both views.
function clinicalStart(a,headings){
 const overview=decisionSummary(a.decision);
 if(a.onCall?.length!==4)return overview;
 const panel=h('div',null,'guide-start');
 const rapid=h('div',null,'rapid-actions');
 const labels=lang==='uk'?['Не пропустіть','Перші дії','Вибір тактики','Контроль']:
  ['Do not miss','First steps','Decision','Reassessment'];
 for(const [i,point] of a.onCall.entries()){
  const destination=headings[point.section];
  const jump=button(null,()=>goToPart(destination));
  jump.title=destination.textContent;
  append(jump,append(h('span'),h('strong',labels[i]),h('small','['+(point.source+1)+']')),
   h('span',l(point),'rapid-copy'),image('ic_chevron'));
  rapid.append(jump);
 }
 append(rapid,guideSources(a,[...new Set(a.onCall.map(point=>point.source))]));
 const quick=button(t('Швидкі дії','Quick actions'),()=>select(true));
 const full=button(t('Огляд','Overview'),()=>select(false));
 const options=append(h('div',null,'guide-switch'),quick,full);
 options.setAttribute('role','group');
 options.setAttribute('aria-label',t('Режим читання','Reading mode'));
 function select(first){
  quick.setAttribute('aria-pressed',String(first));
  full.setAttribute('aria-pressed',String(!first));
  rapid.hidden=!first;overview.hidden=first;
 }
 select(true);
 return append(panel,options,rapid,overview);
}
function clinicalPivots(a,headings){
 if(!a.pivot?.length)return null;
 const panel=h('div',null,'clinical-pivots');
 panel.append(h('h3',t('Що змінює тактику','What changes management')));
 const body=h('div',null,'pivot-list');
 for(const item of a.pivot){
  const target=headings[item.section];
  if(!target)continue;
  const slot=h('details',null,'pivot-item');
  const open=button(null,()=>goToPart(target));
  open.className='pivot-jump';
  open.dataset.section=String(item.section);
  append(open,h('span',target.textContent),image('ic_chevron'));
  append(slot,h('summary',l(item.trigger)),h('p',l(item.action)),open,guideSources(a,item.evidence));
  body.append(slot);
 }
 return append(panel,body);
}
function article(m,id,fromDuty=false){
 const a=articles.find(a=>a.id===id);
 if(!a)return articleList(m);
 const toolbar=append(h('div',null,'toolbar'),fromDuty?dutyBack():backLink(t('Офлайн-статті','Offline articles'),'#library'),star('article:'+id));
 const text=append(h('article'),h('h1',l(a.title)));
 text.dataset.guide=id;
 visitResource('article:'+id);
 const jumps=h('div',null,'links guide-jumps');
 const headings=a.sections.map(s=>h('h2',l(s.title)));
 append(text,clinicalStart(a,headings),clinicalPivots(a,headings),jumps);
 relatedTools(text,id,fromDuty);
 const studies=guideStudies(a);
 for(const [n,s] of a.sections.entries()){
  const heading=headings[n];
  heading.dataset.resumePart=String(n);
  if(s.target==='operative'||s.target==='rehab'){
   heading.tabIndex=-1;
   heading.dataset.target=s.target;
   const label=s.target==='operative'?t('Операційна тактика','Operative planning'):t('Реабілітація','Rehabilitation');
   jumps.append(button(label,()=>{
    goToPart(heading);
   }));
  }
  const calculation=api?.guideCalculation?.(id,s.title.en);
  append(text,heading,calculation?articleTool(calculation):null,guideParagraph(s),guideSources(a,s.evidence));
  if(s.figure)appendGuidePlate(text,s.figure);
  if(s.step)for(const study of studies)if(study.afterStep===s.step)appendStudy(text,study);
 }
 for(const study of studies)if(!study.afterStep)appendStudy(text,study);
 const firstImage=text.querySelector('.study h2');
 if(firstImage&&studies.length>1){
  firstImage.tabIndex=-1;
  const images=button(t('Клінічні знімки','Clinical images')+' · '+studies.length,()=>goToPart(firstImage));
  images.className='study-jump';
  jumps.prepend(images);
 }
 if(globalThis.medCatalog){
  const protocol=medCatalog.articleLinks[id];
  const linked=medCatalog.protocols.find(p=>p.id===protocol);
  if(linked)jumps.append(append(link('','#meds/p/'+protocol,'button'),image('nav_bottom_meds'),h('span',t(...linked.title))));
 }
 const more=cxReading(id);if(more)jumps.append(more);
 if(a.case){
  appendGuideCase(text,a);
  text.lastElementChild.dataset.resumePart=String(a.sections.length);
 }
 const sourcesTitle=h('h2',t('Першоджерела','References'));
 sourcesTitle.dataset.resumePart=String(a.sections.length+1);
 const date=new Intl.DateTimeFormat(lang==='uk'?'uk-UA':'en-GB',{dateStyle:'medium',timeZone:'UTC'});
 append(text,sourcesTitle,h('p',t('Статтю переглянуто ','Article reviewed ')+date.format(new Date(a.reviewed)),'muted'));
 const review=globalThis.orthoReviews?.[a.id];
 for(const s of a.sources)if(/^https:\/\//.test(s.url)){
  const source=append(h('p',null,'guide-source'),link(s.label,s.url));
  if(review?.url===s.url){
   const stamp=h('time',date.format(new Date(review.date)));
   stamp.dateTime=review.date;
   source.append(append(h('span',null,'guide-review'),
    append(h('strong'),t('Звірено з джерелом · ','Checked against source · '),stamp),
    h('span',l(review.topic)),h('span',l(review.basis),'muted')));
  }
  text.append(source);
 }
 text.append(errorReport(a));
 for(const img of text.querySelectorAll('[data-image]'))img.dataset.guide=id;
 append(m,toolbar,text);
 toolbar.updatePart=readerControls(toolbar,text,a);
}

// Only a static catalogue slug may leave the page. No case, URL, search, text or attachments.
function errorReport(article){
 const address='drvasylshlemko@gmail.com';
 const slug=article&&articles.includes(article)&&/^[a-z0-9-]+$/.test(article.id)?article.id:'';
 const subject='OrthoTrauma · '+t('Помилка','Issue')+(slug?' · '+slug:'');
 const draft='mailto:'+address+'?subject='+encodeURIComponent(subject);
 return append(h('details',null,'error-report'),
  h('summary',t('Повідомити про помилку','Report an error')),
  h('p',t('Опишіть помилку без даних пацієнта. Лист відкриється в поштовій програмі. Надсилання підтверджуєте ви.',
   'Describe the issue without patient information. A draft opens in your email app. You decide whether to send it.')),
  link(t('Відкрити чернетку','Open email draft'),draft),
  h('span',address,'muted'));
}

function changeLog(){
 const items=h('ul');
 for(const entry of globalThis.orthoChanges||[]){
  items.append(h('li',entry.en.startsWith('The Android browser')?
   t('Браузер відкриває drshlemko.com. Оновлення та повноекранний режим доступні біля перемикача мови.',
    'Open drshlemko.com in the app. Reload and full screen are next to the language switch.'):l(entry)));
 }
 return append(h('details',null,'change-log'),
  h('summary',t('Журнал змін','Change log')),
  h('strong','OrthoTrauma Web 1.4.0'),items);
}

// Clinical entries remain in this tab's memory, never in hashes or storage.
const duty=library?.duty;
const nv=duty?.nv;
const emptySession=()=>({region:'',affected:'',side:'',stage:'',values:{},exams:[],review:0});
let session=emptySession();
const dutyPanel=createDutyPanel();
function caseActive(){
 return Boolean(dutyPanel.active()||session.region||session.affected||session.stage||session.exams.length||Object.keys(session.values).length);
}
function newDutyCase(){
 if(caseActive()&&!confirm(t('Очистити огляди, таймери й позначки в усіх списках?','Clear exams, timers and all checklist marks?')))return;
 session=emptySession();dutyPanel.reset();render();window.scrollTo(0,0);
 $('nv-region')?.focus();
}
function primaryRow(title,description,url,icon){
 const a=row(title,description,url,icon);
 a.classList.add('primary-row');
 return a;
}
function dutyBack(){return backLink(t('Чергування','On call'),'#duty')}
function onCall(m){
 const reset=iconButton('ic_reload',t('Новий випадок','New case'),newDutyCase);
 reset.id='duty-reset';reset.hidden=!caseActive();
 sectionHeading(m,t('Чергування','On call'),'#home',reset);
 if(!duty||!nv){m.append(h('p',t('Перезавантажте довідник.','Reload the clinical reference.'),'warning'));return}
 const continuing=session.exams.length||Object.keys(session.values).length;
 const sub=continuing?t('Продовжити поточний випадок','Resume current case'):
  t('Огляд обох кінцівок і порівняння в динаміці','Bilateral findings and serial comparison');
 append(m,primaryRow(t('Нейроваскулярний огляд','Neurovascular exam'),sub,'#exam','ic_exam'),
  h('p',l(duty.caution),'urgent'));
 dutyPanel.mount(m);
 const tools=duty.tools.map(id=>all.find(c=>c.id===id)).filter(Boolean);
 const guides=duty.articles.map(id=>articles.find(a=>a.id===id)).filter(Boolean);
 searchView(m,'duty',t('Знайти алгоритм або шкалу','Find a guide or score'),(body,q)=>{
  const search=catalogSearch(q);
  const procedural=procedureLinks.filter(item=>search.test(item.index));
  if(procedureGuide){
   if(q)body.append(...procedural.map(procedureRow));
   else append(body,procedureRow(procedureLinks[10]),
    row(t('Знеболення при репозиції','Analgesia for reduction'),
     t('Блокади, кетамін і LAST','Blocks, ketamine and LAST'),'#procedure','ic_exam'));
  }
  const scores=tools.filter(c=>search.test(scoreIndex.get(c.id)));
  const found=guides.filter(a=>search.test(articleIndex.get(a.id)));
  if(scores.length){
   const grid=h('div',null,'quick-tools');
   for(const c of scores){
    const a=link('','#duty/calc/'+c.id);
    grid.append(append(a,append(h('strong',null,'score-title'),image(iconMap[c.id]),h('span',c.title)),h('small',l(c.subtitle))));
   }
   append(body,h('h2',t('Швидкі розрахунки','Quick scores')),grid);
  }
  if(found.length){
   body.append(h('h2',t('Невідкладні алгоритми','Emergency guides')));
   for(const a of found)body.append(row(l(a.title),'','#duty/article/'+a.id,'ic_library'));
  }
  if(!found.length&&!scores.length&&!procedural.length)body.append(h('p',t('Збігів немає.','No matches.'),'muted'));
  return scores.length+found.length+procedural.length;
 });
}
const nvLabel=(options,key)=>l(options.find(option=>option.id===key));
const nvRegion=()=>nv.regions.find(r=>r.id===session.region);
const nvKey=(side,field)=>side+'/'+field.id;
const nvSides=()=>[...nv.sides].sort((a,b)=>(b.id===session.affected)-(a.id===session.affected));
function nvSelect(id,label,options,value,change,locked=false){
 const select=h('select');
 select.id='nv-'+id;
 select.autocomplete='off';
 select.disabled=locked;
 const placeholder=h('option',t('Оберіть','Select'));
 placeholder.value='';select.append(placeholder);
 for(const option of options){
  const item=h('option',l(option));item.value=option.id;select.append(item);
 }
 select.value=value||'';
 select.onchange=()=>change(select.value);
 const caption=h('label',label);caption.htmlFor=select.id;
 return append(h('div',null,'nv-control'),caption,select);
}
function nvTime(exam){
 return new Date(exam.time).toLocaleString(lang==='uk'?'uk-UA':'en-GB',{
  year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false
 });
}
function nvHistory(panel){
 const records=session.exams, index=session.review;
 if(!records.length)return;
 const cur=records[index],prev=records[index-1];
 const heading=h('h2',t('Огляди в динаміці','Serial examinations'));
 heading.tabIndex=-1;
 const name=exam=>'№ '+(records.indexOf(exam)+1)+' · '+nvLabel(nv.stages,exam.stage);
 append(panel,heading,h('p',l(nvRegion())+' · '+t('Уражена сторона — ','Affected side — ')+nvLabel(nv.sides,session.affected),'muted'));
 if(records.length>1){
  const controls=h('div',null,'toolbar');
  function review(step){
   if(!records[index+step])return;
   session.review+=step;panel.replaceChildren();nvHistory(panel);panel.querySelector('h2').focus();
  }
  horizontalSwipe(panel,review);
  function move(step,text){
   const b=button(text,()=>review(step));
   if(step<0)b.prepend(image('ic_back'));else b.append(image('ic_forward'));
   b.disabled=!records[index+step];return b;
  }
  panel.append(h('p',t('Проведіть праворуч або ліворуч для перегляду оглядів.','Swipe right or left to browse exams.'),'muted touch-hint'));
  append(panel,append(controls,move(-1,t('Раніше','Earlier')),move(1,t('Пізніше','Later'))));
 }
 for(const exam of [prev,cur].filter(Boolean)){
  append(panel,append(h('div',null,'nv-info'),h('strong',name(exam)),h('span',nvTime(exam)+' · '+
   Object.keys(exam.values).length+' / '+nvRegion().fields.length*nv.sides.length)));
 }
 panel.append(h('p',t('Тире означає, що запису немає. Зміни позначено лише для двох заповнених полів.',
  'A dash means no entry. Changes are marked only for two recorded values.'),'muted'));
 for(const side of nvSides()){
  const table=h('table',null,'nv-table');
  const header=h('tr'),body=h('tbody');
  for(const title of [t('Показник','Finding'),prev?'№ '+index:null,'№ '+(index+1)].filter(Boolean)){
   const th=h('th',title);th.scope='col';header.append(th);
  }
  append(table,h('caption',l(side)+(side.id===session.affected?t(' · уражена',' · affected'):'')),append(h('thead'),header),body);
  for(const f of nvRegion().fields){
   const key=nvKey(side.id,f),a=prev?.values[key],b=cur.values[key];
   const label=x=>x?nvLabel(nv.options[f.type],x):'—';
   const th=h('th',l(f));th.scope='row';
   const cell=h('td',label(b));
   const tr=append(h('tr'),th,prev?h('td',label(a)):null,cell);
   // Keep column labels visible beside each result in the narrow layout.
   for (let i=1;i<tr.cells.length;i++)tr.cells[i].dataset.exam=header.cells[i].textContent;
   if(a&&b&&a!==b){
    tr.classList.add('changed');
    cell.append(h('small',t('Зміна','Changed')));
   }
   body.append(tr);
  }
  panel.append(table);
 }
 panel.append(button(t('До наступного огляду','Go to next exam'),()=>{ $('nv-stage').focus() }));
}
function neuroExam(m){
 const clear=button(t('Новий випадок','New case'),newDutyCase);
 clear.id='nv-reset';
 const resetLabel=clear.textContent;
 clear.className='icon-action';clear.title=resetLabel;clear.setAttribute('aria-label',resetLabel);
 clear.replaceChildren(image('ic_reload'));
 sectionHeading(m,t('Нейроваскулярний огляд','Neurovascular exam'),'#duty',clear);
 if(!nv){m.append(h('p',t('Перезавантажте довідник.','Reload the reference.'),'warning'));return}
 append(m,h('p',l(duty.caution),'urgent'),h('p',l(nv.note)),
  h('p',t('Лише в пам’яті вкладки. Перед оглядом іншого пацієнта очистіть записи. Перезавантаження видалить усі огляди.',
   'In this tab only. Clear entries before assessing a different patient. Reloading clears all exams.'),'muted'));
 const form=h('form',null,'nv-form');
 form.autocomplete='off';form.onsubmit=e=>e.preventDefault();
 const setup=h('div',null,'nv-grid');
 const sides=h('div',null,'nv-sides');
 sides.setAttribute('role','group');sides.setAttribute('aria-label',t('Сторона огляду','Exam side'));
 const fields=h('div',null,'nv-grid');
 const count=h('span',null,'muted');count.setAttribute('role','status');
 const history=h('section');history.id='nv-history';
 const save=button('',()=>{
  if(save.disabled)return;
  session.exams.push({time:Date.now(),stage:session.stage,values:{...session.values}});
  session.review=session.exams.length-1;
  session.values={};session.stage='';session.side=session.affected;
  render();$('nv-history').querySelector('h2').focus();
  $('nv-history').scrollIntoView({block:'start'});
 });
 save.id='nv-record';
 function update(){
  const n=Object.keys(session.values).length;
  const region=nvRegion(),total=(region?.fields.length||0)*nv.sides.length;
  const locked=Boolean(session.exams.length||n);
  for(const key of ['region','affected'])setup.querySelector('#nv-'+key).disabled=locked;
  for(const b of sides.children){
   const side=b.dataset.side;
   const used=region.fields.filter(f=>session.values[nvKey(side,f)]).length;
   b.textContent=nvLabel(nv.sides,side)+(side===session.affected?t(' · уражена',' · affected'):'')+' · '+used+'/'+region.fields.length;
   b.setAttribute('aria-pressed',String(session.side===side));
  }
  count.textContent=total?t('Заповнено ','Recorded ')+n+' / '+total:'';
  save.disabled=!n||!session.stage||!session.affected||!region;
  save.textContent=n<total?t('Зафіксувати неповний огляд','Record partial exam'):t('Зафіксувати огляд','Record exam');
 }
 function rebuild(){
  fields.replaceChildren();sides.replaceChildren();
  if(session.affected&&nvRegion()){
   for(const side of nvSides()){
    const b=button('',()=>{session.side=side.id;rebuild();sides.querySelector('[aria-pressed="true"]').focus()});
    b.dataset.side=side.id;sides.append(b);
   }
   for(const f of nvRegion().fields){
    const key=nvKey(session.side,f);
    fields.append(nvSelect('field-'+f.id,nvLabel(nv.sides,session.side)+' · '+l(f),nv.options[f.type],session.values[key],value=>{
     if(value)session.values[key]=value;else delete session.values[key];
     update();
    }));
   }
  }
  update();
 }
 append(setup,nvSelect('region',t('Кінцівка','Limb'),nv.regions,session.region,value=>{session.region=value;rebuild()}),
  nvSelect('affected',t('Уражена сторона','Affected side'),nv.sides,session.affected,value=>{session.affected=value;session.side=value;rebuild()}),
  nvSelect('stage',t('Етап огляду','Assessment stage'),nv.stages,session.stage,value=>{session.stage=value;update()}));
 append(form,setup,sides,fields,append(h('div',null,'nv-actions'),count,save));
 const references=append(h('details'),h('summary',t('Джерела онлайн','Online references')));
 for(const s of nv.sources)if(s.url.startsWith('https://'))references.append(append(h('p'),link(s.label,s.url)));
 if(session.exams.length){
  const jump=button(t('До попередніх оглядів','Review exams'),()=>{
   history.querySelector('h2').focus();history.scrollIntoView({block:'start'});
  });
  jump.id='nv-review';m.append(jump);
 }
 append(m,form,history,references);rebuild();nvHistory(history);
}

function closeActions(){
 $('options').hidden=true;
 $('actions').setAttribute('aria-expanded','false');
}
// Only let the app choose a known public destination. The external page owns
// its scroll position and history, and never receives a clinical route.
function publicationURL(){
 const url=new URL(location.hash==='#browser/library'?'p/blog-page.html':'',site);
 url.searchParams.set('lang',lang);
 if(matchMedia('(max-width:760px)').matches)url.searchParams.set('m','1');
 return url.href;
}
function webReader(m){
 showSitePanels(fixedPanels||!navigator.onLine);
 const title=t('Браузер','Browser');
 const target=publicationURL();
 const open=link(t('Відкрити окремо','Open separately'),target,'button');
 const status=append(h('div',null,'site-status'),h('h1',title),
  h('p',navigator.onLine?t('Завантаження…','Loading…'):t('Для сайту потрібен інтернет.','Connect to the internet to view this site.')),
  open,link(t('Статті офлайн','Offline articles'),'#library','button'));
 append(m,status);
 if(!navigator.onLine)return;
 const frame=h('iframe');
 frame.id='publications';
 frame.title='drshlemko.com';
 frame.referrerPolicy='no-referrer';
 frame.setAttribute('sandbox','allow-forms allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-downloads');
 frame.allowFullscreen=true;
 status.replaceWith(h('h1',title,'sr-only'));
 frame.src=target;
 m.append(frame);
}
function webActions(options){
 const library=location.hash==='#browser/library';
 const destination=library?'#browser':'#browser/library';
 const switchPage=append(link('',destination),image(library?'nav_web':'ic_library'),
  library?t('Сторінка публікацій','Publications'):t('Бібліотека','Library'));
 const external=append(link('',publicationURL()),image('ic_external'),t('Відкрити окремо','Open separately'));
 const directory=append(link('','#website'),image('ic_search'),t('Пошук і розділи','Search and sections'));
 for(const a of [switchPage,external,directory])a.addEventListener('click',closeActions);
 options.prepend(switchPage,external,directory);
}
const expandView=$('expand-view'), reloadSite=$('reload-site'),leaveView=$('leave-view');
// Cross-origin article scroll events do not bubble out of the frame.
// Toggle the surrounding UI without replacing the frame or its history.
const siteGrip=button(null,()=>{
 if(document.body.classList.contains('wide-view')){endView();showSitePanels(true);return;}
 showSitePanels(document.body.classList.contains('site-reading'));
});
siteGrip.id='site-grip';
siteGrip.setAttribute('aria-controls','nav');
document.body.append(siteGrip);
function showSitePanels(visible){
 if(!visible)closeActions();
 document.body.classList.toggle('site-reading',!visible);
 const label=visible?t('Сховати панелі','Hide controls'):t('Показати панелі OrthoTrauma','Show OrthoTrauma controls');
 siteGrip.title=label;
 siteGrip.setAttribute('aria-label',label);
 siteGrip.setAttribute('aria-expanded',String(visible));
 siteGrip.replaceChildren(image(visible!==leftHand?'ic_forward':'ic_back'));
}
let gripDrag;
siteGrip.onpointerdown=e=>{
 if(!e.isPrimary)return;
 siteGrip.setPointerCapture(e.pointerId);
 gripDrag={y:e.clientY,moved:false};
};
siteGrip.onpointermove=e=>{
 if(!gripDrag||!siteGrip.hasPointerCapture(e.pointerId))return;
 if(Math.abs(e.clientY-gripDrag.y)>5)gripDrag.moved=true;
 if(gripDrag.moved)siteGrip.style.top=Math.max(8,Math.min(92,100*e.clientY/innerHeight))+'%';
};
siteGrip.addEventListener('click',e=>{
 if(e.detail&&gripDrag?.moved)e.stopImmediatePropagation();
 gripDrag=null;
},true);
window.addEventListener('blur',()=>setTimeout(()=>{
 if(!fixedPanels&&document.activeElement===$('publications')&&$('publications')&&!document.body.classList.contains('wide-view'))showSitePanels(false);
},0));
function syncView(){
 const active=document.body.classList.contains('wide-view');
 const label=active?t('Вийти з повноекранного режиму','Exit full screen'):t('На весь екран','Full screen');
 expandView.replaceChildren(image(active?'ic_exit_fullscreen':'ic_fullscreen'));
 expandView.title=label;
 expandView.setAttribute('aria-label',label);
 expandView.setAttribute('aria-pressed',String(active));
 leaveView.replaceChildren(image('ic_exit_fullscreen'));
 leaveView.title=label;
 leaveView.setAttribute('aria-label',label);
 const web=$('main').dataset.view==='browser';
 document.body.classList.toggle('site-open',web);
 expandView.hidden=!web;
 if(!web)document.body.classList.remove('site-reading');
 reloadSite.hidden=!web;
 reloadSite.title=t('Оновити сторінку','Reload page');
 reloadSite.setAttribute('aria-label',reloadSite.title);
 reloadSite.replaceChildren(image('ic_reload'));
}
function endView(){
 document.body.classList.remove('wide-view','view-fallback');
 if(document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{});
 syncView();
}
async function toggleView(){
 closeActions();
 if(document.body.classList.contains('wide-view'))return endView();
 document.body.classList.add('wide-view');
 if(document.body.classList.contains('site-open'))showSitePanels(false);
 syncView();
 try{
  if(!document.fullscreenEnabled)throw Error('Windowed mode');
  await document.documentElement.requestFullscreen({navigationUI:'hide'});
 }catch{
  if(document.body.classList.contains('wide-view'))document.body.classList.add('view-fallback');
 }
}
expandView.onclick=toggleView;
leaveView.onclick=endView;
document.addEventListener('fullscreenchange',()=>{
 if(!document.fullscreenElement&&!document.body.classList.contains('view-fallback'))endView();
});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&document.body.classList.contains('wide-view')&&!document.querySelector('dialog[open]'))endView();
});
reloadSite.onclick=()=>{
 const m=$('main');
 if(m.dataset.view==='browser'){
  m.replaceChildren();
  webReader(m);
 }
};

function actions(){
 const trigger=$('actions'), options=$('options');
 trigger.replaceChildren(image('ic_more'));
 trigger.setAttribute('aria-label',t('Дії','Actions'));
 const dark=document.documentElement.dataset.theme!=='light';
 const change=button(null,()=>{
  theme=dark?'light':'dark';
  put('theme',theme);
  appearance();
  if(location.hash==='#settings')render();
  else closeActions();
  trigger.focus({preventScroll:true});
 });
 append(change,image(dark?'ic_sun':'ic_moon'),t(dark?'Світла тема':'Темна тема',dark?'Light theme':'Dark theme'));
 const settingsLink=append(link('','#settings'),image('nav_bottom_settings'),t('Налаштування','Settings'));
 settingsLink.onclick=e=>{
  closeActions();
  if(location.hash==='#settings'||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  settingsVisit=captureVisit(location.hash||'#home');
 };
 if(location.hash==='#settings')options.replaceChildren(change);
 else options.replaceChildren(change,settingsLink);
 if($('main').dataset.view==='browser')webActions(options);
 else options.prepend(append(button(null,toggleView),image(document.body.classList.contains('wide-view')?'ic_exit_fullscreen':'ic_fullscreen'),expandView.title));
}
$('actions').onclick=()=>{
 if(!$('options').hidden)return closeActions();
 actions();
 $('options').hidden=false;
 $('actions').setAttribute('aria-expanded','true');
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('options').hidden){closeActions();$('actions').focus({preventScroll:true})}
});
for(const type of ['pointerdown','focusin'])document.addEventListener(type,e=>{
 if(!e.target.closest('.actions'))closeActions();
});
function nav(page){
 closeActions();
 actions();
 const n=$('nav');
 n.replaceChildren();
 n.setAttribute('aria-label',t('Навігація','Navigation'));
 for(const [id,uk,en,icon] of [
  ['home','Головна','Home','home'],
  ['browser','Браузер','Browser','web'],
  ['saved','Обране','Saved','saved'],
  ['meds','Медикаменти','Medications','meds'],
  ['calculators','Шкали й калькулятори','Scores and calculators','calc']
 ]){
  const a=link('','#'+id);
  const active=page===id;
  a.setAttribute('aria-label',t(uk,en));
  a.append(image((active?'nav_selected_':'nav_bottom_')+icon));
  if(active)a.setAttribute('aria-current','page');
  a.onclick=()=>{
   if(location.hash==='#'+id || (!location.hash&&id==='home')){
    if(id==='browser'&&$('publications'))showSitePanels(false);
    if(id==='home'&&queries.home){queries.home='';render()}
    window.scrollTo(0,0);
   }
  };
  n.append(a);
 }
 const top=iconButton('ic_top',t('На початок','Back to top'),()=>{
  window.scrollTo(0,0);resetDock(readingScroll);
  $('main').focus({preventScroll:true});
 });
 top.id='to-top';top.hidden=true;n.append(top);
}
function topShortcut(){
 const top=$('to-top');
 if(top){
  const hidden=scrollY<Math.min(180,innerHeight/3);
  if(top.hidden!==hidden)top.hidden=hidden;
 }
}
// Only local metadata is searched. URLs and queries are never sent to a
// third party while typing. An explicit click opens the published source.
const cx=globalThis.orthoConnections||{items:[],sources:{}};
const cxGuides=new Map(articles.map(a=>[a.id,a]));
const cxKey=item=>'reference:'+item.id;
const cxByKey=new Map(cx.items.map(item=>[cxKey(item),item]));
const cxIndex=new Map(cx.items.map(item=>[item.id,normalize([
 both(item),both(cx.sources[item.source]),item.source,item.printed,item.chapter,
 ...item.guides.flatMap(id=>{
  const g=cxGuides.get(id);
  return g?[both(g.title),...g.keywords]:[];
 })
].join(' '))]));
const cxState={q:'',filter:'all',expanded:null,managing:false};
// The files ship with the app. An opt-in selects exactly one checked edition.
const cxDictionaries=globalThis.orthoDictionaries||{packs:[],payloads:{}};
const cxPacks=cxDictionaries.packs.map(spec=>({
 spec,stamp:spec.version+':'+spec.sha256,key:'dictionary.'+spec.id,
 saved:get('dictionary.'+spec.id,null),terms:[],error:'',busy:false
}));
const cxTerms=()=>cxPacks.flatMap(p=>p.terms);
async function cxVerify(pack){
 const {spec}=pack,raw=cxDictionaries.payloads[spec.id];
 const bytes=new TextEncoder().encode(raw);
 if(bytes.length!==spec.bytes)throw Error('size');
 const hash=await crypto.subtle.digest('SHA-256',bytes);
 if(Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')!==spec.sha256)throw Error('hash');
 const data=JSON.parse(raw);
 if(data.schema!==1||data.id!==spec.id||data.version!==spec.version||data.terms.length!==spec.count)throw Error('pack');
 return data.terms.map((term,i)=>{
  if(!term.guides.length||term.guides.some(k=>!cxGuides.has(k)))throw Error('guide');
  const words=[term.uk,term.en,...term.aka];
  return {...term,id:'word-'+spec.id+'-'+i,pack:spec,
   exact:words.map(foldSearch),index:normalize(words.join(' '))};
 });
}
function cxChanged(){
 if(location.hash==='#connections')cxState.refresh?.();
 else if((!location.hash||location.hash==='#home')&&queries.home){
  $('main').querySelector('input[type=search]')?.dispatchEvent(new Event('input'));
 }
}
async function cxUse(pack,action){
 if(pack.busy)return;
 pack.busy=true;pack.error='';
 const disable=action==='disable',loading=action==='load';
 let terms;
 try{
  terms=disable?[]:await cxVerify(pack);
 }catch{pack.error='data'}
 if(terms){
  try{
   if(!loading){
    const key='ortho.'+pack.key;
    if(get(pack.key,null)!==pack.saved)throw Error('changed');
    if(disable)localStorage.removeItem(key);
    else localStorage.setItem(key,JSON.stringify(pack.stamp));
    pack.saved=disable?null:pack.stamp;
   }
   pack.terms=terms;
  }catch{pack.error='storage'}
 }
 pack.busy=false;
 if(!loading)cxChanged();
}
function cxManager(){
 const panel=h('details',null,'cx-manager');
 const active=cxPacks.filter(p=>p.terms.length).length;
 const head=append(h('summary'),h('span',t('Офлайн-словники','Offline dictionaries')),
  h('span',active+' / '+cxPacks.length,'cx-badge'),image('ic_chevron'));
 panel.open=cxState.managing||cxPacks.some(p=>p.error);
 panel.ontoggle=()=>{if(panel.isConnected)cxState.managing=panel.open};
 append(panel,head,h('p',t('Словники входять до застосунку. Увімкніть потрібні для пошуку без мережі.',
  'The dictionaries are included. Enable the ones you want to search offline.'),'muted'));
 for(const pack of cxPacks){
  const {spec}=pack,row=h('div',null,'cx-pack');
  row.dataset.pack=spec.id;
  const action=pack.terms.length?'disable':pack.saved?'update':'enable';
  const labels={enable:t('Увімкнути','Enable'),update:t('Оновити','Update'),disable:t('Вимкнути','Disable')};
  const info=h('div');
  append(info,h('strong',l(spec)),h('small',spec.count+t(' термінів',' terms')+' · '+
    spec.bytes.toLocaleString(lang==='uk'?'uk-UA':'en-GB')+t(' Б',' B')+' · v'+spec.version));
  if(action==='update')info.append(h('small',t('Версія змінилась. Пошук у словнику призупинено.',
   'Edition changed. Search in this dictionary is paused.')));
  const controls=h('div',null,'cx-actions');
  function choice(key,text,run){
   const b=button(text,run);
   b.dataset.action=key;b.disabled=pack.busy;
   b.setAttribute('aria-label',text+' · '+l(spec));
   return b;
  }
  async function commit(){
   cxState.managing=true;
   for(const b of controls.querySelectorAll('button'))b.disabled=true;
   await cxUse(pack,action);
   if(!panel.isConnected&&location.hash==='#connections'){
    $('main').querySelector('[data-pack="'+spec.id+'"] button')?.focus({preventScroll:true});
   }
  }
  const launch=choice(action,labels[action],()=>{
   if(action!=='disable'){commit();return}
   const cancel=choice('cancel',t('Скасувати','Cancel'),()=>{controls.replaceChildren(launch);launch.focus()});
   controls.replaceChildren(h('span',t('Вилучити терміни з пошуку? Статті залишаться доступними.',
    'Remove terms from search? Local guides will remain available.')),cancel,choice('confirm',labels.disable,commit));
   cancel.focus();
  });
  append(row,info,append(controls,launch));
  if(pack.error){
   const alert=h('p',pack.error==='data'?t('Не вдалося перевірити словник. Відкрийте справну копію застосунку.',
    'Verification failed. Open an intact copy of the app.'):t('Не вдалося зберегти вибір. Перевірте доступ до сховища й оновіть сторінку.',
    'Could not save your choice. Check storage access and reload.'),'cx-pack-error');
   alert.setAttribute('role','alert');row.append(alert);
  }
  panel.append(row);
 }
 return panel;
}
function cxTerm(term){
 const detail=h('details',null,'cx-term');
 const pair=append(h('span'),h('strong',l(term)),h('small',lang==='uk'?term.en:term.uk));
 pair.lastChild.lang=lang==='uk'?'en':'uk';
 append(detail,append(h('summary'),pair,image('ic_chevron')),
  h('p',t('Пошукові слова — ','Search terms — ')+term.aka.join(' · '),'muted'),cxLocalLinks(term.guides));
 detail.open=cxState.expanded===term.id;
 detail.ontoggle=()=>{
  if(!detail.isConnected)return;
  if(detail.open)cxState.expanded=term.id;
  else if(cxState.expanded===term.id)cxState.expanded=null;
 };
 return detail;
}


const cxTitle=()=>t('Статті й книжки','Articles and books');
function cxLink(item,guide){
 const edition=item.urls[lang]?lang:'uk';
 const suffix=guide&&item.anchors?.[guide];
 const href=item.urls[edition]+(suffix?'#'+edition+'-'+suffix:'');
 const book=item.source!=='site';
 const meta=book?[l(cx.sources[item.source])]:['drshlemko.com'];
 if(item.chapter)meta.push(t('Розд. ','Ch. ')+item.chapter,t('с. ','p. ')+item.printed);
 if(!item.urls.en)meta.push(t('Українською','In Ukrainian'));
 else if(suffix)meta.push(t('До розділу','Open section'));
 const a=row(l(item),meta.join(' · '),href,book?'ic_library':'nav_web');
 a.dataset.ref=item.id;a.hreflang=edition;
 a.classList.add('cx-link');
 return a;
}
function cxLaunch(query='',dictionaries=false){
 const a=primaryRow(cxTitle(),t('Теми, сторінки й офлайн-словники','Topics, pages and offline dictionaries'),'#connections','ic_library');
 a.classList.add('cx-launch');
 a.onclick=()=>{
  cxState.parent=location.hash||'#home';
  cxState.q=query;cxState.filter=dictionaries?'terms':'all';cxState.expanded=null;cxState.managing=dictionaries;
 };
 return a;
}
function cxReading(id){
 const relevant=cx.items.filter(item=>item.guides.includes(id));
 if(!relevant.length)return null;
 const panel=h('details',null,'cx-more');
 const head=h('summary');
 append(head,h('span',t('Дотичні публікації й книжки','Related articles and books')),h('span',String(relevant.length),'cx-badge'),image('ic_chevron'));
 append(panel,head,h('p',t('Для читання потрібен інтернет.','Reading requires internet access.'),'muted'));
 for(const item of relevant)panel.append(cxLink(item,id));
 return panel;
}
function cxLocalLinks(ids){
 const box=h('div',null,'cx-local');
 for(const id of ids){
  const guide=cxGuides.get(id);
  if(guide)box.append(append(link('','#article/'+id),image('ic_library'),h('span',l(guide.title))));
 }
 return box;
}
function cxCard(item){
 const a=cxLink(item),pin=star(cxKey(item),l(item));
 pin.classList.add('pin');
 const card=append(h('div',null,'cx-card'),append(h('div',null,'cx-head'),a,pin));
 const more=h('details',null,'cx-guides');
 const text=t('У довіднику','In this app')+' · '+item.guides.length;
 more.open=cxState.expanded===item.id;
 append(more,h('summary',text),cxLocalLinks(item.guides));
 more.ontoggle=()=>{
  if(!more.isConnected)return;
  if(more.open){
   for(const sibling of $('main').querySelectorAll('.cx-guides[open]'))if(sibling!==more)sibling.open=false;
   cxState.expanded=item.id;
  }else if(cxState.expanded===item.id)cxState.expanded=null;
 };
 return append(card,more);
}
function connections(m){
 const parent=history.state?.orthoParent;
 if(['#website','#home','#library'].includes(parent))cxState.parent=parent;
 sectionHeading(m,cxTitle(),cxState.parent||'#library');
 const input=searchBox(t('Тема, термін, сторінка','Topic, term, page'),q=>{cxState.q=q;if(q.trim())cxState.managing=false;refresh()});
 input.autocomplete='off';input.value=cxState.q;
 const count=h('span',null,'cx-count');count.setAttribute('role','status');
 const filters=h('div',null,'saved-filters cx-filters');
 filters.setAttribute('role','group');filters.setAttribute('aria-label',t('Вид матеріялу','Resource type'));
 const body=h('div',null,'cx-results');
 const choices=[['all','Усі','All'],['site','Сайт','Website'],['books','Книжки','Books'],['terms','Словники','Dictionaries']];
 for(const [key,uk,en] of choices){
  const b=button(t(uk,en),()=>{cxState.filter=key;cxState.expanded=null;
   cxState.managing=key==='terms'&&cxPacks.some(p=>!p.terms.length);
   refresh()});
  b.dataset.sourceFilter=key;filters.append(b);
 }
 const hint=h('span');
 append(m,searchField(input),filters,append(h('div',null,'cx-info'),hint,count),body);
 function refresh(){
  const filter=cxState.filter,search=catalogSearch(input.value);
  for(const b of filters.children)b.setAttribute('aria-pressed',String(b.dataset.sourceFilter===filter));
  const matched=filter==='terms'?[]:cx.items.filter(item=>search.test(cxIndex.get(item.id))&&
   (filter==='all'||(filter==='site')===(item.source==='site')));
  const showTerms=filter==='all'||filter==='terms',exact=foldSearch(input.value);
  const words=showTerms?cxTerms().filter(term=>search.test(term.index)):[];
  const collator=new Intl.Collator(lang);
  words.sort((a,b)=>Number(b.exact.includes(exact))-Number(a.exact.includes(exact))||collator.compare(l(a),l(b)));
  body.replaceChildren();
  if(filter==='terms')body.append(cxManager());
  hint.textContent=filter==='terms'?t('Словники працюють без мережі.','Dictionaries work offline.'):
   t('Для читання на сайті потрібен інтернет.','Online reading requires internet access.');
  count.textContent=t('Знайдено · ','Found · ')+(matched.length+words.length);
  function listWords(){
   if(!words.length)return;
   const label=append(h('h2',t('Терміни','Terms')),h('span',String(words.length),'cx-badge'));
   append(body,label,append(h('div',null,'cx-group'),...words.map(cxTerm)));
  }
  if(exact)listWords();
  for(const [key,name] of Object.entries(cx.sources)){
   const group=matched.filter(item=>item.source===key);
   if(!group.length)continue;
   const title=append(h('h2',l(name)),h('span',String(group.length),'cx-badge'));
   const list=h('div',null,'cx-group');
   for(const item of group)list.append(cxCard(item));
   append(body,title,list);
  }
  if(!exact)listWords();
  if(filter==='terms'&&!cxTerms().length){
   count.textContent=t('Доступно словників · ','Available dictionaries · ')+cxPacks.length;
   return;
  }
  if(!matched.length&&!words.length)body.append(h('p',t('Збігів немає. Змініть запит або фільтр.','No results. Try a different search or filter.'),'muted'));
 }
 cxState.refresh=refresh;
 refresh();
}
function website(m){
 sectionHeading(m,t('Пошук і розділи','Search and sections'),'#browser');
 const search=searchBox(t('Пошук на сайті','Search website'),v=>{queries.website=v;submit.disabled=!v.trim()});
 search.autocomplete='off';
 search.setAttribute('aria-label',t('Пошук на drshlemko.com','Search drshlemko.com'));
 search.value=queries.website;
 const submit=h('button');
 submit.append(image('ic_forward'));
 submit.type='submit';
 submit.setAttribute('aria-label',t('Шукати на сайті','Search website'));
 submit.disabled=!search.value.trim();
 const form=append(h('form',null,'web-search'),searchField(search,false),submit);
 form.onsubmit=e=>{
  e.preventDefault();
  const q=search.value.trim();
  if(q)window.open(site+'search?q='+encodeURIComponent(q),'_blank','noopener,noreferrer');
 };
 append(m,form,cx.items.length?cxLaunch():null,primaryRow(t('Усі публікації','All publications'),'drshlemko.com',site,'nav_web'));
 for(const [id,uk,en,path,icon] of sections){
  const key='site:'+id, title=t(uk,en), pin=star(key,title);
  pin.classList.add('pin');
  m.append(append(h('div',null,'saved-row online-row'),row(title,'',site+path,icon),pin));
 }
 append(m,row(t('Про автора','About the author'),'Dr. Vasyl Shlemko',site+'p/blog-page_20.html','ic_info'),
  append(h('div',null,'links'),link('Google Play',play,'button'),link('GitHub',repo,'button')));
}
function toggle(key){saved=saved.includes(key)?saved.filter(x=>x!==key):[key,...saved];put('saved',saved)}

// The query, filter and one reversible deletion live only for the current visit.
// Keep the stored order even when viewing a subset of the bookmarks.
let savedKind='all', removedBookmark=null;
const bookmarkIndex=new Map(byResource);
for(const [key,item] of cxByKey)bookmarkIndex.set(key,{kind:'web',key,index:cxIndex.get(item.id)});
for(const [id,uk,en] of sections){
 const key='site:'+id;
 bookmarkIndex.set(key,{kind:'web',key,index:normalize(uk+' '+en+' drshlemko.com')});
}
function bookmarks(m){
 sectionHeading(m,t('Обране','Saved'));
 const keys=saved.slice();
 if(removedBookmark)keys.splice(removedBookmark.index,0,removedBookmark.key);
 const items=keys.map(k=>bookmarkIndex.get(k)).filter(Boolean)
  .sort((a,b)=>Number(a.kind==='web')-Number(b.kind==='web'));
 if(!items.length){
  queries.saved='';savedKind='all';
  append(m,append(h('section',null,'empty-state'),image('ic_bookmark'),
   h('strong',t('Поки що немає закладок','No saved resources yet')),
   h('p',t('Натисніть значок закладки біля статті, шкали або класифікації.','Tap the bookmark beside an article, score or classification.'),'muted'),
   link(t('Перейти до статей','Browse articles'),'#library','button')));
  return;
 }
 const kinds=new Set(items.map(item=>item.kind));
 if(kinds.size<2||!kinds.has(savedKind))savedKind='all';
 const input=searchBox(t('Пошук в обраному','Search saved items'),refresh);
 input.autocomplete='off';input.value=queries.saved;
 const filters=h('div',null,'saved-filters');
 filters.setAttribute('role','group');
 filters.setAttribute('aria-label',t('Тип матеріалу','Resource type'));
 if(kinds.size>1){
  for(const [id,uk,en] of [['all','Усі','All'],['article','Статті','Articles'],['score','Шкали','Scores'],
      ['atlas','Атлас','Atlas'],['web','Веб','Web']]){
   if(id!=='all'&&!kinds.has(id))continue;
   const choice=button(t(uk,en),()=>{savedKind=id;refresh()});
   choice.dataset.savedKind=id;
   filters.append(choice);
  }
 }
 const body=h('div',null,'results'),status=h('span',null,'sr-only');
 status.setAttribute('role','status');
 append(m,searchField(input),kinds.size>1?filters:null,status,body);
 function refresh(){
  queries.saved=input.value;
  const search=catalogSearch(input.value);
  const hits=items.filter(item=>(savedKind==='all'||savedKind===item.kind)&&search.test(item.index));
  for(const choice of filters.children)choice.setAttribute('aria-pressed',String(choice.dataset.savedKind===savedKind));
  body.replaceChildren();
  let count=0;
  for(const item of hits){
   const key=item.key, a=resource(key),title=a.querySelector('strong').textContent;
   if(!saved.includes(key)){
    if(removedBookmark?.key!==key)continue;
    const savedPosition=count;
    const undo=button(t('Повернути','Undo'),()=>{
     saved.splice(removedBookmark.index,0,key);
     removedBookmark=null;put('saved',saved);
     refresh();
     body.querySelectorAll('.pin')[savedPosition]?.focus({preventScroll:true});
    });
    undo.className='undo-bookmark';
    undo.setAttribute('aria-label',t('Повернути закладку','Restore bookmark')+' · '+title);
    body.append(append(h('div',null,'bookmark-removed'),append(h('div'),h('strong',title),
      h('small',t('Закладку вилучено','Bookmark removed'))),undo));
    continue;
   }
   count++;
   const remove=iconButton('ic_bookmark_on',t('Вилучити з обраного','Remove from saved')+' · '+title,()=>{
    // Discard the previous placeholder, including its now-empty category.
    const replacing=removedBookmark!==null;
    removedBookmark={key,index:saved.indexOf(key)};
    toggle(key);
    if(replacing){m.replaceChildren();bookmarks(m)}else refresh();
    const undo=m.querySelector('.undo-bookmark');
    undo.focus({preventScroll:true});
    undo.scrollIntoView({block:'nearest'});
    m.querySelector('[role=status]').textContent=t('Закладку вилучено','Bookmark removed')+' · '+title;
   });
   remove.classList.add('pin');
   remove.setAttribute('aria-pressed','true');
   a.lastElementChild.remove();
   body.append(append(h('div',null,'saved-row entry-row'),a,remove));
  }
  status.textContent=t('Знайдено — ','Results — ')+count;
  if(!body.childElementCount)body.append(h('p',t('Нічого не знайдено','No matches'),'muted'));
 }
 refresh();
}
function calculators(m){
 sectionHeading(m,t('Клінічні калькулятори','Clinical calculators'));
 if(!api){m.append(h('p',t('Не вдалося завантажити модуль. Оновіть сторінку.','Clinical module failed to load. Reload this page.'),'warning'));return}
 searchView(m,'calculators',t('Знайти шкалу','Find a score'),(body,q)=>{
  let n=0;
  const search=catalogSearch(q);
  const keys=searchAssist.exact(q);
  const groups=q||!pins.length?catalog:[
   {name:{uk:'Закріплені інструменти',en:'Pinned tools'},items:pins.map(id=>all.find(c=>c.id===id))},
   ...catalog.map(g=>({...g,items:g.items.filter(c=>!pins.includes(c.id))}))];
  for(const g of groups){
   const found=g.items.filter(c=>keys.has(c.id)||search.test(scoreIndex.get(c.id)));
   if(found.length)append(body,h('h2',l(g.name)),...found.map(toolRow));
   n+=found.length;
  }
  if(!n)body.append(h('p',t('Нічого не знайдено','No matches'),'muted'));
  return n;
 });
}

// Both the unit pairs and conversions come from the shared Kotlin engine.
function displayedLabValue(value){
 return Number.isFinite(value)?String(+value.toPrecision(12)):null;
}

// Values are held only while the active tool is open. Unit changes alter the
// presentation, never the canonical value sent to the Kotlin engine.
let displayUnits={},baseline=null;
function resetCalculator(c){
 active=c?.id||'';
 draft=c?c.fields.map(()=> ''):[];
 baseline=null;
 displayUnits={};
}
function laboratoryInput(box,inp,i,units,set,update){
 const select=h('select');
 const view=displayUnits[i]??={alternate:false,raw:draft[i],entered:draft[i],enteredAlt:false};
 select.setAttribute('aria-label',t('Одиниці','Units')+' · '+inp.getAttribute('aria-label'));
 [units.base,units.alternate].forEach((text,n)=>{
  const opt=h('option',text);opt.value=String(n);select.append(opt);
 });
 select.value=view.alternate?'1':'0';
 inp.inputMode=(view.alternate?units.wholeAlternate:units.base==='mm')?'numeric':'decimal';
 inp.value=view.raw;
 select.addEventListener('change',()=>{
  view.alternate=select.value==='1';
  inp.inputMode=(view.alternate?units.wholeAlternate:units.base==='mm')?'numeric':'decimal';
  // Keep a pasted decimal exactly as entered when switching back. Changing
  // units alone must neither move a cutoff nor reinterpret an invalid value.
  const alternate=units.toAlternate(draft[i]);
  view.raw=view.alternate===view.enteredAlt||!Number.isFinite(alternate)
   ?view.entered:displayedLabValue(view.alternate?alternate:Number(draft[i].replace(',','.')));
  if(units.base==='mm'&&lang==='uk'&&view.alternate!==view.enteredAlt)view.raw=view.raw.replace('.',',');
  inp.value=view.raw;
  update();
 });
 inp.addEventListener('input',()=>{
  view.entered=view.raw=inp.value;
  view.enteredAlt=view.alternate;
  const text=view.raw.trim();
  set(view.alternate?units.toBase(text):text);
 });
 box.append(append(h('div',null,'unit'),inp,select));
}
function flapDimensions(rows){
 const chart=h('div',null,'flap-dimensions');
 const span=Math.max(...rows.map(item=>item.length));
 chart.append(h('h3',t('Порівняння довжин','Relative lengths')));
 for(const item of rows){
  const fill=h('span');
  fill.style.width=(100*item.length/span)+'%';
  const rail=append(h('div',null,'flap-bar'),fill);
  rail.setAttribute('aria-hidden','true');
  chart.append(append(h('div'),h('div',item.label),h('b',item.value),rail));
 }
 chart.append(h('small',t('Смуги показують співвідношення розмірів. Для розмітки на шкірі скористайтеся лінійкою.',
  'Bars show proportions only. Use a ruler for skin marking.')));
 return chart;
}
function rustComparison(out,c,ready){
 const total=v=>v.slice(1).reduce((sum,value)=>sum+Number(value),0);
 if(baseline&&baseline[0]===draft[0]){
  const table=h('table',null,'comparison');
  const tr=h('tr');
  for(const name of [t('Кортикальний шар','Cortex'),t('Було','Before'),t('Зараз','Now')]){
   const th=h('th',name);th.scope='col';tr.append(th);
  }
  append(table,h('caption',t('Динаміка '+c.title,c.title+' comparison')),append(h('thead'),tr));
  const body=h('tbody');
  function line(label,old,current){
   const th=h('th',label);th.scope='row';
   body.append(append(h('tr'),th,h('td',old),h('td',current||'—')));
  }
  for(let i=1;i<=4;i++)line(l(c.fields[i].label),baseline[i],draft[i]);
  line(t('Сума','Total'),total(baseline),ready?total(draft):null);
  append(out,append(table,body),h('p',t('Порівняння доступне до виходу зі шкали, зміни кістки або скидання.',
   'Comparison clears when you leave this score, change bone or reset.'),'muted'));
 }
 if(ready){
  out.append(button(baseline?t('Оновити основу','Update baseline'):t('Взяти за основу','Use as baseline'),()=>{
   baseline=draft.slice();draft=[draft[0],'','','',''];render();
   document.querySelector('input[name="f1"]')?.focus();
  }));
 }
}
// Measure the actual label including its widest possible count. A change from
// 9 to 10 answers must never change the height of the first form row.
function fitScoreTitle(meter){
 if(!meter?.isConnected)return;
 const head=meter.closest('.score-tools');
 const intro=head.nextElementSibling.querySelector('div');
 const name=head.parentElement.querySelector('h1'),values=meter.querySelector('.score-values');
 const count=meter.querySelector('.score-count');
 if(meter.fitWidth===meter.clientWidth)return;
 meter.fitWidth=meter.clientWidth;
 if(name.parentElement!==values)values.prepend(name);
 const inline=name.offsetWidth+count.offsetWidth+10<=meter.clientWidth;
 if(!inline)intro.prepend(name);
 head.classList.toggle('inline-title',inline);
}
const scoreSize=typeof ResizeObserver==='function'
 ?new ResizeObserver(entries=>{for(const entry of entries)fitScoreTitle(entry.target)}):null;

function calculator(m,id,fromDuty=false){
 const c=all.find(x=>x.id===id);
 if(!c){resetCalculator();calculators(m);return}
 const unionScore=id==='rust'||id==='mrust';
 const criteria=c.infection||id==='refracture';
 visitResource(id);
 if(active!==id)resetCalculator(c);
 const form=h('form',null,'score-form'),out=h('section',null,'result'),progress=h('progress',null,'progress'),status=h('span',null,'score-count');
 out.tabIndex=-1;
 const jump=iconButton('ic_down',t('До результату','View result'),()=>{
  out.focus({preventScroll:true});out.scrollIntoView({block:'start'});
 });
 jump.disabled=true;
 progress.max=c.fields.filter(f=>!f.optional).length;
 progress.setAttribute('aria-label',t('Заповнення','Completion'));
 out.setAttribute('aria-live','polite');
 const controls=[],feedback=[];
 // A valid prefix (e.g. 1 in 120) never dismisses the keyboard.
 function finishInput(input){
  const next=controls.includes(input)&&controls.slice(controls.indexOf(input)+1).find(el=>el&&!el.disabled);
  if(next)next.focus();
  else{input?.blur();if(!jump.disabled)jump.click()}
 }
 form.addEventListener('keydown',e=>{
  if(!e.isComposing&&e.key==='Enter'&&controls.includes(e.target)){
   e.preventDefault();finishInput(e.target);
  }
 });
 form.onsubmit=e=>{e.preventDefault();finishInput(document.activeElement)};
 const reset=iconButton('ic_reload',t('Скинути','Reset'),()=>{
  resetCalculator(c);render();
  window.scrollTo(0,0);
  m.querySelector('h1').focus({preventScroll:true});
 });
 reset.classList.add('score-reset');
 const meter=append(h('div',null,'score-meter'),append(h('div',null,'score-values'),status),progress);
 // Keep the same four controls as the native form, also when the result is unavailable.
 const head=append(h('div',null,'toolbar score-tools'),fromDuty?dutyBack():backLink(t('Калькулятори','Calculators'),'#calculators'),
  append(h('div',null,'score-progress'),meter,jump),reset,star(id,c.title));
 const heading=h('h1',c.title);
 heading.tabIndex=-1;
 const title=append(h('div',null,'tool-intro'),append(h('span',null,'tool-icon'),image(iconMap[id])),
  append(h('div'),heading,h('p',l(c.subtitle))));
 append(m,head,title,h('p',l(c.purpose),'purpose'));
 status.style.minWidth=(String(progress.max).length*2+2)+'ch';
 scoreSize?.observe(meter);
 m.append(append(h('details'),h('summary',criteria?t('Клінічний приклад','Clinical example'):t('Приклад розрахунку','Worked example')),h('p',l(c.example))));
 if(c.assessment)out.classList.add('criteria-result');
 const unknown=c.infection?button(t('Позначити незаповнені поля як невідомі','Mark unanswered fields as unknown'),()=>{
  draft=draft.map(value=>value||'u');
  update();
  out.focus({preventScroll:true});out.scrollIntoView({block:'start'});
 }):null;
 if(unknown){
  unknown.classList.add('mark-unknown');
  out.classList.add('criteria-result');
  m.append(unknown);
 }
 let pendingMessage=null;
 function update(){
  const r=api.calculate(id,draft.slice(),lang);
  if(c.infection){
   const boxes=form.querySelectorAll('fieldset');
   boxes.forEach((box,i)=>{
    box.hidden=r.skipped[i];
    for(const radio of box.querySelectorAll('input[type=radio]')){
     radio.disabled=box.hidden;
     radio.checked=draft[i]===radio.value;
    }
   });
   unknown.hidden=!draft.some(Boolean)||draft.every(Boolean);
   progress.max=c.fields.length-r.skipped.filter(Boolean).length;
  }
  let n=0;
  r.valid.forEach((v,i)=>{
   if(v&&!r.skipped?.[i]&&!c.fields[i].optional&&draft[i]!=='')n++;
   const el=controls[i];
   const issue=r.issues?.[i];
   if(!el){
    const hint=feedback[i];
    if(hint){
     hint.hidden=!issue;
     if(hint.textContent!==(issue||''))hint.textContent=issue||'';
    }
    return;
   }
   const hint=feedback[i],f=c.fields[i],error=!!issue||(draft[i]!==''&&!v);
   const lines=[];
   if(error){
    el.setAttribute('aria-invalid','true');
    if(issue)lines.push(issue);
    else if(f.units)lines.push(t('Перевірте число та одиниці вимірювання','Check the value and units'));
    else if(f.date)lines.push(t('Перевірте дату','Check the date'));
    else lines.push((f.whole?t('Ціле число','Whole number'):t('Допустимий діапазон','Allowed range'))+' · '+f.min+'–'+f.max);
   }else{
    el.removeAttribute('aria-invalid');
    if(v&&displayUnits[i]?.alternate){
     const base=displayedLabValue(Number(draft[i].replace(',','.')));
     lines.push(t('Для формули ≈ ','For calculation ≈ ')+base+' '+f.units.base);
    }
    if(r.points?.[i]!=null)lines.push(t('Бали за показник · ','Points · ')+r.points[i]);
   }
   const content=lines.join(' · ');
   if(hint.textContent!==content)hint.textContent=content;
   hint.className=error?'warning':'muted';
   hint.hidden=!content;
  });
  if(status.textContent!==n+' / '+progress.max){
   progress.value=n;
   status.textContent=n+' / '+progress.max;
  }
  const ready=r.complete&&Boolean(r.result);
  const message=ready?null:r.reason?r.reason:n===progress.max?t('Перевірте введені значення','Check entered values'):t('Введіть дані','Enter data');
  // Preserve the live region while typing an incomplete response. RUST also
  // displays the individual previous/current values before the total is ready.
  if(!ready&&!unionScore&&!c.joint&&message===pendingMessage)return;
  pendingMessage=message;
  out.replaceChildren(h('h2',t('Результат','Result')));
  jump.disabled=!ready;out.classList.toggle('ready',ready);
  if(ready){
   if(c.joint&&baseline&&baseline[0]===draft[0]){
    const delta=api.jointChange(id,baseline.slice(),draft.slice(),lang);
    if(delta)r.meaning+='\n'+delta;
   }
   const result=h('strong',r.result);
   if(r.blocked)result.style.color='var(--danger)';
   append(out,result,h('p',r.meaning),r.dimensions?flapDimensions(r.dimensions):null,r.safety?h('p',r.safety,'warning'):null);
  }else append(out,h('p',message,r.reason?'warning':'muted'));
  if(c.joint){
   if(!ready&&baseline){
    const before=api.calculate(id,baseline.slice(),lang).result;
    append(out,h('p',t('Попереднє обстеження','Previous assessment')+' · '+before,'muted'));
   }
   if(ready){
    const compare=button(baseline?t('Оновити основу','Update baseline'):t('Взяти за основу','Use as baseline'),()=>{
     baseline=draft.slice();
     draft=draft.map((v,i)=>i===0?v:'');
     render();
     document.querySelector('.score-form fieldset:nth-child(2) input')?.focus();
    });
    compare.classList.add('compare-joint');
    append(out,h('p',t('Порівняння діє до зміни боку, виходу зі шкали або скидання.',
     'Comparison clears on side change, exit or reset.'),'muted'),compare);
   }
  }
  if(unionScore)rustComparison(out,c,ready);
  if(ready)out.append(scoreCopy(c,r));
 }
 c.fields.forEach((f,i)=>{
  const box=h('fieldset'),u=f.units;
  const label=u?l(f.label).split(',')[0]:l(f.label);
  append(box,h('legend',label+(f.optional?' · '+t('необов’язково','optional'):'')),
   f.help?h('p',l(f.help),'muted'):null,f.response?h('p',l(f.response),'muted'):null);
  if(c.joint&&i>0&&baseline)box.append(h('p',t('Було','Before')+' · '+baseline[i],'joint-prior'));
  function set(v){
   if(c.joint&&i===0&&draft[0]&&v!==draft[0]){
    baseline=null;
    draft.fill('',1);
    for(const input of form.querySelectorAll('fieldset:not(:first-child) input')){
     if(input.type==='radio')input.checked=false;
     else input.value='';
    }
    for(const item of form.querySelectorAll('.joint-prior'))item.remove();
   }
   if(id==='flap'){
    const changed=draft[i]!==v;
    draft=api.flapEdit(draft,i,v);
    if(changed&&i<2){
     for(const input of form.querySelectorAll('input[name=f2]'))input.checked=false;
     if(i===0){
      controls[1].value='';
      const units=displayUnits[1];
      units.entered=units.raw='';
      units.enteredAlt=units.alternate;
     }
    }
   }else if(c.infection)draft=api.infectionEdit(id,draft,i,v);
   else draft[i]=v;
   if(id==='mess'&&i===1){
    if(v==='0')draft[2]='0';
    else if(draft[2]==='0')draft[2]='';
    controls[2].value=draft[2];controls[2].disabled=v==='0';
   }
   if(unionScore&&i===0){
    baseline=null;
    for(let j=1;j<5;j++)draft[j]='';
    for(const input of form.querySelectorAll('input:checked:not([name="f0"])'))input.checked=false;
   }
   update();
  }
  if(f.choices.length){
   const ch=h('div',null,'choices'+(f.choices.some(opt=>l(opt.name).length>14)?' stacked':''));
   if(c.joint&&i>0)ch.classList.add('point-choice');
   for(const opt of f.choices){
    const r=h('input');r.type='radio';r.name='f'+i;r.value=opt.value;r.checked=draft[i]===opt.value;
    r.addEventListener('change',()=>set(r.value));
    append(ch,append(h('label'),r,h('span',l(opt.name))));
   }
   box.append(ch);
   if(['triss','mrust','nuss'].includes(id)){
    const hint=feedback[i]=h('p',null,'warning');
    hint.id='score-field-feedback-'+i;
    hint.hidden=true;hint.setAttribute('role','status');
    box.setAttribute('aria-describedby',hint.id);box.append(hint);
   }
  }else{
   const inp=h('input');controls[i]=inp;inp.type=f.date?'date':'text';
   inp.inputMode=f.whole?'numeric':'decimal';inp.value=draft[i];inp.placeholder=t('Введіть значення','Enter value');
   inp.enterKeyHint=c.fields.slice(i+1).some(f=>!f.choices.length)?'next':'done';
   inp.setAttribute('aria-label',label);inp.autocomplete='off';
   if(u)laboratoryInput(box,inp,i,u,set,update);
   else{
    if(id==='mess'&&i===2&&draft[1]==='0')inp.disabled=true;
    inp.addEventListener('input',()=>set(inp.value.trim()));box.append(inp);
   }
   const hint=feedback[i]=h('p');
   hint.id='score-field-feedback-'+i;
   hint.hidden=true;
   inp.setAttribute('aria-describedby',hint.id);
   box.append(hint);
  }
  form.append(box);
 });
 append(m,form,out,h('h2',t('Застосування та обмеження','Use and limitations')),h('p',l(c.note)));
 const refs=append(h('details'),h('summary',criteria?t('Критерії та першоджерела','Criteria and references'):t('Формула та першоджерела','Formula and references')),h('p',c.formula));
 for(const s of c.sources)append(refs,append(h('p'),link(s.label,s.url)));
 m.append(refs);
 update();
 fitScoreTitle(meter);
}

function settings(m){
 sectionHeading(m,t('Налаштування','Settings'),settingsVisit?.source||'#home');
 if(settingsVisit)m.querySelector('.back-link').onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  history.back();
 };
 const card=()=>h('section',null,'settings-card');
 const choices=h('div',null,'theme-choices');
 choices.setAttribute('role','radiogroup');
 choices.setAttribute('aria-label',t('Тема','Theme'));
 const themeIcon=()=>image(document.documentElement.dataset.theme==='light'?'ic_sun':'ic_moon');
 const legend=append(h('h2'),themeIcon(),t('Оформлення','Appearance'));
 for(const [value,label] of [['system',t('Системна','System')],['light',t('Світла','Light')],['dark',t('Темна','Dark')],['amoled','AMOLED']]){
  const choice=h('input');
  choice.type='radio';choice.name='appearance';choice.value=value;
  choice.checked=theme===value;
  choice.onchange=()=>{
   if(!choice.checked)return;
   theme=value;put('theme',value);appearance();
   legend.firstChild.replaceWith(themeIcon());
  };
  choices.append(append(h('label'),choice,h('span',label)));
 }
 const percent=h('output',font+'%');
 const range=h('input');range.type='range';range.min='85';range.max='130';range.value=font;
 range.setAttribute('aria-label',t('Розмір тексту','Text size'));
 function setSize(size){
  font=Math.min(130,Math.max(85,size));
  put('font',font);appearance();syncSize();
 }
 function syncSize(){
  percent.value=font+'%';range.value=font;
  range.setAttribute('aria-valuetext',percent.value);
  smaller.disabled=font<=85;larger.disabled=font>=130;reset.disabled=font===100;
 }
 range.oninput=()=>setSize(Number(range.value));
 const smaller=button('A−',()=>setSize(font-5));
 const larger=button('A+',()=>setSize(font+5));
 smaller.setAttribute('aria-label',t('Зменшити текст','Decrease text size'));
 larger.setAttribute('aria-label',t('Збільшити текст','Increase text size'));
 const scale=append(h('div',null,'text-scale'),smaller,range,larger);
 const reset=button(t('Стандартний розмір','Default size'),()=>setSize(100));
 syncSize();
 const clear=button(t('Очистити локальні закладки','Clear local bookmarks'),()=>{if(confirm(t('Видалити всі закладки?','Remove all bookmarks?'))){saved=[];removedBookmark=null;queries.saved='';savedKind='all';put('saved',saved);render()}});
 clear.className='clear-saved';
 clear.disabled=saved.length===0;
 const about=append(card(),append(h('h2'),image('ic_info'),t('Про застосунок','About')),
  h('p','Dr. Vasyl Shlemko','version'),
  h('p',t('Лікар-ортопед-травматолог · розробник застосунку','Orthopaedic and Trauma Surgeon · App Developer'),'developer-role'),
  append(h('details',null,'app-version'),h('summary',t('Версія застосунку','App version')),
   h('p','OrthoTrauma 1.4.0','version')),
  append(h('details'),h('summary',t('Як встановити','Installation')),h('p',t('Встановлення: у меню браузера оберіть «Додати на головний екран» або «Встановити застосунок», якщо доступно.','Installation: choose Add to Home Screen or Install App in your browser menu, when available.'))),
  append(h('details'),h('summary',t('Зберігання даних','Data storage')),h('p',t('Налаштування й закладки зберігаються на пристрої. Браузер може кешувати застосунок, калькулятори та статті для роботи без мережі. Дані обчислень і порівняння RUST існують тільки в пам’яті відкритого модуля. Нейроваскулярні огляди зберігаються лише в пам’яті цієї вкладки до очищення або перезавантаження. Відповіді в атласі очищаються при виході з класифікації. Пошук на пристрої працює локально. Кнопка пошуку на drshlemko.com надсилає запит на сайт. Не вводьте ідентифікаційних даних пацієнтів. Зовнішні сайти мають власні політики.','Settings and bookmarks are stored on this device. The browser may cache the app, calculators and articles for offline use. Calculations and RUST comparisons stay in memory only while the tool is open. Neurovascular findings stay in memory in this tab until reset or reload. Atlas answers clear when you leave a classification. Local search runs on the device. Selecting Search drshlemko.com sends your query to the website. Do not enter patient identifiers. External sites have their own policies.'))),
  append(link(t('Політика конфіденційності Android','Android privacy policy'),repo+'/blob/v1.4.0/PRIVACY_POLICY.md','privacy-link'),image('ic_external')),
  changeLog(),errorReport(),clear);
 const glass=h('input'),level=h('output'),caption=h('label',t('Прозорість панелей','Panel transparency'));
 glass.id='panel-transparency';glass.type='range';glass.min=0;glass.max=60;glass.value=transparency;
 caption.htmlFor=glass.id;level.setAttribute('for',glass.id);
 function syncGlass(){
  level.value=transparency+'%';glass.setAttribute('aria-valuetext',level.value);
 }
 syncGlass();
 glass.onfocus=glass.onpointerdown=()=>resetDock(readingScroll);
 glass.oninput=()=>{
  resetDock(readingScroll);
  transparency=Number(glass.value);put('panelTransparency',transparency);panelFinish();syncGlass();
 };
 append(m,
  append(card(),legend,choices,append(h('div',null,'panel-level'),caption,level,glass)),
  append(card(),append(h('h2'),t('Розмір тексту','Text size'),percent),scale,
   h('p',t('Оцінка стану пацієнта','Patient assessment'),'text-preview'),reset),quickSettings(),homeSettings(),about);
}

// Keep the document height independent of the dock. Small reversals are ignored.
let lastY=0,travel=0,readingScroll=false;
function resetDock(enabled){
 readingScroll=enabled;
 travel=0;lastY=Math.max(0,scrollY);
 document.body.classList.remove('dock-away');
}
function followScroll(){
 if(!readingScroll||fixedPanels)return;
 const y=Math.max(0,Math.min(scrollY,document.documentElement.scrollHeight-innerHeight));
 const delta=y-lastY;
 lastY=y;
 if(y<=40){
  travel=0;document.body.classList.remove('dock-away');return;
 }
 if(!delta||document.activeElement?.matches('input:not([type=range],[type=checkbox],[type=radio]):focus,textarea:focus,select:focus')||!$('options').hidden||document.querySelector('dialog[open]')||(window.visualViewport?.scale||1)>1)return;
 if(delta*travel<0)travel=0;
 travel+=delta;
 if(travel>=32){
  if(!document.querySelector('#nav :focus-visible,header :focus-visible'))document.body.classList.add('dock-away');
  travel=0;
 }else if(travel<=-14){
  document.body.classList.remove('dock-away');travel=0;
 }
}
window.addEventListener('scroll',()=>{
 topShortcut();
 if(!readingScroll)return;
 if(track&&$('main').dataset.view==='reader'){
  clearTimeout(readingTimer);readingTimer=setTimeout(recordPosition,350);
 }
 followScroll();
 scheduleReader();
},{passive:true});
for(const region of [$('nav'),document.querySelector('header')]){
 region.addEventListener('focusin',()=>resetDock(readingScroll));
}
// A mobile keyboard can shrink the layout viewport or just the visible portion.
// Correct obscured text fields on focus or resize, never while the user scrolls.
let fieldFrame=0;
function protectField(){
 if(fieldFrame||!document.activeElement?.matches('main input:is([type=search],[type=text],[type=date],[type=time],[type=number]),main select'))return;
 fieldFrame=requestAnimationFrame(()=>{
  fieldFrame=0;
  const field=document.activeElement,view=window.visualViewport;
  if(!field?.matches('main input,main select') || (view?.scale||1)>1.01)return;
  const head=document.querySelector('.score-tools,.rx-compact')||document.querySelector('header');
  const top=Math.max(view?.offsetTop||0,head.getBoundingClientRect().bottom)+8;
  const bottom=Math.min($('nav').getBoundingClientRect().top,
    (view?.offsetTop||0)+(view?.height||innerHeight))-8;
  const rect=field.getBoundingClientRect();
  if(bottom-top<rect.height)return;
  if(rect.top<top || rect.bottom>bottom)window.scrollBy(0,rect.top+rect.height/2-(top+bottom)/2);
 });
}
document.addEventListener('focusin',protectField);
if(!scoreSize)window.addEventListener('resize',()=>fitScoreTitle(document.querySelector('.score-meter')));
window.addEventListener('resize',protectField);
window.visualViewport?.addEventListener('resize',protectField);

// Settings are a temporary stop in a single visit. Keep only geometry, disclosure
// indices and the original hash here. Clinical data stay in the live tool.
let settingsVisit=null;
function captureVisit(source){
 const main=$('main');
 const edge=(main.querySelector('.reader-tools,.score-tools')||document.querySelector('header')).getBoundingClientRect().bottom+12;
 const blocks=main.querySelectorAll('article > *,form > fieldset,.atlas-surface,.result');
 const block=Array.from(blocks).findIndex(el=>el.getBoundingClientRect().bottom>edge);
 const rect=blocks[block]?.getBoundingClientRect();
 return {source,y:scrollY,width:innerWidth,lang,font,block,
  overview:main.querySelector('.guide-switch button:last-child')?.getAttribute('aria-pressed')==='true',
  fraction:rect?.height?(edge-rect.top)/rect.height:0,
  disclosures:Array.from(main.querySelectorAll('details'),el=>el.open)};
}
function resumeVisit(visit){
 const main=$('main');
 if(visit.overview)main.querySelector('.guide-switch button:last-child')?.click();
 main.querySelectorAll('details').forEach((el,i)=>{el.open=Boolean(visit.disclosures[i])});
 const reflow=visit.lang!==lang||visit.width!==innerWidth||visit.font!==font;
 let y=visit.y;
 if(reflow && y>0 && visit.block>=0){
  const node=main.querySelectorAll('article > *,form > fieldset,.atlas-surface,.result')[visit.block];
  if(node){
   const rect=node.getBoundingClientRect();
   const edge=(main.querySelector('.reader-tools,.score-tools')||document.querySelector('header')).getBoundingClientRect().bottom+12;
   y=scrollY+rect.top+Math.max(0,visit.fraction)*rect.height-edge;
  }
 }
 window.scrollTo(0,y);
 // The programmatic scroll must not look like a downward gesture.
 lastY=scrollY;travel=0;
 updateReader();
}

// Retain only the referring resource and list offset, never form values or search text.
let returnTo=null,relatedVisit=null,medVisit=null,medList=null,pendingRoute=null;
const rxDetail=hash=>/^#meds\/(d|p|t)\//.test(hash);
const medicPath=hash=>/^#meds(\/[a-z0-9-]+){0,3}$/.test(hash);
const articlePath=hash=>/^#(?:duty\/)?article\/[a-z0-9-]+$/.test(hash);
document.addEventListener('click',e=>{
 const link=e.target.closest('main a[href^="#"]');
 if(!link || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;
 const source=location.hash||'#home';
 if(source===link.hash)return;
 // Consume an actual visit on Back, so the browser's Back button cannot
 // reopen the detail just dismissed. Keep only internal route IDs and geometry.
 if(link.matches('.rx-back,.back-link')){
  if(history.state?.orthoParent===link.hash){
   e.preventDefault();history.back();
  }
  return;
 }
 if(medicPath(source)||articlePath(source)||['#website','#connections','#home','#saved','#library','#calculators','#duty','#atlas'].includes(source)){
  pendingRoute={from:source,to:link.hash};
  if(medicPath(source)){
   history.replaceState({...history.state,rxY:scrollY},'');
  }
 }
 if(link.hash.startsWith('#meds/')){
  if(source==='#home'||source.startsWith('#article/')||source.startsWith('#duty/article/')){
   medVisit={source,detail:link.hash,visit:captureVisit(source)};
  }
  if(['#meds','#meds/protocols','#meds/tools'].includes(source)){
   medList={source,detail:link.hash,offset:scrollY};
  }
  return;
 }
 if(link.closest('.related-tools')){
  relatedVisit={source,detail:link.hash,visit:captureVisit(source)};
  return;
 }
 if(!['#atlas','#calculators','#home','#saved','#library','#duty','#connections'].includes(source))return;
 if(!/^#(?:duty\/)?(?:atlas|article|calc)\//.test(link.hash))return;
 returnTo={source,detail:link.hash,offset:scrollY};
});
let noteEditor=null;
window.addEventListener('pageshow',event=>{
 if(event.persisted&&location.hash==='#notes')render();
});
function render(){
 if(radViewer&&document.documentElement.classList.contains('rad-measuring')&&
    location.hash==='#radiology'+(radState.id?'/'+radState.id:'')){
  applyHand();appearance();nav('home');
  Object.assign(radState,{lang,font,theme:document.documentElement.dataset.theme});
  $('language').textContent=lang==='uk'?'UA':'EN';
  $('language').setAttribute('aria-label',t('Switch to English','Перемкнути українською'));
  document.title=radTitle()+' · OrthoTrauma';
  radViewer.render();return;
 }
 closeRadiology();
 dutyPanel.tick();
 applyHand();appearance();
 const hash=location.hash.slice(1)||'home',m=$('main');
 cxState.refresh=null;
 scoreSize?.disconnect();
 const fromDuty=hash.startsWith('duty/');
 const route=fromDuty?hash.slice(5):hash;
 if(lesson&&route!=='learning'&&route!=='settings'){
  lesson.ui.destroy();lesson=null;
 }
 noteEditor?.destroy();noteEditor=null;
 document.body.classList.toggle('otn-open',route==='notes');
 m.querySelector('dialog[open]')?.close();
 globalThis.MedicationReader?.leave?.(medicPath(location.hash));
 m.replaceChildren();
 if(route!=='settings'||!settingsVisit){
  if(!route.startsWith('calc/'))resetCalculator();
  if(route!=='atlas/'+branch?.id)branch=null;
 }
 const page=route==='browser/library'?'browser':route.startsWith('radiology/')?'radiology':route.startsWith('procedure/')?'procedure':route.startsWith('meds/')?'meds':route.startsWith('atlas/')?'atlas':route.startsWith('calc/')?'calculators':route.startsWith('article/')?'library':route;
 m.dataset.view=route.startsWith('article/')?'reader':route.startsWith('calc/')?'tool':route.startsWith('atlas/')?'classification':page;
 if(page!=='saved'&&page!=='settings')removedBookmark=null;
 resetDock(['reader','tool'].includes(m.dataset.view)||rxDetail(location.hash));
 syncView();
 nav(['connections','website'].includes(page)?'browser':fromDuty||['radiology','procedure','atlas','duty','exam','library','learning'].includes(page)?'home':page);
 document.querySelector('.skip').textContent=t('До вмісту','Skip to content');
 $('language').textContent=lang==='uk'?'UA':'EN';
 $('language').setAttribute('aria-label',t('Switch to English','Перемкнути українською'));
 switch(page){
  case 'learning':learning(m);break;
  case 'notes':
   noteEditor=OrthoNotes.mount(m,{lang,exit:()=>{
    if(history.state?.orthoParent==='#home')history.back();
    else location.replace('#home');
   }});
   break;
  case 'meds':MedicationReader.paint(m,lang,route.slice(5),()=>location.hash='home');break;
  case 'radiology':radiology(m,route.split('/')[1]||'');break;
  case 'atlas':route.startsWith('atlas/')?atlasDetail(m,route.slice(6)):atlasList(m);break;
  case 'procedure':procedures(m,route.slice(10));break;
  case 'duty':onCall(m);break;
  case 'exam':neuroExam(m);break;
  case 'calculators':route.startsWith('calc/')?calculator(m,route.slice(5),fromDuty):calculators(m);break;
  case 'library':route.startsWith('article/')?article(m,route.slice(8),fromDuty):articleList(m);break;
  case 'browser':webReader(m);break;
  case 'website':website(m);break;
  case 'connections':connections(m);break;
  case 'saved':bookmarks(m);break;
  case 'settings':settings(m);break;
  default:home(m);
 }
 topShortcut();
 if(page==='meds'){
  const back=m.querySelector('a.rx-back');
  const parent=history.state?.orthoParent;
  if(back){
   if(medicPath(parent)||articlePath(parent)||parent==='#home'||parent==='#saved')back.href=parent;
   else if(medList?.detail===location.hash)back.href=medList.source;
   else if(medVisit?.detail===location.hash)back.href=medVisit.source;
  }
  MedicationReader.navigation(m,lang);
 }
 if(relatedVisit?.detail===location.hash){
  const back=m.querySelector('.toolbar .back-link,.section-heading .back-link');
  if(back){
   const label=t('До статті','Back to article');
   back.href=relatedVisit.source;
   back.setAttribute('aria-label',label);
   if(back.lastChild?.nodeType===Node.TEXT_NODE)back.lastChild.textContent=label;
  }
 }else if(returnTo?.detail===location.hash){
  const back=m.querySelector('.toolbar .back-link');
  if(back && back.hash!==returnTo.source){
   const title=returnTo.source==='#connections'?cxTitle():returnTo.source==='#saved'?t('Обране','Saved'):t('Головна','Home');
   const origin=backLink(title,returnTo.source);
   back.replaceWith(origin);
  }
 }
 if(radReturn?.detail===location.hash){
  const back=m.querySelector('.toolbar .back-link');
  if(back)back.replaceWith(backLink(radTitle(),radReturn.source));
 }
 document.title=(page==='radiology'?$('rad-host').shadowRoot:m).querySelector('h1').textContent+' · OrthoTrauma';
 const foot=$('footer');
 foot.replaceChildren(h('span','Dr. Vasyl Shlemko'));
 if(page==='home'){
  const about=(location.protocol==='file:'?'https://famous37.github.io/orthotrauma-android/':'./')+'info/?lang='+lang;
  foot.prepend(append(h('div',null,'project-links'),link(t('Про застосунок','About the app'),about),
   link('Google Play',play),link('GitHub',repo)));
 }
}
$('language').onclick=()=>{
 const cxOpen=document.querySelector('.cx-more')?.open;
 const overview=document.querySelector('.guide-switch button:last-child')?.getAttribute('aria-pressed')==='true';
 const answerOpen=document.querySelector('.guide-case details')?.open;
 const kept=[...document.querySelectorAll('article :is(.pivot-item,.guide-evidence)')].map(e=>e.open);
 const old=Array.from(document.querySelectorAll('.reader-tools + article :is(h1,h2)'));
 const part=old.length?readingPart(old):0;
 lang=lang==='uk'?'en':'uk';put('lang',lang);
 if(requestedLang && location.protocol!=='file:'){
  const url=new URL(location.href);url.searchParams.set('lang',lang);
  history.replaceState(history.state,'',url);
 }
 render();
 const example=document.querySelector('.guide-case details');
 if(cxOpen&&document.querySelector('.cx-more'))document.querySelector('.cx-more').open=true;
 if(overview)document.querySelector('.guide-switch button:last-child')?.click();
 if(answerOpen && example)example.open=true;
 document.querySelectorAll('article :is(.pivot-item,.guide-evidence)').forEach((e,i)=>{e.open=Boolean(kept[i])});
 if(part){
  const anchor=document.querySelectorAll('.reader-tools + article :is(h1,h2)')[part];
  if(anchor)goToPart(anchor,true);
 }
 updateReader();
};
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',event=>{
 recordPosition();
 const from=new URL(event.oldURL).hash||'#home',to=location.hash||'#home';
 if(from==='#notes'&&to!=='#notes'&&noteEditor?.back()){
  pendingRoute=null;
  history.pushState({orthoParent:to},'','#notes');
  return;
 }
 if(to==='#radiology'&&['#home','#atlas'].includes(from))radOrigin=from;
 if(from==='#radiology'&&to.startsWith('#radiology/'))history.replaceState({...history.state,fromRadiology:true},'');
 if(to!==radReturn?.detail&&to!=='#settings')radReturn=null;
 if(pendingRoute?.from===from&&pendingRoute.to===to){
  history.replaceState({...history.state,orthoParent:from},'');
 }
 pendingRoute=null;
 if(to==='#settings'){
  // Forward navigation can also re-enter settings without clicking its menu link.
  if(!settingsVisit && from!==to)settingsVisit=captureVisit(from);
  render();
  window.scrollTo(0,0);
 }else{
  const visit=from==='#settings'?settingsVisit:null;
  const resuming=visit?.source===to;
  settingsVisit=null;
  if(visit&&!resuming){resetCalculator();branch=null}
  const restoring=returnTo && (visit?.source||from)===returnTo.detail && to===returnTo.source;
  const restoreMed=medVisit?.source===to&&medVisit.detail===(visit?.source||from)?medVisit.visit:null;
  const restoreList=medList?.source===to&&medList.detail===(visit?.source||from);
  const offset=restoring?returnTo.offset:restoreList?medList.offset:
   medicPath(to)&&Number.isFinite(history.state?.rxY)?history.state.rxY:0;
  if(!to.startsWith('#meds')){medVisit=null;medList=null}
  if(restoreList)medList=null;
  const linked=relatedVisit?.detail===to;
  const returning=relatedVisit?.source===to&&(visit?.source||from)===relatedVisit.detail;
  const guideProtocol=medVisit && medVisit.source===returnTo?.detail && to.startsWith('#meds/');
  if(!linked&&!guideProtocol&&returnTo?.detail!==to)returnTo=null;
  const readerVisit=returning?relatedVisit.visit:null;
  if(!linked)relatedVisit=null;
  render();
  if(resuming)resumeVisit(visit);
  else if(restoreMed)resumeVisit(restoreMed);
  else if(readerVisit)resumeVisit(readerVisit);
  else if(!restoreReading()){
   window.scrollTo(0,to==='#radiology'&&from.startsWith('#radiology/')?radState.scroll||0:offset);
   lastY=scrollY;travel=0;
  }
  topShortcut();
 }
 $('main').focus({preventScroll:true});
});
document.querySelector('.skip').onclick=e=>{e.preventDefault();$('main').focus()};
render();restoreReading();topShortcut();
const selectedPacks=cxPacks.filter(p=>p.saved===p.stamp);
if(selectedPacks.length)Promise.all(selectedPacks.map(pack=>cxUse(pack,'load'))).then(cxChanged);
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(registration=>{
  // Do not reload an active assessment or an unsaved note.
  function pending(){
   if(!registration.waiting||!navigator.serviceWorker.controller||$('web-update'))return;
   const notice=h('div',null,'web-update');
   notice.id='web-update';
   notice.setAttribute('role','status');
   append(notice,h('span',t('Оновлення готове. Збережіть роботу й закрийте всі вкладки OrthoTrauma.',
    'Update ready. Save your work and close all OrthoTrauma tabs.')),
    iconButton('ic_close',t('Закрити','Close'),()=>notice.remove()));
   document.body.append(notice);
  }
  pending();
  registration.addEventListener('updatefound',()=>{
   registration.installing?.addEventListener('statechange',pending);
  });
 }).catch(()=>{});
}


