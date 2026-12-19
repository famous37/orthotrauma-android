'use strict';
// Exercise the delivered portable HTML without a server, CDN or network.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const file = pathToFileURL(path.resolve('browser/OrthoTrauma-1.2.0-offline.html')).href;
const output = 'screens';
fs.mkdirSync(output,{recursive:true});

async function verify(browser,locale,width,height,scheme){
  const context=await browser.newContext({locale,viewport:{width,height},colorScheme:scheme,offline:true});
  const page=await context.newPage();
  const lang=locale.slice(0,2);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  page.setDefaultTimeout(5000);
  const shot=name=>page.screenshot({path:path.join(output,lang+'-'+width+'-'+name+'.png')});
  const noOverflow=async(name)=>{
    const delta=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    assert.ok(delta<=1,name+' overflow '+delta+' px');
  };
  try{
    await page.goto(file+'#duty');
    await page.waitForSelector('.quick-tools');
    const lib=await page.evaluate(()=>globalThis.orthoLibrary);
    assert.equal(await page.getAttribute('html','lang'),lang);
    await noOverflow('on call');
    await shot('duty');
    for(const a of lib.articles){
      await page.evaluate(id=>location.hash='article/'+id,a.id);
      await page.waitForFunction(title=>document.querySelector('article h1')?.textContent===title,a.title[lang]);
      assert.deepEqual(await page.locator('article .prose').allTextContents(),a.sections.map(s=>s.body[lang]));
      assert.deepEqual(await page.locator('article a').evaluateAll(as=>as.map(a=>a.getAttribute('href'))),a.sources.map(s=>s.url));
      await noOverflow(a.id);
      if(a.id==='pelvis')await shot('guide');
    }
    await page.evaluate(()=>location.hash='exam');
    await page.waitForSelector('#nv-stage');
    const storage=()=>page.evaluate(()=>JSON.stringify([localStorage,sessionStorage]));
    const initial=await storage();
    for(const region of lib.duty.nv.regions){
      await page.selectOption('#nv-region',region.id);
      await page.selectOption('#nv-affected','left');
      for(const [i,stage] of ['initial','post-splint'].entries()){
        await page.selectOption('#nv-stage',stage);
        for(const [j,side] of ['left','right'].entries()){
          await page.click('[data-side="'+side+'"]');
          for(const f of region.fields){
            const selector='#nv-field-'+f.id;
            assert.equal(await page.inputValue(selector),'');
            const options=lib.duty.nv.options[f.type];
            await page.selectOption(selector,options[(i+j)%options.length].id);
          }
          await noOverflow(region.id+' '+side);
        }
        assert.equal(await page.isEnabled('#nv-record'),true);
        await page.click('#nv-record');
        assert.equal(await page.locator('.nv-table tbody tr').count(),2*region.fields.length);
        assert.equal(await page.locator('.nv-table .changed').count(),i*2*region.fields.length);
        assert.ok((await page.locator('.nv-info').last().textContent()).includes((2*region.fields.length)+' / '+(2*region.fields.length)));
        await noOverflow('full comparison');
      }
      await page.locator('.nv-table').first().scrollIntoViewIfNeeded();
      await page.evaluate(()=>document.querySelector('.nv-table').scrollIntoView({block:'start'}));
      await page.evaluate(()=>window.scrollBy(0,-90));
      await shot(region.id);
      await page.locator('#nv-history .toolbar button').first().click();
      assert.equal(await page.locator('.nv-info').count(),1);
      await page.locator('#nv-history .toolbar button').last().click();
      assert.equal(await page.locator('.nv-info').count(),2);
      page.once('dialog',d=>d.accept());
      await page.click('#nv-reset');
      assert.equal(await page.inputValue('#nv-region'),'');
      assert.equal(await storage(),initial);
    }
    assert.deepEqual(errors,[]);
    console.log('PASS',locale,width,scheme,'16 localized guides and sources, 32 and 34 bilateral findings, two exams each, history, clear, privacy');
  }finally{await context.close()}
}
(async()=>{
  const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true});
  try{
    for(const locale of ['uk-UA','en-US']){
      await verify(browser,locale,360,800,'light');
      await verify(browser,locale,1366,900,'dark');
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
