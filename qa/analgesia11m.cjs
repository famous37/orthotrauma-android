'use strict';
const assert=require('node:assert/strict');
for(const file of ['catalog','math','review'])require('../app/src/main/assets/meds/'+file+'.js');
const drug=id=>medCatalog.drugs.find(d=>d.id===id);
const {paracetamolTotal:check,patient,fits}=RxMath;
const para=drug('paracetamol'),meta=drug('metamizole');
assert.equal(para.doses.length+meta.doses.length,8);
for(const d of [para,meta])assert.ok(d.review?.topic.uk&&d.review.topic.en);
for(const months of [179,180,181,215])for(const kg of [52,53,53.001,55])
 assert.equal(fits(meta.doses[0],patient(kg,months,'months')),months>=180&&kg>53);
const history=(route,mg='',count='')=>({route,mg,count});
const po=para.doses[1],iv=para.doses[3],child=patient(10,7,'years');
for(const invalid of [null,{},history('unknown'),history('PR',100,1),history('none',1,1),
 history('both',100,'1'),history('IV','',2),history('PO','-3',1),history('PO','0',1),
 history('PO',100,0),history('IV','1e2',2),history('PO','10 mg',1),history('IV','100','2.5')])
 assert.equal(check(po,child,invalid),null);
assert.equal(check(po,child,history('none')).limit,600);
assert.equal(check(iv,child,history('none')).limit,300);
assert.equal(check(po,child,history('IV','150','2')).total,300);
assert.equal(check(po,child,history('IV','150,000001','3')).ok,false);
assert.equal(check(iv,child,history('PO','225','2')).ok,true);
assert.equal(check(iv,child,history('PO','225,001','2')).ok,false);
assert.equal(check(po,child,history('both',150,2)).ok,true);
assert.equal(check(po,child,history('PO',125,4)).ok,false);
assert.equal(check(po,child,history('PO',601,3)).exceeded,true);
assert.equal(check(para.doses[0],patient(3.5,4,'days'),history('PO',105,3)).limit,140);
assert.equal(check(para.doses[0],patient(3.5,4,'days'),history('IV',70,3)).limit,105);
for(let grams=1000;grams<=50000;grams++){
 const kg=grams/1000;
 const p=patient(kg,7,'years');
 const q=para.doses[grams<=10000?3:grams<=33000?4:5];
 const max=grams*(grams<=10000?30:60)/1000;
 const before=grams*(grams<=10000?22.5:45)/1000;
 const exact=check(q,p,history('IV',before,3));
 assert.equal(exact.limit,max);assert.equal(exact.total,max);assert.ok(exact.ok);
 assert.equal(check(q,p,history('IV',(before+0.000001).toFixed(6),3)).ok,false);
}
console.log('PASS paracetamol 49,001 exact and excess totals, PO/IV switch, missing history and metamizole limits');
async function run(){
 const {chromium}=require('playwright-core'),{pathToFileURL}=require('node:url');
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN});
 try{
  for(const [index,file] of ['app/src/main/assets/meds/index.html',...process.argv.slice(3)].entries()){
   for(const [lang,width] of [['uk',320],['en',1280]]){
    const page=await browser.newPage({locale:lang,offline:true,viewport:{width,height:850}});
    const errors=[];page.on('pageerror',e=>errors.push(String(e)));
    page.setDefaultTimeout(12000);
    await page.addInitScript(l=>localStorage.setItem('ortho.lang',JSON.stringify(l)),lang);
    await page.goto(pathToFileURL(file).href+(index?'':'?lang='+lang+'&theme=amoled&entry=meds')+'#meds/d/paracetamol');
    await page.evaluate(()=>document.documentElement.style.fontSize='130%');
    const q=name=>page.locator('[name='+name+']');
    await q('scale').selectOption('years');await q('age').fill('7');await q('kg').fill('10');
    const panels=page.locator('.rx-regimen:visible'),po=panels.first(),iv=panels.last();
    const tick=x=>x.locator('input[type=checkbox]');
    const result=x=>x.locator('output').textContent();
    const submit=async x=>{await tick(x).check();await x.locator('.rx-primary').click()};
    assert.ok(await tick(po).isDisabled());
    await q('priorRoute').selectOption('unknown');assert.ok(await tick(iv).isDisabled());
    await q('priorRoute').selectOption('IV');
    await q('priorMg').fill('150');assert.ok(await tick(po).isDisabled());
    await q('priorCount').fill('2');await submit(po);
    assert.match(await result(po),/150 \+ 150 = 300/);
    await submit(iv);assert.match(await result(iv),/150 \+ 75 = 225/);
    await q('priorMg').fill('150,000001');
    for(const panel of [po,iv]){
     assert.equal(await result(panel),'');assert.ok(!await tick(panel).isChecked());
    }
    await submit(po);assert.equal(await po.locator('output strong').count(),0);
    assert.match(await result(po),lang==='uk'?/недоступний/:/unavailable/);
    await q('priorMg').fill('310');await submit(iv);
    assert.match(await result(iv),lang==='uk'?/токсиколога/:/toxicology/);
    await q('priorRoute').selectOption('both');assert.equal(await q('priorMg').inputValue(),'');
    await q('priorMg').fill('120');await q('priorCount').fill('4');await submit(iv);
    assert.equal(await iv.locator('output strong').count(),0);
    await q('kg').fill('10.001');assert.equal(await q('priorRoute').inputValue(),'');
    assert.ok(await tick(iv).isDisabled());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    assert.deepEqual(errors,[]);await page.close();
    console.log('PASS',file,lang,width,'exposure form, cross-route invalidation and overdose warning');
   }
  }
 }finally{await browser.close()}
}
if(process.argv[2]==='--browser')run().catch(e=>{console.error(e);process.exitCode=1});
