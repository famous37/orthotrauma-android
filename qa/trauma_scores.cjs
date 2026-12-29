'use strict';
// node qa/trauma_scores.cjs web/dist/clinical.js
const assert=require('node:assert/strict');
require(require('node:path').resolve(process.argv[2]));
const api=globalThis.orthoClinical;
const catalogue=api.catalog.flatMap(g=>g.items);
const scope=['eligible',0,0,1,1,1,2,1,1,1,0,0,0,0,0,0,0,0,0];
const full=['eligible',3,3,3,3,1,2,1,2,5,1,2,1,1,1,2,1,1,1];
const grades=new Set();
for(const lang of ['uk','en']){
 const evaluate=(id,v)=>api.calculate(id,v.map(String),lang);
 function blocked(id,v,i){
  const r=evaluate(id,v);
  assert(!r.complete&&!r.result&&!r.meaning&&!r.safety);
  assert(r.reason&&r.reason===r.issues[i]);
 }
 function valid(id,v){
  const r=evaluate(id,v);
  assert(r.complete&&r.result&&r.meaning&&r.safety&&!r.reason);
  return r;
 }
 for(const id of ['triss','mrust','nuss']){
  const tool=catalogue.find(c=>c.id===id);
  for(const k of ['subtitle','purpose','example','note'])assert(tool[k][lang].trim(),id);
  for(const f of tool.fields){
   assert.equal(new Set(f.choices.map(c=>c.value)).size,f.choices.length);
   assert(f.choices.every(c=>c.name[lang].trim().length>0&&!c.name[lang].startsWith('-1')));
  }
 }
 const possible=new Set([75]);
 for(let i=1;i<=5;i++)for(let j=0;j<=5;j++)for(let k=0;k<=5;k++)possible.add(i*i+j*j+k*k);
 assert.equal(possible.size,44);
 for(const [mechanism,constants] of [['blunt',[-.4499,.8085,-.0835,-1.743]],['penetrating',[-2.5355,.9934,-.0651,-1.136]]]){
  const [b0,b1,b2,b3]=constants;
  for(const age of [18,54,55,120])for(let iss=1;iss<=75;iss++){
   const v=[age,mechanism,iss,12,85,8,'measured'];
   if(!possible.has(iss)){blocked('triss',v,2);continue}
   const percent=100/(1+Math.exp(-(b0+b1*5.5898+b2*iss+b3*Number(age>=55))));
   const text=valid('triss',v).result.replaceAll(',','.');
   assert(text.includes(percent.toFixed(2)+'%')&&text.includes('5.5898'));
  }
 }
 blocked('triss',[35,'unknown',17,15,120,16,'measured'],1);
 blocked('triss',[35,'blunt',17,15,120,16,'unreliable'],6);
 for(let n=0;n<256;n++){
  const values=[0,2,4,6].map(shift=>1+((n>>shift)&3));
  const r=valid('mrust',['tibia-r',...values]);
  assert(r.result.includes(values.reduce((a,b)=>a+b,0)+' / 16'));
  const index=n%4+1;
  blocked('mrust',['tibia-r',...values].map((v,i)=>i===index?'X':v),index);
 }
 const example=valid('nuss',scope);
 assert(example.meaning.includes('2 × (13 + 2 + 0) = 30'));
 assert(valid('nuss',full).result.includes('100 / 100'));
 for(const [index,answer] of [[0,'outside'],[3,0],[3,4],[4,4],[5,2],[8,3],[8,4],[9,6],[10,2],[11,3]]){
  blocked('nuss',scope.map((x,i)=>i===index?answer:x),index);
 }
 // An independent subset of weights spans both sides of all three group boundaries.
 for(let n=0;n<512;n++){
  const v=[...scope];
  let score=30;
  for(const [j,[i,option,delta]] of [[1,3,3],[2,3,5],[6,0,-4],[9,5,4],[10,1,1],[11,2,2],[12,1,1],[15,2,4],[18,1,5]].entries()){
   if(n&(1<<j)){v[i]=option;score+=2*delta}
  }
  const expected=score<=25?'I':score<=50?'II':score<=75?'III':'IV';
  grades.add(score);
  const result=valid('nuss',v).result;
  assert(result.includes(score+' / 100')&&result.endsWith(' '+expected),result);
 }
}
for(const boundary of [24,26,50,52,74,76])assert(grades.has(boundary),String(boundary));
console.log('PASS bilingual trauma scores, ISS eligibility, age and mechanism, all 256 mRUST totals, NUSS boundaries and blocked cases');
