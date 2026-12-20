'use strict';
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright-core');
const html=pathToFileURL(process.argv[2]||'web/OrthoTrauma-1.3.0-offline.html').href;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
 try{
  for(const [lang,width,theme] of [['uk',320,'light'],['en',390,'dark'],['uk',960,'amoled']]){
   const p=await browser.newPage({viewport:{width,height:800},isMobile:true,hasTouch:true,offline:true});
   p.setDefaultTimeout(6000);
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
   await p.addInitScript(data=>{
    for(const [k,v] of Object.entries(data))localStorage.setItem('ortho.'+k,JSON.stringify(v));
   },{lang,theme,font:130});
   await p.goto(html+'#duty');
   const go=async id=>{
    await p.evaluate(id=>new Promise(done=>{
     addEventListener('hashchange',()=>requestAnimationFrame(()=>done()),{once:true});
     location.hash='procedure/'+id;
    }),id);
   };
   const fit=async id=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' overflows at '+width);
   const qa=await p.evaluate(lang=>{
    const api=globalThis.orthoClinical,d=api.procedures(lang);
    return [d.topics.length,d.tourniquet.length,d.topics.flatMap(t=>t.plates).length,
     d.topics.every(t=>t.sources.length&&t.sources.every(r=>r.href.startsWith('https://'))),
     api.lidocaineLeft(25,20.1),api.lidocaineLeft(50,150),api.lidocaineLeft(250.01,0)];
   },lang);
   assert.deepEqual(qa,[10,10,12,true,54,0,null]);
   await p.locator('main a[href="#procedure/tourniquet"]').first().click();
   await p.waitForSelector('.procedure-image');
   assert.equal(await p.locator('.procedure-card').count(),10);
   let count=0;
   const checkImages=async()=>{
    count+=await p.locator('.procedure-image img').evaluateAll(async imgs=>{
     for(const i of imgs){await i.decode();if(!i.naturalWidth||!i.alt)throw Error('invalid procedure image')}
     return imgs.length;
    });
   };
   await checkImages();await fit('tourniquet');
   for(const id of ['safety','digit','radius','shoulder','hand','hip','child','review','ketamine','last']){
    await go(id);
    await checkImages();await fit(id);
    assert.ok(await p.locator('main a[href^="https:"]').count(),id+' references');
    if(id==='digit'){
     await p.locator('.procedure-image').first().click();
     await p.waitForSelector('dialog[open]');
     await p.keyboard.press('Escape');
    }
    if(id==='ketamine'){
     const tabs=p.locator('main .quick-tools button');
     assert.equal(await tabs.count(),4);
     for(const [n,parts] of [[1,6],[2,5],[3,2],[0,7]]){
      await tabs.nth(n).click();
      assert.equal(await p.locator('.procedure-steps section').count(),parts);
      await fit('ketamine '+n);
     }
    }
    if(id==='last'){
     const text=await p.locator('main').innerText();
     assert.match(text,/<1 (мкг|microgram)/);
     assert.match(text,/(понад|more than) 15/);
    }
   }
   assert.equal(count,15);
   await go('dose');
   const input=p.locator('.procedure-card input'),out=p.locator('output');
   await input.first().fill('25');await input.last().fill('20,1');
   assert.match(await out.innerText(),/≤ 54 .*5[.,]4 .*2[.,]7 /);
   await input.last().fill('75');assert.match(await out.innerText(),/LAST/);
   await input.last().fill('-1');assert.doesNotMatch(await out.innerText(),/≤/);
   await fit('dose');
   assert.deepEqual(errors,[]);
   console.log('PASS procedures',lang,width,theme,count,'images, LAST, ketamine tabs, lidocaine, tourniquet');
   await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
