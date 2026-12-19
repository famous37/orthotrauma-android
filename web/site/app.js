'use strict';
const $=id=>document.getElementById(id);
const api=globalThis.orthoClinical;
const site='https://www.drshlemko.com/';
const repo='https://github.com/famous37/orthotrauma-android';
const play='https://play.google.com/store/apps/details?id=com.drshlemko.orthotrauma';
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('ortho.'+k))??d}catch{return d}};
const put=(k,v)=>{try{localStorage.setItem('ortho.'+k,JSON.stringify(v))}catch{}};
let lang=get('lang',navigator.language.startsWith('uk')?'uk':'en'),theme=get('theme','system'),font=get('font',100),saved=get('saved',[]),icons=globalThis.orthoIcons||{},active='',draft=[];
if(!Array.isArray(saved))saved=[];
if(!['uk','en'].includes(lang))lang='en';
const t=(uk,en)=>lang==='uk'?uk:en;
const l=o=>o?.[lang]||'';
const h=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
const append=(p,...nodes)=>{p.append(...nodes.filter(Boolean));return p};
const link=(txt,url,cls)=>{const a=h('a',txt,cls);a.href=url;if(/^https:/.test(url)){a.target='_blank';a.rel='noopener noreferrer'}return a};
const button=(txt,fn)=>{const b=h('button',txt);b.type='button';b.addEventListener('click',fn);return b};
const image=name=>{const e=h('img');e.alt='';e.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(icons[name]||'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 12h16M12 4v16" stroke="#142b29" stroke-width="2" stroke-linecap="round"/></svg>');return e};
const media=matchMedia('(prefers-color-scheme: dark)');
function appearance(){document.documentElement.dataset.theme=theme==='system'?(media.matches?'dark':'light'):theme;document.documentElement.lang=lang;document.documentElement.style.fontSize=Math.max(85,Math.min(130,font))+'%'}
media.addEventListener?.('change',appearance);
const sections=[
 ['clinical','Клінічні теми','Clinical Topics','p/dr.html','nav_clinical'],
 ['ao','AO Surgery Reference','AO Surgery Reference','p/blog-page_23.html','nav_ao'],
 ['rehab','Реабілітація','Rehabilitation','search/label/'+encodeURIComponent('Реабілітація'),'nav_rehab'],
 ['anatomy','Анатомія людини','Human Anatomy','p/human-anatomy-atlas-muscles-vessels.html','nav_anatomy'],
 ['games','Ігри з ортопедії','Orthopaedic Games','search/label/Games','nav_games'],
 ['quiz','Інтерактивні тести','Interactive Tests','p/blog-page_19.html','nav_quiz']
];
const iconMap={gcs:'ic_brain',iss:'ic_iss',niss:'ic_niss',mess:'ic_mess',rust:'ic_bone',traction:'ic_traction',infant:'ic_infant',bmi:'ic_scale',bmi_child:'ic_growth',lrinec:'ic_lab',renal:'ic_kidney',DASH:'ic_arm',QuickDASH:'ic_arm',lefs:'ic_leg',caprini:'ic_vte',follow:'ic_calendar'};
const catalog=api?.catalog||[],all=catalog.flatMap(g=>g.items);
function row(title,sub,url,icon){const a=link('',url,'row');const label=append(h('span'),h('strong',title),sub?h('small',sub):null);append(a,image(icon),label);return a}
function searchBox(placeholder,onInput){const i=h('input');i.type='search';i.placeholder=placeholder;i.setAttribute('aria-label',placeholder);i.addEventListener('input',()=>onInput(i.value));return i}

const library=globalThis.orthoLibrary;
const articles=library?.articles || [];
const queries={home:'', library:'', calculators:''};
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/ґ/g,'г')
 .replace(/[’ʼ'‘]/g,'').replace(/x[‐‑–—\- ]?ray/g,'xray')
 .replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const both=x=>[x.uk,x.en].join(' ');
const scoreIndex=new Map(all.map(c=>[c.id,normalize([
 c.id,c.title,both(c.subtitle),...(library?.tools?.[c.id]||[])
].join(' '))]));
const articleIndex=new Map(articles.map(a=>[a.id,normalize([
 both(a.title),...a.keywords,...a.sections.map(s=>both(s.title)+' '+both(s.body))
].join(' '))]));
function matches(index,id,q){
 const text=index.get(id);
 return normalize(q).split(' ').every(w=>text.includes(w));
}
function scoreRow(c){return row(c.title,l(c.subtitle),'#calc/'+c.id,iconMap[c.id])}
function articleRow(a){
 return row(l(a.title),t('Стаття · офлайн','Article · offline'),'#article/'+a.id,'nav_clinical');
}
function resource(key){
 const c=all.find(c=>c.id===key);
 if(c)return scoreRow(c);
 const article=articles.find(a=>'article:'+a.id===key);
 if(article)return articleRow(article);
 const s=sections.find(s=>'site:'+s[0]===key);
 if(s)return row(t(s[1],s[2]),t('Вебсайт','Website'),site+s[3],s[4]);
 return null;
}
function star(key){
 const b=button('',()=>{toggle(key);sync()});
 function sync(){
  const isSaved=saved.includes(key);
  b.textContent=isSaved?t('★ Збережено','★ Saved'):t('☆ Зберегти','☆ Save');
  b.setAttribute('aria-pressed',String(isSaved));
  b.setAttribute('aria-label',t('У закладках','Bookmarked'));
 }
 sync(); return b;
}
function searchView(m,id,label,filter){
 const body=h('div'), status=h('span',null,'sr-only');
 status.setAttribute('role','status');
 const input=searchBox(label,refresh);
 input.autocomplete='off';
 input.value=queries[id];
 function refresh(q){
  queries[id]=q;
  body.replaceChildren();
  const count=filter(body,q.trim());
  status.textContent=q.trim()?t('Знайдено — ','Results — ')+count:'';
 }
 append(m,input,status,body);refresh(input.value);
}
function home(m){
 append(m,h('h1',t('Клінічний довідник','Clinical reference')),
  h('p',t('Ортопедія та травматологія','Orthopaedic & trauma surgery'),'muted'));
 searchView(m,'home',t('Знайти шкалу або статтю','Find a score or article'),(body,q)=>{
  if(q){
   const scores=all.filter(c=>matches(scoreIndex,c.id,q));
   const found=articles.filter(a=>matches(articleIndex,a.id,q));
   if(scores.length)append(body,h('h2',t('Калькулятори','Calculators')),...scores.map(scoreRow));
   if(found.length)append(body,h('h2',t('Офлайн-статті','Offline articles')),...found.map(articleRow));
   if(!scores.length&&!found.length)body.append(h('p',t('На пристрої збігів немає.','No matches on this device.'),'muted'));
   // Keep local searches out of URLs until the user deliberately opens the website.
   const external=button(t('Шукати на drshlemko.com','Search drshlemko.com'),()=>{
    window.open(site+'search?q='+encodeURIComponent(q),'_blank','noopener,noreferrer');
   });
   append(body,append(h('div',null,'links'),external));
   return scores.length+found.length;
  }
  const shortcuts=saved.map(resource).filter(Boolean).slice(0,4);
  if(shortcuts.length)append(body,h('h2',t('Швидкий доступ','Quick access')),...shortcuts);
  append(body,h('h2',t('На пристрої','On this device')),
   row(t('Клінічні калькулятори','Clinical calculators'),t('Шкали та розрахунки','Scores and calculations'),'#calculators','nav_calc'),
   row(t('Офлайн-статті','Offline articles'),t('Довідник українською й англійською','Bilingual clinical reference'),'#library','nav_clinical'),
   h('h2',t('На сайті','On the website')));
  for(const [,uk,en,path,icon] of sections)append(body,row(t(uk,en),'',site+path,icon));
  append(body,append(h('div',null,'links'),link('Google Play',play,'button'),link('GitHub',repo,'button')));
  return 0;
 });
}
function articleList(m){
 append(m,h('h1',t('Офлайн-статті','Offline articles')),
  h('p',t('Тексти доступні на пристрої. Для перегляду джерел потрібен інтернет.',
   'Articles are available on this device. External references require internet access.'),'muted'));
 if(!articles.length){
  m.append(h('p',t('Бібліотека недоступна. Оновіть сторінку.','Library unavailable. Reload the page.'),'warning'));
  return;
 }
 searchView(m,'library',t('Знайти статтю','Find an article'),(body,q)=>{
  const found=articles.filter(a=>matches(articleIndex,a.id,q));
  if(found.length)append(body,...found.map(articleRow));
  else body.append(h('p',t('Нічого не знайдено','No matches'),'muted'));
  return found.length;
 });
}
function article(m,id){
 const a=articles.find(a=>a.id===id);
 if(!a)return articleList(m);
 const toolbar=append(h('div',null,'toolbar'),link(t('‹ Офлайн-статті','‹ Offline articles'),'#library'),star('article:'+id));
 const text=append(h('article'),h('h1',l(a.title)),
  h('p',t('Дата перегляду — ','Reviewed on ')+a.reviewed,'muted'));
 for(const s of a.sections)append(text,h('h2',l(s.title)),h('p',l(s.body),'prose'));
 text.append(h('h2',t('Першоджерела','References')));
 for(const s of a.sources)if(/^https:\/\//.test(s.url))text.append(append(h('p'),link(s.label,s.url)));
 append(m,toolbar,text);
}

function nav(page){const n=$('nav');n.replaceChildren();n.setAttribute('aria-label',t('Навігація','Navigation'));for(const [id,uk,en,icon] of [['home','Головна','Home','nav_bottom_home'],['website','Вебсайт','Website','nav_bottom_web'],['saved','Закладки','Bookmarks','nav_bottom_saved'],['calculators','Калькулятори','Calculators','nav_bottom_calc'],['settings','Налаштування','Settings','nav_bottom_settings']]){const a=link('','#'+id);append(a,image(icon),h('span',t(uk,en)));if(page===id)a.setAttribute('aria-current','page');n.append(a)}}
function website(m){append(m,h('h1',t('Вебсайт','Website')),h('p',t('Оригінальні статті та інтерактивні матеріали відкриваються на сайті автора.','Original articles and interactive resources open on the author’s website.')),row('Dr. Vasyl Shlemko','drshlemko.com',site,'nav_web'));for(const [id,uk,en,path,icon] of sections){let r=append(h('div'),row(t(uk,en),'',site+path,icon),button(saved.includes('site:'+id)?t('Видалити закладку','Remove bookmark'):t('Додати закладку','Bookmark'),()=>{toggle('site:'+id);render()}));m.append(r)}}
function toggle(key){saved=saved.includes(key)?saved.filter(x=>x!==key):[key,...saved];put('saved',saved)}

function bookmarks(m){
 m.append(h('h1',t('Закладки','Bookmarks')));
 let count=0;
 for(const key of saved){
  const a=resource(key);
  if(!a)continue;
  const remove=button(t('Видалити','Remove'),()=>{toggle(key);render()});
  remove.setAttribute('aria-label',t('Видалити закладку ','Remove bookmark ')+a.querySelector('strong').textContent);
  m.append(append(h('div',null,'saved-row'),a,remove));count++;
 }
 if(!count)m.append(h('p',t('Поки що немає закладок.','No saved resources yet.'),'muted'));
}
function calculators(m){
 append(m,h('h1',t('Клінічні калькулятори','Clinical calculators')),
  h('p',t('Клінічні шкали й розрахунки','Clinical scores and calculations'),'muted'));
 if(!api){m.append(h('p',t('Не вдалося завантажити модуль. Оновіть сторінку.','Clinical module failed to load. Reload this page.'),'warning'));return}
 searchView(m,'calculators',t('Знайти шкалу','Find a score'),(body,q)=>{
  let n=0;
  for(const g of catalog){
   const found=g.items.filter(c=>matches(scoreIndex,c.id,q));
   if(found.length)append(body,h('h2',l(g.name)),...found.map(scoreRow));
   n+=found.length;
  }
  if(!n)body.append(h('p',t('Нічого не знайдено','No matches'),'muted'));
  return n;
 });
}

function unit(id,i){if(id==='renal'&&i===2)return ['mg/dL','µmol/L',88.4];if(id==='lrinec'&&i===2)return ['g/dL','g/L',10];if(id==='lrinec'&&i===4)return ['µmol/L','mg/dL',1/88.4];if(id==='lrinec'&&i===5)return ['mmol/L','mg/dL',18];return null}

// Values are held only while the active tool is open. Unit changes alter the
// presentation, never the canonical value sent to the Kotlin engine.
let displayUnits={},baseline=null;
function resetCalculator(c){
 active=c?.id||'';
 draft=c?c.fields.map(()=> ''):[];
 baseline=null;
 displayUnits={};
}
function laboratoryInput(box,inp,i,u,set){
 const select=h('select');
 const view=displayUnits[i]??={alternate:false,raw:draft[i]};
 select.setAttribute('aria-label',t('Одиниці','Units'));
 u.slice(0,2).forEach((text,n)=>{
  const opt=h('option',text);opt.value=String(n);select.append(opt);
 });
 select.value=view.alternate?'1':'0';
 inp.value=view.raw;
 select.addEventListener('change',()=>{
  const x=Number(draft[i].replace(',','.'));
  view.alternate=select.value==='1';
  if(draft[i]!==''&&Number.isFinite(x)){
   const shown=view.alternate?x*u[2]:x;
   view.raw=String(+shown.toPrecision(12));
   inp.value=view.raw;
  }
 });
 inp.addEventListener('input',()=>{
  view.raw=inp.value;
  const v=view.raw.trim();
  const n=Number(v.replace(',','.'));
  set(view.alternate&&v!==''&&Number.isFinite(n)?String(n/u[2]):v);
 });
 box.append(append(h('div',null,'unit'),inp,select));
}
function rustComparison(out,c,ready){
 const total=v=>v.slice(1).reduce((sum,value)=>sum+Number(value),0);
 if(baseline&&baseline[0]===draft[0]){
  const table=h('table',null,'comparison');
  const tr=h('tr');
  for(const name of [t('Кортикальний шар','Cortex'),t('Було','Before'),t('Зараз','Now')]){
   const th=h('th',name);th.scope='col';tr.append(th);
  }
  append(table,h('caption',t('Динаміка RUST','RUST comparison')),append(h('thead'),tr));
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
function calculator(m,id){
 const c=all.find(x=>x.id===id);
 if(!c){resetCalculator();calculators(m);return}
 if(active!==id)resetCalculator(c);
 const form=h('form'),out=h('section',null,'result'),progress=h('progress',null,'progress'),status=h('p',null,'muted');
 progress.max=c.fields.filter(f=>!f.optional).length;
 progress.setAttribute('aria-label',t('Заповнення','Completion'));
 out.setAttribute('aria-live','polite');
 const controls=[];
 const head=append(h('div',null,'toolbar'),link(t('‹ Калькулятори','‹ Calculators'),'#calculators'),
  star(id),button(t('Скинути','Reset'),()=>{resetCalculator(c);render()}));
 append(m,head,h('h1',c.title),h('p',l(c.subtitle),'muted'),h('p',l(c.purpose)),progress,status);
 m.append(append(h('details'),h('summary',t('Приклад розрахунку','Worked example')),h('p',l(c.example))));
 function update(){
  const r=api.calculate(id,draft.slice(),lang);
  let n=0;
  r.valid.forEach((v,i)=>{
   if(v&&!c.fields[i].optional&&draft[i]!=='')n++;
   const el=controls[i];
   if(el&&draft[i]!==''&&!v)el.setAttribute('aria-invalid','true');
   else el?.removeAttribute('aria-invalid');
  });
  progress.value=n;status.textContent=n+' / '+progress.max;
  out.replaceChildren(h('h2',t('Результат','Result')));
  const ready=r.complete&&Boolean(r.result);
  if(ready)append(out,h('strong',r.result),h('p',r.meaning),r.safety?h('p',r.safety,'warning'):null);
  else append(out,h('p',n===progress.max?t('Перевірте введені значення','Check entered values'):t('Введіть дані','Enter data'),'muted'));
  if(id==='rust')rustComparison(out,c,ready);
 }
 c.fields.forEach((f,i)=>{
  const box=h('fieldset'),u=unit(id,i);
  const label=u?l(f.label).split(',')[0]:l(f.label);
  append(box,h('legend',label+(f.optional?' · '+t('необов’язково','optional'):'')),
   f.help?h('p',l(f.help),'muted'):null,f.response?h('p',l(f.response),'muted'):null);
  function set(v){
   draft[i]=v;
   if(id==='mess'&&i===1){
    if(v==='0')draft[2]='0';
    else if(draft[2]==='0')draft[2]='';
    controls[2].value=draft[2];controls[2].disabled=v==='0';
   }
   if(id==='rust'&&i===0){
    baseline=null;
    for(let j=1;j<5;j++)draft[j]='';
    for(const input of form.querySelectorAll('input:checked:not([name="f0"])'))input.checked=false;
   }
   update();
  }
  if(f.choices.length){
   const ch=h('div',null,'choices');
   for(const opt of f.choices){
    const r=h('input');r.type='radio';r.name='f'+i;r.value=opt.value;r.checked=draft[i]===opt.value;
    r.addEventListener('change',()=>set(r.value));
    append(ch,append(h('label'),r,h('span',l(opt.name))));
   }
   box.append(ch);
  }else{
   const inp=h('input');controls[i]=inp;inp.type=f.date?'date':'text';
   inp.inputMode=f.whole?'numeric':'decimal';inp.value=draft[i];inp.placeholder=t('Введіть значення','Enter value');
   inp.setAttribute('aria-label',label);inp.autocomplete='off';
   if(u)laboratoryInput(box,inp,i,u,set);
   else{
    if(id==='mess'&&i===2&&draft[1]==='0')inp.disabled=true;
    inp.addEventListener('input',()=>set(inp.value.trim()));box.append(inp);
   }
  }
  form.append(box);
 });
 form.addEventListener('submit',e=>e.preventDefault());
 append(m,form,out,h('h2',t('Застосування та обмеження','Use and limitations')),h('p',l(c.note)),
  h('h2',t('Формула','Formula')),h('p',c.formula),h('h2',t('Першоджерела','References')));
 for(const s of c.sources)append(m,append(h('p'),link(s.label,s.url)));
 update();
}

function settings(m){append(m,h('h1',t('Налаштування','Settings')),h('h2',t('Тема','Theme')));const themeSelect=h('select');themeSelect.setAttribute('aria-label',t('Тема','Theme'));for(const [value,label] of [['system',t('Системна','System')],['light',t('Світла','Light')],['dark',t('Темна','Dark')],['amoled','AMOLED']]){const o=h('option',label);o.value=value;o.selected=theme===value;themeSelect.append(o)}themeSelect.onchange=()=>{theme=themeSelect.value;put('theme',theme);appearance()};append(m,themeSelect,h('h2',t('Розмір тексту','Text size')));const range=h('input');range.type='range';range.min='85';range.max='130';range.value=font;range.setAttribute('aria-label',t('Розмір тексту','Text size'));range.oninput=()=>{font=Number(range.value);put('font',font);appearance()};append(m,range,h('h2',t('Про застосунок','About')),h('p','OrthoTrauma 1.1.0 · '+t('Внутрішнє тестування','Internal testing')+' · Dr. Vasyl Shlemko'),h('p',t('Встановлення: у меню браузера оберіть «Додати на головний екран» або «Встановити застосунок», якщо доступно.','Installation: choose Add to Home Screen or Install App in your browser menu, when available.')),link(t('Політика конфіденційності Android','Android privacy policy'),repo+'/blob/test/1.1-internal/PRIVACY_POLICY.md'),h('p',t('Налаштування й закладки зберігаються на пристрої. Браузер може кешувати застосунок, калькулятори та статті для роботи без мережі. Дані обчислень і порівняння RUST існують тільки в пам’яті відкритого модуля. Пошук на пристрої працює локально. Кнопка пошуку на drshlemko.com надсилає запит на сайт. Не вводьте ідентифікаційних даних пацієнтів. Зовнішні сайти мають власні політики.','Settings and bookmarks are stored on this device. The browser may cache the app, calculators and articles for offline use. Calculations and RUST comparisons stay in memory only while the tool is open. Local search runs on the device. Selecting Search drshlemko.com sends your query to the website. Do not enter patient identifiers. External sites have their own policies.')),button(t('Очистити локальні закладки','Clear local bookmarks'),()=>{if(confirm(t('Видалити всі закладки?','Remove all bookmarks?'))){saved=[];put('saved',saved);render()}}))}

function render(){
 appearance();
 const route=location.hash.slice(1)||'home',m=$('main');
 m.replaceChildren();
 if(!route.startsWith('calc/'))resetCalculator();
 const page=route.startsWith('calc/')?'calculators':route.startsWith('article/')?'library':route;
 nav(page==='library'?'home':page);
 document.querySelector('.skip').textContent=t('До вмісту','Skip to content');
 $('language').textContent=lang==='uk'?'UA':'EN';
 $('language').setAttribute('aria-label',t('Switch to English','Перемкнути українською'));
 switch(page){
  case 'calculators':route.startsWith('calc/')?calculator(m,route.slice(5)):calculators(m);break;
  case 'library':route.startsWith('article/')?article(m,route.slice(8)):articleList(m);break;
  case 'website':website(m);break;
  case 'saved':bookmarks(m);break;
  case 'settings':settings(m);break;
  default:home(m);
 }
 document.title=m.querySelector('h1').textContent+' · OrthoTrauma';
 $('footer').replaceChildren(h('p',t('Для медичних фахівців. Не замінює клінічне рішення.',
  'For healthcare professionals. Does not replace clinical judgment.')),link('Dr. Vasyl Shlemko',site));
}
$('language').onclick=()=>{lang=lang==='uk'?'en':'uk';put('lang',lang);render()};
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);$('main').focus({preventScroll:true})});
document.querySelector('.skip').onclick=e=>{e.preventDefault();$('main').focus()};
render();
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});

