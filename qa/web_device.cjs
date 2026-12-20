'use strict';
// Exercise the delivered portable HTML without a server, CDN or network.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const file = pathToFileURL(path.resolve('browser/OrthoTrauma-1.3.0-offline.html')).href;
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
    const db=await page.evaluate(()=>globalThis.orthoAtlas);
    assert.equal(db.systems.length,17);
    const snapshot=()=>page.evaluate(()=>JSON.stringify([localStorage,sessionStorage]));
    const storageBefore=await page.evaluate(()=>[Object.keys(localStorage),Object.keys(sessionStorage)]);
    await page.evaluate(()=>location.hash='atlas');
    await page.waitForSelector('.atlas-list');
    await shot('atlas');
    await noOverflow('Atlas index');
    let total=0,unknown=0;
    for (const s of db.systems) {
      await page.evaluate(id=>location.hash='atlas/'+id,s.id);
      await page.waitForFunction(name=>document.querySelector('.atlas-heading h1')?.textContent===name,s.name);
      assert.deepEqual(await page.locator('main details a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href'))),s.sources.map(x=>x.url));
      await noOverflow(s.name);
      const beforeDecisions=await snapshot();
      const checked=await page.evaluate(({s,lang})=>{
        const query=q=>document.querySelector(q);
        const click=q=>query(q).click();
        let terminal=0,unsure=0;
        const verify=(ok,why)=>{if(!ok)throw Error(s.id+' '+why)};
        function walk(id,depth){
          const step=s.steps.find(x=>x.id===id);
          verify(document.documentElement.scrollWidth<=innerWidth+1,'overflow '+id);
          verify(document.querySelectorAll('.atlas-history button').length===depth,'path length '+id);
          if(!step){
            const r=s.results.find(x=>x.id===id);
            verify(query('#atlas-result').dataset.code===r.code,'result code '+id);
            const output=query('.atlas-surface').textContent;
            for(const key of ['title','why','check'])verify(output.includes(r[key][lang]),'missing '+key);
            verify(output.includes(s.safety[lang]),'missing safety');
            terminal++;return;
          }
          verify(query('#atlas-question').dataset.step===id,'wrong step');
          verify(query('#atlas-question').textContent===step.question[lang],'wrong language');
          click('#atlas-unsure');
          verify(query('#atlas-result').dataset.code==='?','unwarranted grade');
          verify(query('.atlas-surface').textContent.includes(step.hint[lang]),'uncertainty needs a next step');
          click('#atlas-back');unsure++;
          for (const [i,o] of step.options.entries()){
            const q='[data-choice="'+i+'"]';
            verify(query(q).textContent.includes(o.label[lang]),'wrong choice label');
            click(q);
            walk(o.to,depth+1);
            click('#atlas-back');
            verify(query('#atlas-question').dataset.step===id,'back');
          }
        }
        walk('start',0);
        return {terminal,unsure};
      },{s,lang});
      assert.equal(await snapshot(),beforeDecisions);
      total+=checked.terminal;
      unknown+=checked.unsure;
      if(s.id==='garden'||s.id==='gartland'){
        await page.evaluate(()=>{document.querySelector('.atlas-surface').scrollIntoView();window.scrollBy(0,-80)});
        await shot(s.id+'-question');
        if(s.id==='garden'){
          await page.click('[data-choice="1"]');
          await page.click('[data-choice="0"]');
          await page.waitForSelector('#atlas-result[data-code="III"]');
          await shot('garden-result');
          await page.click('[data-revise="0"]');
          assert.equal(await page.locator('.atlas-history button').count(),0);
        }
      }
    }
    assert.equal(total,75);assert.equal(unknown,51);
    assert.deepEqual(await page.evaluate(()=>[Object.keys(localStorage).filter(k=>k!=='ortho.recent'),Object.keys(sessionStorage)]),storageBefore);
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('ortho.recent'))),
      db.systems.slice(-12).reverse().map(s=>'atlas:'+s.id));
    console.log('PASS',lang,width,total,'outcome paths and',unknown,'uncertainty paths with revision, references, width, privacy');
    await page.evaluate(()=>location.hash='duty');
    await page.waitForSelector('.quick-tools');
    for(const a of lib.articles){
      await page.evaluate(id=>location.hash='article/'+id,a.id);
      await page.waitForFunction(title=>document.querySelector('article h1')?.textContent===title,a.title[lang]);
      assert.deepEqual(await page.locator('article .prose').allTextContents(),a.sections.map(s=>s.body[lang]));
      assert.deepEqual(await page.locator('article > p a').evaluateAll(as=>as.map(a=>a.getAttribute('href'))),a.sources.map(s=>s.url));
      assert.deepEqual(await page.locator('article .study a').evaluateAll(as=>as.map(a=>a.href)),(a.studies??(a.imaging?[a.imaging]:[])).flatMap(im=>[im.url,im.licenseUrl]));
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
    console.log('PASS',locale,width,scheme,'24 localized guides and sources, 32 and 34 bilateral findings, two exams each, history, clear, privacy');
  }finally{await context.close()}
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',headless:true});
  try{
    for(const locale of ['uk-UA','en-US']){
      await verify(browser,locale,360,800,'light');
      await verify(browser,locale,1366,900,'dark');
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
