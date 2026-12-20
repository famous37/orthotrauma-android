'use strict';
// Rebuild only the reference map. The dose fingerprints are deliberately independent.
const fs=require('node:fs'),assert=require('node:assert/strict');
require('../app/src/main/assets/meds/catalog.js');
const {drugs}=medCatalog;
const checked=require('./dose-snapshot.json');
const categories={
 guidance:'Настанови, консенсуси й клінічні довідники / Guidance, consensus and clinical reference',
 label:'Інструкції для конкретних препаратів / Product information',
 local:'Протоколи закладів і регіонів / Institutional and regional protocols',
 review:'Клінічні огляди / Clinical reviews'
};
function category([name,url]){
 const host=new URL(url).hostname.replace(/^www\./,'');
 if(['medicines.org.uk','dailymed.nlm.nih.gov','ema.europa.eu'].includes(host))return 'label';
 if(['rch.org.au','aci.health.nsw.gov.au','med.uth.edu','childrensmn.org','idmp.ucsf.edu','brownhealth.org',
     'unmc.edu','health.wa.gov.au','royaldevon.nhs.uk','nwchildrenstrauma.nhs.uk'].includes(host))return 'local';
 if(/Nelson et al|Management of gout in the primary/.test(name))return 'review';
 return 'guidance';
}
const flat=drugs.flatMap(d=>d.doses.map((q,n)=>({d,q,id:d.id+'/'+(n+1),source:d.refs[q.ref]})));
assert.equal(flat.length,Object.keys(checked).length);
const refs=new Map();
const clean=s=>s.replaceAll('|','&#124;').replaceAll('<','&lt;').replaceAll('[','(').replaceAll(']',')');
for(const item of flat){
 assert.ok(checked[item.id]);
 const [name,url]=item.source;
 if(!refs.has(url))refs.set(url,{title:name,rows:[],type:category(item.source)});
 const ref=refs.get(url);
 assert.equal(ref.type,category(item.source));
 ref.rows.push(item);
}
const data=[...refs.values()];
const path='docs/medications/dose-review.md',marker='## Покажчик / Index';
// Preserve the manually edited review decisions above the index.
const current=fs.readFileSync(path,'utf8');
assert.equal(current.split(marker).length,2);
const out=[current.split(marker)[0].trimEnd(),'',marker,'',
 'Кожен рядок відповідає одній основній адресі джерела. Позначка препарату складається з його ID та порядкового номера схеми від 1. Вона збігається з ключем у файлі контрольних сум. Знак + вказує на додаткову літературу безпосередньо в картці.','',
 'Each line groups records sharing one primary source URL. The identifiers combine the medicine ID and one-based regimen number, matching the keys in the fingerprint file. A + sign denotes additional references beside the dose.','',
 '| Основне джерело / Primary evidence | Адреси / URLs | Схеми / Regimens |','|---|---:|---:|'];
for(const [type,name] of Object.entries(categories)){
 const rows=data.filter(r=>r.type===type);
 out.push('| '+name+' | '+rows.length+' | '+rows.reduce((n,r)=>n+r.rows.length,0)+' |');
}
out.push('| **Разом / Total** | **'+refs.size+'** | **'+flat.length+'** |','');
for(const [type,name] of Object.entries(categories)){
 out.push('### '+name,'','| Джерело / Source | Схеми / Records |','|---|---|');
 for(const [url,r] of refs){
  if(type!==r.type)continue;
  out.push('| ['+clean(r.title)+'](<'+url+'>) | '+r.rows.map(v=>v.id+(v.q.support?.length?' +':'')).join(', ')+' |');
 }
 out.push('');
}
const text=out.join('\n');
if(process.argv.includes('--check'))assert.ok(current===text,'Stale dose review');
else fs.writeFileSync(path,text);
console.log('PASS',flat.length,'records mapped to',refs.size,'primary URLs');
