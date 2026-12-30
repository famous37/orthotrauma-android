'use strict';
// Independent of the snapshot hashes. The references and scope are in
// docs/medication-review-11.md. No patient records or external requests.
const assert=require('node:assert/strict');
for(const file of ['catalog','math','review','case'])require('../app/src/main/assets/meds/'+file+'.js');
const M=RxMath;
const drug=id=>medCatalog.drugs.find(d=>d.id===id);
const para=drug('paracetamol');
const regimes=(p,route)=>para.doses.filter(q=>q.route===route&&M.fits(q,p));
const one=(p,route)=>{
 const list=regimes(p,route);
 assert.equal(list.length,1,JSON.stringify({p,route}));
 return list[0];
};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+' != '+b);
// ALTAN 10 mg/mL, table in section 4.2. Sweep every gram accepted by
// the three continuous automatic IV weight bands, including both edges.
let count=0;
for(let grams=1000;grams<=50000;grams++){
 const p=M.patient(grams/1000,7,'years');
 const c=one(p,'IV').calc;
 const result=M.dose(c,p,true);
 const mg=grams<=10000?grams*75/10000:grams*15/1000;
 const ml=grams<=10000?grams*75/100000:grams*15/10000;
 assert.equal(result.unit,'mg');
 assert.equal(c.strength,10);
 near(result.amount,mg);
 near(result.amount/c.strength,ml);
 assert.equal(c.cap,grams<=10000?75:grams<=33000?495:750);
 assert.ok(4*result.amount<=Math.min(grams*(grams<=10000?30:60)/1000,grams<=33000?2000:3000)+1e-9);
 assert.equal(M.dose(c,p,false),null);
 count++;
}
for(const kg of ['10,0001','33.0001','10 kg','1e1','1,0.1','0','-2'])assert.equal(M.patient(kg,7,'years'),null);
assert.equal(one(M.patient('10,001',7,'years'),'IV').calc.per,15);
assert.equal(one(M.patient('50,001',7,'years'),'IV').calc,undefined);
assert.equal(regimes(M.patient(.999,10,'days'),'IV').length,0);
for(const day of [0,27]){
 const p=M.patient(3,day,'days');
 const oral=one(p,'PO').calc,iv=one(p,'IV').calc;
 assert.equal(oral.term,true);
 assert.equal(iv.term,true);
 assert.equal(M.dose(oral,p,true).amount,30);
 assert.equal(M.dose(iv,p,true).amount,22.5);
}
for(const [n,scale] of [[28,'days'],[0,'months'],[1,'years'],[216,'months']])
 assert.equal(M.patient(3,n,scale),null);
for(const [kg,n] of [[3,1],[49.999,215]]){
 const p=M.patient(kg,n,'months');
 near(M.dose(one(p,'PO').calc,p,true).amount,15*kg);
}
assert.equal(regimes(M.patient(50,215,'months'),'PO').length,0);
assert.equal(one(M.patient(50,18,'years'),'PO').calc,undefined);
// An explicit manual check at CrCl 50 must survive both translations.
for(const [i,text] of para.organ.entries()){
 assert.deepEqual(text.match(/\d+(?:\.\d+)?/g).slice(0,9),['50','4','10','50','6','10','8','50','4.2']);
 assert.match(text,i===0?/перетинаються/:/overlap/);
 assert.match(text,i===0?/Жильбера.+3 г\/добу/:/Gilbert.+3 g\/day/);
 assert.match(para.watch[i],/7[.,]5/);
 assert.match(para.watch[i],/4 .+? 24 /);
}
// Adult enoxaparin, treatment of DVT only. Check both sides of the
// thresholds and both units of creatinine, including a decimal comma.
const dvt=drug('enoxaparin').doses.find(q=>q.calc?.renalSchedule==='enoxaparin-dvt').calc;
const p=M.patient(72,80,'years');
for(const [crcl,interval] of [[14.999,null],[15,24],['29,999',24],[30,12],[30.001,12],['30 mL/min',null]]){
 const result=M.dose(dvt,{...p,crcl},true);
 if(interval===null)assert.equal(result,null);
 else assert.deepEqual([result.amount,result.unit,result.interval],[72,'mg',interval]);
}
for(const [unit,cr,expected] of [['mg',2,30],['umol','176,8',30],['mg',4,15],['umol','353.6',15]]){
 const renal=M.compute('renal',{age:80,kg:72,sex:'m',unit,cr});
 assert.equal(renal.clearance,expected);
 assert.equal(M.matchesCaseRenal({status:'estimated',...renal},String(expected)),true);
}
for(const clearance of [14.9999,29.9999]){
 const r={status:'estimated',clearance};
 assert.equal(M.matchesCaseRenal(r),false);
 assert.equal(M.matchesCaseRenal(r,clearance.toFixed(3)),false);
}
// Exercise the actual card decision, including the preview of a new drug.
// A previously listed drug must not become a duplicate just by opening it.
global.window={rxNative:true};
const node=()=>({dataset:{},append(){}});
const view=(meds,allergies=[])=>RxCaseView({
 active:{age:'61',kg:'70',scale:'years',medicines:{status:'listed',ids:meds},allergies:{status:'listed',ids:allergies}},
 M,t:(uk,en)=>en,L:pair=>pair[1],E:node,h2:node,btn:node,muted:node,add:element=>element
});
let pairs=0;
for(const group of [['amoxicillin','amoxicillin-clavulanate'],['lidocaine','bupivacaine','mepivacaine','ropivacaine']]){
 for(const old of group){
  const ids=Object.freeze([old]);
  const v=view(ids);
  assert.equal(v.review(old).blocked,false);
  assert.equal(view([old,old]).review(old).blocked,true);
  assert.equal(view([],[old]).review(old).blocked,true);
  for(const next of group.filter(id=>id!==old)){
   const card=v.review(next);
   assert.equal(card.blocked,true,old+' + '+next);
   assert.ok(card.shortcut);
   assert.equal(view([old,next]).review(next).blocked,true);
   assert.equal(view([old,next]).review('paracetamol').blocked,false);
   if(next==='lidocaine')assert.match(v.guard('local',{kg:70},{}),/additive/);
   pairs++;
  }
 }
}
assert.equal(view(['amoxicillin']).guard('local',{kg:70},{}),'');
assert.equal(view(['ibuprofen']).review('naproxen').blocked,false);
delete global.window;
console.log('PASS',count,'IV paracetamol weights, oral and renal thresholds,',pairs,'ordered combinations, case and tool guards');

// Optional offline check of the actual WebView assets in Chromium.
async function browserChecks(){
 const {chromium}=require('playwright-core');
 const {pathToFileURL}=require('node:url');
 const uri=pathToFileURL(require.resolve('../app/src/main/assets/meds/index.html')).href;
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN});
 try{
  for(const [lang,width] of [['uk',320],['en',1280]]){
   const page=await browser.newPage({locale:lang,offline:true,viewport:{width,height:855}});
   const errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   page.setDefaultTimeout(6000);
   const source=uri+'?lang='+lang+'&theme=amoled&entry=meds#meds/d/';
   const q=s=>page.locator(s);
   await page.goto(source+'paracetamol');
   await page.evaluate(()=>document.documentElement.style.fontSize='130%');
   await q('[name=scale]').selectOption('years');
   await q('[name=age]').fill('7');
   for(const kg of ['10','10,001']){
    await q('[name=kg]').fill(kg);
    const cards=q('.rx-regimen:visible');
    assert.equal(await cards.count(),2);
    for(let i=0;i<2;i++){
     const card=cards.nth(i),result=card.locator('output');
     assert.equal(await result.textContent(),'');
     await card.locator('input[type=checkbox]').check();
     await card.locator('.rx-primary').click();
     const text=await result.textContent();
     assert.ok(text.includes(lang==='uk'?'комбінованими':'combination products'));
     assert.equal(text.includes('CrCl'),i===1);
     assert.equal(text.includes(lang==='uk'?'шприцом':'syringe'),i===1&&kg==='10');
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    }
   }
   await q('.rx-case-link').click();
   const editor=q('.rx-case-editor'),meds=q('.rx-case-medicines');
   await editor.locator('[name=scale]').selectOption('years');
   await editor.locator('[name=age]').fill('7');
   await editor.locator('[name=kg]').fill('28');
   await meds.locator('summary').click();
   await meds.locator('[name=medicines]').selectOption('listed');
   for(const id of ['amoxicillin','bupivacaine']){
    await meds.locator('.rx-case-controls select').selectOption(id);
    await meds.locator('.rx-case-add').click();
   }
   await editor.locator(':scope > .rx-confirm input').check();
   await editor.locator('button[type=submit]').click();
   await q('.rx-case-findings').waitFor();
   for(const [id,issue] of [['amoxicillin-clavulanate','amoxicillin-component'],['lidocaine','local-anaesthetics']]){
    await page.goto(source+id);
    await q('[data-issue="'+issue+'"]').waitFor();
    assert.equal(await q('.rx-regimen .rx-primary,.rx-regimen .rx-manual').count(),0);
   }
   await page.goto(source+'paracetamol');
   await q('.rx-regimen:visible .rx-primary').first().waitFor();
   assert.equal(await q('.rx-regimen:visible .rx-primary').count(),2);
   assert.deepEqual(errors,[]);
   await page.close();
   console.log('PASS',lang,width,'offline dosing warnings, stale result removal and case exclusions');
  }
 }finally{await browser.close()}
}
if(process.argv.includes('--browser'))browserChecks().catch(e=>{console.error(e);process.exitCode=1});
