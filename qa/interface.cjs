'use strict';
// Run after web/assemble.py. Exercise the production clinical engine offline.
const {chromium} = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {pathToFileURL} = require('node:url');
const url = pathToFileURL('web/OrthoTrauma-1.3.0-offline.html').href;
const screens = [
  [320,640,130,'dark'], [390,844,100,'light'], [390,844,100,'dark'],
  [844,390,130,'amoled'], [768,1024,130,'light'], [1280,820,85,'dark']
];
async function audit(browser,lang,[width,height,font,theme]) {
  const phone = width===390;
  const page = await browser.newPage({viewport:{width,height},offline:true,isMobile:width<900,
    hasTouch:width<900,deviceScaleFactor:phone?2:1,locale:lang==='uk'?'uk-UA':'en-GB'});
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.setDefaultTimeout(5000);
  await page.addInitScript(prefs=>{
    for(const [key,value] of Object.entries(prefs))localStorage.setItem('ortho.'+key,JSON.stringify(value));
  },{font,theme,lang});
  await page.goto(url);
  const routes=await page.evaluate(()=>[
    'home','website','library','atlas','duty','exam','calculators','settings','saved',
    ...orthoClinical.catalog.flatMap(g=>g.items.map(i=>'calc/'+i.id)),
    ...orthoAtlas.systems.map(i=>'atlas/'+i.id), ...orthoLibrary.articles.map(i=>'article/'+i.id)
  ]);
  const capture=async name=>{
    if(phone)await page.screenshot({path:'review/'+lang+'-'+theme+'-'+name+'.png',animations:'disabled'});
  };
  for(const route of routes){
    const report=await page.evaluate(async route=>{
      if(location.hash!=='#'+route)await new Promise(resolve=>{
        window.addEventListener('hashchange',()=>resolve(),{once:true});
        location.hash=route;
      });
      await new Promise(requestAnimationFrame);
      const dockNode=document.getElementById("nav");
      await Promise.all(dockNode.getAnimations().map(animation=>animation.finished.catch(()=>{})));
      const main=document.querySelector('main');
      const rect=s=>document.querySelector(s).getBoundingClientRect();
      const header=rect('header .actions'), dock=rect('#nav');
      const clips=[...main.querySelectorAll('button,a,h1,h2,legend,label,fieldset')]
        .filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+2).map(e=>e.textContent.slice(0,45));
      return {view:main.dataset.view,overflow:document.documentElement.scrollWidth-innerWidth,
        heading:main.querySelector('h1')?.textContent,clips,
        covered:main.firstElementChild.getBoundingClientRect().top<header.bottom-1,
        outside:dock.bottom>innerHeight+1||dock.left<0||header.right>innerWidth+1,
        lang:document.documentElement.lang,theme:document.documentElement.dataset.theme};
    },route);
    const info=JSON.stringify({width,height,route,report});
    assert.ok(report.heading && report.lang===lang && report.theme===theme,info);
    assert.ok(!report.clips.length && report.overflow<=1 && !report.covered && !report.outside,info);
    if(['home','library','website','atlas','calc/gcs','atlas/garden','settings','duty','exam','saved','calculators'].includes(route))
      await capture(route.replace('/','-'));
    if(route==='article/distal-radius'){
      await capture('reader');
      await page.locator('.plate-open').first().click();
      await page.locator('.study-viewer img').evaluate(img=>img.decode());
      await capture('diagram');
      await page.keyboard.press('Escape');
      await page.waitForSelector('dialog[open]',{state:'detached'});
    }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS',lang,width,height,font,theme,routes.length,'routes');
  await page.close();
}
(async()=>{
  fs.mkdirSync('review',{recursive:true});
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
  try{for(const lang of ['uk','en'])for(const size of screens)await audit(browser,lang,size)}
  finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
