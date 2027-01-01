'use strict';
const assert=require('node:assert/strict');
for(const key of ['catalog','math'])require('../app/src/main/assets/meds/'+key+'.js');
const ids=['fluconazole','micafungin','caspofungin','anidulafungin','liposomal-amb',
 'fidaxomicin','ceftaroline','tedizolid','dalbavancin'];
const get=id=>medCatalog.drugs.find(d=>d.id===id);
const reg=id=>get(id).doses;
assert.equal(ids.flatMap(reg).length,20);
for(const id of ids){
 const d=get(id);
 assert.ok(d.review.topic.en&&d.review.topic.uk);
 for(const q of d.doses)assert.equal(RxMath.fits(q,RxMath.patient(70,17,'years')),false);
}
for(const q of reg('micafungin')){
 for(const kg of [39.999,40,40.001,90])assert.equal(RxMath.fits(q,RxMath.patient(kg,38,'years')),kg>40);
 assert.match(q.dose[1],/100 mg.*60 min.*24 h.*14 days/);
}
for(const q of reg('caspofungin'))assert.match(q.dose[1],/70 mg.*50 mg.*>80 kg.*70 mg.*14 days/);
assert.match(get('caspofungin').organ[1],/7–9.*70 mg.*35 mg/);
assert.match(get('fluconazole').organ[1],/50%.*≤50.*100%.*after each session/i);
for(const q of reg('anidulafungin')){
 assert.match(q.dose[1],/200 mg.*100 mg.*≤1\.1 mg\/min/);
 assert.match(q.dose[1],q.protocols.includes('candida-joint')?/at least 4 weeks/:/6–12 months/);
}
assert.match(get('liposomal-amb').forms[1],/AmBisome.*5% dextrose.*Do not use saline/);
assert.equal(reg('liposomal-amb')[0].specialistSchedule,true);
assert.match(reg('fidaxomicin')[2].dose[1],/twice daily.*1–5.*Omit day 6.*day 7.*day 25.*once daily.*odd days/);
assert.deepEqual(reg('ceftaroline').map(q=>Number.parseInt(q.dose[1])),[600,400,300,200]);
for(const [i,band] of ['>50','>30 and ≤50','≥15 and ≤30','end-stage'].entries())assert.ok(reg('ceftaroline')[i].for[1].includes(band));
assert.match(reg('ceftaroline')[3].dose[1],/after haemodialysis/);
for(const q of reg('tedizolid'))assert.match(q.dose[1],/200 mg.*24 h.*Total 6 days including/);
assert.match(get('tedizolid').avoid[1],/tablets.*BCRP.*rosuvastatin/);
assert.match(get('dalbavancin').organ[1],/<30.*UK Xydalba.*1000 mg.*US DALVANCE.*1125 mg/);
assert.match(reg('dalbavancin')[1].dose[1],/1000 mg.*once or 750 mg.*375 mg.*day 8/);
assert.ok(reg('dalbavancin').every(q=>!q.dose[1].includes('1125')));
console.log('PASS 11n3 · 9 drugs, 20 adult regimens, weight and regimen boundaries');
