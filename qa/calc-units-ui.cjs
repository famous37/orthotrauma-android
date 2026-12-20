// Real offline UI. Run after assemble.py with playwright-core and Chrome.
'use strict';
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const file=pathToFileURL(process.argv[2]||'web/OrthoTrauma-1.3.0-offline.html').href;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
 try{
  for(const locale of ['uk-UA','en-GB']){
   const page=await browser.newPage({locale,viewport:{width:320,height:720}});
   const errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   page.setDefaultTimeout(15000);
   await page.goto(file+'#calc/lrinec');
   const fields=page.locator('.score-form fieldset');
   const field=i=>fields.nth(i).locator('input');
   const unit=i=>fields.nth(i).locator('select');
   const result=page.locator('.result.ready strong');
   assert.equal(await page.locator('html').getAttribute('lang'),locale.slice(0,2));
   assert.equal(await page.locator('.unit select').count(),5);
   const samples=['15','15000','110','135','1,59','180'];
   for(const [i,value] of samples.entries()){
    if(i!==3)await unit(i).selectOption('1');
    await field(i).fill(value);
   }
   assert.equal(await result.textContent(),'LRINEC = 6 / 13');
   for(const i of [0,1,2,4,5]){
    await unit(i).selectOption('0');
    assert.equal(await result.textContent(),'LRINEC = 6 / 13');
    await unit(i).selectOption('1');
    assert.equal(await field(i).inputValue(),samples[i]);
   }
   await field(4).fill('1,6');
   assert.equal(await result.textContent(),'LRINEC = 8 / 13');
   await field(0).fill('1e2');
   assert.equal(await result.count(),0);
   assert.equal(await field(0).getAttribute('aria-invalid'),'true');
   assert.equal(await fields.first().locator('.warning').isVisible(),true);
   await unit(0).selectOption('0');
   assert.equal(await result.count(),0);
   await field(0).fill('149,9');
   assert.equal(await result.textContent(),'LRINEC = 4 / 13');
   await page.locator('#language').click();
   assert.equal(await result.textContent(),'LRINEC = 4 / 13');
   assert.equal(await field(4).inputValue(),'1,6');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
   await page.locator('.score-reset').click();
   assert.equal(await result.count(),0);
   assert.equal(await unit(4).inputValue(),'0');
   assert.equal(await field(4).inputValue(),'');
   assert.deepEqual(errors,[]);
   await page.close();
  }
  console.log('PASS UK/EN LRINEC offline laboratory forms, boundaries, unit toggles, invalidation, language and reset.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
