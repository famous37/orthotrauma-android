// Pipe the synthetic exports into qa/NoteInterop.kt from the repository root.
for(const f of ['templates','notes','docx','font','pdf'])require('../app/src/main/assets/notes/'+f+'.js');
for(const template of OrthoTemplates){
 const draft=OrthoNotes.model(template);
 for(const [i,sec] of template.sections.entries())for(const f of sec.fields){
  draft.change(i,0,f.id,'value',f.kind==='choice'?f.options[0].id:'Перевірка №1 · 35° / 2 × 3 cm');
 }
 for(const lang of ['uk','en']){
  const {report}=draft.snapshot(lang);
  for(const [fmt,data] of [['txt',OrthoNotes.plain(report)],['docx',OrthoDocx.create(report)],['pdf',OrthoPdf.create(report)]])
   console.log(fmt+':'+Buffer.from(data).toString('base64'));
 }
}
