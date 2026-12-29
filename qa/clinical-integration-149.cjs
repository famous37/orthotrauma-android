// Validate the distributed Kotlin/JS engine alongside the actual medicine
// catalogue. Boundaries here deliberately span multiple screens.
'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
require(path.resolve(process.argv[2]||'web/dist/clinical.js'));
for(const name of ['catalog','math','tools'])require('../app/src/main/assets/meds/'+name+'.js');
const {procedures,lidocaineLeft}=orthoClinical;
const monograph=id=>medCatalog.drugs.find(x=>x.id===id);
const pathway=id=>medCatalog.protocols.find(x=>x.id===id);
const signature=s=>s.replaceAll(',','.').match(/\d+(?:\.\d+)?/g)||[];
const [uk,en]=['uk','en'].map(procedures);
assert.equal(uk.topics.length,10);
let pairs=0;
function check(a,b,where){
 assert.ok(a.trim().length&&b.trim().length,where);
 // The UA hand example repeats the same 5 mL per-nerve volume.
 if(where==='4/3/body'){
  assert.match(a,/5 мл.*Три блоки по 5 мл — вже 150 мг/);
  assert.match(b,/5 mL per selected nerve.*Three such blocks total 150 mg/);
  a=a.replace('Три блоки по 5 мл','Три блоки');
 }
 assert.deepEqual(signature(a),signature(b),where);
 pairs++;
}
uk.topics.forEach((a,i)=>{
 const b=en.topics[i];
 check(a.title,b.title,i+'/title');check(a.area,b.area,i+'/area');
 assert.deepEqual(a.sources,b.sources);
 assert.equal(a.parts.length,b.parts.length);
 a.parts.forEach(([name,body],n)=>{
  check(name,b.parts[n][0],i+'/'+n+'/heading');
  check(body,b.parts[n][1],i+'/'+n+'/body');
 });
 assert.equal(a.plates.length,b.plates.length);
 a.plates.forEach((plate,n)=>{
  assert.equal(plate.id,b.plates[n].id);
  for(const k of ['title','legend','path','child'])check(plate[k],b.plates[n][k],plate.id+'/'+k);
 });
});
assert.equal(uk.tourniquet.length,en.tourniquet.length);
uk.tourniquet.forEach((a,i)=>{
 const b=en.tourniquet[i];assert.equal(a.image,b.image);
 for(const k of ['title','body',...(a.image?['alt']:[])])check(a[k],b[k],'tourniquet/'+i+'/'+k);
});
console.log('PASS',pairs,'paired procedure fields including diagram keys and tourniquet steps');
for(const [index,guide] of [uk,en].entries()){
 const last=guide.topics.at(-1).parts.map(x=>x[1]).join(' ');
 const algorithm=pathway('last').steps.map(x=>x[index]).join(' ');
 for(const where of [last,algorithm]){
  assert.match(where,/<1 (мкг|mcg|microgram)/);
  assert.match(where,/(понад |more than |>)(15) (хв|min)/);
  assert.match(where,/12 (мл\/кг|mL\/kg)/);
 }
 assert.match(algorithm,/5 (хв|min).*2 .*5 (хв|min)/);
 const rabies=pathway('rabies').steps[3][index];
 assert.match(rabies,/5 .*0, 3, 7, 14 .*28.*1 (тиж|week)/);
 const organ=monograph('cefepime').organ[index];
 assert.match(organ,/UCSF.*10 .*<11 .*2\.3.*<11 .*1 .*24/);
 for(const r of monograph('cephalexin').doses.slice(1))
  assert.match(r.for[index],/нормальної функції нирок|normal renal function/);
 assert.match(monograph('enoxaparin').watch[index],/<30 .*≥24 .*30 .*≥48 .*1 .*48–72 .*≥24 .*≥4 /);
}
console.log('PASS LAST, rabies, cefepime, cephalexin and neuraxial safety checkpoints');
// Check every hundredth of a kg supported by the procedural ceiling field.
// Test decimal prior doses with the independent integer-centigram bound.
let cases=0;
for(let wt=1000;wt<=25000;wt++){
 for(const prior of [0,1,350,987,5000,20000,25000]){
  const limit=Math.max(0,Math.min(20000,3*wt)-prior);
  const value=lidocaineLeft(wt/100,prior/100);
  assert.equal(value,Math.floor(limit/100),wt+" / "+prior);
  cases++;
 }
}
assert.equal(lidocaineLeft(25,0),75);
assert.equal(lidocaineLeft(25,20.1),54);
assert.equal(lidocaineLeft(70,0),200);
assert.equal(RxMath.compute('local',{setting:'plain',priorUnit:'mg',kg:70,used:0,pct:1}).limit,300);
assert.equal(RxMath.compute('local',{setting:'plain',priorUnit:'mg',kg:70,used:0,pct:2}),null);
console.log('PASS',cases,'exact ceiling checks and separate infiltration limits');
