'use strict';
// Run on the generated Kotlin/JS engine. No clinical case data are loaded.
const assert=require('node:assert/strict');
require(require('node:path').resolve(process.argv[2]||'web/dist/clinical.js'));
const api=globalThis.orthoClinical;
const tools=api.catalog.flatMap(group=>group.items).filter(item=>item.infection);
assert.deepEqual(tools.map(t=>t.id),['fri-criteria','pji','ebjis']);
let cases=0;
for(const lang of ['uk','en']){
 const verify=(id,answers,category)=>{
  const r=api.calculate(id,answers,lang);
  assert.equal(r.category,category,id+' '+answers.join('/'));
  assert.ok(r.complete&&r.result&&r.meaning&&r.safety);
  assert.doesNotMatch(r.meaning,/NaN|undefined|null/);
  cases++;
  return r;
 };
 for(const t of tools){
  const unknown=t.fields.map(()=>'u');
  const r=api.calculate(t.id,unknown,lang);
  assert.ok(['incomplete','outside','scope'].includes(r.category));
  t.fields.forEach((field,i)=>{
   assert.equal(field.choices.filter(c=>c.value==='u').length,1);
   assert.ok(field.choices.every(c=>c.name[lang]));
   for(const value of ['','?','0','NA']){
    const bad=api.calculate(t.id,unknown.map((v,j)=>j===i?value:v),lang);
    assert.equal(bad.complete,false);
    assert.ok(!bad.result&&!bad.meaning&&!bad.category);
   }
  });
 }
 const fri=Array(12).fill('n');
 for(const code of ['pair','single','sonicate','n','u']){
  for(const hist of ['y','n','u'])for(const late of ['y','n','u']){
   const a=fri.slice();a[2]=code;a[4]=late;a[5]=hist;
   const category=code==='pair'||hist==='y'&&late==='y'?'confirmed':
    ['single','sonicate'].includes(code)?'suggestive':a.includes('u')?'incomplete':'none';
   verify('fri-criteria',a,category);
  }
 }
 const weights=[2,1,3,3,2,1,3,3,2];
 for(let bits=0;bits<512;bits++){
  const flags=weights.map((_,i)=>bits&(1<<i)?'y':'n');
  const points=weights.map((n,i)=>flags[i]==='y'?n:0);
  const pre=points.slice(0,6).reduce((x,y)=>x+y);
  const total=points.reduce((x,y)=>x+y);
  verify('pji',['y','n','n','pre',...flags.slice(0,6),'u','u','u'],pre>=6?'confirmed':pre>=2?'possible':'below');
  verify('pji',['y','n','n','or',...flags],pre<2?'incomplete':total>=6?'confirmed':total>=4?'inconclusive':'below');
 }
 const original=['y','n','n','or','y','n','y','n','n','n','y','n','y'];
 const dry=api.infectionEdit('pji',original,3,'dry');
 assert.deepEqual(dry.slice(6,10),Array(4).fill('u'));
 const report=verify('pji',dry,'confirmed');
 assert.ok(report.meaning.includes('2 + 5 = 7'));
 assert.equal(report.skipped.filter(Boolean).length,4);
 const back=api.infectionEdit('pji',dry,3,'pre');
 assert.deepEqual(back.slice(6),['','','','','u','u','u']);
 assert.equal(api.calculate('pji',back,lang).complete,false);
 const ebjis=['y','n','n','n','d','n','n','n','d','n','d','d','d','y'];
 verify('ebjis',ebjis,'unlikely');
 for(const i of [1,2,3,4,5,6,7,8,9,10,11,12,13]){
  const v=ebjis.slice();v[i]='u';
  verify('ebjis',v,'indeterminate');
 }
 for(let bits=1;bits<512;bits++){
  const v=ebjis.slice();
  [3,4,5,6,7,9,10,11,12].forEach((i,j)=>{if(bits&(1<<j))v[i]=j<3?'y':'s'});
  verify('ebjis',v,(bits&7)&&(bits>>3)?'likely':'indeterminate');
 }
}
console.log('PASS',cases,'bilingual infection cases, criteria, paired tests, missing data and stage switches');
