'use strict';
// Generate the human review index from the exact offline dataset. Run at repository root.
const fs=require('node:fs');
require('../app/src/main/assets/meds/catalog.js');
require('../app/src/main/assets/meds/tools.js');
const {drugs,protocols}=medCatalog;
const out=['# Дози й джерела / Regimens and sources','',
 '[Медикаменти / Medications](../medications.md) · [Дані / Data](../../app/src/main/assets/meds/catalog.js)','',
 'Покажчик для рецензування. Повні застереження, вікові межі, моніторинг і контроль функції органів наведено в картці. Перед клінічним застосуванням потрібна незалежна перевірка.','',
 'Review index. Refer to each monograph for its full cautions, age limits, monitoring and organ function checks. Independent clinical review is pending.','',
 '## Протоколи / Protocols',''];
const clean=s=>s.replaceAll('|','&#124;').replaceAll('<','&lt;').replaceAll('\n','<br>');
const link=([label,url])=>'['+clean(label).replaceAll('[','(').replaceAll(']',')')+'](<'+url+'>)';
for(const p of protocols){
 out.push('### '+p.title.map(clean).join(' / '),'',p.scope.map(clean).join('<br>'),'',...p.refs.map(r=>'- '+link(r)),'');
}
out.push('## Розрахунки / Calculators','');
const uk=RxTools(u=>u),en=RxTools((u,e)=>e);
for(const [i,[key,name,scope,fields,format,formula,refs]] of uk.entries()){
 out.push('### '+name+' / '+en[i][1],'',[scope,en[i][2]].map(clean).join('<br>'),'', [formula,en[i][5]].map(clean).join('<br>'),'');
 if(refs)out.push(...refs.map(r=>'- '+link(r)),'');
}
out.push('## Дозування / Dosing','','[Перевірка доз та винятки / Review scope and exceptions](dose-review.md)','');
for(const d of drugs){
 out.push('### '+d.name.map(clean).join(' / '),'',d.avoid.map(clean).join('<br>'),'',
 '| Показання / Indication | Шлях / Route | Схема / Regimen | Розрахунок / Calculation | Джерело / Source |',
 '|---|---|---|---|---|');
 for(const q of d.doses){
  const calc=q.specialistSchedule?'Моніторинг / Monitored':q.monitoredInfusion?'Під моніторингом / Monitored infusion':q.calc?q.calc.bands?'Таблиця / Band':q.calc.ceiling?'Межа / Limit':'За масою / Weight':q.manual?'Призначення / Prescription':'—';
  out.push('| '+[q.for.map(clean).join('<br>'),q.route,q.dose.map(clean).join('<br>'),calc,[q.ref,...(q.support||[])].map(i=>link(d.refs[i])).join('<br>')].join(' | ')+' |');
 }
 out.push('');
}
const dest='docs/medications/sources.md',source=out.join('\n');
if(process.argv.includes('--check'))require('node:assert/strict').ok(fs.readFileSync(dest,'utf8')===source,'Stale medication review index');
else fs.writeFileSync(dest,source);
