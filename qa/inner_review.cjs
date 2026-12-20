'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const atlas=JSON.parse(fs.readFileSync('app/src/main/assets/atlas.json','utf8'));
// Real catalog captions and recorded UI states from 1.3 web artifact 17323179112.
// These fixtures never enter the app and make no claim about calculation accuracy.
const catalog=require('./score_ui.json');
async function mount(page){
 await page.evaluate(({atlas,catalog})=>{
  globalThis.orthoAtlas=atlas;
  const items=catalog.flatMap(g=>g.items);
  globalThis.orthoClinical={catalog,calculate(id,values,lang){
   return items.find(c=>c.id===id).samples[JSON.stringify(values)][lang];
  }};
 },{atlas,catalog});
}
async function review(page,width,locale,check){
 const go=async (id,selector)=>{
  await page.evaluate(id=>{location.hash=id},id);
  await page.waitForFunction(([hash,selector])=>location.hash==='#'+hash&&!!document.querySelector(selector),[id,selector]);
  await page.evaluate(async()=>{
   window.scrollTo(0,0);
   // Flush the restored reading offset before dispatching a new gesture.
   await new Promise(requestAnimationFrame);
   await new Promise(requestAnimationFrame);
  });
 };
 const snap=async name=>{
  await check(name+' '+width+' '+locale);
  if(width!==390)return;
  await page.mouse.move(0,0);
  const original=await page.locator('html').getAttribute('data-theme');
  for(const tone of ['light','dark']){
   await page.evaluate(tone=>{theme=tone;appearance()},tone);
   await page.screenshot({path:'review/ui-'+locale+'-'+name+'-'+tone+'.png',animations:'disabled'});
  }
  await page.evaluate(tone=>{theme=tone;appearance()},original);
 };
 await go('settings','main[data-view=settings] input[type=range]');
 await snap('settings');
 await go('calculators','main[data-view=calculators] .entry-row');
 assert.equal(await page.locator('.entry-row').count(),21);
 await snap('calculators');
 await page.locator('.entry-row .pin').first().click();
 await go('calc/shock','.score-form input[type=text]');
 await snap('calculator');
 const fields=page.locator('.score-form input');
 await fields.first().fill('108');
 await fields.nth(1).fill('90');
 await page.click('.score-progress button');
 assert.ok(await page.locator('.result.ready').isVisible());
 await snap('result');
 await go('calc/gcs','.score-form input[type=radio]');
 await snap('gcs');
 await go('duty','main[data-view=duty] .quick-tools');
 await snap('duty');
 await go('exam','.nv-form');
 await snap('exam');
 await go('atlas','.atlas-region');
 assert.equal(await page.locator('.atlas-region button').count(),atlas.regions.length+1);
 await snap('atlas');
 await page.click('[data-region=shoulder]');
 assert.equal(await page.locator('.atlas-list .entry-row').count(),atlas.systems.filter(s=>s.region==='shoulder').length);
 await page.locator('.atlas-list .pin').first().click();
 await page.click('#atlas-clear');
 await go('atlas/allman','#atlas-question');
 await snap('classification');
 await page.locator('.atlas-choices button').first().click();
 await page.locator('#atlas-back').click();
 assert.equal(await page.locator('#atlas-question').getAttribute('data-step'),'start');
 await go('library','main[data-view=library] .entry-row');
 await page.locator('.entry-row .pin').first().click();
 await snap('articles');
 await go('saved','main[data-view=saved] .saved-row');
 assert.equal(await page.locator('.saved-row').count(),3);
 await snap('saved');
 await page.evaluate(()=>{saved=[]});
 await go('website','.online-row');
 await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 assert.ok(await page.evaluate(()=>!document.body.classList.contains('dock-away') &&
    getComputedStyle(document.getElementById('nav')).opacity==='1' && scrollY>0),'browser list stays pinned');
 await page.waitForFunction(()=>getComputedStyle(document.body,'::after').opacity==='1');
 assert.ok(await page.evaluate(()=>['::before','::after'].every(edge=>{
    const style=getComputedStyle(document.body,edge);
    return style.backgroundImage.includes('linear-gradient')&&style.pointerEvents==='none'&&
      style.position==='fixed'&&parseFloat(style.width)>=document.documentElement.clientWidth;
 })), 'edge gradients span the visible width without blocking taps');
 await snap('browser-list');
 await go('article/ankle-fracture','.reader-tools');
 await snap('reader');
 if(width===390 && locale==='uk'){
  const cdp=await page.context().newCDPSession(page);
  try{
   await cdp.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-transparency',value:'reduce'}]});
   await page.waitForFunction(()=>matchMedia('(prefers-reduced-transparency: reduce)').matches);
   assert.ok(await page.evaluate(()=>['::before','::after'].every(edge=>getComputedStyle(document.body,edge).display==='none') &&
    ['.brand','.actions','.reader-tools','#nav'].every(selector=>{
     const style=getComputedStyle(document.querySelector(selector));
     return style.backgroundImage==='none' && style.backdropFilter==='none' && style.backgroundColor.startsWith('rgb(');
    })), 'reduced transparency applies to every reader control');
  }finally{
   await cdp.send('Emulation.setEmulatedMedia',{features:[]});
   await cdp.detach();
  }
 }
 const dock=page.locator('#nav');
 const scrolled=async dy=>{
  await page.evaluate(dy=>scrollBy(0,dy),dy);
  await page.waitForFunction(hidden=>document.body.classList.contains('dock-away')===hidden,dy>0);
 };
 const header=page.locator('header');
 const tools=page.locator('.reader-tools');
 const resting=(await tools.boundingBox()).y;
 const initial=await page.evaluate(()=>document.documentElement.scrollHeight);
 await scrolled(250);
 await page.waitForFunction(()=>getComputedStyle(document.getElementById('nav')).opacity==='0');
 await page.waitForFunction(()=>document.querySelector('header').getBoundingClientRect().bottom<=0 &&
     document.querySelector('.reader-tools').getBoundingClientRect().top<10);
 await page.waitForFunction(()=>getComputedStyle(document.body,'::after').opacity==='0' &&
     getComputedStyle(document.body,'::before').opacity==='0');
 assert.ok(await tools.isVisible());
 await page.waitForFunction(()=>Math.abs(document.querySelector('.reader-tools').getBoundingClientRect().top-4)<1);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollHeight),initial);
 await page.evaluate(()=>scrollBy(0,-4));
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 assert.ok(await page.evaluate(()=>document.body.classList.contains('dock-away')));
 await scrolled(-50);
 await page.waitForFunction(()=>getComputedStyle(document.getElementById('nav')).opacity==='1');
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('header')).opacity==='1' &&
    document.querySelector('.reader-tools').getBoundingClientRect().top>=65);
 await page.waitForFunction(()=>document.querySelector("header").getBoundingClientRect().top===0 && document.getElementById("nav").getBoundingClientRect().bottom<=innerHeight);
 await page.waitForFunction(()=>['::before','::after'].every(side=>getComputedStyle(document.body,side).opacity==='1'));
 assert.ok((await header.boundingBox()).y>=0 && resting>=65);
 assert.ok(await dock.evaluate(n=>n.getBoundingClientRect().bottom<=innerHeight));
 await scrolled(100);
 await page.evaluate(()=>scrollTo(0,0));
 await page.waitForFunction(()=>!document.body.classList.contains('dock-away'));
 await page.click('.reader-contents');
 await snap('contents');
 const ankle=await page.evaluate(()=>articles.find(a=>a.id==='ankle-fracture').sections.findIndex(s=>s.step===3));
 await page.locator('.reader-index button').nth(ankle+1).click();
 await page.waitForFunction(()=>getComputedStyle(document.getElementById('nav')).opacity==='0');
 assert.ok((await tools.boundingBox()).y<10);
 assert.ok(await page.evaluate(()=>document.activeElement.getBoundingClientRect().top>=document.querySelector('.reader-tools').getBoundingClientRect().bottom));
 await snap('operative-step');
 await page.locator('.reader-move').first().click();
 assert.ok(await page.evaluate(()=>document.body.classList.contains('dock-away')));
 await go('website','.online-row');
 assert.ok(!await page.evaluate(()=>document.body.classList.contains('dock-away')));
 await go('home','.launchers');
 assert.ok(!await page.evaluate(()=>document.body.classList.contains('dock-away')));
 console.log('PASS internal views, atlas filters, pins, calculator UI and dock reversal',width,locale);
}
module.exports={mount,review};
