'use strict';
// Independent regression values, not generated from the production catalogue.
// See docs/clinical-148/calculators.md for source scope and exclusions.
const assert=require('node:assert/strict');
for(const file of ['catalog','math','tools'])require('../app/src/main/assets/meds/'+file+'.js');
const M=globalThis.RxMath;
const rules=new Map();
for(const drug of medCatalog.drugs)drug.doses.forEach((q,i)=>{
 if(q.calc)rules.set(drug.id+'/'+(i+1),q);
});
// Drug row, route, unit, lower/upper month (upper exclusive), per kg,
// optional cap, optional top of prescribed range, optional strength per mL.
const rates=`
paracetamol/1 PO mg 0 1 10
paracetamol/2 PO mg 1 216 15
paracetamol/4 IV mg 0 216 7.5 75 0 10
paracetamol/5 IV mg 1 1560 15 495 0 10
paracetamol/6 IV mg 12 1560 15 750 0 10
ibuprofen/2 PO mg 4 216 10 400
naproxen/2 PO mg 24 216 5
meloxicam/2 PO mg 24 216 0.125 7.5
morphine/1 IV mg 0 1 0.025
morphine/2 IV mg 1 7 0.05
morphine/3 IV mg 7 780 0.05
fentanyl/3 IN mcg 12 216 1.5 100 0 300
cefazolin/2 IV mg 3 216 30 2000
cefazolin/4 IV mg 1 216 30 2000
cefazolin/7 IV mg 4 216 50 2000
cefuroxime/3 IV mg 3 216 50 1500
ceftriaxone/2 IV mg 3 216 50 2000
cefotaxime/2 IV mg 0 1 50
cefepime/2 IV mg 3 216 50 2000
cephalexin/2 PO mg 12 216 25 500
cephalexin/3 PO mg 12 216 50 1000
amoxicillin/2 PO mg 3 216 12.5 500
amoxicillin-clavulanate/2 PO mg 3 216 22.5 875
amoxicillin-clavulanate/3 PO mg 1 2 15
ampicillin-sulbactam/2 IV mg 12 216 50 2000
piperacillin-tazobactam/2 IV mg 12 216 80 4000
piperacillin-tazobactam/3 IV mg 12 216 100 4000
clindamycin/3 IV mg 3 216 10 900
clindamycin/5 IV mg 4 216 13 900
clindamycin/6 IV mg 3 216 10 900
metronidazole/2 IV mg 3 216 10 500
vancomycin/1 IV mg 216 1560 15
vancomycin/2 IV mg 216 1560 15
vancomycin/6 IV mg 3 144 17.5 1000
vancomycin/7 IV mg 144 180 15 1000
vancomycin/8 IV mg 180 216 15 1000
meropenem/2 IV mg 3 216 10 500
meropenem/3 IV mg 3 216 20 1000
linezolid/3 IV mg 1 144 10 600
linezolid/5 IV mg 0 1 10
ciprofloxacin/2 PO mg 12 216 15 750
doxycycline/2 PO mg 108 216 2.2 100
trimethoprim-sulfamethoxazole/2 PO mg 2 216 5 160
lidocaine/1 Local mg 216 1560 4.5 300
lidocaine/2 Local mg 216 1560 7 500
ketamine/1 IV mg 12 216 1 0 1.5
ketamine/2 IM mg 12 216 4
rocuronium/1 IV mg 216 1560 0.6
rocuronium/3 IV mg 0 216 0.6
adrenaline/2 IM mcg 0 216 10 500 0 1000
atropine/2 IV/IO mcg 1 216 20 500
naloxone/4 IV mcg 1 216 10
naloxone/5 IV mcg 0 1 10
naloxone/7 IV/IM mcg 12 216 1 100 5
flumazenil/2 IV mcg 13 216 10 200
lipid-emulsion/1 IV mL 1 1560 1.5
lipid-emulsion/2 IV mL 1 1560 12
ondansetron/2 IV mg 1 156 0.1 4
enoxaparin/2 SC mg 216 1560 1
enoxaparin/3 SC mg 0 3 1.5 0 1.7
enoxaparin/4 SC mg 3 12 1 0 1.5
enoxaparin/5 SC mg 12 60 1 0 1.2
enoxaparin/6 SC mg 60 216 1
dalteparin/2 SC units 0 24 150
dalteparin/3 SC units 24 96 125
dalteparin/4 SC units 96 204 100
fondaparinux/2 SC mg 12 216 0.1 7.5
tranexamic-acid/2 IV mg 1 192 15 1000
fibrinogen/2 IV mg 1 144 70
fibrinogen/3 IV mg 144 216 50
pcc/1 IV units 216 1560 25 2500
pcc/2 IV units 216 1560 35 3500
pcc/3 IV units 216 1560 50 5000
desmopressin/1 IV mcg 24 1560 0.3 20
calcitonin/1 SC/IM units 216 1560 4
dexamethasone/2 IV mg 36 216 0.15 4
hydrocortisone/2 IV mg 1 216 2 100
hydrocortisone/3 IV mg 1 216 1 50
rabies-immunoglobulin/1 Local/IM units 0 1560 20
rabies-immunoglobulin/2 Local units 0 1560 20
`.trim().split('\n');
// Route, age gates and inclusive weights, mg per dose, hours, optional day-8 dose.
const banded={
 'celecoxib/2':['PO',24,216,[[10,25,50,12],[25.001,120,100,12]]],
 'cefazolin/3':['IV',216,1560,[[40,119.999,2000,0],[120,250,3000,0]]],
 'fondaparinux/3':['SC',12,216,[[20.001,40,2.5,24],[40.001,60,5,24],[60.001,150,7.5,24]]],
 'rivaroxaban/2':['PO',6,216,[[2.6,2.9,.8,8],[3,3.9,.9,8],[4,4.9,1.4,8],[5,6.9,1.6,8],[7,7.9,1.8,8],[8,8.9,2.4,8],[9,9.9,2.8,8],[10,11.9,3,8]]],
 'rivaroxaban/3':['PO',6,216,[[12,29.9,5,12],[30,49.9,15,24],[50,150,20,24]]],
 'apixaban/3':['PO',0,216,[[2.6,3.999,.3,12,.15],[4,5.999,1,12,.5],[6,8.999,2,12,1],[9,11.999,3,12,1.5],[12,17.999,4,12,2],[18,24.999,6,12,3],[25,34.999,8,12,4],[35,150,10,12,5]]],
 'dabigatran/3':['PO',96,216,[[11,15.999,75,12],[16,25.999,110,12],[26,40.999,150,12],[41,60.999,185,12],[61,80.999,220,12],[81,150,260,12]]]
};
const tested=new Set();
function base(id,route,unit,min,max){
 const q=rules.get(id), c=q.calc;
 assert.deepEqual([q.route,c.unit,c.minMonths,c.maxMonths],[route,unit,min,max],id);
 const p={kg:c.minKg,months:min,days:min===0?12:null,day:1,inr:({'pcc/1':2,'pcc/2':4,'pcc/3':6.01})[id]};
 assert.ok(M.eligible(c,p),id);
 for(const edit of [{kg:c.minKg-.001},{kg:c.maxKg+.001},{months:max,days:null},{months:min-1},{kg:NaN},{kg:Infinity}])
  assert.equal(M.eligible(c,{...p,...edit}),false,id);
 for(const tick of [false,'true',1,undefined])assert.equal(M.dose(c,p,tick,c.per),null,id);
 for(const line of q.dose){
  assert.ok(line.trim().length>0,id);
  if(c.per)assert.ok(line.replace(/,/g,'.').match(/\d+(?:\.\d+)?/g).map(Number).includes(c.per),id);
 }
 tested.add(id);
 return [c,p];
}
for(const line of rates){
 const [id,route,unit,...numbers]=line.split(' ');
 const [min,max,per,cap=0,top=0,strength=0]=numbers.map(Number);
 const [c,p]=base(id,route,unit,min,max);
 assert.deepEqual([c.per,c.cap??0,c.perMax??0,c.strength??0],[per,cap,top,strength],id);
 if(top)for(const rate of [undefined,per-.001,top+.001,'1e0'])assert.equal(M.dose(c,p,true,rate),null,id);
 for(const kg of [c.minKg,(c.minKg+c.maxKg)/2,c.maxKg])for(const rate of top?[per,top]:[per]){
  const dose=M.dose(c,{...p,kg,crcl:60},true,rate);
  let amount=Math.min(kg*rate,cap||Infinity);
  if(id==='fondaparinux/2')amount=Math.floor(kg+.5)/10;
  assert.ok(Math.abs(dose.amount-amount)<1e-9,id);
  assert.equal(dose.unit,unit,id);
  assert.equal(dose.capped,!!cap&&kg*rate>cap,id);
  if(id==='tranexamic-acid/2')assert.equal(dose.maintenance,Math.min(2*kg,125));
  const n=({'vancomycin/6':4,'vancomycin/7':4,'vancomycin/8':3})[id];
  if(n){assert.equal(dose.daily,amount*n);assert.ok(dose.daily<=3600)}
 }
}
for(const [id,[route,min,max,bands]] of Object.entries(banded)){
 const [c,p]=base(id,route,'mg',min,max);
 assert.equal(c.bands.length,bands.length,id);
 for(const [lo,hi,first,interval,later] of bands)for(const kg of [lo,hi])for(const day of later?[1,7,8]:[1]){
  const dose=M.dose(c,{...p,kg,day},true);
  assert.deepEqual(dose,{amount:day===8?later:first,interval,unit:'mg'},id);
 }
}
assert.equal(rules.size,87);
assert.deepEqual([...tested].sort(),[...rules.keys()].sort());
for(const kg of [2.91,3.99,6.95,11.99,29.91,49.999])for(const i of [2,3])
 assert.equal(M.dose(rules.get('rivaroxaban/'+i).calc,M.patient(kg,15,'years'),true),null);
for(let days=0;days<=27;days++)for(let day=1;day<=28;day++){
 const result=M.dose(rules.get('apixaban/3').calc,M.patient(3,days,'days',null,day),true);
 assert.equal(result?.amount??null,days>=day+4?(day<=7?.3:.15):null);
}
for(const [inr,amount] of [[1.99,null],[2,2500],[3.99,2500],[4,3500],[6,3500],[6.01,5000]]){
 const results=[1,2,3].map(i=>M.dose(rules.get('pcc/'+i).calc,M.patient(120,60,'years',inr),true)?.amount).filter(Boolean);
 assert.deepEqual(results,amount?[amount]:[]);
}
for(const translate of [(uk,en)=>en,uk=>uk]){
 const tools=RxTools(translate);
 assert.equal(tools.length,18);
 for(const [id,title,scope,fields,render,notes,refs] of tools){
  assert.ok(title&&scope&&fields.length&&render&&notes&&refs.some(r=>r[1].startsWith('https://')),id);
  assert.equal(M.compute(id,{}),null,id);
  if(id.startsWith('wells-'))for(const likely of [true,false])
   assert.match(render({score:likely?5:0,likely},String),/interim therapeutic anticoagulation|антикоагуляці/i);
 }
}
for(const [risk,min] of [['low',30],['high',60]])for(const delta of [-.01,0,.01])
 assert.equal(M.compute('xa',{risk,elapsed:min+delta}).excess,delta<0);
for(const [product,kg,hb,total,initial,volume] of [['fc',50,100,1000,1000,20],['fd',69.9,99.9,1500,1398,13.98],['fc',70,99.9,2000,1000,20],['fd',70,100,1500,1400,14]]){
 const r=M.compute('iv-iron',{course:'first',product,kg,hb});
 assert.deepEqual([r.total,r.initial,r.volume],[total,initial,volume]);
}
console.log('PASS 87 weight rules including 32 dose bands, apixaban age and day, PCC INR and 18 bilingual tool definitions');

const dvt=rules.get('enoxaparin/2').calc;
const e=crcl=>M.dose(dvt,{...M.patient(76,45,'years'),crcl},true);
for(const v of [undefined,null,'','1e2',-1,'14.999',401])assert.equal(e(v),null);
for(const [v,i] of [[15,24],['29,999',24],[30,12],[75,12]]){
 assert.equal(e(v).amount,76);assert.equal(e(v).interval,i);
}
assert.equal(M.compute('local',{setting:'plain',priorUnit:'mg',kg:80,pct:'2',used:100}),null);
assert.equal(M.compute('local',{setting:'plain',priorUnit:'mg',kg:80,pct:'0.5',used:100}).volume,40);
console.log('PASS adult DVT CrCl and percutaneous infiltration concentration limits');

// Optional full sweep of arithmetic in the supported weight domains. Inject
// a permitted age for each rule so these tests isolate the maths from triage.
// This is synthetic data, including biologically implausible combinations.
// Eligibility, the form's plausibility filter and units are tested separately.
if (process.argv.includes('--all-weights')) {
 let linear=0, fixed=0, blocked=0;
 const milli=x=>{
  const n=Math.round(x*1000);
  assert.equal(n/1000,x);
  return n;
 };
 function context(c){
  return {kg:0,months:c.minMonths,days:c.minMonths===0?12:null,
   day:1,inr:[2,4,6.01][c.inrBand],crcl:60};
 }
 for(const line of rates){
  const [id,,,,,per,cap,top]=line.split(' ');
  const c=rules.get(id).calc,p=context(c);
  const upper=cap&&Number(cap)>0?milli(Number(cap))*1000:Infinity;
  const lo=milli(c.minKg),hi=milli(c.maxKg);
  for(const r of top&&Number(top)>0?[Number(per),Number(top)]:[Number(per)]){
   const multiplier=milli(r);
   for(let grams=lo;grams<=hi;grams++){
    p.kg=grams/1000;
    const calc=M.dose(c,p,true,r);
    // Integer millionths in the prescribed unit avoid rounding kg × rate.
    const raw=grams*multiplier;
    const units=id==='fondaparinux/2'?Math.floor((grams+500)/1000)*100000:Math.min(raw,upper);
    if(!calc || Math.abs(calc.amount*1e6-units)>0.0001 || calc.capped!==(raw>upper))
     assert.fail(JSON.stringify({id,grams,r,units,calc}));
    if(id==='tranexamic-acid/2')assert.equal(calc.maintenance,Math.min(2*grams,125000)/1000);
    if(id==='enoxaparin/2')assert.equal(calc.interval,12);
    linear++;
   }
  }
 }
 for(const [id,[,,,bands]] of Object.entries(banded)){
  const c=rules.get(id).calc,p=context(c);
  const table=bands.map(([a,b,...rest])=>[milli(a),milli(b),...rest]);
  const lo=milli(c.minKg),hi=milli(c.maxKg);
  for(const day of id==='apixaban/3'?[7,8]:[1]){
   p.day=day;
   for(let grams=lo;grams<=hi;grams++){
    p.kg=grams/1000;
    const calc=M.dose(c,p,true);
    const row=table.find(([a,b])=>grams>=a&&grams<=b);
    if(!row){
     assert.equal(calc,null,id);
     blocked++;
    }else{
     assert.equal(calc?.amount,row[day===8?4:2],id);
     assert.equal(calc.interval,row[3],id);
     fixed++;
    }
   }
  }
 }
 assert.deepEqual({linear,fixed,blocked},{linear:7884079,fixed:1030216,blocked:891});
 console.log('PASS 87 rules in 1 g increments', {linear,fixed,blocked,total:linear+fixed+blocked});
}
