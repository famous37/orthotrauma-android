'use strict';
globalThis.OrthoRad = (() => {
 const el=(tag,cls,txt)=>{
  const e=document.createElement(tag);
  if(cls)e.className=cls;
  if(txt!=null)e.textContent=txt;
  return e;
 };
 const add=(parent,...nodes)=>{parent.append(...nodes.filter(Boolean));return parent};
 function btn(title,click,cls=''){
  const b=el('button',cls,title);b.type='button';b.onclick=click;return b;
 }
 function anchor(title,url,local=false){
  const a=el('a','',title);a.href=url;
  if(!local&&!window.radSettings){a.target='_blank';a.rel='noopener noreferrer'}
  return a;
 }
 const fold=v=>v.toLowerCase().replace(/ґ/g,'г').replace(/знім/g,'зним').replace(/[’'ʼ –-]/g,'');
 function catalogue(articles,normal){
  const studies=new Map();
  for(const article of articles){
   for(const s of article.studies||(article.imaging?[article.imaging]:[]))
    studies.set(s.id,{...s,guide:article.id,guideName:article.title});
  }
  for(const s of normal)studies.set(s.id,s);
  const cases=[],images=new Map();
  for(const [region,uk,en,groups] of globalThis.orthoRadCases){
   for(const [u,e,...keys] of groups){
    const c={region,area:{uk,en},title:{uk:u,en:e},frames:[],reference:keys[0].startsWith('normal_')};
    for(const key of keys){
     const id=c.reference?key:'study_'+key,s=studies.get(id);
     if(!s)throw new Error(id);
     const [mode,ua,english,...marks]=c.reference?['XR',s.title.uk,s.title.en]:globalThis.orthoRadFrames[key];
     const f={...s,c,mode,short:{uk:ua,en:english},marks:c.reference?
      s.marks.map(m=>({...m,x:100*m.x/s.width,y:100*m.y/s.height})):
      marks.map(([x,y,uk,en])=>({x,y,uk,en}))};
     c.frames.push(f);images.set(id,f);
    }
    c.index=fold([uk,en,u,e,...c.frames.flatMap(f=>[f.mode,...[f.title,f.technique,f.findings,f.impression,...f.marks].flatMap(p=>[p.uk,p.en])])].join(' '));
    cases.push(c);
   }
  }
  return {cases,images};
 }
 function mount(root,api){
  const {cases,images}=catalogue(api.articles,api.normal);
  const {state}=api;
  const t=(uk,en)=>state.lang==='uk'?uk:en;
  const l=obj=>state.lang==='uk'?obj.uk.replace(/знім/g,'зним').replace(/Знім/g,'Зним').replace(/рентген/g,'рентґен').replace(/фрагмент/g,'фраґмент').replace(/гвинт/g,'ґвинт').replace(/Гвинт/g,'Ґвинт').replace(/оригінал/g,'ориґінал'):obj.en;
  const title=()=>t('Рентґенологічний атлас','Radiographic atlas');
  const short=f=>f.short[state.lang];
  const regName=f=>l(f.c.area);
  const phase=f=>f.mode==='XR'?t('Рентґен','X-ray'):f.mode==='FL'?t('Флюороскопія','Fluoroscopy'):f.mode==='CT'?t('КТ','CT'):f.mode==='CTA'?t('КТ-ангіографія','CT angiography'):t('Рентґен і КТ','X-ray and CT');
  const open=id=>{
   if(!state.id)state.scroll=window.scrollY;
   state.id=id;state.compare='';state.marks=false;state.active=0;
   api.route(id,true);
  };
  let measurement=null;
  function startMeasure(f){
   if(measurement)return;
   const scroll=window.scrollY;
   destroy();
   root.replaceChildren();
   measurement=OrthoMeasure.mount(root,api,f,images.get('normal_wrist_pa'),()=>{
    measurement.destroy();measurement=null;render();
    if(state.fullscreen)api.full();
    window.scrollTo(0,scroll);
   });
   window.scrollTo(0,0);
   size();
  }
  function catalogueView(){
   const bar=el('div','lead');
   add(bar,btn('‹ '+t('Назад','Back'),api.exit,'back'),el('span','count',t('Випадки · ','Cases · ')+cases.length+'   /   '+t('Зображення · ','Images · ')+images.size));
   const search=el('input','search'); search.type='search';search.autocomplete='off';
   search.placeholder=t('Ділянка, діягноз або ознака','Region, diagnosis or finding');
   search.setAttribute('aria-label',search.placeholder);search.value=state.q||'';
   const area=el('select');
   area.setAttribute('aria-label',t('Ділянка','Region'));
   area.add(new Option(t('Усі ділянки','All regions'),''));
   for(const [region,uk,en] of globalThis.orthoRadCases)area.add(new Option(t(uk,en),region));
   area.value=state.region||'';
   const filters=el('div','filters'),grid=el('div','grid');
   const status=el('span','status');status.setAttribute('role','status');
   const kinds=[['',t('Усі','All')],['ref',t('Еталонні знимки','References')],['path',t('Ушкодження','Injuries')],['seq',t('Серії','Series')],['ct',t('КТ','CT')]];
   for(const [id,label] of kinds){
    const tag=btn(label,()=>{state.filter=id;refresh()});tag.dataset.kind=id;filters.append(tag);
   }
   const refresh=()=>{
    state.region=area.value;state.q=search.value;
    for(const b of filters.children)b.setAttribute('aria-pressed',String(b.dataset.kind===(state.filter||'')));
    const words=state.q.trim().split(/\s+/).map(fold);
    const match=cases.filter(c=>(!state.region||c.region===state.region)&&words.every(w=>c.index.includes(w))&&
      (!state.filter||({ref:c.reference,path:!c.reference,seq:c.frames.length>1,ct:c.frames.some(f=>f.mode.includes('CT'))})[state.filter]));
    grid.replaceChildren();
    status.textContent=t('Випадки','Cases')+' · '+match.length+' / '+cases.length;
    if(!match.length){
     const reset=btn(t('Скинути фільтри','Clear filters'),()=>{search.value='';area.value='';state.filter='';refresh();search.focus()});
     add(grid,el('p','',t('Збігів немає.','No matches.')),reset);
    }
    for(const c of match){
     const f=c.frames[0],card=btn('',()=>open(f.id),'study-card');
     card.dataset.id=f.id;
     const img=el('img');img.alt='';img.loading='lazy';img.decoding='async';img.src=api.src(f);
     img.onerror=()=>img.replaceWith(el('span','missing',t('Знимок недоступний','Image unavailable')));
     const tag=el('span','badge',c.reference?t('Еталон','Reference'):c.frames.length>1?t('Серія','Series')+' · '+c.frames.length:phase(f));
     add(card,add(el('span','thumb'),img,tag),add(el('span','caption'),el('small','',l(c.area)),el('strong','',l(c.title))));
     grid.append(card);
    }
   };
   search.oninput=refresh;area.onchange=refresh;
   const measure=btn('',()=>startMeasure(null),'measure-open');
   add(measure,el('strong','',t('Вимірювання на знимку','Measure a radiograph')),
    el('small','',t('Кути, відстані, механічна вісь і TAD','Angles, distances, mechanical axis and TAD')));
   add(root,bar,el('h1','',title()),measure,add(el('div','query'),search,area),filters,status,grid);
   refresh();
  }
  let viewers=[],disposers=[];
  function pane(f,index,pair){
   const panel=el('section','pane');
   const caption=el('div','pane-title');
   if(pair)caption.append(el('b','letter',index?'B':'A'));
   add(caption,el('strong','',short(f)));
   const view=el('div','viewport'),layer=el('div','layer'),img=el('img');
   img.draggable=false;img.alt=l(f.technique);view.tabIndex=0;
   view.setAttribute('aria-label',l(f.c.title)+' · '+short(f));
   const msg=el('span','loading',t('Відкриваю…','Loading…'));
   const level=el('span','percent','1×');
   let zoom=1,x=0,y=0,w=0,h=0,bw=0,bh=0,visible=true;
   const pointers=new Map();
   const dots=f.marks.map((mark,j)=>{
    const dot=el('span','marker');dot.style.left=mark.x+'%';dot.style.top=mark.y+'%';
    dot.setAttribute('aria-hidden','true');dot.title=l(mark);
    const ns='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 28 28');
    for(const [stroke,width] of [['#031b24',4],['#65ffe4',2]]){
     const ring=document.createElementNS(ns,'circle');
     for(const [k,v] of Object.entries({cx:14,cy:14,r:12,fill:'none',stroke,'stroke-width':width}))ring.setAttribute(k,v);
     svg.append(ring);
    }
    dot.append(svg,el('i'),el('b','',String(j+1)));return dot;
   });
   // Keep every target anchored to the image. Place the numbers in free
   // space, even when the elbow or carpal bones occupy only a few pixels.
   function layoutMarks(){
    if(!state.marks||!bw)return;
    const points=f.marks.map(m=>[w/2+x+(m.x/100-.5)*bw*zoom,h/2+y+(m.y/100-.5)*bh*zoom]);
    const labels=[];
    for(const [j,dot] of dots.entries()){
     const [px,py]=points[j];
     const rest=points.filter((_,k)=>k!==j);
     const gap=Math.min(32,...rest.map(([a,b])=>Math.hypot(px-a,py-b)));
     const radius=Math.min(12,Math.max(4,gap*.38));
     dot.style.width=dot.style.height=radius*2+'px';
     let best=-Infinity,dx=0,dy=0;
     for(const length of [radius+12,radius+23,radius+34]){
      for(let i=0;i<12;i++){
       const angle=(i-1.5)*Math.PI/6;
       const cx=px+length*Math.cos(angle),cy=py+length*Math.sin(angle);
       const free=Math.min(40,...rest.map(([a,b])=>Math.hypot(cx-a,cy-b)));
       const near=Math.min(40,...labels.map(([a,b])=>Math.hypot(cx-a,cy-b)));
       const cost=120*Math.max(0,11-cx,cx+11-w,11-cy,cy+11-h)+
        12*Math.max(0,20-near)+8*Math.max(0,radius+11-free);
       const score=free+near*.25-length*.7-cost;
       if(score>best){best=score;dx=cx-px;dy=cy-py}
      }
     }
     labels.push([px+dx,py+dy]);
     const line=dot.children[1],label=dot.lastChild;
     label.style.transform='translate('+dx+'px,'+dy+'px)';
     line.style.width=Math.max(0,Math.hypot(dx,dy)-radius)+'px';
     line.style.transform='rotate('+Math.atan2(dy,dx)+'rad) translateX('+radius+'px)';
    }
   }
   function draw(){
    if(!bw)return;
    const maxX=Math.max(0,(bw*zoom-w)/2),maxY=Math.max(0,(bh*zoom-h)/2);
    x=Math.min(maxX,Math.max(-maxX,x));y=Math.min(maxY,Math.max(-maxY,y));
    layer.style.width=bw*zoom+'px';layer.style.height=bh*zoom+'px';
    layer.style.transform='translate(' + ((w-bw*zoom)/2+x)+'px,'+((h-bh*zoom)/2+y)+'px)';
    level.textContent=Number(zoom.toFixed(1))+'×';
    view.classList.toggle('magnified',zoom>1);layoutMarks();
   }
   function fit(){
    if(!img.naturalWidth||!visible)return;
    const old=bw;
    w=view.clientWidth;h=view.clientHeight;
    const scale=Math.min(w/img.naturalWidth,h/img.naturalHeight);
    bw=img.naturalWidth*scale;bh=img.naturalHeight*scale;
    if(old){x*=bw/old;y*=bw/old}
    draw();
   }
   const set=(v,cx=0,cy=0)=>{
    const next=Math.max(1,Math.min(6,v));
    x=cx-(cx-x)*next/zoom;y=cy-(cy-y)*next/zoom;zoom=next;draw();
   };
   const fitButton=btn(t('Вмістити','Fit'),()=>set(1));
   const inc=btn('+',()=>set(zoom*1.5)),dec=btn('−',()=>set(zoom/1.5));
   inc.setAttribute('aria-label',t('Збільшити','Zoom in'));dec.setAttribute('aria-label',t('Зменшити','Zoom out'));
   const tools=add(el('div','magnify'),dec,level,inc,fitButton);
   add(layer,img,...dots);add(view,layer,msg);add(panel,caption,view,tools);
   function markVisibility(){for(const d of dots)d.hidden=!state.marks;layoutMarks()}
   markVisibility();
   img.onload=()=>{msg.remove();fit()};
   img.onerror=()=>{msg.textContent=t('Не вдалося відкрити знимок.','Could not load image.');layer.hidden=true};
   img.src=api.src(f);
   const resize=new ResizeObserver(fit);resize.observe(view);
   disposers.push(()=>{visible=false;resize.disconnect()});
   let tap=null;
   const distance=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)};
   const focus=(px,py,val)=>{
    const r=view.getBoundingClientRect();set(val,px-r.left-w/2,py-r.top-h/2);
   };
   view.onpointerdown=e=>{
    if(e.button!==0||pointers.size>1)return;
    view.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,drag:false});
    if(pointers.size===2){tap=null;for(const p of pointers.values())p.drag=true}
   };
   view.onpointermove=e=>{
    const p=pointers.get(e.pointerId);if(!p)return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    if(!p.drag&&Math.hypot(dx,dy)<4)return;
    p.drag=true;
    const before=pointers.size===2?distance():0;
    p.x=e.clientX;p.y=e.clientY;
    if(before){
     const [a,b]=pointers.values();
     x+=dx/2;y+=dy/2;
     focus((a.x+b.x)/2,(a.y+b.y)/2,zoom*distance()/before);
    }else if(zoom>1){x+=dx;y+=dy;draw()}
    else if(!state.fullscreen&&e.pointerType==='touch')window.scrollBy(0,-dy);
   };
   view.onpointercancel=view.onlostpointercapture=e=>pointers.delete(e.pointerId);
   view.onpointerup=e=>{
    const p=pointers.get(e.pointerId);pointers.delete(e.pointerId);
    if(!p||p.drag){tap=null;return}
    if(tap&&e.timeStamp-tap.time<350&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<28){
     focus(e.clientX,e.clientY,zoom===1?2.5:1);tap=null;
    }else tap={x:e.clientX,y:e.clientY,time:e.timeStamp};
   };
   view.onwheel=e=>{
    if(!e.ctrlKey&&!state.fullscreen)return;
    e.preventDefault();focus(e.clientX,e.clientY,zoom*Math.exp(-e.deltaY*.002));
   };
   view.onkeydown=e=>{
    if(e.key==='+'||e.key==='=')inc.click();
    else if(e.key==='-')dec.click();
    else if(e.key==='0')fitButton.click();
    else if(zoom>1&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
     x+=e.key==='ArrowLeft'?50:e.key==='ArrowRight'?-50:0;
     y+=e.key==='ArrowUp'?50:e.key==='ArrowDown'?-50:0;draw();
    }else return;
    e.preventDefault();
   };
   return {panel,markVisibility,focusMark(j){
    const m=f.marks[j];zoom=2.5;x=(.5-m.x/100)*bw*zoom;y=(.5-m.y/100)*bh*zoom;draw();
    view.scrollIntoView({block:'center',behavior:'instant'});
   }};
  }
  function detail(f){
   const c=f.c;
   let second=images.get(state.compare);
   if(!second||second===f||c.region!==second.c.region){state.compare='';second=null}
   const back=btn('‹ '+t('До атласу','All cases'),()=>{if(state.fullscreen)api.full();else api.route('',false)},'back');
   const header=add(el('div','lead'),back,el('span','count',regName(f)+' · '+phase(f)));
   const tabs=el('div','filters');
   if(c.frames.length>1){
    for(const item of c.frames){
     const b=btn(short(item),()=>open(item.id));b.setAttribute('aria-pressed',String(f===item));tabs.append(b);
    }
   }
   const selector=el('select','compare');selector.setAttribute('aria-label',t('Другий знимок','Comparison image'));
   selector.add(new Option(t('Один знимок','Single image'),''));
   const groups=[
    [c.reference?t('Еталонні проєкції','Reference views'):t('Той самий випадок','Same case'),c.frames.filter(g=>g!==f)],
    [t('Еталон з іншого випадку','Separate reference'),[...images.values()].filter(g=>g.c.region===c.region&&g.c!==c&&g.c.reference)],
    [t('Інші випадки','Different cases'),[...images.values()].filter(g=>g.c.region===c.region&&g.c!==c&&!g.c.reference)]
   ];
   for(const [label,frames] of groups){
    if(!frames.length)continue;
    const options=el('optgroup');options.label=label;
    for(const item of frames)options.append(new Option((item.c!==c&&!item.c.reference?l(item.c.title)+' · ':'')+short(item),item.id));
    selector.append(options);
   }
   selector.value=state.compare||'';
   const others=groups.flatMap(g=>g[1]);
   const compare=btn(second?t('Один знимок','Single view'):t('Порівняти','Compare'),()=>{
    selector.value=second?'':(c.frames.length>1&&f===c.frames[0]?c.frames[c.frames.length-1]:others[0]).id;
    selector.onchange();
   });
   selector.onchange=()=>{state.compare=selector.value;state.active=0;render()};
   const frames=second?[f,second]:[f];
   const description=c.reference?t('Еталонні проєкції','Reference views'):t('Один клінічний випадок','Same case');
   const notes=el('div','notes');
   const marks=btn(t('Позначення','Landmarks'),()=>{
    state.marks=!state.marks;marks.setAttribute('aria-pressed',String(state.marks));
    for(const v of viewers)v.markVisibility();
    notes.hidden=!state.marks;
   });
   marks.setAttribute('aria-pressed',String(!!state.marks));
   const full=btn('',api.full,'expand');
   const measure=btn(second?t('Виміряти A','Measure A'):t('Виміряти','Measure'),()=>startMeasure(f),'start-measure');
   const tools=add(el('div','tools'),marks,others.length&&compare,measure,full);
   const board=el('div','board'+(second?' paired':''));
   const relation=second&&el('p','relation'+(second.c===c?'':' separate'),description);
   if(second&&second.c!==c){
    relation.replaceChildren(el('span','',t('Різні клінічні випадки','Different clinical cases')),
      el('span','explain',t('. Знимки не показують перебігу однієї травми.','. These images do not represent one injury over time.')));
   }
   const work=add(el('div','work'),relation,tools,board,notes);
   const legend=el('div','legends'+(second?' paired':''));
   for(const [idx,item] of frames.entries()){
    const v=pane(item,idx,!!second);
    viewers.push(v);board.append(v.panel);
    const list=el('div','points');
    item.marks.forEach((m,j)=>{
     const b=btn('',()=>v.focusMark(j),'point');
     add(b,el('span','pin',(second?(idx?'B':'A'):'')+(j+1)),el('span','',l(m)));list.append(b);
    });
    legend.append(list);
   }
   notes.hidden=!state.marks;
   add(notes,legend,el('small','',t('Натисніть назву, щоб наблизити ділянку. Стрілки з першоджерела залишаються на знимку.',
    'Select a landmark to enlarge it. Original arrows remain part of the image.')));
   const reports=el('div','reports'+(second?' paired':''));
   for(const [idx,item] of frames.entries()){
    const report=el('section','report');
    add(report,el('h2','',(second?(idx?'B · ':'A · '):'')+l(item.c.title)));
    for(const [label,key] of [[t('Методика','Technique'),'technique'],[t('Опис','Findings'),'findings'],[t('Висновок','Impression'),'impression']]){
     add(report,el('h3','',label),el('p','',l(item[key])));
    }
    if(item.guide)report.append(anchor(t('До статті','Read guide')+' › '+l(item.guideName),api.guide(item.guide),true));
    const sources=add(el('details'),el('summary','',t('Джерело та ліцензія','Source and licence')));
    add(sources,el('p','',item.author),anchor(item.original||l(item.title),item.url),
      anchor(item.license,item.licenseUrl),el('p','',l(item.changes)),item.reading&&anchor(t('Додаткове читання','Further reading'),item.reading));
    report.append(sources);reports.append(report);
   }
   add(root,header,el('h1','',l(c.title)),tabs,second&&selector,work,reports);
   if(second&&second.c!==f.c)board.classList.add('unrelated');
  }
  function size(){
   root.dataset.theme=state.theme;
   root.style.fontSize=(Number(state.font)||100)*.16+'px';
   root.classList.toggle('expanded',!!state.fullscreen);
   const full=root.querySelector('.expand');
   if(full)full.textContent=state.fullscreen?t('Згорнути','Exit full screen'):t('На весь екран','Full screen');
  }
  function destroy(){measurement?.destroy();measurement=null;for(const stop of disposers)stop();disposers=[];viewers=[]}
  function render(){
   if(measurement){root.lang=state.lang;measurement.localise();size();return}
   destroy();root.replaceChildren();root.className='rad';root.lang=state.lang;
   const f=images.get(state.id);
   if(f)detail(f);else{state.id='';catalogueView()}
   size();
  }
  render();
  return {render,destroy,size,back(){
   if(state.fullscreen){api.full();return true}
   if(measurement){measurement.back();return true}
   if(state.compare){state.compare='';render();return true}
   if(state.id){api.route('',false);return true}
   return false;
  }};
 }
 return {mount,catalogue};
})();
