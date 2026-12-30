'use strict';
// Run with node qa/learning_model.cjs. No browser, SDK or network required.
const assert=require('node:assert/strict');
require('../app/src/main/assets/learning/model.js');
const library=require('../app/src/main/assets/library.json');
const topics=require('../app/src/main/assets/learning/topics.json');
const {build,progress}=globalThis.OrthoLearningModel;
const cards=build(library,topics);
const idMap=new Map(cards.map(c=>[c.id,c]));
const byKind=kind=>cards.filter(c=>c.kind===kind);
assert.equal(cards.length,136+topics.length);
assert.equal(idMap.size,cards.length);
assert.equal(byKind('case').length,27);
assert.equal(byKind('decision').length,54);
assert.equal(byKind('image').length,55);
for(const kind of ['anatomy','fixation','pitfall'])assert(byKind(kind).length>0);
for(const card of cards){
 for(const text of [card.title,card.prompt,card.heading,card.answer]){
  assert(text.uk.trim()&&text.en.trim(),card.id);
 }
 assert(card.sources.length&&card.sources.every(s=>s.label&&new URL(s.url).protocol==='https:'));
}
for(const a of library.articles){
 const example=idMap.get('case:'+a.id);
 assert.equal(example.prompt,a.case.question);
 assert.equal(example.answer,a.case.answer);
 assert.deepEqual(example.sources,a.caseEvidence.map(i=>a.sources[i]));
 for(const p of a.pivot){
  const decision=idMap.get('decision:'+a.id+':'+p.section);
  assert.equal(decision.answer,p.action);
  assert.equal(decision.heading,a.sections[p.section].title);
  assert.deepEqual(decision.sources,p.evidence.map(i=>a.sources[i]));
  for(const lang of ['uk','en'])assert(decision.prompt[lang].startsWith(p.trigger[lang]));
 }
 for(const study of a.studies??(a.imaging?[a.imaging]:[])){
  const item=idMap.get('image:'+study.id);
  assert.equal(item.study,study);
  assert.equal(item.heading,study.title);
  assert.equal(item.answer,study.impression);
  assert.deepEqual(item.sources,[{label:study.original,url:study.url}]);
  assert(study.author&&study.license&&study.licenseUrl&&study.changes.uk&&study.changes.en);
  for(const lang of ['uk','en']){
   assert(!item.prompt[lang].includes(study.title[lang]));
   assert(!item.prompt[lang].includes(study.impression[lang]));
  }
 }
}
for(const t of topics){
 const item=idMap.get(t.kind+':'+t.id);
 const a=library.articles.find(x=>x.id===t.guide);
 const section=a.sections[t.section];
 assert.equal(item.prompt,t.prompt);
 assert.equal(item.answer,section.body);
 assert.equal(item.heading,section.title);
 assert.equal(t.anchor,section.title.en);
 assert.deepEqual(item.sources,section.evidence?.length?section.evidence.map(i=>a.sources[i]):a.sources);
}
assert.equal(build(library,[{...topics[0],anchor:'out of date'}]).length,136);
assert.equal(build(library,[{...topics[0],section:999}]).length,136);
assert.throws(()=>build(library,[topics[0],topics[0]]),/Invalid learning card/);
assert.throws(()=>build(library,[{...topics[0],id:'https://example.org/'}]),/Invalid learning topic/);

// The storage boundary must never read, rewrite or erase clinical preferences.
const key='ot.learning.v1', day=86400000, tenMinutes=600000;
let time=Date.UTC(2026,11,30), raw=null, writes=0;
const clock=()=>time;
const storage={
 getItem(k){assert.equal(k,key);return raw},
 setItem(k,s){assert.equal(k,key);raw=s;writes++},
 removeItem(k){assert.equal(k,key);raw=null}
};
const [one,two,three,four]=cards;
const p=progress(cards,storage,clock),blank={total:cards.length,seen:0,due:0,attempts:0,good:0};
assert.equal(p.persistent,true);
assert.deepEqual(p.stats(),blank);
assert.equal(p.get(one.id),null);
assert.equal(p.rate('unknown','good'),null);
assert.equal(p.rate(one.id,'anything'),null);
assert.equal(p.interval('unknown','again'),0);
assert.equal(writes,0);
assert.deepEqual(p.queue(cards,'due'),[]);
assert.equal(p.queue().length,10);
const again=p.rate(one.id,'again');
assert.equal(again.due-time,tenMinutes);
assert.equal(p.rate(two.id,'hard').due-time,day);
assert.equal(p.rate(three.id,'good').due-time,3*day);
assert.deepEqual(p.stats(),{...blank,seen:3,attempts:3,good:1});
assert.equal(writes,3);
assert(Object.isFrozen(again));
assert.deepEqual(progress(cards,storage,clock).get(one.id),again);
const sample=[one,one,four,two,{id:'unknown'},null,three];
assert.deepEqual(p.queue(sample,'mixed'),[four]);
assert.deepEqual(p.queue(sample,'new'),[four]);
assert.equal(new Set(p.queue(sample,'all')).size,4);
assert.deepEqual(p.queue(sample,'all',0),[]);
assert.deepEqual(p.queue(sample,'unknown'),[]);
time+=tenMinutes-1;
assert.equal(p.stats().due,0);
time++;
assert.deepEqual(p.queue(sample,'due'),[one]);
assert.deepEqual(p.queue(sample,'mixed'),[one,four]);
assert.deepEqual(p.queue(sample,'mixed',1),[one]);
assert.equal(p.stats(sample).total,4);
assert.deepEqual(p.stats([one]),{total:1,seen:1,due:1,attempts:1,good:0});
assert.deepEqual(p.stats([two]),{total:1,seen:1,due:0,attempts:1,good:0});
assert.equal(p.interval(three.id,'good'),3*day);
assert.equal(p.rate(three.id,'good').level,1); // early practice
for(const days of [3,7,14,30,60,90,90]){
 assert.equal(p.interval(one.id,'good'),days*day);
 const r=p.rate(one.id,'good');
 assert.equal(r.due-time,days*day);
 time=r.due;
 assert(p.queue([one],'due').includes(one));
}
assert.equal(p.rate(one.id,'hard').level,5);
assert.equal(p.interval(one.id,'good'),60*day);
assert.equal(p.rate(one.id,'again').level,0);
assert.equal(p.interval(one.id,'good'),3*day);
time-=day;
assert.equal(p.stats([one]).due,1);
time+=day;

// Reopening, reordering a deck and responding in a second tab must retain progress.
const other=progress([...cards].reverse(),storage,clock);
assert.equal(other.get(one.id).attempts,10);
p.rate(one.id,'again');
other.rate(four.id,'good');
assert.equal(other.get(one.id).attempts,11);
assert.equal(progress(cards,storage,clock).get(four.id).good,1);
assert(other.reset());
assert.equal(raw,null);
p.rate(one.id,'hard');
assert.equal(p.stats().seen,1); // reset in other tab
for(const card of cards)p.rate(card.id,'good');
const rows=Object.entries(JSON.parse(raw));
assert.equal(rows.length,cards.length);
for(const [id,tuple] of rows){
 assert(idMap.has(id));
 assert.equal(tuple.length,5);
 assert(tuple.every(Number.isSafeInteger));
}
assert.equal(progress(cards,storage,clock).stats().seen,cards.length);
assert(!raw.includes(library.articles[0].title.en));
assert(!raw.includes('https:'));
assert(!raw.includes('good'));
assert(!raw.includes('hard'));
assert(!raw.includes('again'));

// An unrelated record, non-numeric field or corrupted entry cannot inject a card.
for(const bad of ['broken JSON','null','[]','x'.repeat(250001)]){
 raw=bad;
 assert.deepEqual(progress(cards,storage,clock).stats(),blank);
}
for(const bad of [
 [0,0,0,time,0],[1,-1,0,time,1],[1,2,0,time,1],[1,1,7,time,2],
 [1,1,1,-2,2],[1,1,1,Number.MAX_SAFE_INTEGER,2],[1,1,1,time,99],
 [1,1,0,time,2],[1,0,0,time,'0'],[1,0,0,time,0,'private'],[1.1,0,0,time,0],{},
]){
 raw=JSON.stringify({[one.id]:bad,[two.id]:[1,1,1,time,2],unknown:[1,0,0,time,0]});
 const clean=progress(cards,storage,clock);
 assert.equal(clean.stats().seen,1);
 assert.equal(clean.get(one.id),null);
 assert.equal(clean.get('unknown'),null);
 clean.rate(two.id,'again');
 assert.deepEqual(Object.keys(JSON.parse(raw)),[two.id]);
}
const denied=()=>{throw Error('storage disabled')};
for(const target of [null,{getItem:denied,removeItem:denied},{getItem:()=>null,setItem:denied,removeItem:denied}]){
 const temporary=progress(cards,target,clock);
 temporary.rate(one.id,'again');
 temporary.rate(one.id,'hard');
 assert.equal(temporary.persistent,false);
 assert.equal(temporary.get(one.id).attempts,2);
 assert.equal(temporary.reset(),false);
 assert.deepEqual(temporary.stats(),blank);
}
console.log('PASS',cards.length,'bilingual cards, source mapping, delayed review, isolation, recovery and reset');
