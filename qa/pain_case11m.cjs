'use strict';
// Execute the case warnings and calculation gates with synthetic data.
const assert=require('node:assert/strict');
for(const file of ['catalog','math','review','case'])require('../app/src/main/assets/meds/'+file+'.js');
const M=RxMath,drug=id=>medCatalog.drugs.find(d=>d.id===id);
global.window={rxNative:true};
function preview(id,meds,renal){
 const alerts=[];
 function E(tag,text){return {dataset:{},append(){},setAttribute(){}}}
 const node=()=>E();
 const view=RxCaseView({
  active:{age:'61',kg:'70',scale:'years',renal,medicines:{status:'listed',ids:meds},allergies:{status:'none',ids:[]}},
  M,t:(uk,en)=>en,L:pair=>pair[1],E,h2:node,btn:node,muted:node,add:(element,...items)=>{
   for(const child of items)if(child?.dataset?.issue)alerts.push(child.dataset.issue);
   return element;
  }
 });
 const result=view.review(id);
 if(result.blocked)assert.ok(result.shortcut);
 return {...result,alerts};
}
const estimate=clearance=>({status:'estimated',clearance});
const match=(id,p)=>drug(id).doses.flatMap((q,i)=>M.fits(q,p)?[i]:[]);
function verifyGroup(group,counts){
 for(const [i,id] of group.entries()){
  const d=drug(id);
  assert.equal(d.group,'pain');
  assert.ok(d.review.topic.uk&&d.review.topic.en);
  assert.equal(d.doses.length,counts[i],id);
 }
}
const opioids=['morphine','fentanyl','tramadol','oxycodone','hydromorphone','buprenorphine'];
verifyGroup(opioids,[3,3,1,4,1,2]);
for(const a of opioids)for(const b of opioids)if(a!==b)
 assert.equal(RxReview.check([a,b],[])[0].code,'multiple-opioids');
for(const meds of [['linezolid'],['linezolid','morphine'],['morphine','linezolid','fentanyl']])
 assert.ok(preview('morphine',meds,estimate(85)).blocked);
assert.ok(!preview('linezolid',['morphine'],estimate(80)).blocked);
for(const status of ['unstable','outside','dialysis','invalid'])
 assert.ok(preview('morphine',[],{status}).blocked);
for(const c of [0,29.99999,NaN,Infinity])assert.ok(preview('morphine',[],estimate(c)).blocked);
for(const c of [30,30.00001,88])assert.equal(preview('morphine',[],estimate(c)).blocked,false);
for(const [scale,age,kg,mg] of [['days',2,3,.075],['months',1,3,.15],['months',6,12,.6],
 ['months',7,12,.6],['years',64,70,3.5],['years',65,70,null]]){
 const p=M.patient(kg,age,scale);
 const rows=drug('morphine').doses.filter(q=>M.fits(q,p));
 assert.equal(rows.length,mg===null?0:1);
 if(rows.length)assert.ok(Math.abs(M.dose(rows[0].calc,p,true).amount-mg)<1e-10);
}
for(const [month,kg,mcg] of [[11,9,null],[12,10,15],[14,15,22.5],[215,66.666,99.999],[215,66.667,100]]){
 const q=drug('fentanyl').doses[2];
 assert.equal(q.route,'IN');assert.equal(q.calc.strength,300);
 const dose=M.dose(q.calc,M.patient(kg,month,'months'),true);
 assert.ok(mcg===null?dose===null:Math.abs(dose.amount-mcg)<1e-8);
}
for(const id of ['fentanyl','oxycodone'])for(const age of [18,64,65,70])
 assert.deepEqual(match(id,M.patient(70,age,'years')),[Number(age>=65)]);
for(const month of [1,12,13,215])
 assert.deepEqual(match('oxycodone',M.patient(9,month,'months')),[month<13?2:3]);
for(const age of [2,12,13,17,18])
 assert.deepEqual(match('buprenorphine',M.patient(25,age,'years')),age<13?[1]:age===18?[0]:[]);
console.log('PASS 14 opioid regimens, age and weight edges, route, MAOI and renal checks');
