'use strict';
// Readable GitHub copy of the adult extensions, preserving dose context and precautions.
const fs=require('node:fs'),assert=require('node:assert/strict');
require('../app/src/main/assets/meds/catalog.js');
const ids=['distal-radius','scaphoid','ankle-fracture','crush-k','native-spine','gas-fasciitis',
 'gonococcal-joint','vibrio-wound','pyomyositis','cellulitis-limb','cellulitis-prevention','hip-oa','acute-soft-pain',
 'lyme-joint','dair-acute','dfi-mrsa','clostridial-muscle','candida-joint','candida-bone','spine-fragility','denosumab-exit','paget-bone','hip-reduction','cast-vte',
 'hit','tha-vte','tka-vte','fragility-vte','preop-iron','iv-iron','postop-hb','cdi-first','cdi-recur','cdi-shock','incision','mrsa-skin','occult-hip','elbow-reduction','achilles'];
const {drugs,protocols}=medCatalog;
const chosen=ids.map(id=>protocols.find(p=>p.id===id));
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('[','&#91;').replaceAll(']','&#93;');
const link=([label,url])=>'['+escape(label)+'](<'+url+'>)';
const dest='docs/medications/adult-pathways.md';
const lines=['# OrthoTrauma · 39 протоколів для дорослих / 39 adult pathways','',
 '[Українська](#uk) · [English](#en) · [Повний покажчик доз / All regimens](sources.md) · [Статті / Guides](../operative-checks.md)',''];
for(const [ix,lang,other] of [[0,'uk','en'],[1,'en','uk']]){
 const t=(uk,en)=>ix?en:uk;
 const local=pair=>escape(pair[ix]);
 const cautions=[['avoid','Протипоказання та застереження','Contraindications and cautions'],
  ['organ','Функція нирок і печінки','Renal and hepatic function'],['watch','Моніторинг','Monitoring']];
 lines.push('<a id="'+lang+'"></a>','','## '+t('Українська','English'),'',
  t('Вік від 18 років. Критерії вибору препарату й переходу між етапами наведені в алгоритмі. Дозування згруповано за показаннями.',
    'Age 18 years and older. Use the pathway to select agents and decide when to switch treatment. Doses are grouped by indication.'),'');
 for(const p of chosen)lines.push('- ['+local(p.title)+'](#'+lang+'-'+p.id+')');
 lines.push('');
 let count=0;
 for(const p of chosen){
  assert.equal(p.minMonths,216);
  const jump='[↑ '+t('Зміст','Contents')+'](#'+lang+') · ['+t('EN','УКР')+'](#'+other+'-'+p.id+')';
  lines.push('<a id="'+lang+'-'+p.id+'"></a>','','### '+local(p.title),'',jump,'',local(p.scope),'','> **'+local(p.alert)+'**','');
  p.steps.forEach((s,i)=>lines.push((i+1)+'. '+local(s)));
  lines.push('','**'+t('Джерела протоколу','Pathway references')+'**','',...p.refs.map(r=>'- '+link(r)),'');
  for(const id of p.drugs){
   const drug=drugs.find(d=>d.id===id),d={...drug,...drug.context?.[p.id]};
   const regimens=d.doses.filter(q=>q.protocols?.includes(p.id));
   assert.ok(regimens.length,id);
   lines.push('#### '+local(d.name),'',local(d.use),'',local(d.forms),'');
   for(const [key,uk,en] of cautions)lines.push('**'+t(uk,en)+'**','',local(d[key]),'');
   for(const q of regimens){
    assert.ok(q.age==='adult'&&!q.calc&&!q.manual);
    const route={PO:['перорально','oral'],IV:['в/в','IV'],Neb:['небулайзер','nebuliser'],SC:['п/ш','SC'],'IV/PO':['в/в або перорально','IV or oral']}[q.route];
    lines.push('**'+local(q.for)+' · '+local(route)+'**','',local(q.dose),'',link(d.refs[q.ref]),'');
    count++;
   }
   lines.push('<details><summary>'+t('Усі джерела картки','All monograph references')+'</summary>','',
    ...d.refs.map(ref=>'- '+link(ref)),'','</details>','');
  }
  lines.push(jump,'');
 }
 assert.equal(count,86);
}
const result=lines.join('\n');
const anchors=new Set([...result.matchAll(/<a id="([^"]+)">/g)].map(m=>m[1]));
assert.equal(anchors.size,2*(1+ids.length));
for(const [,id] of result.matchAll(/\]\(#([^)]+)\)/g))assert.ok(anchors.has(id),id);
if(process.argv.includes('--check'))assert.ok(fs.readFileSync(dest,'utf8')===result,'Stale adult pathways');
else fs.writeFileSync(dest,result);
console.log('PASS 39 adult pathways, 86 indicated regimens per language and all internal links');
