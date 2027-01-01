'use strict';
// Run on the portable edition, offline. Mock only device effects, never form output.
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const url=pathToFileURL((require.main===module&&process.argv[2])||'web/OrthoTrauma-1.4.0-offline.html').href;
const dir=process.env.CAPTURE_DIR||'review';
fs.mkdirSync(dir,{recursive:true});
async function exercise(browser,lang,theme){
 const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,
  locale:lang==='uk'?'uk-UA':'en-US',hasTouch:true,isMobile:true,colorScheme:theme,offline:true});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
 page.setDefaultTimeout(12000);
 await page.addInitScript(()=>{
  window.vibrations=[];
  Object.defineProperty(navigator,'vibrate',{configurable:true,value:ms=>{vibrations.push(ms);return true}});
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.copied=text}}});
 });
 const q=selector=>page.locator(selector);
 const route=async (hash,selector)=>{
  await page.evaluate(async hash=>{
   if(location.hash==='#'+hash)return;
   await new Promise(resolve=>{
    window.addEventListener('hashchange',resolve,{once:true});
    location.hash=hash;
   });
  },hash);
  await q(selector).first().waitFor();
 };
 const snap=async name=>{
  const report=await page.evaluate(async()=>{
   await new Promise(requestAnimationFrame);
   await Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity)
    .map(a=>a.finished.catch(()=>{})));
   const size=el=>({width:el.offsetWidth,height:el.offsetHeight,left:el.offsetLeft,right:el.offsetLeft+el.offsetWidth});
   const nav=[...document.querySelectorAll('nav a,nav button:not([hidden])')].map(size);
   return {overflow:document.documentElement.scrollWidth-innerWidth,
    targets:nav.every(r=>r.width>=47&&r.height>=47),
    occluded:nav.some((r,i)=>nav.slice(i+1).some(b=>b.left<r.right-1&&b.right>r.left+1))};
  });
  assert.ok(report.overflow<2&&report.targets&&!report.occluded,name+' '+JSON.stringify(report));
  await page.screenshot({path:dir+'/'+lang+'-'+theme+'-quick-'+name+'.png',animations:'disabled'});
 };
 const value=key=>page.evaluate(k=>JSON.parse(localStorage.getItem('ortho.'+k)),key);
 await page.goto(url+'#calculators');
 assert.equal(await q('html').getAttribute('lang'),lang);
 assert.equal(await q('.pin-tool').count(),35);
 for(const id of ['rust','abi'])await q('[data-tool-pin="'+id+'"]').click();
 assert.deepEqual(await value('pins'),['abi','rust']);
 assert.equal(await value('saved'),null);
 await page.evaluate(()=>scrollTo(0,0));
 await snap('pins');
 await q('a[href="#calc/abi"]').click();
 const inputs=q('.score-form input');
 await inputs.first().waitFor();
 const before=await value('recent');
 assert.deepEqual(before,['abi'],'only the tool ID belongs to this visit');
 for(const [i,v] of ['115','105','120','125'].entries()){
  await inputs.nth(i).fill(v);
  if(i===3)assert.equal(await inputs.nth(i).getAttribute('enterkeyhint'),'done');
  await inputs.nth(i).press('Enter');
  if(i<3)assert.ok(await inputs.nth(i+1).evaluate(el=>el===document.activeElement));
 }
 await q('.result.ready:focus').waitFor();
 const result=await q('.result strong').textContent();
 assert.match(result,/0[.,]92/);
 const safety=await q('.result .warning').textContent();
 await q('.copy-score').click();
 const copied=await page.evaluate(()=>window.copied);
 assert.ok(copied.includes(result)&&copied.includes(safety));
 assert.deepEqual(await value('recent'),before);
 await snap('copy');
 await inputs.last().fill('');
 assert.equal(await q('.copy-score').count(),0);
 await route('home','.pinned-tools');
 await page.reload();
 assert.equal(await q('.pinned-tools a').count(),2);
 await route('article/distal-radius','.related-tools');
 assert.ok(await q('article[data-guide]').evaluate(el=>el.offsetWidth>=innerWidth-50),
    'a fallback font must not collapse the article to a single character');
 for(const [related,selector] of [['atlas/wrist','.atlas-surface'],['exam','#nv-stage'],['calc/QuickDASH','.score-form']]){
  await q('.related-tools a[href="#'+related+'"]').click();
  await q(selector).waitFor();
  await q('.back-link[href="#article/distal-radius"]').click();
  await q('article[data-guide=distal-radius]').waitFor();
 }
 await snap('links');
 await q('.plate-open').first().click();
 await q('.compare-images').click();
 const pair=q('.paired .study-scroll');
 assert.equal(await pair.count(),2);
 assert.equal(await q('.image-choice option').count(),125);
 await q('.image-choice').selectOption('study_radius');
 await page.setViewportSize({width:844,height:390});
 await page.evaluate(()=>Promise.all([...document.querySelectorAll('.paired img')].map(i=>i.decode())));
 const panes=await pair.evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect()));
 assert.ok(panes[0].right<=panes[1].left&&panes[1].right<=844&&panes[1].height>180);
 await snap('pair');
 await q('.second-zoom').click();
 assert.equal(await pair.nth(1).getAttribute('data-zoomed'),'');
 assert.equal(await pair.first().getAttribute('data-zoomed'),null);
 await q('.image-choice').selectOption('guide_radius_plate');
 assert.equal(await pair.nth(1).getAttribute('data-zoomed'),null);
 await q('.compare-images').click();
 assert.equal(await q('.study-scroll').count(),1);
 await page.keyboard.press('Escape');
 await q('.study-viewer').waitFor({state:'detached'});
 await page.setViewportSize({width:390,height:844});
 // A landscape modal may have already collapsed the dock. Start a fresh gesture
 // after portrait layout, then wait for the actual compact position, not a stale class.
 await page.waitForFunction(()=>innerWidth===390&&innerHeight===844);
 await page.evaluate(async()=>{
  await new Promise(requestAnimationFrame);
  window.scrollTo(0,0);
  await new Promise(requestAnimationFrame);
  await new Promise(requestAnimationFrame);
 });
 const settled=async (collapsed,top)=>page.waitForFunction(([hidden,y])=>
  document.body.classList.contains('dock-away')===hidden&&
  Math.abs(document.querySelector('.reader-tools').getBoundingClientRect().top-y)<1,
  [collapsed,top]);
 await settled(false,70);
 await page.evaluate(()=>document.querySelectorAll('article > h2')[4].scrollIntoView());
 await settled(true,4);
 const down=await page.evaluate(()=>scrollY);
 assert.ok(down>500);
 await page.evaluate(()=>scrollBy(0,-160));
 await settled(false,70);
 const y=await page.evaluate(()=>scrollY);
 assert.equal(down-y,160);
 await route('home','.continue-guide');
 assert.ok((await value('recent')).includes('atlas:wrist'));
 await snap('home');
 await page.reload();
 await q('.continue-guide').click();
 await q('.reader-tools').waitFor();
 const restored=await page.evaluate(()=>scrollY);
 assert.ok(Math.abs(y-restored)<15,'restore '+[y,restored]);
 await q('#to-top').click();
 await page.waitForFunction(()=>scrollY===0);
 await route('settings','#left-hand');
 await q('#left-hand').check();
 assert.ok(await page.evaluate(()=>document.querySelector('.actions').getBoundingClientRect().left<
  document.querySelector('.brand').getBoundingClientRect().left));
 await q('#feedback').uncheck();
 await page.reload();
 assert.ok(await q('#left-hand').isChecked());
 assert.ok(!await q('#feedback').isChecked());
 await q('#left-hand').evaluate(el=>el.scrollIntoView({block:'center'}));
 await page.waitForTimeout(260);
 await snap('hand');
 await q('#nav a[href="#calculators"]').click();
 await q('[data-tool-pin=abi]').waitFor();
 assert.equal(await page.evaluate(()=>vibrations.length),0);
 await route('settings','#feedback');
 await q('#feedback').check();
 assert.deepEqual(await page.evaluate(()=>vibrations),[9]);
 await q('#remember-recent').uncheck();
 await route('calc/abi','.score-form');
 await route('home','.pinned-tools');
 assert.equal(await value('recent'),null);
 assert.equal(await value('reading'),null);
 assert.deepEqual(await value('pins'),['abi','rust']);
 await route('calculators','[data-tool-pin=abi]');
 await q('[data-tool-pin=abi]').click();
 assert.deepEqual(await value('pins'),['rust']);
 assert.deepEqual(errors,[]);
 console.log('PASS',lang,theme,'10 quick actions, 125 alternative images, reading delta',restored-y);
 await page.close();
}
async function verifyQuickActions(browser){
 for(const lang of ['uk','en'])for(const theme of ['light','dark'])await exercise(browser,lang,theme);
}
module.exports=verifyQuickActions;
if(require.main===module)(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
 try{await verifyQuickActions(browser)}finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
