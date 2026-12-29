'use strict';
// Cases use the shared absolute Cockcroft–Gault result only. No prophylaxis
// band, dose, schedule or patient mutation should escape from the tool.
const assert=require('node:assert/strict');
require('../app/src/main/assets/meds/math.js');
const {caseRenal,patient}=RxMath;
const stable=Object.freeze({status:'stable',sex:'m',unit:'mg',cr:1});
const adult=Object.freeze(patient(72,60,'years'));
const invalid=field=>({status:'invalid',field});
for(const p of [null,{}, {...adult,kg:NaN},{...adult,months:217},{...adult,days:0}]){
 assert.deepEqual(caseRenal(p,stable),invalid('patient'));
}
for(const p of [patient(3,0,'days'),patient(5,27,'days'),patient(12,18,'months'),
                patient(72,215,'months'),patient(72,17,'years')]){
 assert.deepEqual(caseRenal(p,stable),{status:'paediatric'});
}
for(const p of [patient(72,121,'years'),patient(24.999,18,'years'),patient(250.001,40,'years')]){
 assert.deepEqual(caseRenal(p,{status:'stable'}),{status:'outside'});
}
for(const fields of [undefined,null,{}, {status:''}, {...stable,status:undefined}]){
 assert.deepEqual(caseRenal(adult,fields),{status:'unknown'});
}
for(const status of ['unknown','unstable','dialysis','outside']){
 assert.deepEqual(caseRenal(adult,{...stable,status}),{status});
}
for(const [field,bad] of [
 ['status',['normal','yes',true,['stable']]],
 ['sex',['','x',undefined,['m'],'constructor']],
 ['unit',['',null,'mg/L',['mg'],'umol/L']],
 ['cr',[null,undefined,0,-1,NaN,Infinity,'',[],[1],'.9','1,','1.0000001','1 mg','1e0','0.099999',35.000001]]
]){
 for(const value of bad)assert.deepEqual(caseRenal(adult,{...stable,[field]:value}),invalid(field));
}
for(const cr of [8.839999,3000.000001])assert.deepEqual(caseRenal(adult,{...stable,unit:'umol',cr}),invalid('cr'));
assert.deepEqual(caseRenal(adult,stable),{status:'estimated',clearance:80});
assert.deepEqual(caseRenal(adult,{...stable,sex:'f',unit:'umol',cr:'88,4'}),{status:'estimated',clearance:68});
// NHS SPS example, 80 years, 60 kg, 120 µmol/L. Reported CrCl ≈37 mL/min.
assert.equal(Math.round(caseRenal(patient(60,80,'years'),{...stable,unit:'umol',cr:120}).clearance),37);
// Do not let display rounding make an estimate cross a boundary.
const check=cr=>caseRenal(patient(54,21,'years'),{...stable,unit:'umol',cr}).clearance;
for(const [cr,value] of [[262.99,30],[525.98,15]]){
 assert.equal(check(cr),value);
 assert.ok(check((cr+0.000001).toFixed(6))<value);
 assert.ok(check((cr-0.000001).toFixed(6))>value);
}
let checks=0;
for(let age=18;age<=120;age++)for(const kg of [25,50.075,72,87.5,250])for(const sex of ['m','f']){
 const p=patient(kg,age,'years');
 for(const hundredths of [10,75,100,125,250,600,2500]){
  // Reference calculation in grams and hundredths of mg/dL.
  const expected=(140-age)*Math.round(kg*1000)*(sex==='m'?100:85)/(72000*hundredths);
  for(const [unit,cr] of [['mg',hundredths/100],['umol',hundredths*884/1000]]){
   const estimate=caseRenal(p,{status:'stable',sex,unit,cr});
   assert.equal(estimate.status,'estimated');
   assert.ok(Math.abs(estimate.clearance-expected)<1e-9);
   checks++;
  }
 }
}
console.log('PASS',checks,'case CrCl calculations, adult limits, clinical exclusions, invalid data, no prescribing');
const match=RxMath.matchesCaseRenal;
const value=clearance=>({status:'estimated',clearance});
for(const r of [null,{},value(14.999999),value(NaN),value(400.001),{status:'dialysis',clearance:90}])assert.equal(match(r),false);
for(const x of ['30','30.0','30.00','30,000'])assert.equal(match(value(29.999999),x),false);
for(const x of ['30','30.0','30.00','30,000'])assert.equal(match(value(30),x),true);
for(const x of ['38','37.6','37.61','37,613'])assert.equal(match(value(37.61288),x),true);
for(const x of [null,'',' ',0,1,29,36.5,39,400,37.61288])assert.equal(match(value(37.61288),x),false);
assert.equal(match(value(15),15),true);
assert.equal(match(value(400),400),true);
console.log('PASS independent CrCl entry verification and interval guards');
