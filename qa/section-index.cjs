'use strict';
// Build the bilingual review copy directly from the source-linked closing paragraphs.
const fs=require('node:fs'), assert=require('node:assert/strict');
const {articles}=require('../app/src/main/assets/library.json');
const dest='docs/operative-checks.md';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('[','&#91;').replaceAll(']','&#93;');
const number=s=>s.replaceAll(',','.').match(/[≤≥<>]?\s*\d+(?:\.\d+)?%?/g)?.map(n=>n.trim().replaceAll(' ',''))||[];
const groups=articles.map(a=>[a,a.sections.map((s,j)=>[s,j+1]).filter(([s])=>s.evidence)]).filter(([,rows])=>rows.length);
const seen={uk:new Set(),en:new Set()};
for(const [a,rows] of groups)for(const [s,j] of rows){
 const tag=a.id+'/'+j;
 assert.ok(Array.isArray(s.evidence)&&s.evidence.length,tag);
 assert.equal(new Set(s.evidence).size,s.evidence.length,tag);
 for(const i of s.evidence){
  assert.ok(Number.isInteger(i)&&i>=0&&a.sources[i]?.label,tag);
  assert.equal(new URL(a.sources[i].url).protocol,'https:',tag);
 }
 const nums=[];
 for(const lang of ['uk','en']){
  const parts=s.body[lang].split('\n\n'),last=parts.at(-1);
  assert.ok(parts.length>1&&last.trim()&&!seen[lang].has(last),tag);
  assert.match(last,lang==='uk'?/[А-ЯІЇЄҐа-яіїєґ]/u:/[a-z]/,tag);
  seen[lang].add(last);
  nums.push(number(last));
 }
 assert.deepEqual(...nums,tag);
}
assert.equal(articles.length,27);
assert.equal(articles.reduce((n,a)=>n+a.sections.length,0),254);
assert.equal(groups.length,articles.length);
assert.equal(seen.uk.size,153);
assert.equal(seen.en.size,seen.uk.size);
const lines=['# OrthoTrauma · Клінічні рішення за розділами / Section review','',
 '[Українська](#uk) · [English](#en) · [Статті / Guides](OrthoTrauma-guides-all.html) · [Протоколи й дози / Protocols and doses](medications/sources.md)',''];
for(const lang of ['uk','en']){
 const uk=lang==='uk',other=uk?'en':'uk';
 lines.push('<a id="'+lang+'"></a>','',uk?'## Українська':'## English','',
  uk?`${seen.uk.size} клінічні уточнення до ${groups.length} статей. Номери розділів відповідають повному тексту статті. Під кожним уточненням є посилання на джерела.`:
  `${seen.en.size} clinical additions across ${groups.length} guides. Section numbers follow the full guide. References appear directly below each addition.`,'');
 for(const [a,rows] of groups)lines.push('- ['+escape(a.title[lang])+'](#'+lang+'-'+a.id+') · '+rows.length);
 lines.push('');
 for(const [a,rows] of groups){
  const key=lang+'-'+a.id;
  lines.push('<a id="'+key+'"></a>','','### '+escape(a.title[lang]),'');
  for(const [s,j] of rows){
   const refs=s.evidence.map(i=>a.sources[i]).map(r=>'['+escape(r.label)+'](<'+r.url+'>)');
   lines.push('<a id="'+key+'-'+j+'"></a>','','#### § '+j+' · '+escape(s.title[lang]),'',
    escape(s.body[lang].split('\n\n').at(-1)),'',
    refs.join(' · ')+' · ['+(uk?'EN':'УКР')+'](#'+other+'-'+a.id+'-'+j+')','');
  }
  lines.push('[↑ '+(uk?'Зміст':'Contents')+'](#'+lang+')','');
 }
}
const result=lines.join('\n');
const anchors=[...result.matchAll(/<a id="([^"]+)">/g)].map(m=>m[1]);
assert.equal(anchors.length,new Set(anchors).size);
for(const [,id] of result.matchAll(/\]\(#([^)]+)\)/g))assert.ok(anchors.includes(id),id);
if(process.argv.includes('--check'))assert.equal(fs.readFileSync(dest,'utf8')===result,true,'Stale section review');
else fs.writeFileSync(dest,result);
console.log('PASS',groups.length,'guides,',seen.en.size,'section additions per language, references and anchors');
