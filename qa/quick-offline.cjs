// Run separately: needs clipboard permissions in a fresh, private Chromium context.
// Serve only the self-contained document over ephemeral loopback, with no other resources.
'use strict';
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const html=fs.readFileSync(process.argv[2]||'web/OrthoTrauma-1.4.0-offline.html');
const server=http.createServer((request,response)=>{
 if(request.url!=='/'){response.writeHead(404);return response.end()}
 response.writeHead(200,{'Content-Type':'text/html;charset=utf-8'});response.end(html);
});
async function exercise(browser,lang,origin){
 const context=await browser.newContext({locale:lang,permissions:['clipboard-read','clipboard-write'],
  viewport:{width:320,height:700},isMobile:true,hasTouch:true});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.setDefaultTimeout(10000);
 const q=s=>page.locator(s);
 await page.goto(origin+'/#notes');
 await q('[data-template=imaging]').click();
 const sample='DUMMY-7 · знимок / image · '+lang;
 await q('[data-field=site]').fill(sample);
 await q('.otn-primary').click();
 await q('.otn-verify input').check();
 await q('[data-export=copy]').click();
 await page.waitForFunction(async text=>(await navigator.clipboard.readText()).includes(text),sample);
 const copied=await page.evaluate(()=>navigator.clipboard.readText());
 assert.ok(copied.includes(lang.startsWith('uk')?'Не вказано':'Not recorded'));
 await q('.otn-back').click();
 await q('.otn-back').click();
 await q('dialog[open] .otn-danger').click();
 await q('.otn-tile').first().waitFor();
 console.log('PASS',lang,'reviewed note and explicit gaps in isolated clipboard');
 await page.goto(origin+'/#calc/abi');
 for(const [i,v] of ['115','105','120','125'].entries())await q('.score-form input').nth(i).fill(v);
 const expected=await page.evaluate(()=>['ABI',...Array.from(document.querySelectorAll('.result strong,.result p'),el=>el.textContent)].join('\n'));
 await q('.copy-score').click();
 await page.waitForFunction(async expected=>(await navigator.clipboard.readText())===expected,expected);
 console.log('PASS',lang,'real isolated clipboard with explanation and warning');
 await page.evaluate(()=>{
  Object.defineProperty(navigator,'clipboard',{value:undefined});
  Object.defineProperty(navigator,'vibrate',{value:undefined});
  document.execCommand=()=>false;
 });
 await q('.copy-score').click();
 assert.equal(await q('.copy-fallback').inputValue(),expected);
 assert.ok(await q('.copy-fallback').evaluate(el=>el.selectionStart===0&&el.selectionEnd===el.value.length));
 await q('.score-form input').last().fill('');
 assert.equal(await q('.copy-fallback').count(),0);
 const report=await page.evaluate(async()=>{
  const go=async hash=>{
   if(location.hash===hash)return;
   await new Promise(r=>{window.addEventListener('hashchange',r,{once:true});location.hash=hash});
  };
  const ids=new Set();
  let links=0,pictures=0;
  const q=s=>document.querySelector(s);
  const verify=(v,label)=>{if(!v)throw Error(location.hash+' '+label)};
  for(const guide of orthoLibrary.articles){
   const source='#article/'+guide.id;
   await go(source);
   const targets=[...orthoShortcuts[guide.id]];
   if(['distal-radius','dislocations'].includes(guide.id))targets.push('procedure/ketamine');
   verify(document.querySelectorAll('.related-tools a').length===targets.length,'missing shortcuts');
   for(let i=0;i<targets.length;i++){
    const link=document.querySelectorAll('.related-tools a')[i],target=targets[i];
    const procedural=target==='procedure/ketamine';
    const destination=procedural?'#'+target:target==='exam'?'#exam':target.startsWith('atlas:')?'#atlas/'+target.split(':')[1]:'#calc/'+target;
    verify(link.hash===destination,'shortcut '+target);
    await new Promise(r=>{window.addEventListener('hashchange',r,{once:true});link.click()});
    verify(q(procedural?'.procedure-card':target==='exam'?'#nv-stage':target.startsWith('atlas:')?'.atlas-surface':'.score-form'),'destination '+target);
    const back=q('.back-link');
    verify(back?.hash===source,'lost source');
    await new Promise(r=>{window.addEventListener('hashchange',r,{once:true});back.click()});
    verify(q('article').dataset.guide===guide.id,'return '+target);
    links++;
   }
   const images=Array.from(document.querySelectorAll('article img[data-image]'));
   for(const image of images){
    const own=image.dataset.image;
    ids.add(own);
    image.closest('button').click();
    const viewer=q('dialog[open]');
    viewer.querySelector('.compare-images').click();
    const select=viewer.querySelector('.image-choice');
    const options=Array.from(select.options,o=>o.value);
    verify(options.length===125&&!options.includes(own)&&new Set(options).size===125,'alternative images');
    verify(viewer.querySelectorAll('.paired img').length===2,'pair');
    if(guide.studies){
     const siblings=images.map(im=>im.dataset.image).filter(id=>id!==own);
     verify(options.slice(0,siblings.length).join()===siblings.join(),'local series first');
     await Promise.all(Array.from(viewer.querySelectorAll('.paired img'),image=>image.decode()));
     const url=id=>images.find(img=>img.dataset.image===id).src;
     verify(viewer.querySelector('.paired img').src===url(own),'original image');
     verify(viewer.querySelectorAll('.paired img')[1].src===url(siblings[0]),'paired image');
    }
    viewer.querySelector('.compare-images').click();
    await new Promise(r=>{viewer.addEventListener('close',r,{once:true});viewer.close()});
    pictures++;
   }
  }
  await go('#settings');
  const recent=JSON.parse(localStorage.getItem('ortho.recent'));
  verify(recent.length===12&&new Set(recent).size===12,'history cap');
  return {pictures,unique:ids.size,links};
 });
 assert.equal(report.unique,126);
 assert.equal(report.pictures,126);
 assert.equal(report.links,await page.evaluate(()=>Object.values(orthoShortcuts).flat().length+2));
 assert.equal(await q('dialog').count(),0);
 page.once('dialog',d=>d.accept());
 await q('#clear-recent').click();
 assert.ok(await page.evaluate(()=>!localStorage.getItem('ortho.recent')&&!localStorage.getItem('ortho.reading')));
 assert.deepEqual(errors,[]);
 console.log('PASS',lang,'clipboard fallback, clearing history, all linked returns and comparisons',report);
 await context.close();
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
 try{
  for(const lang of ['uk-UA','en-GB'])await exercise(browser,lang,'http://127.0.0.1:'+server.address().port);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
