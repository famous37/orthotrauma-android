'use strict';
// Offline model checks. No DOM, patient records, or installed app required.
const assert=require('node:assert/strict');
require('../app/src/main/assets/notes/templates.js');
require('../app/src/main/assets/notes/notes.js');
const {model,plain}=OrthoNotes;
const labels={unknown:['Невідомо','Unknown'],unchecked:['Не оцінено','Not assessed'],na:['Не стосується','Not applicable']};
const gap=['Не вказано','Not recorded'];
const raw=' \tІ\u0308жа & <текст>\r\n\rзнак  ±  0,5\tmm \n';
const cleaned='Їжа & <текст>\n\nзнак  ±  0,5\tmm';
const original=JSON.stringify(OrthoTemplates);
const pairs=[['uk',0],['en',1]];
function expectedPlain(report){
 const lines=[report.title];
 for(const group of report.sections){
  lines.push('',group.title);
  for(const field of group.fields)lines.push('',field.label,field.value);
 }
 return lines.join('\n')+'\n';
}
function emptySnapshot(t,lang,k){
 const sections=[],missing=[],stats=[];
 for(const [i,s] of t.sections.entries()){
  const fields=[];
  for(const f of s.fields){
   if(!f.important)continue;
   missing.push({i,j:0,id:f.id,title:s.title[k],label:f.label[k]});
   fields.push({label:f.label[k],value:gap[k]});
  }
  if(fields.length)sections.push({title:s.title[k],fields});
  stats.push({answered:0,total:s.fields.length});
 }
 const total=t.sections.flatMap(s=>s.fields).length;
 return {answered:0,entered:0,total,free:false,missing,stats,report:{title:t.title[k],lang,sections}};
}
function blank(t,d){
 assert.equal(d.dirty(),false);
 for(const [lang,k] of pairs){
  const {revision,...snap}=d.snapshot(lang);
  assert.ok(Number.isSafeInteger(revision)&&revision>=0);
  // Empty required fields are explicit gaps. Optional prompts and hints never
  // reach the report, and no unobserved finding becomes "normal".
  assert.deepEqual(snap,emptySnapshot(t,lang,k));
  assert.equal(plain(snap.report),expectedPlain(snap.report));
 }
}
let fields=0,choices=0,statuses=0,repeats=0;
for(const t of OrthoTemplates){
 const d=model(t);
 blank(t,d);
 for(const [i,s] of t.sections.entries()){
  for(const f of s.fields){
   fields++;
   const values=f.kind==='choice'?f.options:[{id:raw,label:[cleaned,cleaned]}];
   for(const item of values){
    const before=d.snapshot('uk');
    d.change(i,0,f.id,'value',item.id);
    if(f.kind==='choice')choices++;
    assert.ok(d.dirty());
    for(const [lang,k] of pairs){
     const snap=d.snapshot(lang);
     const expected=emptySnapshot(t,lang,k);
     if(f.important)expected.missing=expected.missing.filter(x=>x.id!==f.id);
     assert.deepEqual(snap.missing,expected.missing);
     assert.equal(snap.revision,before.revision+1);
     assert.equal(snap.answered,1);
     assert.equal(snap.entered,1);
     assert.equal(snap.free,f.kind!=='choice');
     assert.equal(snap.stats[i].answered,1);
     const filled=snap.report.sections.flatMap(x=>x.fields).filter(x=>x.value!==gap[k]);
     assert.deepEqual(filled,[{label:f.label[k],value:item.label[k]}]);
     assert.equal(plain(snap.report),expectedPlain(snap.report));
    }
    // An explicit status replaces the old answer, including prior free text.
    for(const [status,pair] of Object.entries(labels)){
     d.change(i,0,f.id,status);
     for(const [lang,k] of pairs){
      const snap=d.snapshot(lang);
      assert.equal(snap.answered,1);
      assert.equal(snap.entered,0);
      assert.equal(snap.free,false);
      assert.ok(!snap.missing.some(m=>m.id===f.id));
      const one=snap.report.sections.flatMap(x=>x.fields).filter(x=>x.value!==gap[k]);
      assert.deepEqual(one,[{label:f.label[k],value:pair[k]}]);
      assert.equal(plain(snap.report),expectedPlain(snap.report));
      statuses++;
     }
    }
    d.change(i,0,f.id,'value','');
    blank(t,d);
   }
   if(f.kind==='choice')assert.throws(()=>d.change(i,0,f.id,'value','not-an-option'),/Value/);
   else{
    d.change(i,0,f.id,'value',' \n\t ');
    const {revision,...snap}=d.snapshot('en');
    assert.deepEqual(snap,emptySnapshot(t,'en',1));
    d.change(i,0,f.id,'value','');
    d.change(i,0,f.id,'value','0');
    assert.equal(d.snapshot('en').entered,1);
    d.change(i,0,f.id,'value','');
   }
  }
  const key=s.fields[0].id;
  const previous=d.snapshot('en');
  assert.throws(()=>d.change(i,1,key,'unknown'),/Field/);
  assert.throws(()=>d.change(i,0,'not-in-template','unknown'),/Field/);
  assert.throws(()=>d.change(i,0,key,'constructor'),/Status/);
  assert.throws(()=>d.change(i,0,key,'value',null),/Value/);
  if(!s.repeatable)assert.throws(()=>d.repeat(i),/Single section/);
  else assert.throws(()=>d.repeat(i,0),/Row/);
  assert.deepEqual(d.snapshot('en'),previous);
  if(!s.repeatable)continue;
  repeats++;
  d.change(i,0,key,'value','ROW-A');
  d.repeat(i);
  d.repeat(i);
  const open=d.snapshot('en');
  assert.equal(open.stats[i].total,3*s.fields.length);
  assert.equal(open.stats[i].answered,1);
  for(const j of [1,2]){
   const missing=open.missing.filter(x=>x.i===i&&x.j===j);
   assert.deepEqual(missing.map(x=>x.id),s.fields.filter(f=>f.important).map(f=>f.id));
   for(const m of missing)assert.equal(m.title,s.title[1]+' · '+(j+1));
  }
  d.change(i,1,key,'value','ROW-B');
  d.change(i,2,key,'value','ROW-C');
  const prior=d.snapshot('en');
  d.repeat(i,1);
  for(const [lang,k] of pairs){
   const now=d.snapshot(lang);
   const rows=now.report.sections.filter(x=>x.title.startsWith(s.title[k]+' · '));
   assert.deepEqual(rows.map(x=>x.title),[s.title[k]+' · 1',s.title[k]+' · 2']);
   assert.deepEqual(rows.map(x=>x.fields[0].value),['ROW-A','ROW-C']);
   assert.ok(!plain(now.report).includes('ROW-B'));
   assert.equal(now.stats[i].answered,2);
  }
  assert.ok(plain(prior.report).includes('ROW-B')); // the captured preview is independent
  blank(t,model(t)); // the UI's new-case reset makes a fresh draft
  d.repeat(i,0);
  assert.equal(d.snapshot('en').report.sections.find(x=>x.title===s.title[1]).fields[0].value,'ROW-C');
  d.change(i,0,key,'value','');
  blank(t,d);
 }
 // Verify complete documents in clinical order in both languages.
 for(const [i,s] of t.sections.entries())for(const f of s.fields){
  d.change(i,0,f.id,'value',f.kind==='choice'?f.options[0].id:'entry-'+f.id);
 }
 for(const [lang,k] of pairs){
  const snap=d.snapshot(lang);
  assert.deepEqual(snap.missing,[]);
  assert.equal(snap.answered,snap.total);
  assert.equal(snap.entered,snap.total);
  const sections=t.sections.map(s=>({title:s.title[k],fields:s.fields.map(f=>({
   label:f.label[k],value:f.kind==='choice'?f.options[0].label[k]:'entry-'+f.id
  }))}));
  assert.deepEqual(snap.report,{lang,title:t.title[k],sections});
  assert.equal(plain(snap.report),expectedPlain(snap.report));
 }
 blank(t,model(t));
}
assert.equal(JSON.stringify(OrthoTemplates),original);
console.log('PASS',OrthoTemplates.length,'bilingual models,',fields,'fields,',choices,'choice values,',statuses,
 'status checks,',repeats,'repeatable sections, gaps, NFC, plain text, invalid inputs and isolation');
