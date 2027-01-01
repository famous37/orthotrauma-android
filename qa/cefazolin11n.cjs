'use strict';
// Execute the case warnings and calculation gates with synthetic data.
const assert=require('node:assert/strict');
for(const file of ['catalog','math','review','case'])require('../app/src/main/assets/meds/'+file+'.js');
const M=RxMath,drug=id=>medCatalog.drugs.find(d=>d.id===id);
global.window={rxNative:true};
function preview(id,meds,renal){
 const child=renal?.status==='paediatric',alerts=[];
 function E(){
  return {dataset:{},append(...items){
   for(const child of items)if(child?.dataset?.issue)alerts.push(child.dataset.issue);
  }};
 }
 const node=()=>E();
 const view=RxCaseView({
  active:{age:child?'8':'61',kg:child?'30':'70',scale:'years',renal,medicines:{status:'listed',ids:meds},allergies:{status:'none',ids:[]}},
  M,t:(uk,en)=>en,L:pair=>pair[1],E,h2:node,btn:node,muted:node,add:(element,...items)=>{element.append(...items);return element}
 });
 const result=view.review(id);
 if(result.blocked)assert.ok(result.shortcut);
 return {...result,alerts};
}
const estimate=clearance=>({status:'estimated',clearance});
const d=drug('cefazolin');
assert.equal(d.doses.length,11);
assert.ok(d.review.topic.uk&&d.review.topic.en);
assert.match(d.refs[11][1],/ucsf.edu\/content\/cefazolin/);
for(const c of [9.999,10,29,29.1,30,30.001,60]){
 const r=preview(d.id,[],estimate(c));
 assert.equal(r.alerts.includes('cefazolin-renal'),c<=30);
 assert.ok(!r.blocked);
}
for(const status of ['dialysis','unstable','outside','invalid','paediatric'])
 assert.equal(preview(d.id,[],{status}).alerts.includes('cefazolin-renal'),status!=='paediatric');
for(const kg of [119.999,120,120.001]){
 const p=M.patient(kg,45,'years');
 assert.equal(M.fits(d.doses[0],p),kg<120);
 assert.equal(M.dose(d.doses[2].calc,p,true).amount,kg<120?2000:3000);
}
assert.equal(M.fits(d.doses[1],M.patient(6,2,'months')),false);
assert.equal(M.fits(d.doses[1],M.patient(6,3,'months')),true);
assert.equal(M.fits(d.doses[6],M.patient(6,3,'months')),false);
assert.equal(M.fits(d.doses[6],M.patient(6,4,'months')),true);
assert.ok(!d.doses[4].calc);
assert.deepEqual(M.compute('redose',{drug:d.id,start:'20:00'}),{clock:'00:00',day:1,interval:4});
console.log('PASS cefazolin trauma, perioperative, paediatric and renal boundaries');
