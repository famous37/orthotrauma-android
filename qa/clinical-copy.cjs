'use strict';
// Guard against patient-facing boilerplate in clinical content, not clinical referrals.
const fs=require('node:fs'), assert=require('node:assert/strict'), path=require('node:path');
const fromRoot=p=>path.resolve(__dirname,'..',p);
const assets='app/src/main/assets/',kt='app/src/main/java/com/drshlemko/orthotrauma/';
const articles=require(fromRoot(assets+'library.json')).articles;
const numbers=s=>s.replaceAll(',','.').match(/(?:[<>≤≥] *)?\d+(?:\.\d+)?%?/g)||[];
const decisions=new Set();
for(const a of articles){
 assert.equal(a.decision.length,3,a.id);
 const content=new Set();
 for(const pair of a.decision){
  assert.match(pair.uk,/[а-яіїґє]/iu);
  assert.match(pair.en,/[a-z]/iu);
  assert.doesNotMatch(pair.en,/[а-яіїґє]/iu);
  assert.deepEqual(numbers(pair.uk),numbers(pair.en),a.id);
  content.add(pair.uk);
 }
 assert.equal(content.size,3,a.id);
 decisions.add(a.decision.map(v=>v.en).join(' '));
}
assert.equal(decisions.size,articles.length);
const lay=/(?:зверніться|звертайтеся|звернутися) (?:по медичну|до (?:свого |вашого |кваліфікованого )?(?:лікаря|фахівця|спеціаліста))|(?:з дозволу|за (?:призначенням|порадою)) (?:вашого |свого )?(?:лікаря|фахівця)|(?:talk to|contact|ask|consult|see) (?:a |your )(?:qualified )?(?:doctor|physician|healthcare professional)|seek (?:immediate |urgent )?medical (?:attention|advice)/iu;
for(const file of [...['atlas.json','library.json','meds/catalog.js','meds/reader.js','meds/case.js','meds/review.js','meds/tools.js','meds/native.js'].map(s=>assets+s),
 ...['ClinicalCalculators','MainActivity','LibraryScreen','DutyScreen','AtlasScreen','MedicationScreen'].map(s=>kt+s+'.kt'),'web/site/app.js']){
 const match=fs.readFileSync(fromRoot(file),'utf8').match(lay);
 if(match)assert.fail(file+' — '+match[0]);
}
console.log('PASS bilingual clinical summaries, numeric thresholds and clinician-facing language checks');
