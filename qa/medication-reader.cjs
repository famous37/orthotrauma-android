'use strict';
// Offline regression for the standalone build and the very same local files served by WebViewAssetLoader.
// The second context runs in Chrome. It does not substitute for a test on an Android device.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
async function check(browser,file='web/OrthoTrauma-1.3.0-offline.html'){
 const origin='https://appassets.androidplatform.net/assets/meds/';
 for(const native of [true,false])for(const [lang,theme,width,height,font] of [
  ['uk','amoled',320,680,130],['en','dark',844,390,100],['uk','light',412,915,100]
 ]){
  const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,offline:true});
  const errors=[];
  page.setDefaultTimeout(6000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',req=>{
   if(!req.url().startsWith(native?origin:'file:')&&!req.url().startsWith('data:'))errors.push(req.url().slice(0,150));
  });
  if(native){
   await page.route(origin+'**',route=>{
    const name=new URL(route.request().url()).pathname.split('/').pop();
    assert.match(name,/^[a-z]+\.(css|js|html)$/);
    return route.fulfill({path:path.resolve('app/src/main/assets/meds',name)});
   });
   await page.goto(origin+'index.html?lang='+lang+'&theme='+theme+'#meds');
   await page.evaluate(size=>document.documentElement.style.fontSize=size+'%',font);
  }else{
   await page.addInitScript(o=>{for(const k in o)localStorage.setItem('ortho.'+k,JSON.stringify(o[k]))},{lang,theme,font});
   await page.goto(pathToFileURL(file).href+'#home');
   await page.locator('#nav a[href="#meds"]').tap();
  }
  const l=q=>page.locator(q);
  await l('.rx-row').first().waitFor();
  assert.equal(await l('.rx-row').count(),100);
  await l('.rx input[type=search]').fill('цефазолін');
  assert.equal(await l('.rx-row').count(),1);
  await l('.rx input[type=search]').fill('');
  await l('a[href="#meds/protocols"]').tap();
  await l('a[href="#meds/p/open-fracture"]').waitFor();
  assert.equal(await l('.rx-row').count(),20);
  await l('a[href="#meds/p/open-fracture"]').tap();
  await l('.rx-legend button').nth(1).tap();
  assert.ok(await l('.rx-map i').isVisible());
  assert.ok(await l('.rx-map img').evaluate(img=>img.naturalWidth>0));
  await l('a[href^="#meds/d/cefazolin"]').first().tap();
  await l('.rx-pin').tap();
  await l('[name=scale]').selectOption('years');
  await l('[name=age]').fill('7');
  await l('[name=kg]').fill('24,5');
  assert.ok(await l('.rx-primary:visible').first().isDisabled());
  await l('.rx-confirm:visible').first().tap();
  await l('.rx-primary:visible').first().tap();
  assert.match(await l('.rx output:visible').first().textContent(),/^735 (мг|mg)/);
  await l('[name=kg]').fill('25');
  assert.equal(await l('.rx output:visible').count(),0);
  assert.ok(await l('.rx-primary:visible').first().isDisabled());
  await l('[name=scale]').selectOption('days');
  assert.equal(await l('[name=age]').inputValue(),'');
  assert.equal(await l('.rx-primary:visible').count(),0);
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('ortho.medPins'))),['d/cefazolin']);
  assert.doesNotMatch(await page.evaluate(()=>JSON.stringify(localStorage)),/24[,.]5/);
  await l('.rx-back').tap();
  await l('.rx-map').waitFor();
  const faults=await page.evaluate(language=>{
   const failures=[],host=document.querySelector('.rx').parentElement;
   const {drugs,protocols}=medCatalog;
   const paint=route=>MedicationReader.paint(host,language,route,()=>{});
   function fit(route){
    if(!host.querySelector('.rx h1')||document.documentElement.scrollWidth>innerWidth+1||
      [...host.querySelectorAll('.rx,.rx-panel,.rx-row,.rx-primary,.rx-steps li')].some(el=>el.scrollWidth>el.clientWidth+2))failures.push('layout '+route);
   }
   for(const d of drugs){
    paint('d/'+d.id);fit(d.id);
    if(host.querySelectorAll('.rx-ref').length!==d.doses.length||host.querySelector('.rx-confirm')?.offsetWidth)failures.push(d.id);
   }
   for(const p of protocols){
    paint('p/'+p.id);fit(p.id);
    if(host.querySelectorAll('.rx-steps li').length!==p.steps.length)failures.push(p.id);
    for(const d of p.drugs){
     paint('d/'+d+'/'+p.id);
     if(!host.querySelector('.rx-ref')||!host.querySelector('.rx-back[href="#meds/p/'+p.id+'"]'))failures.push(p.id+'/'+d);
    }
   }
   for(const [id] of RxTools((u,e)=>language==='uk'?u:e)){
    paint('t/'+id);fit(id);
    if(!host.querySelector('form .rx-primary'))failures.push(id);
   }
   paint('t/infusion');
   return failures;
  },lang);
  assert.deepEqual(faults,[]);
  for(const [key,value] of Object.entries({kg:'60',rate:'0.05',stock:'4',final:'50'}))await l('[name='+key+']').fill(value);
  await l('.rx-primary').tap();
  assert.match(await l('.rx output').textContent(),/^2[,.]25 /);
  await l('[name=stock]').fill('0');
  assert.equal(await l('.rx output:visible').count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS',native?'Android assets in Chrome':'Offline browser',lang,theme,width,height,font+'%', '130 screens, linked doses and touch workflow');
  await page.close();
 }
}
module.exports=check;
if(require.main===module)(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
 try{await check(b,process.argv[2])}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

