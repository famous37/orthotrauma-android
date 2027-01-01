'use strict';
const assert=require('node:assert/strict');
for(const key of ['catalog','math'])require('../app/src/main/assets/meds/'+key+'.js');
const get=id=>medCatalog.drugs.find(d=>d.id===id);
const one=id=>get(id).doses[0];
const group=medCatalog.drugs.filter(d=>['diabetes','ward'].includes(d.group));
assert.equal(group.length,15);
assert.equal(group.flatMap(d=>d.doses).length,17);
for(const d of group){
 assert.ok(d.review?.topic.uk&&d.review.topic.en);
 for(const q of d.doses)assert.equal(RxMath.fits(q,RxMath.patient(65,17,'years')),false);
}
const glucose=get('glucose'),glucagon=get('glucagon'),dasi=get('dasiglucagon');
assert.deepEqual(glucose.doses.map(q=>q.route),['PO','IV']);
assert.match(glucose.doses[0].dose[1],/15–20 g.*10–15 min.*<4\.0.*3 doses/);
assert.match(glucose.doses[1].dose[1],/20 g.*15 min.*200 mL of 10%.*100 mL of 20%.*10 min/);
assert.match(glucose.watch[1],/20 g.*40 g after glucagon/);
assert.deepEqual(glucagon.doses.map(q=>q.route),['IM','IN']);
assert.match(glucagon.doses[0].dose[1],/1 mg IM.*10 min.*IV glucose/);
assert.match(glucagon.doses[1].dose[1],/3 mg.*one nostril.*15 min.*3 mg.*new device/);
assert.equal(dasi.doses[0].route,'SC');
assert.match(dasi.doses[0].dose[1],/0\.6 mg.*15 min.*0\.6 mg.*new device/);
assert.match(one('sodium-chloride').dose[1],/500–1000 mL\/h.*2–4 h.*5–10%/);
assert.match(get('sodium-chloride').organ[1],/250 mL/);
const insulin=one('regular-insulin');
assert.ok(insulin.monitoredInfusion&&!insulin.calc);
for(const [i,s] of insulin.dose.entries()){
 const msg=s.replaceAll(',','.');
 assert.match(msg,/K⁺ <3\.5.*K⁺.*>3\.5.*0\.1 .*13\.9.*5–10%.*0\.05 .*11\.1.*1–2/);
 assert.match(get('regular-insulin').watch[i].replaceAll(',','.'),/<0\.6.*≥7\.3.*≥18/);
}
assert.match(one('bisacodyl').dose[1],/5 mg.*maximum 10 mg.*5 consecutive days/);
assert.match(one('senna').dose[1],/7\.5 mg.*15 mg.*3 days.*7 days/);
assert.match(get('senna').avoid[1],/concurrent laxatives/);
assert.match(get('macrogol').watch[1],/1 h before.*1 h after/);
assert.match(one('naldemedine').dose[1],/200 micrograms.*Stop when the opioid/);
assert.match(get('naldemedine').watch[1],/clarithromycin.*rifampicin.*fluconazole/);
for(const [salt,mg,fe] of [['sulfate',200,65],['fumarate',210,69],['gluconate',300,37]]){
 const d=get('ferrous-'+salt);
 assert.ok(d.doses[0].dose[1].includes(mg+' mg salt, about '+fe+' mg Fe'));
 assert.match(d.watch[1],/<10 g\/L.*2 weeks.*4 weeks/);
}
for(const id of ['ferric-carboxymaltose','iron-sucrose']){
 assert.equal(RxMath.fits(one(id),RxMath.patient(34.999,21,'years')),false);
 assert.equal(RxMath.fits(one(id),RxMath.patient(35,21,'years')),true);
}
assert.match(one('iron-sucrose').dose[1],/15 − Hb in g\/dL.*2\.4.*500.*g\/L to g\/dL.*10.*100 mg over ≥15 min.*200 mg over ≥30 min/);
assert.match(get('ferric-carboxymaltose').watch[1],/phosphate.*hypophosphataemia persists.*osteomalacia/);
// Independently check the first-infusion planner against the two label tables
// at every accepted tenth of a kilogram and both sides of the Hb cut-off.
let totalChecks=0;
for(let tenths=500;tenths<=3000;tenths++){
 for(const hb of [50,99.9,100,129.9])for(const product of ['fc','fd']){
  const r=RxMath.compute('iv-iron',{product,hb,kg:tenths/10,course:'first'});
  const need=[[1500,2000],[1000,1500]][+(hb>=100)][+(tenths>=700)];
  const cap=product==='fc'?1000:tenths*2;
  assert.equal(r.total,need);
  assert.equal(r.initial,Math.min(need,cap));
  assert.equal(r.remaining,need-r.initial);
  assert.equal(r.volume,r.initial/(product==='fc'?50:100));
  totalChecks++;
 }
}
console.log('PASS 11q · 15 drugs, 17 adult regimens,',totalChecks,'first-infusion calculations');
