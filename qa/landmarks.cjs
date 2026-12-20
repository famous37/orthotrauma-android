'use strict';
// Exercise every numbered landmark from the offline document, with the network disabled.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const url=pathToFileURL((require.main===module&&process.argv[2])||'web/OrthoTrauma-1.3.0-offline.html').href;
async function test(browser,lang,width,height,font,theme){
 const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,offline:true});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())});
 await page.addInitScript(prefs=>{
  for(const [key,val] of Object.entries(prefs))localStorage.setItem('ortho.'+key,JSON.stringify(val));
 },{lang,font,theme});
 await page.goto(url);
 const counts=await page.evaluate(async lang=>{
  const tick=()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
  const close=async dialog=>{
   const closed=new Promise(done=>dialog.addEventListener('close',done,{once:true}));
   dialog.close();await closed;
  };
  let plates=0,marks=0,credits=0;
  for(const a of orthoLibrary.articles){
   await new Promise(done=>{window.addEventListener('hashchange',done,{once:true});location.hash='article/'+a.id});
   const ensure=(ok,msg)=>{if(!ok)throw Error(a.id+' '+msg)};
   const panels=document.querySelectorAll('article .study');
   for(const p of panels){
    const note=p.querySelector('.image-credit');
    ensure(note && !note.open && !note.querySelector('a').getClientRects().length,'source visible initially');
    note.querySelector('summary').click();
    ensure(note.open && note.querySelectorAll('a').length===2 && note.querySelector('a').getClientRects().length,'missing source');
    note.querySelector('summary').click();
    credits++;
   }
   const figures=a.sections.filter(s=>s.figure).map(s=>s.figure);
   const blocks=document.querySelectorAll('article figure');
   ensure(figures.length===blocks.length && figures.length,'figure count');
   for(const [i,fig] of figures.entries()){
    const plate=blocks[i], keys=plate.querySelectorAll('li button');
    ensure(keys.length===fig.markers.length,'legend length');
    await plate.querySelector('img').decode();
    keys[keys.length-1].click();
    const modal=plate.querySelector('dialog[open]');
    const toggles=modal.querySelectorAll('.viewer-key button');
    const marker=modal.querySelector('.landmark-ring');
    const image=modal.querySelector('.study-scroll img');
    await image.decode();await tick();
    ensure(toggles.length===keys.length && !marker.hidden,'initial selection');
    ensure(toggles[keys.length-1].getAttribute('aria-pressed')==='true','wrong initial marker');
    const zoom=modal.querySelector('.study-controls button');
    function checkZoom(x,y,label){
     const width=image.getBoundingClientRect().width;
     zoom.click();
     const big=image.getBoundingClientRect(), ring=marker.getBoundingClientRect();
     const view=modal.querySelector('.study-scroll').getBoundingClientRect();
     ensure(Math.abs(big.width-2*width)<2,'zoom '+label);
     const cx=ring.left+ring.width/2,cy=ring.top+ring.height/2;
     ensure(cx>=view.left && cx<=view.right && cy>=view.top && cy<=view.bottom,'lost number at 2× '+label);
     ensure(Math.abs(cx-big.left-big.width*x)<2 && Math.abs(cy-big.top-big.height*y)<2,'zoom alignment '+label);
     zoom.click();
    }
    checkZoom(...fig.markers.at(-1),fig.id+' from article');
    for(const [j,button] of toggles.entries()){
     button.click();
     ensure(button.textContent===fig.legend[j][lang] && !marker.hidden,'label '+j);
     ensure(button.getAttribute('aria-pressed')==='true' && modal.querySelectorAll('[aria-pressed=true]').length===1,'multiple highlights');
     const [x,y]=fig.markers[j], box=marker.getBoundingClientRect(), frame=image.getBoundingClientRect();
     ensure(frame.width>0 && frame.height>0 && box.width>0,'image has no size');
     ensure(Math.abs(box.left+box.width/2-frame.left-frame.width*x)<2 &&
        Math.abs(box.top+box.height/2-frame.top-frame.height*y)<2,'incorrect position '+fig.id+' '+j);
     checkZoom(x,y,fig.id+' '+j);
     marks++;
    }
    ensure(modal.scrollWidth<=modal.clientWidth+1 && document.documentElement.scrollWidth<=innerWidth+1,'horizontal overflow');
    toggles[toggles.length-1].click();
    ensure(marker.hidden,'cannot clear');
    await close(modal);plates++;
   }
  }
  return {plates,marks,credits};
 },lang);
 assert.deepEqual(counts,{plates:71,marks:274,credits:55});
 assert.deepEqual(errors,[]);
 console.log('PASS',lang,width,height,font,theme,counts);
 await page.close();
}
async function checkLandmarks(browser){
 await test(browser,'uk',320,680,130,'light');
 await test(browser,'en',844,390,100,'dark');
}
module.exports=checkLandmarks;
if(require.main===module)(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
 try{await checkLandmarks(browser)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
