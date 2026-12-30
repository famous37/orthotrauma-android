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

const nsaids=['ibuprofen','naproxen','diclofenac','ketorolac','meloxicam','celecoxib',
 'etoricoxib','indomethacin','aceclofenac','dexketoprofen'];
verifyGroup(nsaids,[2,4,2,2,2,2,2,1,1,2]);
for(const id of ['ibuprofen','naproxen','meloxicam','celecoxib']){
 for(const other of nsaids)assert.equal(preview(id,[other],{status:'paediatric'}).blocked,id!==other);
 assert.equal(preview(id,['paracetamol'],{status:'paediatric'}).blocked,false);
}
const adultOverlap=preview('naproxen',['ibuprofen'],estimate(70));
assert.equal(adultOverlap.blocked,false);
assert.ok(adultOverlap.shortcut);
for(const id of ['naproxen','etoricoxib','ketorolac','dexketoprofen']){
 for(const status of ['dialysis','unstable','outside','invalid'])assert.ok(preview(id,[],{status}).renalNotice);
 for(const status of ['unknown','paediatric'])assert.equal(preview(id,[],{status}).renalNotice,null);
 for(const c of [29.999999,30,30.1,59,59.999999,60,89,89.01,90]){
  const notice=preview(id,[],estimate(c)).renalNotice;
  assert.equal(Boolean(notice),c<(id==='dexketoprofen'?90:30),id+'/'+c);
  if(id==='dexketoprofen'&&notice){
   for(const s of notice){
    assert.equal(s.includes('≤59'),c<=59);
    assert.equal(s.includes('50 '),c>=60&&c<=89);
   }
  }
 }
}
const monthly=(id,kg,months)=>M.dose(drug(id).doses[1].calc,M.patient(kg,months,'months'),true)?.amount;
for(const [kg,mg] of [[9.999,undefined],[10,50],[25,50],[25.001,100],[120,100],[120.001,undefined]]){
 assert.equal(monthly('celecoxib',kg,180),mg);
 assert.equal(monthly('celecoxib',kg,23),undefined);
}
for(const kg of [10,40,50,60,80,120]){
 assert.equal(monthly('meloxicam',kg,180),Math.min(kg*.125,7.5));
 assert.equal(monthly('ibuprofen',kg,180),Math.min(kg*10,400));
 assert.equal(monthly('naproxen',kg,180),kg<=50?5*kg:undefined);
}
assert.equal(monthly('ibuprofen',6,3),undefined);
assert.equal(monthly('ibuprofen',6,4),60);
for(const age of [18,64,65,90])for(const kg of [49.999,50,50.001]){
 assert.equal(match('ketorolac',M.patient(kg,age,'years')).includes(0),age<65&&kg>=50);
 assert.equal(match('indomethacin',M.patient(kg,age,'years')).length,Number(age<65));
}
assert.deepEqual(drug('diclofenac').doses.map(q=>q.route),['PO','Topical']);
console.log('PASS 20 NSAID regimens, CrCl limits, age, formulation and overlap guards');

const other=['gabapentin','pregabalin','duloxetine','amitriptyline','baclofen','capsaicin','omeprazole'];
verifyGroup(other,[1,3,2,1,1,1,1]);
const numeric={
 gabapentin:[[1,300,2,300,3,300,1800,3]],
 pregabalin:[[75,1,150,2,3,300,600],[50,1,100,300],[25,1,50,150,30]],
 duloxetine:[[30,1,60,60],[60,60]],
 amitriptyline:[[10,25,10,25,3,7,25,75,75,65]],
 baclofen:[[5,3,10,15,20,20,80]],
 capsaicin:[[4,30,1,3]],omeprazole:[[20]]
};
for(const id of other)for(const [i,q] of drug(id).doses.entries()){
 assert.equal(q.route,id==='capsaicin'?'Topical':'PO');
 assert.equal(q.age,'adult');
 assert.equal(M.fits(q,M.patient(55,17,'years')),false);
 assert.ok(!q.calc);
 for(const s of q.dose)
  assert.deepEqual(s.replace(/(\d),(\d)/g,'$1.$2').match(/\d+(?:\.\d+)?/g).map(Number),numeric[id][i],id);
}
for(const id of ['gabapentin','pregabalin']){
 for(const c of [0,29.99999,30,59.99999,60,60.00001,75]){
  const notice=preview(id,[],estimate(c)).renalNotice;
  assert.equal(Boolean(notice),c<60);
  if(notice&&id==='pregabalin'){
   assert.equal(notice[1].includes('diabetic polyneuropathy only'),c>=30);
   assert.equal(notice[1].includes('None of the displayed'),c<30);
  }
 }
 assert.match(preview(id,[],{status:'dialysis'}).renalNotice[1],/post-session/);
 assert.match(preview(id,[],{status:'unstable'}).renalNotice[1],/reliable/);
 assert.equal(preview(id,[],{status:'paediatric'}).renalNotice,null);
}
// Do not derive a GFR classification from CrCl.
for(const c of [10,30,99])assert.match(preview('duloxetine',[],estimate(c)).renalNotice[1],/Do not substitute/);
for(const [id,b,code] of [
 ['duloxetine','ciprofloxacin','duloxetine-ciprofloxacin'],
 ['pregabalin','gabapentin','gabapentinoids'],
 ...opioids.map(id=>[id,'baclofen','opioid-baclofen'])
])for(const [card,recorded] of [[id,b],[b,id]]){
 const result=preview(card,[recorded],estimate(80));
 assert.ok(result.alerts.includes(code),card+'/'+recorded);
 assert.ok(result.shortcut);
}
console.log('PASS 10 adult adjuvant regimens, both language versions, CrCl vs GFR and 16 ordered interaction checks');
