'use strict';
// Independent label checks, using synthetic values only. See docs/doac11.md.
const assert=require('node:assert/strict');
for (const file of ['catalog','math']) require('../app/src/main/assets/meds/'+file+'.js');
const M=RxMath;
const drug=id=>medCatalog.drugs.find(d=>d.id===id);
const [r,a,b,e]=['rivaroxaban','apixaban','dabigatran','edoxaban'].map(drug);
assert.deepEqual([r,a,b,e].map(d=>d.doses.length),[5,4,3,1]);
for (const d of [r,a,b,e]) {
 for (const q of d.doses) {
  assert.equal(q.route,'PO');
  assert.match(d.refs[q.ref][1],/^https:\/\/dailymed\.nlm\.nih\.gov\//);
  if(q.age==='adult'){
   assert.ok(!q.calc && !M.fits(q,M.patient(65,17,'years')));
   assert.ok(M.fits(q,M.patient(65,18,'years')));
  } else assert.ok(q.calc && !M.fits(q,M.patient(65,18,'years',null,1)));
 }
}
const decimal=text=>text.replaceAll(',','.');
for (const lang of [0,1]) {
 for(const [d,dose] of [[r,/6–10 .*10 .*35/],[a,/12–24 .*2\.5 .*35/]]){
  assert.match(decimal(d.doses[0].dose[lang]),dose);
  assert.match(decimal(d.doses.at(-1).dose[lang]),new RegExp(dose.source.replace('35','12')));
 }
 for (const [d,i,seq] of [[r,3,/1–21.*15 .*22.*20 .*3 /],[a,1,/1–7.*10 .*8.*5 .*3 /],
                           [b,1,/150 .*≥3 /],[e,0,/60 .*30 .*15–50 .*≤60 .*≥3 /]]) {
  assert.match(d.doses[i].dose[lang],seq);
  assert.ok(d.doses[i].support.some(index=>/NG158/.test(d.refs[index][1])));
 }
 assert.match(r.organ[lang],/<15 .*15–29 .*<50 /);
 assert.match(decimal(r.organ[lang]),/97\.5.*0\.52 \(46\).*0\.46 \(41\).*0\.42 \(37\).*0\.37 \(33\).*0\.34 \(30\).*0\.36 \(32\)/);
 assert.match(a.organ[lang],/<8, 2–8 .*<12, >8 .*<2 .*<22, ≥2 .*<30/);
 assert.match(decimal(a.forms[lang]),/<4 .*SPRINKLE 0\.15 .*<35 .*0\.5 .*≥35 .*2\.5 .*5 /);
 assert.match(b.doses[0].dose[lang],/1–4 .*110 .*220 .*28–35 .*220 .*≥6 /);
 assert.match(b.organ[lang],/CrCl >30 .*<50 .*>50 .* 50 /);
 assert.match(b.watch[lang],/CrCl <30 .*<30 .*≥48 .*≥50 .*≥72 .*30–49 .*120 /);
 assert.match(e.organ[lang],/CrCl <15 .*Hokusai VTE .*CrCl <30 .*15–29 /);
 assert.match(e.watch[lang],/CrCl >95 .*≥72 .*≥24 /);
}
// Integer grams avoid rounding into or across neighbouring labelled intervals.
function dose(d,p){
 const choices=d.doses.filter(q=>q.calc&&M.fits(q,p));
 assert.ok(choices.length<2);
 if(!choices.length)return null;
 const c=choices[0].calc;
 assert.equal(M.dose(c,p,false),null);
 const v=M.dose(c,p,true);
 return [v.amount,v.interval,v.unit];
}
let cases=0;
function boundary(d,low,high,mg,hours,day=1) {
 for(const g of [low,high]){
  const p=M.patient((g/1000).toFixed(3).replace('.',','),17,'years',null,day);
  assert.deepEqual(dose(d,p),[mg,hours,'mg'],[d.id,g,day].join('/'));
  cases++;
 }
}
for(const band of [[2600,2900,.8,8],[3000,3900,.9,8],[4000,4900,1.4,8],[5000,6900,1.6,8],
 [7000,7900,1.8,8],[8000,8900,2.4,8],[9000,9900,2.8,8],[10000,11900,3,8],[12000,29900,5,12],
 [30000,49900,15,24],[50000,150000,20,24]])boundary(r,...band);
for(const [lo,hi,early,late] of [[2600,3999,.3,.15],[4000,5999,1,.5],[6000,8999,2,1],[9000,11999,3,1.5],
 [12000,17999,4,2],[18000,24999,6,3],[25000,34999,8,4],[35000,150000,10,5]]){
 boundary(a,lo,hi,early,12,7);boundary(a,lo,hi,late,12,8);
}
for(const band of [[11000,15999,75],[16000,25999,110],[26000,40999,150],
 [41000,60999,185],[61000,80999,220],[81000,150000,260]])boundary(b,...band,12);
for(const g of [2599,2950,3950,4950,6950,7950,8950,9950,11950,29950,49950,150001])
 assert.equal(dose(r,M.patient(g/1000,17,'years')),null);
assert.equal(dose(r,M.patient(7,5,'months')),null);
assert.deepEqual(dose(r,M.patient(7,6,'months')),[1.8,8,'mg']);
assert.equal(dose(b,M.patient(25,95,'months')),null);
assert.deepEqual(dose(b,M.patient(25,96,'months')),[110,12,'mg']);
for(const day of [null,0,1.5,8])assert.equal(dose(a,M.patient(3,11,'days',null,day)),null);
assert.deepEqual(dose(a,M.patient(3,12,'days',null,8)),[.15,12,'mg']);
console.log('PASS 13 oral anticoagulant regimens, bilingual cautions, 25 weight bands,',cases,'edge results and unsupported inputs');

// These checks guard the UI before the weight table is used.
for(const [id,months,limit,exclusive] of [
 ['rivaroxaban',12,50,false],['rivaroxaban',215,50,false],
 ['apixaban',2,22,false],['apixaban',23,22,false],['apixaban',24,30,false],
 ['dabigatran',96,50,true],['dabigatran',215,50,true]
]){
 const valid=v=>M.paediatricRenal(id,{months},v).ok;
 for(const input of ['',null,undefined,'5e2','-1','>50','50 mg',limit-.001])assert.equal(valid(input),false);
 assert.equal(valid(limit),!exclusive);
 assert.equal(valid(limit+',001'),true);
}
assert.equal(M.paediatricRenal('other',{months:10},100),null);
assert.equal(M.paediatricRenal('apixaban',{months:216},100),null);
for(const [days,limit] of [[5,null],[6,null],[7,8],[13,8],[14,12],[27,12]]){
 const p={days,months:0};
 assert.equal(M.paediatricRenal('apixaban',p,100).ok,!!limit);
 if(limit){
  assert.equal(M.paediatricRenal('apixaban',p,limit-0.001).ok,false);
  assert.equal(M.paediatricRenal('apixaban',p,limit).ok,true);
 }
}
for(const [id,months] of [['apixaban',1],['rivaroxaban',6],['rivaroxaban',11]]){
 for(const v of ['','outside','50'])assert.equal(M.paediatricRenal(id,{months},v).ok,false);
 assert.ok(M.paediatricRenal(id,{months},'verified').ok);
}
console.log('PASS paediatric renal cutoffs, ambiguous day/week boundaries and mandatory review');
