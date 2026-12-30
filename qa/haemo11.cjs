'use strict';
// Synthetic data. Run node qa/haemo11.cjs [--browser] from the project root.
const assert=require('node:assert/strict');
for(const file of ['catalog','math','review','case'])require('../app/src/main/assets/meds/'+file+'.js');
const M=RxMath;
const drug=id=>medCatalog.drugs.find(d=>d.id===id);
const schedules=(id,route,amounts)=>{
 const rows=drug(id).doses;
 assert.equal(rows.length,amounts.length);
 rows.forEach((q,i)=>{
  assert.equal(q.route,route);
  assert.ok(drug(id).refs[q.ref][1].startsWith('https://'));
  for(const text of q.dose)assert.deepEqual(
   text.replace(/(\d),(\d)/g,'$1.$2').match(/\d+(?:\.\d+)?/g).map(Number),amounts[i],id);
 });
};
schedules('aspirin','PO',[[10,150,28],[150,14]]);
schedules('clopidogrel','PO',[[75]]);
schedules('alteplase','IV',[[100,2,2]]);
schedules('tranexamic-acid','IV',[[1,10,1,8],[15,1000,10,2,125,8]]);
schedules('fibrinogen','IV',[[4],[70],[50]]);
schedules('desmopressin','IV',[[0.3,20,30,15,30,48]]);
for(const text of drug('clopidogrel').avoid)assert.match(text,/CYP2C19/);
for(const text of drug('fibrinogen').watch)assert.match(text,/≤2 .*A10 .*≤10 .*20 /);
for(const text of drug('desmopressin').avoid)assert.match(text,/2B .*3 .*1C/);
for(const id of ['aspirin','clopidogrel','alteplase']){
 for(const q of drug(id).doses){
  assert.equal(M.fits(q,M.patient(60,17,'years')),false);
  assert.equal(M.fits(q,M.patient(60,18,'years')),true);
 }
}
function checkDose(id,months,kg,amount,unit,maintenance=null){
 const p=M.patient(kg,months,'months');
 const rows=drug(id).doses.filter(q=>M.fits(q,p));
 assert.equal(rows.length,amount===null?0:1,id+'/'+months+'/'+kg);
 if(!rows.length)return;
 const c=rows[0].calc;
 assert.equal(M.dose(c,p,false),null);
 const r=M.dose(c,p,true);
 assert.equal(r.unit,unit);
 assert.ok(Math.abs(r.amount-amount)<1e-8);
 assert.equal(r.maintenance,maintenance);
}
for(const kg of [10,62.499,62.5,62.501,66.666,66.667,100])
 checkDose('tranexamic-acid',191,kg,Math.min(1000,kg*15),'mg',Math.min(125,2*kg));
for(const m of [192,203,204,215])checkDose('tranexamic-acid',m,70,null);
checkDose('fibrinogen',143,40,2800,'mg');
checkDose('fibrinogen',144,40,2000,'mg');
checkDose('fibrinogen',215,70,3500,'mg');
checkDose('desmopressin',23,10,null);
for(const kg of [8,10,10.001,66.666,66.667,100])checkDose('desmopressin',144,kg,Math.min(kg*0.3,20),'mcg');
for(const id of ['tranexamic-acid','fibrinogen','desmopressin']){
 const p=M.patient(4,7,'days');
 assert.ok(drug(id).doses.every(q=>!M.fits(q,p)));
}
global.window={rxNative:true};
const node=()=>({dataset:{},append(){}});
function review(meds,renal,id='desmopressin'){
 const view=RxCaseView({
  active:{age:'61',kg:'70',scale:'years',renal,medicines:{status:'listed',ids:meds},allergies:{status:'none',ids:[]}},
  M,t:(uk,en)=>en,L:pair=>pair[1],E:node,h2:node,btn:node,muted:node,add:element=>element
 });
 const result=view.review(id);
 if(result.blocked)assert.ok(result.shortcut);
 return result.blocked;
}
const estimate=clearance=>({status:'estimated',clearance});
for(const c of [49.99999,49.99,0,NaN,Infinity])assert.ok(review([],estimate(c)));
for(const c of [50,50.0001,85])assert.ok(!review([],estimate(c)));
for(const status of ['dialysis','outside','unstable','invalid'])assert.ok(review([],{status}));
for(const steroid of ['dexamethasone','hydrocortisone','prednisolone','methylprednisolone','triamcinolone']){
 assert.ok(review([steroid],estimate(70)));
 assert.ok(review(['desmopressin',steroid],estimate(70)));
 assert.ok(!review(['desmopressin'],estimate(70),steroid));
 assert.deepEqual(RxReview.check([steroid,'desmopressin'],[]),RxReview.check(['desmopressin',steroid],[]));
}
assert.equal(review(['paracetamol'],estimate(49),'fibrinogen'),false);
console.log('PASS 10 regimens, six medicines, age and weight limits, DDAVP renal and glucocorticoid safeguards');

async function browserTests(){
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
   await page.goto(uri+'?lang='+lang+'&theme=amoled&entry=meds#meds/d/desmopressin');
   await page.evaluate(()=>document.documentElement.style.fontSize='130%');
   const q=s=>page.locator(s);
   await q('[name=scale]').selectOption('years');
   await q('[name=age]').fill('2');
   for(const [kg,ml] of [['10',10],['10,001',50]]){
    await q('[name=kg]').fill(kg);
    const card=q('.rx-regimen:visible'),out=card.locator('output');
    assert.equal(await out.textContent(),'');
    assert.ok((await card.textContent()).includes('CrCl ≥50'));
    assert.ok(await card.locator('.rx-primary').isDisabled());
    await card.locator('input[type=checkbox]').check();
    await card.locator('.rx-primary').click();
    assert.ok((await out.textContent()).includes(ml+(lang==='uk'?' мл 0,9%':' mL of 0.9%')));
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   }
   assert.deepEqual(errors,[]);
   await page.close();
   console.log('PASS',lang,width,'DDAVP dilution boundary, confirmation and reset');
  }
 }finally{await browser.close()}
}
if(process.argv.includes('--browser'))browserTests().catch(e=>{console.error(e);process.exitCode=1});
