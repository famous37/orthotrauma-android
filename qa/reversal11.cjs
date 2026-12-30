'use strict';
// Synthetic cases only. US KCENTRA prescribing information, Table 1.
const assert=require('node:assert/strict');
for(const f of ['catalog','math','review','case'])require('../app/src/main/assets/meds/'+f+'.js');
const drug=id=>medCatalog.drugs.find(x=>x.id===id);
const protocol=medCatalog.protocols.find(x=>x.id==='reversal');
assert.deepEqual(protocol.drugs,['vitamin-k','pcc','idarucizumab','protamine']);
for(const id of protocol.drugs){
 const rows=drug(id).doses.filter(q=>q.protocols?.includes('reversal'));
 assert.equal(rows.length,({pcc:3,protamine:2})[id]||1);
 for(const q of rows)assert.equal(q.route,'IV');
}
assert.ok(protocol.steps.some(([a,b])=>/едоксабан/.test(a)&&/edoxaban/.test(b)));
assert.ok(drug('warfarin').doses[0].support.includes(1));
for(const lang of [0,1]){
 const text=id=>drug(id).doses.map(q=>q.dose[lang]).join(' ');
 assert.match(text('protamine'),/100 .*10 .*50 .*30 .*8 .*0[.,]5 .*12 .*2–4 .*0[.,]5 .*60%/);
 assert.match(text('vitamin-k'),/5–10 .*4F-PCC.*1 /);
 assert.match(text('idarucizumab'),/5 .*5 /);
 assert.match(text('warfarin'),/2–5 .*5 .*2–3.*3 /);
}
let n=0;
for(const [inr,rate] of [['',0],['1.99',0],['2',25],['3,99',25],['4',35],['6',35],['6.01',50],['6.001',0],['30',50],['31',0]]){
 for(const kg of [29.999,30,65,99.999,100,100.001,120,250,250.001]){
  const patient=RxMath.patient(kg,18,'years',inr);
  const expected=kg<30||kg>250||!rate?[]:[rate*Math.min(kg,100)];
  const amounts=drug('pcc').doses.flatMap(({calc})=>{
   assert.equal(RxMath.dose(calc,patient,false),null);
   const dose=RxMath.dose(calc,patient,true);
   return dose?[dose.amount]:[];
  });
  assert.equal(amounts.length,expected.length,[inr,kg].join('/'));
  if(amounts.length)assert.ok(Math.abs(amounts[0]-expected[0])<1e-7);
  n++;
 }
}
global.window={rxNative:true};
const node=()=>({dataset:{},append(){}});
function blocked(ids,allergies=[],status='listed'){
 const view=RxCaseView({active:{age:'50',scale:'years',kg:'70',medicines:{ids,status},allergies:{ids:allergies,status:'listed'}},
  M:RxMath,t:(a,b)=>b,L:pair=>pair[1],E:node,h2:node,btn:node,muted:node,add:el=>el});
 return view.review('pcc').blocked;
}
assert.equal(blocked(['warfarin']),false);
assert.equal(blocked(['warfarin'],['heparin']),true);
assert.equal(blocked(['warfarin'],['pcc']),true);
assert.equal(blocked(['pcc','warfarin']),true);
assert.equal(blocked([],[],'none'),true);
assert.equal(blocked(['aspirin']),true);
for(const other of ['edoxaban','apixaban','rivaroxaban','dabigatran','argatroban','bivalirudin']){
 assert.equal(blocked([other]),true);
 assert.equal(blocked(['warfarin',other]),true);
}
console.log('PASS',n,'PCC dosing boundaries, reversal links and active-case restrictions');
