'use strict';
const assert=require('node:assert/strict');
require(require('node:path').resolve(process.argv[2]||'web/dist/clinical.js'));
const api=globalThis.orthoClinical;
const field=api.catalog.flatMap(g=>g.items).find(t=>t.id==='flap').fields[1];
assert.equal(field.units.base,'mm');
assert.equal(field.units.alternate,'cm');
let checks=0;
for(const lang of ['uk','en'])for(const id of ['tt','tf']){
 const run=(value,gate='y')=>api.calculate('flap',[id,String(value),gate],lang);
 for(let d=30;d<=500;d++){
  const fromCm=field.units.toBase((d/10).toFixed(1).replace('.',lang==='uk'?',':'.'));
  assert.equal(fromCm,String(d));
  const r=run(fromCm);
  assert.ok(r.complete&&r.result&&r.meaning&&r.safety);
  assert.deepEqual(r.dimensions.map(item=>item.length/2),id==='tt'?[d,d/2,d+10]:[d,d/2+10,d/2+10]);
  assert.equal(r.dimensions[1].value.includes('≈'),id==='tt');
  assert.equal(r.category,id);
  checks++;
 }
 for(const value of [29,501,16,0,-1,'NaN','∞','1e2','12.3','',field.units.toBase('12,31')]){
  const invalid=run(value);assert.ok(!invalid.complete&&!invalid.dimensions&&!invalid.result);
 }
 for(const answer of ['u','n']){
  const r=run(120,answer);assert.ok(!r.complete&&!r.result&&!r.dimensions&&r.reason);
 }
}
console.log('PASS',checks,'bilingual measurement cases, integer mm, decimal cm, blocked assumptions');
