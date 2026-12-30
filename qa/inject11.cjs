'use strict';
// Synthetic arithmetic and labelling tests. Source scope is in docs/inject11.md.
const assert = require('node:assert/strict');
require('../app/src/main/assets/meds/catalog.js');
require('../app/src/main/assets/meds/math.js');
const M = RxMath;
const drug = id => medCatalog.drugs.find(d => d.id === id);
const [lmwh,ufh,fxa,arg,biv] = ['enoxaparin','heparin','fondaparinux','argatroban','bivalirudin'].map(drug);
const perAge = (month,kg) => month === 0 ? M.patient(kg,0,'days') : M.patient(kg,month,'months');
const fits = (d,p) => d.doses.filter(q => M.fits(q,p));
const near = (actual,expected) => assert.ok(Math.abs(actual-expected) < 1e-8, actual+' != '+expected);
assert.deepEqual([lmwh,ufh,fxa,arg,biv].map(d=>d.doses.length),[6,2,3,1,1]);
for(const d of [lmwh,ufh,fxa])for(const s of d.watch)assert.match(s,/<100 × 10⁹\/[лL]/);
for(const s of lmwh.avoid)assert.match(s,/100/);
for(const s of lmwh.organ)assert.match(s,/30 .*30 /);
for(const s of fxa.organ)assert.match(s,/дітей з нирковою недостатністю|children with renal impairment/);

// LOVENOX acute DVT. Do not use adult prophylaxis doses for treatment or vice versa.
const adult=M.patient(80,45,'years');
assert.deepEqual(fits(lmwh,adult),lmwh.doses.slice(0,2));
assert.equal(lmwh.doses[0].calc,undefined);
assert.equal(lmwh.doses[1].calc.renalSchedule,'enoxaparin-dvt');
for(const [crcl,interval] of [[14.999,0],[15,24],[29.999,24],[30,12],[30.001,12],[400,12],[400.001,0],['',0]]){
 const result=M.dose(lmwh.doses[1].calc,{...adult,crcl},true);
 if(!interval){assert.equal(result,null);continue}
 assert.equal(result.amount,80);
 assert.equal(result.unit,'mg');
 assert.equal(result.interval,interval);
}

// ASH/ISTH table 7. Test every month with low/high prescriber input and out-of-band rates.
for(let month=0;month<216;month++){
 const kg=month<3?4.265:month<12?7.532:month<60?13.073:29.53;
 const patient=perAge(month,kg);
 const rows=fits(lmwh,patient);
 assert.equal(rows.length,1);
 const [low,high]=month<3?[1.5,1.7]:month<12?[1,1.5]:month<60?[1,1.2]:[1,1];
 const c=rows[0].calc;
 assert.equal(c.initial,true);
 assert.equal(c.unit,'mg');
 assert.equal(rows[0].route,'SC');
 if(low!==high){
  for(const rate of [low-.001,high+.001,undefined])assert.equal(M.dose(c,patient,true,rate),null);
 }
 for(const rate of [low,high]){
  assert.equal(M.dose(c,patient,false,rate),null);
  near(M.dose(c,patient,true,rate).amount,kg*rate);
 }
 for(const text of rows[0].dose)assert.match(text,/4 .*2.*3.*0[.,]5–1 .*8.*(вгору|up)/);
}
assert.deepEqual(fits(lmwh,M.patient(2.499,0,'days')),[]);

// UFH prevention and paediatric infusion are not interchangeable.
assert.deepEqual(fits(ufh,adult),[ufh.doses[0]]);
assert.deepEqual(fits(ufh,M.patient(3,15,'days')),[]);
assert.deepEqual(fits(ufh,perAge(12,10)),[ufh.doses[1]]);
assert.equal(ufh.doses[0].route,'SC');
assert.equal(ufh.doses[1].route,'IV');
assert.ok(ufh.doses[1].support.some(i=>ufh.refs[i][1].includes('PMC12235321')));
for(const s of ufh.doses[1].dose)assert.match(s,/ASH\/ISTH.*(новонародженим|neonates).*(кровотечі|bleeding).*75–100 .*10 .*25–30 .*18–20 .*0[.,]35–0[.,]70/);

// ARIXTRA tables 1 and 2. Below 10 kg or 12 months there is no automated paediatric dose.
// Separate exact dose rounded to tenths from selection of an entire syringe.
for(const [kg,month] of [[9.999,24],[10,11],[40,10],[150.001,180]])assert.deepEqual(fits(fxa,perAge(month,kg)),[]);
assert.equal(fits(fxa,M.patient(49.999,18,'years')).length,0);
assert.deepEqual(fits(fxa,M.patient(50,18,'years')),[fxa.doses[0]]);
for(let grams=10000;grams<=20000;grams++){
 const p=perAge(48,grams/1000), rows=fits(fxa,p);
 assert.equal(rows.length,1);
 const c=rows[0].calc;
 assert.ok(c.initial&&c.roundToTenth);
 const r=M.dose(c,p,true);
 assert.equal(r.amount,Math.floor((grams+500)/1000)/10);
 assert.equal(r.unit,'mg');
}
for(const [kg,mg] of [[20.001,2.5],[40,2.5],[40.001,5],[60,5],[60.001,7.5],[150,7.5]]){
 const p=perAge(180,kg), rows=fits(fxa,p);
 assert.equal(rows.length,1);
 const c=rows[0].calc;
 assert.equal(c.initial,true);
 assert.equal(M.dose(c,p,false),null);
 assert.deepEqual(M.dose(c,p,true),{amount:mg,unit:'mg',interval:24});
}
for(const s of fxa.doses[2].dose)assert.match(s,/2[.,]5 .*0[.,]5 .*5 .*0[.,]4 .*7[.,]5 .*0[.,]6 /);

// ASH non-PCI HIT. The two infusions have different units, time denominators and aPTT goals.
for(const d of [arg,biv]){
 const q=d.doses[0];
 assert.deepEqual(fits(d,perAge(215,70)),[]);
 assert.equal(q.route,'IV');
 assert.ok(q.specialistSchedule&&!q.manual&&!q.calc);
 assert.deepEqual(q.protocols,['hit']);
 for(const s of d.watch)assert.match(s,/варфарин до відновлення|warfarin before platelet count recovery/);
}
for(const s of arg.doses[0].dose)assert.match(s,/2 (мкг\/кг\/хв|mcg\/kg\/min).*1[.,]5–3 .*100 .*10 /);
for(const s of arg.organ)assert.match(s,/B\/C.*0[.,]5 .*?>4 /);
for(const s of biv.doses[0].dose)assert.match(s,/0[.,]15 (мг\/кг\/год|mg\/kg\/h).*1[.,]5–2[.,]5/);
console.log('PASS 13 parenteral anticoagulant regimens, 216 ages, 10001 paediatric ARIXTRA weights, syringe and renal thresholds, HIT infusion labels');

// Confirmed, single UFH bolus only. Do not silently cap an order.
for(const [p,order,expected] of [
 [M.patient(3,0,'days'),75,null],[M.patient(3,27,'days'),75,null],
 [M.patient(4,1,'months'),75,300],[M.patient(12,18,'months'),28,null],
 [M.patient(49.999,16,'years'),100,4999.9],[M.patient(50,17,'years'),100,5000],
 [M.patient(50.001,17,'years'),100,null],[M.patient(50,18,'years'),75,null],
 [M.patient(25,9,'years'),'74,999',null],[M.patient(25,9,'years'),'75,5',1887.5],
 [M.patient(25,9,'years'),'100.001',null],[M.patient(25,9,'years'),'80 units',null],
 [null,75,null]
]){
 assert.equal(M.ufhBolus(p,order,true),expected);
 assert.equal(M.ufhBolus(p,order,false),null);
}
console.log('PASS prescribed UFH bolus boundaries, no neonates, no extrapolation or automatic capping');
