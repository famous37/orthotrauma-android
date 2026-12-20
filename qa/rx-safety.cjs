'use strict';
// Bilingual units and high-risk instructions shared by Android WebView and the browser.
const assert=require('node:assert/strict');
require('../app/src/main/assets/meds/catalog.js');
require('../app/src/main/assets/meds/math.js');
const {drugs,protocols}=medCatalog;
const drug=id=>drugs.find(d=>d.id===id);
const path=id=>protocols.find(d=>d.id===id);
function quantities(s){
 const tokens=s.toLowerCase().replaceAll(',','.').replaceAll('µg','mcg')
  .replaceAll(/(мкг|мікрограмів|micrograms?)/gu,'mcg')
  .replaceAll('мг','mg').replaceAll('ммоль','mmol').replaceAll('нмоль','nmol')
  .replaceAll('кг','kg').replaceAll(/мл(?!н)/gu,'ml').replaceAll(/г(?=[ /.,]|$)/gu,'g')
  .replaceAll(/(?: млн | million )/gu,' million ').replaceAll('factor ix ','').replaceAll('usp ','')
  .replaceAll(/ мо(?![а-яіїєґ])/gu,' iu').replaceAll(/ (?:одиниць|одиниця|одиниці|од)(?![а-яіїєґ])/gu,' units').replaceAll(/ unit\b/g,' units');
 return Array.from(tokens.matchAll(/(\d+(?:\.\d+)?)\s*((?:million )?(?:mcg|mg|g|ml|mmol|nmol|kg|iu|units|%))(?![a-z])/gu),m=>m[1]+m[2]);
}
assert.deepEqual(quantities('0,5 мг, 10 мкг, 2 мл, 10 одиниць, 4 млн МО, 3%'),['0.5mg','10mcg','2ml','10units','4million iu','3%']);
assert.deepEqual(quantities('0.5 mg, 10 µg, 2 mL, 10 units, 4 million IU, 3%'),['0.5mg','10mcg','2ml','10units','4million iu','3%']);
assert.notDeepEqual(quantities('15 мг/кг'),quantities('15 mcg/kg'));
let pairs=0;
function inspect(pair,label){
 assert.deepEqual(quantities(pair[0]),quantities(pair[1]),label);
 assert.doesNotMatch(pair[1],/[а-яіїєґ]/iu,label);
 pairs++;
}
for(const d of drugs){
 for(const key of ['name','use','avoid','forms','organ','watch'])inspect(d[key],d.id+'/'+key);
 for(const [i,q] of d.doses.entries()){
  const key=d.id+'/'+(i+1);
  inspect(q.for,key+'/for');inspect(q.dose,key+'/dose');
  if(q.calc?.component)inspect(q.calc.component,key+'/component');
 }
 for(const [k,v] of Object.entries(d.context||{}))
  for(const [field,pair] of Object.entries(v))inspect(pair,d.id+'/'+k+'/'+field);
}
for(const p of protocols){
 for(const [i,pair] of [p.title,p.scope,p.alert,...p.steps].entries())inspect(pair,p.id+'/'+i);
}
for(const i of [0,1]){
 const txt=id=>path(id).steps.map(s=>s[i]).join(' ').replaceAll(',','.');
 for(const k of ['tha-vte','tka-vte']){
  assert.match(txt(k),/≥6 .*≥48 .*≥24 /);
  assert.match(txt(k),/МРТ|MRI/);
 }
 assert.match(txt('fragility-vte'),/36 .*42 .*30–50 .*≥58 /);
 assert.match(drug('dalteparin').doses[0].dose[i],/≥12 .*≥24 .*≥12 .*2500 .*≥15 .*5000 .*≥4 /);
 assert.match(drug('enoxaparin').doses[0].dose[i],/≥12 .*≥4 /);
 for(const k of ['fri','pji','dair-acute'])assert.match(txt(k),/апіксабан.*ривароксабан|apixaban.*rivaroxaban/);
 for(const k of ['apixaban','rivaroxaban']){
  const d=drug(k);
  for(const row of [d,d.context['vte-treatment']])assert.match(row.avoid[i],/рифампіцин|rifampicin/);
  assert.match(d.watch[i],k==='apixaban'?/≥36 .*≥72 .*≥6 .*≥24 .*≥48 /:/≥24 .*30 .*<30 .*≥72 .*≥6 .*≥24 .*≥24 /);
 }
 for(const k of ['ceftriaxone','calcium-gluconate']){
  const d=drug(k);assert.match(d.avoid[i]+' '+d.watch[i],/≤28 .*>28 /);
 }
 assert.match(drug('tranexamic-acid').forms[i],/1000 .*?\/10 .*?100 .*?1000 .*?\/100 .*?10 /);
 assert.match(txt('reversal'),/KCENTRA.*(ГІТ|HIT)/);
 assert.match(txt('hit'),/варфарині.*вітамін K в\/в|warfarin therapy.*IV vitamin K/);
 assert.match(txt('dka'),/500–1000 .*250 .*<3\.5 .*>3\.5 .*10 (?:ммоль|mmol).*<0\.6 .*≥7\.3 .*≥18 /);
 assert.match(txt('dmperi'),/<5\.6 .*<4\.0 /);
}
for(const k of ['dka','dmperi','hypo']){
 const p=path(k);assert.equal(p.minMonths,216);
 for(const name of p.drugs)for(const q of drug(name).doses.filter(row=>row.protocols?.includes(k))){
  assert.equal(RxMath.fits(q,RxMath.patient(55,17,'years'),p),false);
 }
}
console.log('PASS',pairs,'UA/EN pairs checked for quantity-unit consistency, neuraxial timing, interactions, route safety and adult glycaemic pathways');
