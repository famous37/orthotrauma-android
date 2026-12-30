/* One offline deck for both readers. Explanations and references stay in the guide. */
;(function(){
 'use strict';

 const localized=(uk,en)=>({uk,en});
 const paired=t=>t&&['uk','en'].every(lang=>typeof t[lang]==='string'&&t[lang].trim());
 const photo=localized('Який етап операції зображено? Назвіть основні орієнтири.',
   'Which operative step is shown? Identify the key landmarks.');
 const image=localized('Опишіть метод дослідження, основні ознаки й висновок.',
   'Describe the technique and key findings. What is your impression?');

 function build(library,topics=[]){
  const guides=new Map(library.articles.map(a=>[a.id,a]));
  const deck=[],ids=new Set();
  function add(a,kind,key,prompt,answer,heading,references,extra={}){
   const id=kind+':'+key;
   if(!/^[a-z0-9_:-]{1,128}$/.test(id)||ids.has(id)||![a.title,prompt,answer,heading].every(paired)){
    throw Error('Invalid learning card '+id);
   }
   const sources=extra.study
    ? [{label:extra.study.original,url:extra.study.url}]
    : references?.length ? references.map(i=>a.sources[i]) : a.sources;
   if(!sources.length||!sources.every(s=>s?.label&&s.url?.startsWith('https://'))){
    throw Error('Missing learning evidence '+id);
   }
   ids.add(id);
   deck.push({id,kind,guide:a.id,title:a.title,prompt,answer,heading,sources,...extra});
  }

  for(const a of guides.values()){
   if(a.case)add(a,'case',a.id,a.case.question,a.case.answer,a.title,a.caseEvidence);
   for(const p of a.pivot||[]){
    const prompt=localized(p.trigger.uk+'. Яка подальша тактика?',p.trigger.en+'. What would you do next?');
    add(a,'decision',a.id+':'+p.section,prompt,p.action,a.sections[p.section].title,
      p.evidence,{section:p.section});
   }
   for(const study of a.studies??(a.imaging?[a.imaging]:[])){
    add(a,'image',study.id,study.kind==='operative'?photo:image,
      study.impression,study.title,null,{study});
   }
  }
  for(const t of topics){
   const a=guides.get(t.guide);
   const section=a?.sections[t.section];
   // Skip obsolete prompts rather than offering an unrelated answer after an update.
   if(!section||('anchor' in t&&t.anchor!==section.title.en))continue;
   if(!['anatomy','fixation','pitfall'].includes(t.kind)||!Number.isInteger(t.section)||
      typeof t.id!=='string'||!/^[a-z0-9-]+$/.test(t.id)){
    throw Error('Invalid learning topic '+t.id);
   }
   add(a,t.kind,t.id,t.prompt,section.body,section.title,section.evidence,{section:t.section});
  }
  return deck;
 }

 const STORAGE='ot.learning.v1', MAX=1000000;
 const DAY=86400000, GRADES=['again','hard','good'], DAYS=[3,7,14,30,60,90];
 function delay(rating,level){
  if(rating==='again')return 10*60000;
  if(rating==='hard')return DAY;
  return DAYS[level-1]*DAY;
 }
 function record(attempts,good,level,last,rating){
  return Object.freeze({attempts,good,level,last,rating,due:last+delay(rating,level)});
 }
 function shuffle(items){
  for(let i=items.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [items[i],items[j]]=[items[j],items[i]];
  }
  return items;
 }

 // Only recognised card IDs and bounded numeric tuples cross the storage boundary.
 // The storage handle is supplied explicitly so disabled storage can use RAM alone.
 function progress(cards,storage,now=()=>Date.now()){
  const known=new Map(cards.map(c=>[c.id,c]));
  let persistent=!!storage;
  let records=new Map();

  function load(){
   if(!persistent)return;
   let raw;
   try{raw=storage.getItem(STORAGE)}
   catch{persistent=false;return}
   const data=new Map();
   if(raw&&raw.length<=250000){
    try{
     const rows=JSON.parse(raw);
     for(const id of known.keys()){
      const row=rows?.[id];
      if(!Array.isArray(row)||row.length!==5||!row.every(Number.isSafeInteger))continue;
      const [attempts,good,level,last,code]=row;
      if(attempts<1||attempts>MAX||good<0||good>attempts||level<0||level>DAYS.length||level>good||
         code<0||code>=GRADES.length||last<0||last>8640000000000000-90*DAY||
         (code===2&&level===0)||(code!==2&&good===attempts)||
         (code===1&&level===DAYS.length)||(code===0&&level!==0))continue;
      data.set(id,record(attempts,good,level,last,GRADES[code]));
     }
    }catch{/* Ignore corrupt data without touching any clinical settings. */}
   }
   records=data;
  }
  load();

  function save(){
   if(!persistent)return;
   const rows=Object.create(null);
   for(const [id,r] of records)rows[id]=[r.attempts,r.good,r.level,r.last,GRADES.indexOf(r.rating)];
   try{storage.setItem(STORAGE,JSON.stringify(rows))}
   catch{persistent=false}
  }

  // A backwards clock change must not postpone a card indefinitely.
  const due=(r,time)=>r.due<=time||r.last>time;
  function nextLevel(previous,rating,time){
   const level=previous?.level||0;
   if(rating==='again')return 0;
   if(rating==='hard')return Math.max(0,level-1);
   // Re-reading a known answer early in free study cannot skip an interval.
   if(level&&!due(previous,time))return level;
   return Math.min(level+1,DAYS.length);
  }
  function interval(id,rating){
   if(!known.has(id)||!GRADES.includes(rating))return 0;
   return delay(rating,nextLevel(records.get(id),rating,now()));
  }
  function rate(id,rating){
   if(!known.has(id)||!GRADES.includes(rating))return null;
   load(); // Keep ratings from other open tabs.
   const time=now(), previous=records.get(id);
   const attempts=Math.min(MAX,(previous?.attempts||0)+1);
   const good=Math.min(rating==='good'?MAX:MAX-1,(previous?.good||0)+(rating==='good'?1:0));
   const result=record(attempts,good,nextLevel(previous,rating,time),time,rating);
   records.set(id,result);
   save();
   return result;
  }
  function reset(){
   records.clear();
   if(!storage)return false;
   try{
    storage.removeItem(STORAGE);
    persistent=true;
   }catch{persistent=false}
   return persistent;
  }
  function select(subset){
   return Array.from(new Set(subset.map(c=>c?.id))).filter(id=>known.has(id)).map(id=>known.get(id));
  }
  function stats(subset=cards){
   const chosen=select(subset),time=now();
   const s={total:chosen.length,seen:0,due:0,attempts:0,good:0};
   for(const card of chosen){
    const r=records.get(card.id);
    if(!r)continue;
    s.seen++;
    if(due(r,time))s.due++;
    s.attempts+=r.attempts;
    s.good+=r.good;
   }
   return s;
  }
  function queue(subset=cards,mode='mixed',limit=10){
   if(!Number.isSafeInteger(limit)||limit<=0)return [];
   const chosen=select(subset);
   if(mode==='all')return shuffle(chosen).slice(0,limit);
   const time=now(),reviews=[],fresh=[];
   for(const card of chosen){
    const r=records.get(card.id);
    if(!r){
     if(mode==='new'||mode==='mixed')fresh.push(card);
    }else if((mode==='due'||mode==='mixed')&&due(r,time))reviews.push(card);
   }
   return shuffle(reviews).concat(shuffle(fresh)).slice(0,limit);
  }
  return {get:id=>records.get(id)||null,stats,queue,rate,interval,reset,get persistent(){return persistent}};
 }

 globalThis.OrthoLearningModel={build,progress};
})();
