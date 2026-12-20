'use strict';
const assert=require('node:assert/strict');

// Exercise the assembled offline page, including the shared medication reader.
module.exports=async function checkBars(browser,url){
 for(const lang of ['uk','en'])for(const theme of ['light','dark']){
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,
    reducedMotion:theme==='dark'?'reduce':'no-preference',offline:true});
  try{
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.setDefaultTimeout(5000);
   await page.addInitScript(prefs=>{
    for(const [k,v] of Object.entries(prefs))localStorage.setItem('ortho.'+k,JSON.stringify(v));
   },{lang,theme});
   const settle=()=>page.evaluate(async()=>{
    const frame=()=>new Promise(requestAnimationFrame);
    await frame();await frame();
    await Promise.allSettled(document.getAnimations().map(a=>a.finished));
    await frame();
   });
   for(const [path,bar] of [['meds/d/amisulpride-iv','.rx-heading'],['meds/p/dfu','.rx-heading'],['meds/d/cefazolin','.rx-heading'],['meds/p/open-fracture','.rx-heading'],
       ['article/distal-radius','.reader-tools'],['calc/gcs','.score-tools']]){
    await page.goto(url+'#'+path);
    await page.waitForSelector(bar);
    await page.evaluate(()=>{
     const root=document.documentElement.style;
     root.setProperty('--safe-top','48px');root.setProperty('--safe-bottom','24px');
     scrollTo(0,0);
    });
    await settle();
    const check=async hidden=>{
     await page.waitForSelector(hidden?'body.dock-away':'body:not(.dock-away)');
     await settle();
     const state=await page.evaluate(bar=>{
      const q=s=>document.querySelector(s), rect=s=>q(s).getBoundingClientRect();
      const head=rect('header'),dock=rect('#nav'),tools=rect(bar);
      const buttons=[...q(bar).querySelectorAll('button,a')].filter(e=>e.offsetWidth&&!e.disabled);
      const missed=buttons.filter(e=>{
       const r=e.getBoundingClientRect();
       return r.top<48 || r.left<0 || r.right>innerWidth || r.height<47 ||
         !e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
      }).map(e=>e.className);
      const surfaces=['.brand','.actions','#nav',bar].map(s=>getComputedStyle(q(s)));
      // color-mix() may serialize as color(srgb ... / alpha) or rgba().
      // Read the painted alpha instead of depending on CSS string formats.
      const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
      const alpha=surfaces.map(s=>{
       ctx.clearRect(0,0,1,1);
       ctx.fillStyle=s.backgroundColor;ctx.fillRect(0,0,1,1);
       return ctx.getImageData(0,0,1,1).data[3];
      });
      return {alpha,head:head.bottom,dock:dock.top,end:dock.bottom,top:tools.top,missed,count:buttons.length,
       colors:surfaces.map(s=>s.backgroundColor),motion:surfaces.map(s=>s.transitionDuration),
       theme:document.documentElement.dataset.theme,lang:document.documentElement.lang,
       nav:getComputedStyle(q('#nav')).opacity,y:scrollY};
     },bar);
     const info=JSON.stringify({path,hidden,state});
     assert.equal(state.lang,lang,info);assert.equal(state.theme,theme,info);
     assert.ok(state.count>=2&&!state.missed.length,info);
     assert.ok(state.alpha.slice(0,hidden?4:3).every(a=>a>0&&a<255),info);
     if(theme==='dark')assert.ok(state.motion.every(t=>t==='0s'),info);
     if(hidden)assert.ok(state.head<=0&&state.dock>=843&&state.nav==='0'&&Math.abs(state.top-52)<1,info);
     else assert.ok(state.head<=state.top&&state.end<=820&&state.nav==='1',info);
    };
    await check(false);
    if(path.startsWith('meds/')){
     // End a short drag with the button centre 12px below the safe edge.
     await page.evaluate(()=>{
      const r=document.querySelector('.rx-back').getBoundingClientRect();
      scrollBy(0,r.top+r.height/2-60);
     });
     await check(true);
    }
    await page.evaluate(()=>scrollBy(0,320));await check(true);
    if(path==='meds/d/amisulpride-iv'||path==='meds/p/dfu'){
     assert.equal(await page.locator('.rx-compact .rx-back').count(),1);
     assert.equal(await page.locator('.rx-compact .rx-pin').count(),1);
     assert.ok(await page.locator('.rx-compact').evaluate(e=>e.scrollWidth<=e.clientWidth+1));
    }
    await page.evaluate(()=>scrollBy(0,-6));await check(true);
    await page.evaluate(()=>scrollBy(0,-40));await check(false);
    await page.evaluate(()=>scrollTo(0,0));await check(false);
    if(path==='meds/d/amisulpride-iv'||path==='meds/p/dfu'){
     const folder=require('node:path').resolve(__dirname,'..','review');
     require('node:fs').mkdirSync(folder,{recursive:true});
     await page.evaluate(()=>document.documentElement.style.setProperty('--safe-top','0px'));
     await settle();
     await page.evaluate(()=>scrollTo(0,430));
     await page.waitForSelector('body.dock-away .rx-compact');
     await settle();
     const bounds=await page.locator('.rx-compact').boundingBox();
     assert.ok(bounds && Math.abs(bounds.y-4)<1,JSON.stringify({path,lang,theme,bounds}));
     await page.screenshot({path:folder+'/compact-'+path.split('/').pop()+'-'+lang+'-'+theme+'.png'});
     await page.evaluate(()=>scrollTo(0,0));
     await page.waitForSelector('body:not(.dock-away)');
     await settle();
    }
   }
   assert.deepEqual(errors,[]);
   console.log('PASS toolbar hit targets, short drag, transparency, reverse and top',lang,theme);
  }finally{await page.close()}
 }
};
