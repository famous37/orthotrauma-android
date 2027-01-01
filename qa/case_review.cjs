'use strict';
// Run from the repository root with node qa/case_review.cjs
const assert=require('node:assert/strict');
require('../app/src/main/assets/meds/catalog.js');
require('../app/src/main/assets/meds/review.js');
const {rules,scope,check}=RxReview;
const ids=medCatalog.drugs.map(d=>d.id);
const sources=new Set();
function bilingual(text){
 assert.equal(text.length,2);
 assert.match(text[0],/[А-ЩЬЮЯІЇЄҐа-щьюяіїєґ]/);
 assert.match(text[1],/[a-z]/i);
 assert.doesNotMatch(text[1],/\p{Script=Cyrillic}/u);
 assert.deepEqual(text[0].match(/[≤≥<>]?\d+/g),text[1].match(/[≤≥<>]?\d+/g));
}
function verify({kind,code,ids:involved,text,refs}){
 assert.ok(['allergy','duplicate','interaction','overlap'].includes(kind));
 assert.match(code,/^[a-z-]+$/);
 if(involved){
  assert.ok(involved.length&&involved.every(id=>ids.includes(id)));
  assert.equal(involved.length,new Set(involved).size);
 }
 bilingual(text);
 assert.ok(refs.length);
 for(const [title,url] of refs){
  assert.ok(title.length);
  const src=new URL(url);
  assert.equal(src.protocol,'https:');
  assert.ok(['dailymed.nlm.nih.gov','www.dailymed.nlm.nih.gov','www.medicines.org.uk','www.nice.org.uk',
   'www.fda.gov','cima.aemps.es','pubmed.ncbi.nlm.nih.gov','sps.nhs.uk'].includes(src.hostname),url);
  sources.add(url);
 }
}
bilingual(scope);
assert.equal(new Set(rules.map(r=>r.code)).size,31);
for(const rule of rules){
 verify(rule);
 for(const group of [rule.left,rule.right]){
  assert.ok(group.length&&group.every(id=>ids.includes(id)));
  assert.equal(new Set(group).size,group.length);
 }
}
for(const bad of [undefined,null,{},'aspirin',[undefined],[null],new Array(1),['unknown'],['__proto__'],['ACETAMINOPHEN'],['aspirin '],['aspirin','']]){
 assert.throws(()=>check(bad,[]),TypeError);
 assert.throws(()=>check([],bad),TypeError);
}
assert.deepEqual(check([],[]),[]);
assert.deepEqual(check([],ids),[]);
for(const id of ids){
 assert.deepEqual(check([id],[]),[]);
 const alerts=check(Object.freeze([id,id,id]),Object.freeze([id,id]));
 alerts.forEach(verify);
 assert.deepEqual(alerts.map(w=>w.kind),['allergy','duplicate']);
 assert.equal(alerts[0].allergyId,id);
 assert.equal(alerts[1].count,3);
 assert.deepEqual(alerts[1].ids,[id]);
 for(const other of ids){
  if(other===id)continue;
  const hits=check([id],[other]);
  const shared=['amoxicillin|amoxicillin-clavulanate','heparin|pcc'].includes([id,other].sort().join('|'))||
   (other==='heparin'&&['enoxaparin','dalteparin'].includes(id));
  assert.equal(hits.length,Number(shared),id+' allergy '+other);
  if(shared){
   verify(hits[0]);
   assert.equal(hits[0].allergyId,other);
   assert.equal(hits[0].kind,'allergy');
   assert.deepEqual(hits[0].ids,[id]);
  }
 }
}
assert.match(check(['amoxicillin'],['amoxicillin-clavulanate'])[0].text[1],/responsible component/);
assert.deepEqual(check(['cefazolin'],['amoxicillin']),[]);
assert.deepEqual(check(['calcium-carbonate','ceftriaxone'],[]),[]);
assert.deepEqual(check(['paracetamol','ibuprofen'],[]),[]);
// Independent regression fixtures. Keep route-specific and temporal caveats in both languages.
const examples=[
 ['levofloxacin','prednisolone','quinolone-steroid',/tendon/],
 ['colchicine','erythromycin','colchicine-erythromycin',/toxicity/],
 ['gentamicin','vancomycin','gentamicin-vancomycin',/systemic/],
 ['vancomycin','piperacillin-tazobactam','vancomycin-piperacillin',/IV vancomycin/],
 ['duloxetine','ciprofloxacin','duloxetine-ciprofloxacin',/CYP1A2/],
 ['pregabalin','gabapentin','gabapentinoids',/switch/],
 ['tramadol','baclofen','opioid-baclofen',/CNS depression/],
 ['ibuprofen','aspirin','ibuprofen-aspirin',/antiplatelet/],
 ['morphine','linezolid','morphine-linezolid',/14 days/],
 ['fentanyl','buprenorphine','multiple-opioids',/respiratory depression/],
 ['metamizole','aspirin','metamizole-aspirin',/antiplatelet/],
 ['warfarin','paracetamol','paracetamol-warfarin',/INR/],
 ['amoxicillin','amoxicillin-clavulanate','amoxicillin-component',/total exposure/],
 ['ceftriaxone','calcium-gluconate','ceftriaxone-calcium',/≤28/],
 ['ketorolac','aspirin','ketorolac-nsaid',/contraindicates/],
 ['colchicine','clarithromycin','colchicine-clarithromycin',/fatal/],
 ['tramadol','linezolid','tramadol-linezolid',/14 days/],
 ['duloxetine','linezolid','duloxetine-linezolid',/Do not start/],
 ['rifampicin','rivaroxaban','rifampicin-doac',/thrombosis/],
 ['desmopressin','hydrocortisone','desmopressin-steroid',/systemic or inhaled/],
 ['omeprazole','clopidogrel','clopidogrel-omeprazole',/antiplatelet/],
 ['ropivacaine','lidocaine','local-anaesthetics',/additive/],
 ['naproxen','diclofenac','multiple-nsaids',/systemic/],
 ['apixaban','enoxaparin','multiple-anticoagulants',/switch/],
 ['enoxaparin','ketorolac','anticoagulant-bleeding',/bleeding/],
 ['warfarin','rifampicin','warfarin-rifampicin',/reduce/],
 ['warfarin','trimethoprim-sulfamethoxazole','warfarin-inhibitor',/INR/],
 ['midazolam','fentanyl','opioid-midazolam',/respiratory depression/],
 ['morphine','pregabalin','opioid-gabapentinoid',/Respiratory depression/],
 ['tramadol','duloxetine','tramadol-antidepressant',/serotonin/],
 ['linezolid','amitriptyline','linezolid-serotonergic',/serotonin/]
];
assert.deepEqual(new Set(examples.map(x=>x[2])),new Set(rules.map(r=>r.code)));
for(const [a,b,code,pattern] of examples){
 const [hit]=check([a,b],[]);
 assert.equal(hit.code,code);
 assert.match(hit.text[1],pattern);
}
let pairs=0,matched=0;
for(let i=0;i<ids.length;i++)for(let j=0;j<i;j++){
 const a=ids[i],b=ids[j];
 const expected=rules.filter(r=>
  (r.left.includes(a)&&r.right.includes(b))||(r.right.includes(a)&&r.left.includes(b)));
 const actual=check([a,b],[]);
 assert.deepEqual(actual,check([b,a],[]));
 assert.deepEqual(actual.map(x=>x.code),expected.map(x=>x.code));
 for(const hit of actual){
  verify(hit);
  assert.deepEqual(new Set(hit.ids),new Set([a,b]));
 }
 pairs++;
 if(actual.length)matched++;
}
assert.equal(matched,300);
const triple=check(['naproxen','ibuprofen','diclofenac'],[]);
assert.equal(triple.length,1);
assert.equal(triple[0].ids.length,3);
assert.deepEqual(check(['aspirin','ketorolac','ketorolac'],['aspirin']).map(w=>w.kind),
 ['allergy','duplicate','interaction']);
const complex=check(ids,[]);
assert.equal(complex.length,rules.length);
assert.equal(new Set(complex.flatMap(w=>w.ids)).size,65);
complex.forEach(verify);
assert.throws(()=>rules[0].left.pop(),TypeError);
assert.throws(()=>complex[0].text[1]='changed',TypeError);
assert.deepEqual(check([],[]),[]);
console.log('PASS',ids.length,'catalogue entries,',pairs,'unique pairs,',matched,'flagged pairs,',
 rules.length,'rules,',sources.size,'source links, bilingual allergy and duplicate checks');
