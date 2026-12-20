'use strict';
// Repeated local edits exercise the live region and the toolbar ResizeObserver.
// Collect Chromium's counters after GC, independent of the device memory budget.
const assert = require('node:assert/strict');
const {chromium} = require('playwright-core');
const {pathToFileURL} = require('node:url');

async function run(page){
  const cdp = await page.context().newCDPSession(page);
  async function snapshot(){
    await page.evaluate(async()=>{
      await new Promise(requestAnimationFrame);
      await new Promise(requestAnimationFrame);
    });
    await cdp.send('HeapProfiler.collectGarbage');
    const {nodes,jsEventListeners} = await cdp.send('Memory.getDOMCounters');
    return {nodes,jsEventListeners};
  }
  const stress = n=>page.evaluate(n=>{
    const q=s=>document.querySelector(s);
    let unchanged=true, correct=true, edits=0;
    function set(input,value){
      input.value=value;
      input.dispatchEvent(new Event('input',{bubbles:true}));
      edits++;
    }
    for(let k=0;k<n;k++){
      const initial=q('.result p'), fields=[...document.querySelectorAll('.score-form input')];
      for(const [i,v] of ['115','105','120'].entries())set(fields[i],v);
      unchanged=unchanged&&initial===q('.result p');
      set(fields[3],'125');
      correct=correct&&q('.result.ready strong')?.textContent==='ABI = 0,92';
      set(fields[3],'');
      correct=correct&&!q('.result.ready strong')&&q('.score-progress button').disabled;
      q('.score-reset').click();
      correct=correct&&q('.score-count').textContent==='0 / 4';
    }
    return {edits,unchanged,correct};
  },n);
  await stress(4);
  const before=await snapshot(),result=await stress(100),after=await snapshot();
  console.log(JSON.stringify({before,result,after}));
  assert.ok(result.correct&&result.unchanged);
  assert.ok(after.nodes<=before.nodes+10&&after.jsEventListeners<=before.jsEventListeners);
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
  try{
    const page=await browser.newPage({viewport:{width:412,height:915},isMobile:true,hasTouch:true,locale:'uk-UA',offline:true});
    await page.goto(pathToFileURL(process.argv[2]||'web/OrthoTrauma-1.3.0-offline.html').href+'#calc/abi');
    await run(page);
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
