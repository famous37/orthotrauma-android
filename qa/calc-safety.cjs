// Run with the production Kotlin/JS bundle, e.g. node qa/calc-safety.cjs web/dist/clinical.js
'use strict';
const assert=require('node:assert/strict');
require(require('node:path').resolve(process.argv[2]||'web/dist/clinical.js'));
const api=globalThis.orthoClinical;
const fields=id=>api.catalog.flatMap(g=>g.items).find(c=>c.id===id).fields;
const units=(id,i)=>fields(id)[i].units;
const lr=fields('lrinec');
const values=(entries)=>entries.map((s,i)=>lr[i].units?lr[i].units.toBase(String(s)):String(s));

for(const lang of ['uk','en']){
 const run=(id,...v)=>api.calculate(id,v.map(String),lang);
 const checked=(id,...v)=>{
  const r=run(id,...v);
  assert.equal(r.complete,true,lang+' '+id+' '+v);
  return r;
 };
 const testLabs=(source,expected)=>{
  const a=checked('lrinec',...values(source));
  assert.deepEqual(a.points,expected);
  const n=expected.reduce((x,y)=>x+y,0);
  assert.equal(a.result,'LRINEC = '+n+' / 13');
  assert.ok(a.meaning.endsWith(expected.join(' + ')+' = '+n));
 };
 testLabs(['14,9',14999,136,135,'1,59',180],[0,0,0,0,0,0]);
 testLabs([15,15000,135,135,'1.59',180],[4,1,1,0,0,0]);
 testLabs([15,25000,110,135,'1.59',180],[4,1,1,0,0,0]);
 testLabs([15,25001,109,134,'1,6','180,1'],[4,2,2,2,2,1]);
 for(const malformed of ['15,000','15.000','15 000']){
  assert.equal(run('lrinec',...values([15,malformed,110,135,1,180])).complete,false);
 }
 for(const raw of ['1e2','0x10','+18','12.3.4','1,','Infinity','1m','1d','-0']){
  assert.equal(run('lrinec',...values([raw,15000,110,135,1,180])).complete,false);
  assert.equal(run('renal',60,0,units('renal',2).toBase(raw),72).complete,false);
  assert.equal(run('bmi',60,raw,180).complete,false);
 }
 const partial=run('lrinec','150','','11','135','141','10');
 assert.equal(partial.complete,false);
 assert.deepEqual(partial.points,[4,null,1,0,0,0]);
 const renal=checked('renal',69,0,units('renal',2).toBase('144,976'),'');
 assert.equal(renal.result,'45 mL/min/1.73 m² · G3a');
 assert.match(renal.safety,lang==='uk'?/цистатин/:/cystatin/);
 const blocked=checked('traction',0,70,5);
 assert.equal(blocked.blocked,true);
 assert.ok(blocked.result.startsWith(lang==='uk'?'Не застосовувати':'Do not apply'));
 assert.equal(checked('traction',1,'4,2','0,42').blocked,false);
 assert.equal(checked('traction',1,'4,2','0,419').blocked,true);
 assert.equal(checked('traction',1,11,'1.1').blocked,false);
 assert.equal(checked('traction',1,11,'').blocked,false);
 assert.match(checked('gcs',2,2,4).meaning,lang==='uk'?/дихальних шляхів/:/airway/);
 assert.match(checked('gcs',3,4,5).meaning,lang==='uk'?/КТ голови/:/head CT/);
 assert.match(checked('gcs',3,4,6).meaning,lang==='uk'?/2 год/:/2 hours/);
 assert.doesNotMatch(checked('gcs',4,5,6).meaning,/2 (год|hours)/);
 assert.match(checked('gcs',3,0,4).result,/NT/);
 assert.doesNotMatch(checked('gcs',3,0,4).meaning,/head CT|КТ голови/);
}
console.log('PASS UK/EN laboratory units, LRINEC components, numeric validation, traction limits and GCS pathways.');
