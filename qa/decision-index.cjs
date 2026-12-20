'use strict';
// Generate the GitHub reading copy from the same bilingual records as the two readers.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {articles}=require('../app/src/main/assets/library.json');
require('../app/src/main/assets/meds/catalog.js');
const {articleLinks,protocols}=medCatalog;
const escapeText=s=>s.replaceAll('<','&lt;').replaceAll('[','&#91;').replaceAll(']','&#93;');
const out=['# OrthoTrauma · Клінічні рішення / Clinical decisions','',
 '[Українська](#uk) · [English](#en) · [Ілюстровані статті / Illustrated guides](OrthoTrauma-guides-all.html) · [Дози й джерела / Regimens and references](medications/sources.md)',''];
for(const lang of ['uk','en']){
 const uk=lang==='uk',title=uk?'Українська':'English',other=uk?'en':'uk';
 const labels=uk?['Первинна оцінка','Тактика','Контроль']:['Initial assessment','Management','Reassessment'];
 out.push('<a id="'+lang+'"></a>','', '## '+title,'',
 uk?'Короткий огляд для ортопеда-травматолога. Повний алгоритм, техніку операції та реабілітацію наведено в ілюстрованих статтях.':
 'Quick reference for orthopaedic and trauma surgeons. The illustrated guides include full pathways, operative technique and rehabilitation.','');
 for(const a of articles)out.push('- ['+escapeText(a.title[lang])+'](#'+lang+'-'+a.id+')');
 out.push('');
 for(const a of articles){
  const protocol=protocols.find(item=>item.id===articleLinks[a.id]);
  out.push('<a id="'+lang+'-'+a.id+'"></a>','', '### '+escapeText(a.title[lang]),'');
  for(const [i,d] of a.decision.entries())out.push('**'+labels[i]+'**','',escapeText(d[lang]),'');
  out.push(uk?'**Що змінює тактику**':'**What changes management**','');
  for(const item of a.pivot){
    const ref=item.evidence.map(i=>a.sources[i]).map(r=>'['+escapeText(r.label)+'](<'+r.url+'>)').join(' · ');
    out.push('**'+escapeText(item.trigger[lang])+'**','',escapeText(item.action[lang]),'',
     '§ '+(item.section+1)+' · '+escapeText(a.sections[item.section].title[lang]),'',ref,'');
  }
  out.push((uk?'Пов’язаний протокол — ':'Related protocol — ')+escapeText(protocol.title[uk?0:1]),'',
   '<details><summary>'+(uk?'Першоджерела':'References')+'</summary>','');
  for(const s of a.sources)out.push('- ['+escapeText(s.label)+'](<'+s.url+'>)');
  out.push('','</details>','', '[↑ '+(uk?'Зміст':'Contents')+'](#'+lang+') · ['+(uk?'English':'Українська')+'](#'+other+'-'+a.id+')','');
 }
}
const path='docs/clinical-decisions.md',text=out.join('\n');
const anchors=new Set([...text.matchAll(/<a id="([^"]+)">/g)].map(m=>m[1]));
assert.equal(anchors.size,2*(articles.length+1));
for(const [,id] of text.matchAll(/\]\(#([^)]+)\)/g))assert.ok(anchors.has(id),id);
if(process.argv.includes('--check'))assert.ok(fs.readFileSync(path,'utf8')===text,'Stale clinical decision index');
else fs.writeFileSync(path,text);
