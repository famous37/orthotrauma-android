'use strict';
// Synthetic inputs only. These checks do not substitute for medication review.
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
for(const file of ['catalog','math'])require('../app/src/main/assets/meds/'+file+'.js');
const group=medCatalog.drugs.filter(d=>d.group==='emergency');
const {patient,dose,fits}=RxMath;
const card=id=>group.find(d=>d.id===id);
const row=(id,n)=>card(id).doses[n];
const match=(id,n,kg,months)=>fits(row(id,n),patient(kg,months,'months'));
const amount=(id,n,p,rate)=>dose(row(id,n).calc,p,true,rate)?.amount;
assert.equal(group.length,25);
assert.equal(group.reduce((n,d)=>n+d.doses.length,0),58);
for(const d of group){
 assert.match(d.review.date,/^\d{4}-\d{2}-\d{2}$/);
 assert.ok(d.review.topic.uk&&d.review.topic.en);
 for(const q of d.doses){
  const keys=[q.ref,...(q.support||[])];
  assert.equal(new Set(keys).size,keys.length,d.id);
  for(const k of keys)assert.match(d.refs[k][1],/^https:\/\//);
  if(q.calc)assert.equal(dose(q.calc,patient(20,6,'years'),false,q.calc.per),null);
 }
}
const adult=patient(80,28,'years'),child=patient(20,6,'years');
assert.deepEqual([0,1].map(i=>amount('lidocaine',i,adult)),[300,500]);
for(const id of ['bupivacaine','ropivacaine']){
 assert.deepEqual([11,12,155,156].map(m=>match(id,1,10,m)),[false,true,true,false]);
}
assert.equal(row('ropivacaine',1).route,'Perineural');
assert.match(row('mepivacaine',1).dose[1],/13\.6 kg.*below 2%/);
assert.deepEqual(card('ketamine').doses.map(x=>x.route),['IV','IM','IV']);
assert.equal(amount('ketamine',0,child,1.5),30);
assert.equal(amount('ketamine',0,child,1.501),undefined);
assert.equal(amount('ketamine',1,child),80);
assert.deepEqual([11,12].map(m=>match('ketamine',1,9,m)),[false,true]);
assert.match(row('ketamine',1).calc.component[1],/never give IV/i);
assert.deepEqual([35,36,203,204].map(m=>match('propofol',2,12,m)),[false,true,true,false]);
for(const [m,i] of [[5,-1],[6,2],[71,2],[72,3],[143,3],[144,-1]]){
 assert.equal(card('midazolam').doses.findIndex(q=>fits(q,patient(15,m,'months'))),i);
}
assert.equal(row('dexmedetomidine',1).manual,'single/mcg');
assert.deepEqual([120,121].map(m=>match('etomidate',0,32,m)),[false,true]);
assert.equal(fits(row('etomidate',0),patient(32,10,'years')),false);
assert.equal(amount('rocuronium',0,adult),48);
assert.equal(amount('rocuronium',2,child),12);
assert.equal(row('rocuronium',1).age,'adult');
assert.match(card('succinylcholine').avoid[1],/7–10.*uncertain/);
assert.equal(row('adrenaline',1).route,'IM');
assert.equal(row('adrenaline',1).calc.strength,1000);
for(let grams=2500;grams<=100000;grams+=5){
 const kg=grams/1000;
 const p=patient(kg,15,'years');
 assert.equal(amount('adrenaline',1,p),Math.min(500,kg*10));
 assert.equal(amount('atropine',1,p),kg<5?undefined:Math.min(500,kg*20));
}
assert.match(row('noradrenaline',0).dose[1],/8–12 mcg\/min/);
assert.match(row('atropine',1).dose[1],/CPR.*20 mcg\/kg/);
assert.equal(row('naloxone',2).calc,undefined);
assert.match(row('naloxone',2).dose[1],/fixed.*5–10 mcg/);
assert.equal(amount('naloxone',3,child),200);
assert.equal(amount('naloxone',4,patient(3,2,'days')),30);
assert.equal(row('naloxone',5).route,'IN');
assert.equal(amount('naloxone',6,patient(42,13,'years'),5),100);
assert.equal(amount('naloxone',6,child,5.001),undefined);
assert.deepEqual([12,13].map(m=>match('flumazenil',1,10,m)),[false,true]);
assert.equal(amount('flumazenil',1,patient(35,10,'years')),200);
for(const kg of [69.999,70,70.001,120]){
 const p=patient(kg,33,'years');
 const a=row('lipid-emulsion',0),b=row('lipid-emulsion',1);
 assert.equal(fits(a,p),kg<=70);
 assert.equal(fits(b,p),kg>70);
 assert.equal(amount('lipid-emulsion',kg>70?1:0,p),kg*(kg>70?12:1.5));
 assert.equal(a.calc.infusionPerMinute*60,15);
 assert.equal(a.calc.totalPer,12);
 assert.equal(b.calc.ceiling,true);
}
const mg=card('magnesium-sulfate');
assert.match(mg.use[1],/immediate unsynchronised shock/);
assert.match(mg.forms[1],/150 mg\/min/);
assert.match(mg.doses[0].dose[1],/2 g.*10 min.*faster/);
assert.deepEqual(mg.doses[0].support,[2,3]);
assert.deepEqual([1,2,203,204].map(m=>match('calcium-gluconate',1,12,m)),[false,true,true,false]);
assert.match(card('calcium-gluconate').avoid[1],/≤28 days/);
assert.equal(amount('ondansetron',1,patient(40,12,'years')),4);
assert.equal(amount('ondansetron',1,patient(41,12,'years')),4);
assert.equal(row('palonosetron',0).age,'adult');
assert.match(row('palonosetron',0).dose[1],/0\.075 mg.*75 micrograms.*1\.5 mL/);
assert.deepEqual(card('amisulpride-iv').doses.map(q=>parseFloat(q.dose[1])),[5,10]);
assert.match(row('aprepitant',0).dose[1],/40 mg.*3 h/);
assert.match(card('salbutamol').watch[1],/1, 2, 4, 6 and 24 h/);
assert.match(row('szc',0).dose[1],/10 g.*3 times daily.*48 h/);
console.log('PASS emergency, 25 cards, 58 regimens, age boundaries, dose ceilings, route and indication checks');

async function ui(){
 const {chromium}=require('playwright-core');
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
 try{
  for(const [lang,width] of [['uk',320],['en',390]]){
   const page=await browser.newPage({viewport:{width,height:740},offline:true,locale:lang});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
   await page.goto(pathToFileURL(path.resolve(__dirname,'../app/src/main/assets/meds/index.html')).href+
    '?entry=meds&theme=amoled&lang='+lang+'#meds');
   await page.evaluate(language=>{
    document.documentElement.style.fontSize='130%';
    const host=document.getElementById('rx');
    for(const d of medCatalog.drugs.filter(x=>x.group==='emergency')){
     MedicationReader.paint(host,language,'d/'+d.id,()=>{});
     const note=host.querySelector('.rx-review-note');
     note.closest('details').open=true;
     if(note.querySelector('p').textContent!==d.review.topic[language]||
        document.documentElement.scrollWidth>innerWidth+1||
        host.querySelectorAll('.rx-regimen').length!==d.doses.length)throw Error(d.id+' '+language);
     for(const [i,panel] of [...host.querySelectorAll('.rx-regimen')].entries()){
      const q=d.doses[i];
      const refs=[...panel.querySelectorAll('.rx-evidence a')].map(a=>a.getAttribute('href'));
      if(!panel.textContent.includes(q.dose[language==='uk'?0:1])||
       refs.join(' ')!==[q.ref,...(q.support||[])].map(k=>d.refs[k][1]).join(' '))throw Error(d.id+' '+language+' '+i);
     }
    }
   },lang);
   assert.deepEqual(errors,[]);
   await page.close();
   console.log('PASS offline Chromium emergency cards, sources and dose text',lang,width);
  }
 }finally{await browser.close()}
}
if(process.argv.includes('--ui'))ui().catch(e=>{console.error(e);process.exitCode=1});
