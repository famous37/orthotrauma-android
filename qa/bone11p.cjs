'use strict';
const assert=require('node:assert/strict');
for(const f of ['catalog','math'])require('../app/src/main/assets/meds/'+f+'.js');
const cards=medCatalog.drugs.filter(d=>['bone','prevention'].includes(d.group));
const card=id=>cards.find(d=>d.id===id);
const reg=(id,n=0)=>card(id).doses[n];
const {patient,fits,dose}=RxMath;
const match=(id,p)=>card(id).doses.flatMap((q,i)=>fits(q,p)?[i]:[]);
const numbers=s=>s.replaceAll(',','.').match(/[<>≤≥]?\d+(?:\.\d+)?/g);
for(const [group,n,total] of [['bone',20,38],['prevention',5,9]]){
 const xs=cards.filter(d=>d.group===group);
 assert.equal(xs.length,n);
 assert.equal(xs.reduce((s,d)=>s+d.doses.length,0),total);
}
for(const d of cards){
 assert.ok(d.review?.topic.uk&&d.review.topic.en,d.id);
 for(const q of d.doses){
  for(const ref of [q.ref,...(q.support||[])])assert.ok(d.refs[ref]?.[1].startsWith('https://'),d.id);
  assert.deepEqual(numbers(q.dose[0]),numbers(q.dose[1]),d.id);
 }
}
// NOGG §7. A fracture while still on treatment also triggers reassessment.
for(const [id,years,duration] of [['alendronate',5,10],['risedronate',5,10],['zoledronic-acid',3,6]]){
 for(const text of reg(id).dose){
  for(const n of ['≥50','≥'+duration,'≥70','≥7.5'])assert.ok(text.replaceAll(',','.').includes(n),id);
  assert.ok(numbers(text).filter(x=>x===String(years)).length>=2,id);
 }
 assert.match(reg(id).dose[1],/fragility fracture/);
}
assert.match(reg('zoledronic-acid',1).dose[1],/CTX.*3 and 6 months.*CrCl <35/);
assert.match(card('denosumab').organ[1],/<30 .*weekly.*monthly/);
assert.match(reg('ibandronate').dose[1],/≤7 days.*wait.*two tablets/);
assert.match(reg('ibandronate',1).dose[1],/3 mg IV over 15–30 seconds.*3 months/);
assert.match(reg('raloxifene').dose[1],/3 days.*full mobility/);
assert.match(reg('abaloparatide').dose[1],/80 micrograms.*18 months.*12 h/);
assert.match(card('romosozumab').avoid[1],/any previous.*preceding year/);
assert.match(reg('teriparatide').dose[1],/20 micrograms.*24 months/);
assert.equal(dose(reg('calcitonin').calc,patient(70,42,'years'),true).amount,280);
assert.deepEqual(match('cholecalciferol',patient(9,11,'months')),[1,2]);
assert.deepEqual(match('cholecalciferol',patient(9,12,'months')),[3,4]);
assert.deepEqual(match('cholecalciferol',patient(57,18,'years')),[0]);
assert.deepEqual(match('calcium-carbonate',patient(57,18,'years')),[]);
assert.deepEqual(match('calcium-carbonate',patient(57,19,'years')),[0]);
assert.match(reg('calcium-carbonate',1).dose[1],/500 mg elemental calcium.*3 months/);
// Major surgery. Initial dose and postoperative dose have different ceilings.
const hc='hydrocortisone';
assert.deepEqual(match(hc,patient(3,27,'days')),[3]);
assert.equal(reg(hc,3).calc,undefined);
assert.deepEqual(match(hc,patient(3,1,'months')),[1,2]);
for(const [kg,atInduction,postOp] of [[15,30,15],[50,100,50],[74,100,50]]){
 const p=patient(kg,kg===15?4:15,'years');
 assert.equal(dose(reg(hc,1).calc,p,true).amount,atInduction);
 assert.equal(dose(reg(hc,2).calc,p,true).amount,postOp);
}
assert.deepEqual(match(hc,patient(63,18,'years')),[0]);
assert.deepEqual(match('dexamethasone',patient(12,35,'months')),[]);
assert.equal(dose(reg('dexamethasone',1).calc,patient(30,9,'years'),true).amount,4);
for(const id of ['methylprednisolone','triamcinolone'])assert.equal(reg(id).route,'IA');
assert.match(reg('prednisolone').dose[1],/30–35 mg.*5 days/);
assert.match(reg('colchicine').dose[1],/1\.2 mg.*0\.6 mg.*1 hour.*1\.8 mg/);
assert.match(reg('allopurinol').dose[1],/≤6 mg\/dL.*<6 mg\/dL/);
assert.match(reg('allopurinol',1).dose[1],/every other day.*twice weekly.*once weekly/);
assert.match(reg('febuxostat',1).dose[1],/^40 mg.*Do not escalate/);
// At one completed month the filter cannot resolve the six-week threshold.
for(const [months,expected] of [[1,[]],[2,[0]],[83,[0]],[84,[1]]]){
 const p=patient(months<3?4:24,months,'months');
 assert.deepEqual(match('tetanus-vaccine',p),expected);
 assert.deepEqual(match('tetanus-immunoglobulin',p),[0]);
}
assert.equal(reg('tetanus-immunoglobulin').calc,undefined);
assert.match(reg('tetanus-immunoglobulin').dose[1],/^250 IU/);
const hrig='rabies-immunoglobulin';
assert.equal(reg(hrig).route,'Local/IM');
assert.match(reg(hrig).dose[1],/no identifiable wound.*entire dose intramuscularly/);
assert.equal(reg(hrig,1).route,'Local');
assert.match(reg(hrig,1).dose[1],/day 7/);
for(const p of [patient(3.2,12,'days'),patient(24,7,'years'),patient(82,34,'years')]){
 for(const i of [0,1]){
  const c=reg(hrig,i).calc;
  assert.equal(Boolean(c.ceiling),i===1);
  assert.equal(dose(c,p,false),null);
  assert.equal(dose(c,p,true).amount,20*p.kg);
 }
}
assert.deepEqual(card('rabies-vaccine').doses.map(q=>q.route),['IM','IM','ID']);
assert.match(reg('rabies-vaccine',2).dose[1],/0, 3 and 7.*0\.1 mL.*two sites/);
assert.equal(reg('chlorhexidine-wash').route,'Topical');
assert.match(card('chlorhexidine-wash').forms[1],/4%/);
console.log('PASS 11p · 25 cards, 47 regimens, age filters, dose limits, routes and follow-up');
