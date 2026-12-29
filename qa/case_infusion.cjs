'use strict';
const assert=require('node:assert/strict');
require('../app/src/main/assets/meds/math.js');
const calculate=data=>RxMath.compute('infusion',{
 doseUnit:'mcgMin',stockUnit:'mg',kg:60,rate:'0,05',stock:4,final:50,...data
});
assert.deepEqual(calculate({}),{speed:2.25,concentration:80,maxRate:null,checked:false});
for(const key of ['doseUnit','rate','kg','stockUnit','stock','final']){
 assert.equal(calculate({[key]:''}),null,key);
}
for(const invalid of [{doseUnit:'mgMin'},{stockUnit:'units'},{rate:'-1'},{stock:0},{final:'10 mL'},
 {kg:'80,0001'},{pump:0},{maxRate:0},{pump:'2.2500001'},{stockUnit:'__proto__'},{doseUnit:'toString'}]){
 assert.equal(calculate(invalid),null,JSON.stringify(invalid));
}
assert.deepEqual(calculate({maxRate:'0.049999'}),{excess:true,limit:'rate'});
assert.deepEqual(calculate({pump:'2.250001'}),{excess:true,limit:'pump',higher:true});
assert.deepEqual(calculate({pump:'2.249999'}),{excess:true,limit:'pump',higher:false});
assert.equal(calculate({kg:'0.2',rate:'0.000001',final:.001,stock:1e6}).limit,'range');
assert.equal(calculate({kg:400,rate:1e6,final:10000,stock:.000001}).limit,'range');
// A repeating decimal may look identical at six places, but is not an exact match.
assert.equal(calculate({doseUnit:'mcgHour',kg:1,rate:1,stockUnit:'mcg',stock:3,final:1,pump:'0.333333'}).limit,'pump');
let count=0;
// Compare all six unit combinations with a reference computed in micrograms/hour.
for(const kg of [1,3.5,12,21,60,95,145,200]){
 for(let n=1;n<=40;n++){
  for(const volume of [5,10,25,50,100,250]){
   for(const [doseUnit,rate] of [['mcgMin',n/100],['mcgHour',n*6/10],['mgHour',n*6/10000]]){
    for(const [stockUnit,stock] of [['mg',10],['mcg',10000]]){
     const values={kg,doseUnit,rate,stockUnit,stock,final:volume,maxRate:rate};
     const expected=kg*n*6*volume/100000;
     const a=calculate(values);
     assert.ok(Math.abs(a.speed-expected)<1e-10,JSON.stringify(values));
     assert.equal(a.concentration,10000/volume);
     assert.equal(a.maxRate,rate);
     const b=calculate({...values,pump:expected});
     assert.equal(b.checked,true);
     assert.equal(b.speed,expected);
     assert.equal(calculate({...values,pump:(expected+.000001).toFixed(6)}).higher,true);
     count++;
    }
   }
  }
 }
}
console.log('PASS',count,'infusion conversions, ceiling, exact pump comparison and fractional inputs');
// Exercise case exclusions separately from the underlying calculators.
require('../app/src/main/assets/meds/catalog.js');
require('../app/src/main/assets/meds/review.js');
require('../app/src/main/assets/meds/case.js');
const view=active=>RxCaseView({active,M:RxMath,t:(u,e)=>e,L:pair=>pair[1]});
const patient={age:'61',kg:'70',scale:'years',allergies:{ids:[]},medicines:{ids:[]},
 renal:{status:'estimated',sex:'f',clearance:42}};
const renal={age:61,kg:70,sex:'f'},lab={clearance:42};
assert.equal(view(patient).guard('renal',renal,lab),'');
for(const r of [{status:'unknown'},{status:'unstable'},{status:'dialysis'},
 {...patient.renal,clearance:42.01},{...patient.renal,sex:'m'}]){
 assert.ok(view({...patient,renal:r}).guard('renal',renal,lab));
}
assert.ok(view({...patient,renal:{status:'dialysis'}}).guard('iv-iron',{kg:70,product:'fc'},{}));
for(const [key,id] of [['iv-iron','ferric-carboxymaltose'],['renal','enoxaparin'],['local','lidocaine']]){
 const data={...renal,product:'fc'};
 assert.equal(view(patient).guard(key,data,lab),'');
 assert.ok(view(patient).guard(key,{...data,kg:75},lab));
 assert.ok(view({...patient,allergies:{ids:[id]}}).guard(key,data,lab));
 assert.ok(view({...patient,medicines:{ids:[id,id]}}).guard(key,data,lab));
 assert.ok(view({...patient,age:'17'}).guard(key,data,lab));
}
for(const id of ['mepivacaine','bupivacaine','ropivacaine']){
 const v=view({...patient,medicines:{ids:[id]}});
 assert.ok(v.guard('local',{kg:70},{}));
 assert.equal(v.guard('local',{kg:70},{excess:true}),''); // preserve direct LAST escalation
}
assert.ok(view(patient).guard('daily',{},{}));
assert.equal(view({...patient,age:'17'}).guard('daily',{},{}),'');
console.log('PASS active case cross-checks, exclusions, allergy and prior exposure escalation');
