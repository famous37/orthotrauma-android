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
   const dialog=p.locator('.article-calculation');
   const run=async (id,data,expected,capture=false)=>{
    await p.locator('.article-tool[data-tools~="'+id+'"]').click();
    const route=id.endsWith('-iv')?0:id.endsWith('-im')?1:-1;
    if(route!==-1)await dialog.locator('.calculation-routes button').nth(route).click();
    const fields=dialog.locator('form input:not([type=checkbox]),form select');
    assert.equal(await fields.count(),data.length);
    for(let i=0;i<data.length;i++){
     const field=fields.nth(i);
     if(await field.evaluate(e=>e.tagName==='SELECT'))await field.selectOption(data[i]);
     else await field.fill(data[i]);
    }
    const box=dialog.locator('input[type=checkbox]');
    const submit=dialog.locator('.calculation-run');
    const out=dialog.locator('output');
    if(await box.count()){
     await submit.click();assert.equal(await out.locator('strong').count(),0);
     await box.check();
    }
    await submit.click();
    assert.match(await out.innerText(),expected,id);
    if(id==='crush')assert.equal(await out.locator('.urine-axis b').count(),1);
    if(id==='polytrauma')assert.equal(await dialog.locator('.txa-steps li').count(),2);
    assert.ok(await dialog.locator('.calculation-body').evaluate(e=>e.scrollWidth<=e.clientWidth+1),id+' layout');
    if(capture){
     require('node:fs').mkdirSync('review',{recursive:true});
     await p.screenshot({path:'review/article-'+id+'-'+lang+'-'+theme+'.png',animations:'disabled'});
    }
    if(id==='glucose')await fields.first().selectOption('50');
    else await fields.first().fill('7e1');
    assert.ok(await out.isHidden());
    if(await box.count())assert.ok(!await box.isChecked());
    await submit.click();
    assert.equal(await out.locator('strong').count(),0);
    if(route!==-1){
     await dialog.locator('.calculation-routes button').nth(1-route).click();
     assert.equal(await fields.first().inputValue(),'');
     assert.ok(await out.isHidden());
    }
    await p.keyboard.press('Escape');
    await dialog.waitFor({state:'detached'});
    await fit(id);
   };
   await go('ketamine');
   const tabs=p.locator('.quick-tools button');
   assert.equal(await p.locator('.article-tool').count(),0);
   await tabs.nth(1).click();
   await run('adult-iv',['36','70','10'],/70 (мг|mg).*7 (мл|mL)/,true);
   await run('adult-im',['36','70','100'],/280 (мг|mg).*2[.,]8 (мл|mL)/);
   await run('pain',['36','70','0,2','10'],/14 (мг|mg).*1[.,]4 (мл|mL)/);
   await tabs.nth(2).click();
   assert.equal(await p.locator('.sedation-bands .time-axis').count(),4);
   await p.locator('.sedation-bands').screenshot({path:'review/timing-'+lang+'-'+theme+'.png',animations:'disabled',style:'header,nav{visibility:hidden}'});
   await run('child-iv',['48','20','1.5','10'],/30 (мг|mg).*3 (мл|mL)/,true);
   await run('child-im',['48','20','50'],/80 (мг|mg).*1[.,]6 (мл|mL)/);
   await tabs.nth(3).click();
   assert.equal(await p.locator('.article-tool').count(),0);
   await go('hip');
   await run('hip-adult',['60','60','60'],/30 (мл|mL).*75 (мг|mg)/);
   await run('hip-child',['8','30'],/19 (мл|mL).*38 (мг|mg)/);
   await go('last');
   await run('last',['20'],/300 (мл|mL)/);
   for(const [id,v,expected] of [['crush',['70','35','30'],/70 (мл|mL)/],
     ['spine',['120','60'],/MAP ≈ 80/],['polytrauma',['50'],/6[.,]25 (мл|mL)/]]){
    await p.goto(html+'#article/'+id);
    await p.waitForSelector('.article-tool');
    if(id==='crush')await run('glucose',['20'],/20% · 125 (мл|mL)/,true);
    await run(id,v,expected,true);
   }
   await p.goto(html+'#article/dislocations');
   await p.locator('.related-tools a[href="#procedure/ketamine"]').click();
   await p.locator('.section-heading .back-link').click();
   await p.waitForURL(html+'#article/dislocations');
   await p.goto(html+'#settings');
   assert.match(await p.locator('.developer-role').innerText(),/розробник|App Developer/);
   assert.ok(await p.evaluate(()=>!JSON.stringify(localStorage).includes('7e1')));
   console.log('PASS 12 article calculations, invalidation, ketamine routes, diagrams, return and credit',lang,theme);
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
