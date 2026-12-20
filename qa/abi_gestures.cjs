'use strict';
// Optional check of the portable build, independent of the Android packaging tasks.
// Run from the project root with Playwright Core and CHROME_BIN.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const file=pathToFileURL(process.argv[2]||'web/OrthoTrauma-1.3.0-offline.html').href;
async function swipe(cdp,page,from,to){
  const send=(type,y)=>cdp.send('Input.dispatchTouchEvent',{
    type,touchPoints:y==null?[]:[{x:180,y,id:1}]
  });
  await send('touchStart',from);
  for(let step=1;step<=10;step++){
    await send('touchMove',from+(to-from)*step/10);
    await page.evaluate(()=>new Promise(requestAnimationFrame));
  }
  // Hold before lifting to distinguish direction changes from momentum.
  await page.waitForTimeout(170);
  await send('touchEnd');
}
async function test(browser,lang,theme){
  const page=await browser.newPage({
    viewport:{width:412,height:915},locale:lang,colorScheme:theme,deviceScaleFactor:2,
    hasTouch:true,isMobile:true,offline:true
  });
  const cdp=await page.context().newCDPSession(page);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await page.goto(file+'#calc/abi');
  await page.waitForSelector('.score-tools');
  const layout=()=>page.evaluate(async()=>{
    await new Promise(requestAnimationFrame);
    await Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity)
      .map(a=>a.finished.catch(()=>{})));
    const rect=s=>document.querySelector(s).getBoundingClientRect();
    return {offset:scrollY,top:rect('.score-tools').top,header:rect('header .actions').bottom,
      bottom:rect('#nav').top,form:rect('.score-form').top+scrollY,height:document.documentElement.scrollHeight};
  });
  const before=await layout();
  await swipe(cdp,page,715,405);
  await page.waitForSelector('body.dock-away',{timeout:5000});
  const down=await layout();
  await swipe(cdp,page,430,540);
  await page.waitForSelector('body:not(.dock-away)',{timeout:5000});
  const up=await layout();
  assert.ok(down.offset>before.offset&&up.offset<down.offset&&up.offset>40,JSON.stringify({before,down,up}));
  assert.ok(down.top<=5&&down.header<=0&&down.bottom>=914);
  assert.equal(before.top,up.top);
  assert.equal(before.bottom,up.bottom);
  for(const state of [down,up]){
    assert.equal(state.form,before.form);
    assert.equal(state.height,before.height);
  }
  const field=page.locator('form input').last();
  await field.focus();
  await page.setViewportSize({width:412,height:350});
  await page.waitForFunction(()=>{
    const r=document.activeElement.getBoundingClientRect();
    return r.top>=document.querySelector('.score-tools').getBoundingClientRect().bottom &&
      r.bottom<=Math.min(innerHeight,document.querySelector('#nav').getBoundingClientRect().top);
  },null,{timeout:5000});
  await layout();
  const stable=await page.evaluate(()=>{
    const r=document.activeElement.getBoundingClientRect();
    return r.top>=document.querySelector('.score-tools').getBoundingClientRect().bottom &&
      r.bottom<=Math.min(innerHeight,document.querySelector('#nav').getBoundingClientRect().top);
  });
  assert.ok(stable,'Active field must remain clear after the toolbar settles');
  await field.fill('125');
  await page.setViewportSize({width:412,height:915});
  await layout();
  assert.equal(await field.inputValue(),'125');
  assert.equal(await page.textContent('.score-count'),'1 / 4');
  assert.deepEqual(errors,[]);
  console.log('PASS',lang,theme,JSON.stringify({before,down,up}));
  await page.close();
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
  try{
    await test(browser,'uk-UA','light');
    await test(browser,'en-US','dark');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
