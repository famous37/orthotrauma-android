'use strict';
// Run from the repository root with node qa/note_templates.cjs.
const assert=require('node:assert/strict');
require('../app/src/main/assets/notes/templates.js');
const forms=globalThis.OrthoTemplates;
assert.deepEqual(forms.map(t=>t.id),['exam','imaging','reduction','operation','orders','discharge','advice','referral']);
const schemaId=/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
function unique(items){
 assert.ok(items.length);
 const ids=items.map(x=>x.id);
 for(const id of ids)assert.match(id,schemaId);
 assert.equal(new Set(ids).size,ids.length);
}
function pair(value){
 assert.equal(value.length,2);
 assert.match(value[0],/[а-яА-ЯіІїЇєЄґҐ]/u);
 assert.match(value[1],/[a-zA-Z]/);
 assert.doesNotMatch(value[1],/\p{Script=Cyrillic}/u);
 for(const s of value){
  assert.equal(s.trim(),s);
  assert.doesNotMatch(s,/[\r\n<>]/);
 }
 assert.deepEqual(value[0].match(/\d+/g),value[1].match(/\d+/g));
}
const labels=new Set(),urls=new Set();
const form=id=>forms.find(t=>t.id===id);
const fields=t=>t.sections.flatMap(s=>s.fields);
function section(id,group){return form(id).sections.find(s=>s.id===group)}
let total=0,repeatable=0;
for(const t of forms){
 pair(t.title);pair(t.subtitle);
 for(const title of t.title){assert.ok(!labels.has(title));labels.add(title)}
 unique(t.sections);unique(fields(t));
 assert.ok(t.refs.length);
 for(const [label,url] of t.refs){
  assert.ok(label.length);
  const parsed=new URL(url);
  assert.equal(parsed.protocol,'https:');
  assert.ok(['www.nice.org.uk','www.boa.ac.uk','www.rcseng.ac.uk','gravitas.acr.org','theprsb.org'].includes(parsed.hostname));
  urls.add(url);
 }
 for(const s of t.sections){
  pair(s.title);
  if(s.repeatable){assert.equal(s.repeatable,true);repeatable++}
  unique(s.fields);
  for(const f of s.fields){
   total++;
   pair(f.label);if(f.hint)pair(f.hint);
   if(f.important!=null)assert.equal(f.important,true);
   // Only metadata. A template must never silently assert findings or select a medicine.
   for(const k of Object.keys(f))assert.ok(['id','label','hint','kind','important','options'].includes(k),k);
   assert.doesNotMatch(f.id,/patient-name|patient-id|birth-date|address|passport|national-id|mrn/);
   assert.ok(['text','area','choice'].includes(f.kind));
   if(f.kind==='choice'){
    assert.ok(f.options.length>1);
    unique(f.options);
    for(const opt of f.options){
     assert.deepEqual(Object.keys(opt).sort(),['id','label']);
     pair(opt.label);
     assert.ok(!['unknown','unchecked','na'].includes(opt.id));
    }
   }else assert.equal(f.options,undefined);
  }
 }
 for(const id of t.id==='orders'?[]:['site','side'])assert.ok(fields(t).find(f=>f.id===id)?.important);
 assert.ok(fields(t).some(f=>['when','discharged'].includes(f.id)&&f.important));
}
assert.deepEqual(form('imaging').sections.map(s=>s.title[1]),['Technique','Findings','Impression']);
assert.equal(section('exam','nv').repeatable,true);
for(const phase of ['before','after']){
 const checks=section('reduction',phase).fields;
 assert.deepEqual(checks.map(f=>f.id),['time','flow','sensory','motor'].map(k=>phase+'-'+k));
 assert.ok(checks.every(f=>f.important));
}
assert.ok(section('operation','implant').repeatable);
assert.ok(section('operation','implant').fields.some(f=>f.id==='implant-code'));
assert.ok(section('orders','medicine').repeatable);
for(const key of ['agent','dose','route','schedule','duration']){
 assert.ok(section('orders','medicine').fields.find(f=>f.id===key)?.important);
}
for(const id of ['advice','discharge']){
 for(const k of ['safety-net','follow-up'])assert.ok(fields(form(id)).find(f=>f.id===k)?.important);
}
assert.ok(fields(form('referral')).find(f=>f.id==='priority')?.important);
console.log('PASS',forms.length,'bilingual note templates,',forms.reduce((n,t)=>n+t.sections.length,0),
 'sections,',total,'blank fields,',repeatable,'repeatable sections,',urls.size,'source URLs');
