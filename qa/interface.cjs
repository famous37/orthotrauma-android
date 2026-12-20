'use strict';
// Run after web/assemble.py. Exercise the production clinical engine offline.
const {chromium} = require('playwright-core');
require('./medications.cjs');
require('./clinical-copy.cjs');
const testAllForms = require('./interface-scores.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {pathToFileURL} = require('node:url');
const url = pathToFileURL('web/OrthoTrauma-1.3.0-offline.html').href;
const screens = [
  [320,640,130,'dark'], [390,844,100,'light'], [390,844,100,'dark'],
  [844,390,130,'amoled'], [768,1024,130,'light'], [1280,820,85,'dark']
];
// Drive two touch points in the portrait phone viewport (390 × 844 CSS pixels).
async function pinchAndPan(page){
  const cdp=await page.context().newCDPSession(page);
  const touch=(type,xs)=>cdp.send('Input.dispatchTouchEvent',{
    type,touchPoints:xs.map((x,i)=>({id:i+1,x,y:442}))
  });
  const dimensions=()=>page.locator('.study-scroll').evaluate(p=>({
    width:p.scrollWidth,visible:p.clientWidth,left:p.scrollLeft
  }));
  await touch('touchStart',[141,240]);
  for(let i=1;i<9;i++)await touch('touchMove',[141-i*12,240+i*12]);
  await touch('touchEnd',[]);
  const zoomed=await dimensions();
  assert.ok(zoomed.width>2*zoomed.visible,'Pinch did not magnify');
  await touch('touchStart',[240]);
  for(let i=1;i<8;i++)await touch('touchMove',[240-i*15]);
  await touch('touchEnd',[]);
  assert.ok((await dimensions()).left>zoomed.left+60,'Pan did not move the image');
  await cdp.detach();
  await page.keyboard.press('0');
  const fit=await dimensions();
  assert.equal(fit.width,fit.visible);
}

// Collect live DOM and JS counters after GC. This is a regression probe, not a device benchmark.
async function measureViewer(page){
  const cdp=await page.context().newCDPSession(page);
  async function counts(){
    await cdp.send('HeapProfiler.collectGarbage');
    const {nodes,jsEventListeners}=await cdp.send('Memory.getDOMCounters');
    const {usedSize}=await cdp.send('Runtime.getHeapUsage');
    return {nodes,jsEventListeners,usedSize};
  }
  const before=await counts();
  await page.evaluate(async()=>{
    for(let i=0;i<20;i++){
      document.querySelector('.plate-open').click();
      const viewer=document.querySelector('dialog.study-viewer');
      await viewer.querySelector('img').decode();
      viewer.querySelector('button').click();
      const closed=new Promise(r=>viewer.addEventListener('close',r,{once:true}));
      viewer.close();
      await closed;
    }
    await new Promise(requestAnimationFrame);
  });
  assert.equal(await page.locator('dialog.study-viewer').count(),0);
  const after=await counts();
  console.log('20 viewer cycles, after GC',JSON.stringify({before,after}));
  await cdp.detach();
}

async function savedChecks(page,go,settle,capture){
  const field=page.locator('main input[type=search]');
  const visibleKeys=()=>page.locator('.saved-row a').evaluateAll(nodes=>nodes.map(n=>n.href));
  const stored=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ortho.saved')));
  const checkSize=async()=>{
    const bad=await page.evaluate(()=>Array.from(document.querySelectorAll('main :is(a,button,h1,strong)'))
      .filter(el=>el.clientWidth && (el.scrollWidth>el.clientWidth+2 ||
        (el.matches('button,a') && (el.offsetHeight<47||el.offsetWidth<47)) ||
        el.getBoundingClientRect().right>innerWidth+1)).map(el=>[el.outerHTML.slice(0,95),el.offsetWidth,el.offsetHeight]));
    assert.deepEqual(bad,[]);
  };
  await go('website','main[data-view=website]');
  await page.locator('.online-row .pin').first().click();
  await go('home','main[data-view=home]');
  for(const [term,link] of [['GCS','calc/gcs'],['Garden','atlas/garden'],['compound fracture','article/open-fracture'],
      ['QuickDASH','calc/QuickDASH'],['distal radius','article/distal-radius']]){
    await field.fill(term);
    const pin=page.locator('.entry-row:has(a[href="#'+link+'"]) .pin');
    await pin.click();
    assert.equal(await pin.getAttribute('aria-pressed'),'true');
  }
  await field.fill('X-ray');
  await field.press('Enter');
  await page.evaluate(()=>scrollTo(0,0));
  await settle();
  await checkSize();
  await capture('search');
  await page.locator('.clear-search').click();
  assert.equal(await field.inputValue(),'');
  await page.locator('.shortcut-heading a').click();
  await page.waitForSelector('main[data-view=saved] .saved-row');
  await settle();
  const all=await visibleKeys(),before=await stored();
  assert.equal(all.length,6);
  await checkSize();
  await capture('saved-list');
  const filter=kind=>page.locator('[data-saved-kind="'+kind+'"]');
  for(const [kind,count] of [['web',1],['atlas',1],['score',2],['article',2]]){
    await filter(kind).click();
    assert.equal((await visibleKeys()).length,count);
  }
  await field.fill('compound fracture');
  await field.press('Enter');
  assert.equal((await visibleKeys()).length,1);
  const open=page.locator('.saved-row a[href="#article/open-fracture"]');
  await open.scrollIntoViewIfNeeded();
  const from=await page.evaluate(()=>scrollY);
  await open.click();
  await page.waitForSelector('.reader-tools');
  await page.locator('.reader-tools .back-link').click();
  await page.waitForSelector('main[data-view=saved]');
  await settle();
  assert.equal(await field.inputValue(),'compound fracture');
  assert.equal(await filter('article').getAttribute('aria-pressed'),'true');
  assert.ok(Math.abs(await page.evaluate(()=>scrollY)-from)<2,'Lost filtered bookmark position');
  await page.locator('.saved-row .pin').click();
  assert.deepEqual(await stored(),before.filter(key=>key!=='article:open-fracture'));
  assert.equal((await visibleKeys()).length,0);
  await checkSize();
  await page.locator('.undo-bookmark').click();
  assert.deepEqual(await stored(),before);
  assert.ok(await page.locator('.saved-row .pin').evaluate(el=>el===document.activeElement));
  await page.locator('.clear-search').click();
  await filter('all').click();
  assert.deepEqual(await visibleKeys(),all);
  await page.locator('.saved-row .pin').last().click();
  assert.equal((await stored()).length,5);
  await page.locator('.undo-bookmark').click();
  assert.deepEqual(await stored(),before);
  await page.locator('.saved-row .pin').last().click();
  await page.locator('.saved-row .pin').first().click();
  assert.equal(await page.locator('.undo-bookmark').count(),1);
  assert.equal(await filter('web').count(),0);
  await page.locator('.undo-bookmark').click();
  assert.deepEqual(await stored(),before.filter(key=>!key.startsWith('site:')));
  await page.evaluate(()=>scrollTo(0,0));
}

async function calculatorChrome(page,go,settle,capture){
  await go('calc/abi','main[data-view=tool] .score-tools');
  await settle();
  const fields=page.locator('.score-form fieldset input');
  assert.equal(await fields.count(),4);
  const check=async (hidden,progress)=>{
    await page.waitForSelector(hidden?'body.dock-away':'body:not(.dock-away)');
    await settle();
    const r=await page.evaluate(()=>{
      const rect=s=>document.querySelector(s).getBoundingClientRect();
      const bar=rect('.score-tools'), header=rect('header .actions'), dock=rect('#nav');
      const intro=rect('.tool-intro'), meter=rect('.score-meter');
      return {barTop:bar.top,barBottom:bar.bottom,headEnd:header.bottom,footStart:dock.top,
        pageHeight:document.documentElement.scrollHeight,formTop:rect('.score-form').top+scrollY,
        cardTop:intro.top+scrollY,controls:meter.top>=bar.top&&meter.bottom<=bar.bottom,
        progress:document.querySelector('.score-count').textContent,
        mist:['::before','::after'].map(p=>getComputedStyle(document.body,p).opacity)};
    });
    assert.equal(r.progress,progress);
    assert.ok(r.controls,JSON.stringify(r));
    if(hidden){
      assert.ok(Math.abs(r.barTop-4)<1 && r.headEnd<=0 && r.footStart>=page.viewportSize().height-1,JSON.stringify(r));
      assert.deepEqual(r.mist,['0','0']);
    }else{
      assert.ok(r.headEnd<=r.barTop && r.cardTop>=r.barBottom+8,JSON.stringify(r));
    }
    return r;
  };
  const initial=await check(false,'0 / 4');
  await capture('abi');
  await page.evaluate(()=>scrollBy(0,document.querySelector('.score-form').getBoundingClientRect().top-76));
  const compact=await check(true,'0 / 4');
  assert.equal(compact.formTop,initial.formTop);
  assert.equal(compact.pageHeight,initial.pageHeight);
  await capture('abi-focus');
  await page.evaluate(()=>scrollBy(0,-75));
  const reverse=await check(false,'0 / 4');
  assert.equal(reverse.formTop,initial.formTop);
  assert.equal(reverse.barTop,initial.barTop);
  await page.evaluate(()=>scrollBy(0,75));
  await check(true,'0 / 4');
  for(const [i,n] of [115,105,120,125].entries())await fields.nth(i).fill(String(n));
  const jump=page.locator('.score-progress button');
  assert.ok(await jump.isEnabled());
  assert.equal(await page.textContent('.score-count'),'4 / 4');
  await jump.click();
  await page.waitForSelector('.result.ready:focus');
  await settle();
  assert.match(await page.textContent('.result strong'),/0[.,]92/);
  const visibility=await page.evaluate(()=>{
    const rect=s=>document.querySelector(s).getBoundingClientRect();
    return [rect('.score-tools').bottom,rect('.result strong').top,
      rect('.result strong').bottom,Math.min(innerHeight,rect('#nav').top)];
  });
  assert.ok(visibility[1]>=visibility[0] && visibility[2]<=visibility[3],JSON.stringify(visibility));
  await capture('abi-result');
  await page.locator('.score-reset').click();
  await check(false,'0 / 4');
  assert.ok(await fields.evaluateAll(nodes=>nodes.every(input=>input.value==='')));
  assert.equal(await page.evaluate(()=>scrollY),0);
  await page.locator('.score-tools .back-link').click();
  await page.waitForSelector('main[data-view=calculators] .entry-row');
  await page.evaluate(()=>scrollBy(0,500));
  await settle();
  assert.equal(await page.locator('body.dock-away').count(),0);
}

async function exercise(page,width,height,capture) {
  const go=async(route,selector)=>{
    await page.evaluate(r=>{location.hash=r},route);
    await page.waitForSelector(selector);
  };
  const settle=()=>page.evaluate(async()=>{
    await new Promise(requestAnimationFrame);
    await Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity)
      .map(a=>a.finished.catch(()=>{})));
    await new Promise(requestAnimationFrame);
  });
  await calculatorChrome(page,go,settle,capture);
  await go('calc/shock','form fieldset input');
  const inputs=page.locator('form fieldset input'),jump=page.locator('.score-progress button');
  const top=()=>inputs.last().evaluate(e=>e.getBoundingClientRect().top+scrollY);
  assert.equal(await jump.isDisabled(),true);
  const before=await top();
  await inputs.first().fill('120');
  await inputs.last().fill('100');
  assert.equal(await jump.isEnabled(),true);
  assert.ok(Math.abs(await top()-before)<1,'Completion shifted the input field');
  if(width===390){
    await page.setViewportSize({width,height:344});
    await page.waitForFunction(()=>{
      const rect=document.activeElement.getBoundingClientRect();
      return document.activeElement.matches('form input') &&
        rect.top>=document.querySelector('.score-tools').getBoundingClientRect().bottom &&
        rect.bottom<=document.querySelector('#nav').getBoundingClientRect().top;
    });
    await page.setViewportSize({width,height});
    await settle();
  }
  await jump.click();
  await page.waitForSelector('.result.ready:focus');
  await settle();
  assert.ok(await page.evaluate(()=>{
    const result=document.querySelector('.result strong').getBoundingClientRect();
    return result.top>=document.querySelector('.score-tools').getBoundingClientRect().bottom &&
           result.bottom<=document.querySelector('#nav').getBoundingClientRect().top;
  }),'Result behind app chrome');
  await capture('result');
  await go('library','a[href="#article/distal-radius"]');
  const row=page.locator('a[href="#article/distal-radius"]').first();
  await row.evaluate(e=>e.scrollIntoView({block:'center'}));
  await settle();
  const listY=await page.evaluate(()=>scrollY);
  await row.click();
  await page.waitForSelector('.reader-tools');
  // The screenshot pass may already have left this guide at its first diagram.
  await page.evaluate(()=>scrollTo(0,0));
  await settle();
  assert.equal(await page.evaluate(()=>scrollY),0);
  await page.evaluate(()=>scrollBy(0,document.querySelector('.guide-plate').getBoundingClientRect().top-76));
  await page.waitForSelector('body.dock-away');
  await settle();
  await capture('reading');
  if(width===390){
    // Open Settings after a short reverse scroll and resize the text. Restore
    // the same diagram below the expanded controls, independent of pixel offset.
    await page.evaluate(()=>scrollBy(0,-80));
    await page.waitForSelector('body:not(.dock-away)');
    await settle();
    const size=await page.evaluate(()=>document.documentElement.style.fontSize);
    await page.click('#actions');await page.click('#options a');
    await page.locator('.text-scale input').press('End');
    await page.click('.section-heading .back-link');
    await page.waitForSelector('.reader-tools');
    await settle();
    assert.equal(await page.evaluate(()=>document.documentElement.style.fontSize),'130%');
    const gap=await page.evaluate(()=>document.querySelector('.guide-plate').getBoundingClientRect().top-
      document.querySelector('.reader-tools').getBoundingClientRect().bottom);
    assert.ok(gap>=0 && gap<90,'Diagram obscured or lost after reflow: '+gap);
    await page.click('#actions');await page.click('#options a');
    await page.locator('.text-scale + .text-preview + button').click();
    await page.click('.section-heading .back-link');
    await page.waitForSelector('.reader-tools');
    await settle();
    assert.equal(await page.evaluate(()=>document.documentElement.style.fontSize),size);
  }
  const plate=page.locator('.plate-open').first();
  for(let run=0;run<2;run++){
    await plate.click();
    await page.locator('.study-viewer img').evaluate(img=>img.decode());
    await page.locator('.study-scroll').dblclick();
    await page.waitForSelector('.study-scroll[data-zoomed]');
    assert.ok(await page.locator('.study-scroll').evaluate(p=>
      p.scrollWidth>p.clientWidth || p.scrollHeight>p.clientHeight),'Zoom must magnify the diagram');
    await page.keyboard.press('0');
    await page.waitForSelector('.study-scroll:not([data-zoomed])');
    if(width===390 && run===1)await pinchAndPan(page);
    await page.locator('[aria-controls="viewer-key"]').click();
    await settle();
    assert.ok(await page.evaluate(()=>{
      const label=document.querySelector('.viewer-key').getBoundingClientRect();
      const pane=document.querySelector('.study-scroll').getBoundingClientRect();
      return label.width>0 && label.height>0 && label.bottom<=innerHeight+1 &&
        label.right<=innerWidth+1 && (label.left>=pane.right-1||label.top>=pane.bottom-1);
    }),'Illustration key overlaps the viewing area');
    if(!run)await capture('labels');
    await page.keyboard.press('Escape');
    await page.waitForSelector('.study-viewer',{state:'detached'});
  }
  if(width===390 && await page.evaluate(()=>document.documentElement.dataset.theme==='light'))await measureViewer(page);
  await page.locator('.reader-tools .back-link').click();
  await page.waitForSelector('main[data-view="library"]');
  await settle();
  assert.ok(Math.abs(await page.evaluate(()=>scrollY)-listY)<2,'Lost list position');
  await page.locator('#actions').click();
  await capture('menu');
  await page.locator('#actions').click();

  await savedChecks(page,go,settle,capture);

  // Test inset geometry separately. The phone captures above use the original production CSS.
  const [left,right,topInset,bottom]=width>height?[48,24,0,14]:[0,0,36,22];
  await page.addStyleTag({content:'html{--safe-left:'+left+'px;--safe-right:'+right+
    'px;--safe-top:'+topInset+'px;--safe-bottom:'+bottom+'px}'});
  const safe=async selector=>{
    const rect=await page.locator(selector).boundingBox();
    assert.ok(rect && rect.x>=left-1 && rect.x+rect.width<=width-right+1 &&
      rect.y>=topInset-1 && rect.y+rect.height<=height-bottom+1, selector+' '+JSON.stringify(rect));
  };
  await page.locator('#actions').click();
  for(const selector of ['.brand','.actions','#options','#nav'])await safe(selector);
  await page.locator('#actions').click();
  await go('article/distal-radius','.reader-tools');
  // This article now reopens at its last reading position. Simulate a downward gesture from there.
  await page.evaluate(()=>scrollBy(0,540));
  await page.waitForSelector('body.dock-away');
  await settle();
  await safe('.reader-tools');
  await page.evaluate(()=>scrollBy(0,-80));
  await page.waitForSelector('body:not(.dock-away)');
  await settle();
  await safe('.reader-tools');
  await safe('#nav');
  await go('calc/abi','.score-tools');
  await settle();
  await safe('.score-tools');
  await page.evaluate(()=>scrollBy(0,300));
  await page.waitForSelector('body.dock-away');
  await settle();
  await safe('.score-tools');
  await page.evaluate(()=>scrollBy(0,-80));
  await page.waitForSelector('body:not(.dock-away)');
  await settle();
  await safe('.score-tools');
  await safe('#nav');
}

async function scaleSweep(page){
  const report=await page.evaluate(()=>{
    const range=document.querySelector('.text-scale input');
    const initial=range.value;
    const top=[], widths=new Set();
    const set=value=>{
      range.value=value;
      range.dispatchEvent(new Event('input'));
    };
    for(let i=85;i<=130;i++){
      set(i);
      top.push(range.getBoundingClientRect().top+scrollY);
      widths.add(getComputedStyle(document.querySelector('.theme-choices')).gridTemplateColumns);
      if(document.querySelector('output').value!==i+'%')throw new Error('Percentage not updated');
    }
    set(initial);
    return {drift:Math.max(...top)-Math.min(...top),grids:widths.size};
  });
  assert.ok(report.drift<=1 && report.grids===1,'Text-size control moved '+JSON.stringify(report));
}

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
    const extra=(name==='settings' && [320,768].includes(width)) ||
      (name==='labels' && width===844) || (name==='atlas' && width===1280);
    if(phone||extra)await page.screenshot({
      path:'review/'+lang+'-'+theme+'-'+name+(phone?'':'-'+width)+'.png',animations:'disabled'
    });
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
      const clips=[...main.querySelectorAll('button,a,h1,h2,legend,label,fieldset,.score-values')]
        .filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+2).map(e=>e.textContent.slice(0,45));
      if(route.startsWith('article/')){
        const id=route.split('/')[1],lang=document.documentElement.lang;
        const a=orthoLibrary.articles.find(article=>article.id===id);
        const summary=[...main.querySelectorAll('.guide-decision dd')];
        if(summary.length!==3||summary.some((dd,i)=>dd.textContent!==a.decision[i][lang]||dd.scrollWidth>dd.clientWidth+1))
          clips.push('clinical summary');
        const key=medCatalog.articleLinks[id],entry=medCatalog.protocols.find(p=>p.id===key);
        const button=main.querySelector('.guide-jumps a[href="#meds/p/'+key+'"]');
        if(!entry||!button?.textContent.includes(entry.title[lang==='uk'?0:1]))clips.push('linked protocol');
      }
      if(route.startsWith('calc/')){
        const score=rect('.score-tools'), intro=rect('.tool-intro');
        const actions=[...main.querySelectorAll('.score-tools :is(a,button)')].map(n=>n.getBoundingClientRect());
        if(actions.length!==4||actions.some((r,i)=>r.width<47||r.height<47||r.top<score.top||
          r.bottom>score.bottom||r.left<score.left||r.right>score.right||
          (i && r.left<actions[i-1].right-1)))clips.push('overlapping controls');
        if(intro.top<score.bottom+8 || score.height>64)clips.push('calculator bar');
      }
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
    if(route==='settings'){
      const version=page.locator('details.app-version');
      assert.ok(await version.locator('p').isHidden());
      await version.locator('summary').click();
      assert.ok(await version.locator('p').isVisible());
      await version.locator('summary').click();
      await page.evaluate(()=>window.scrollTo(0,0));
      await scaleSweep(page);
    }
    if(route==='article/distal-radius'){
      await capture('reader');
      await page.locator('.plate-open').first().click();
      await page.locator('.study-viewer img').evaluate(img=>img.decode());
      await capture('diagram');
      await page.keyboard.press('Escape');
      await page.waitForSelector('dialog[open]',{state:'detached'});
    }
  }
  if(width===320)await testAllForms(page);
  await exercise(page,width,height,capture);
  assert.deepEqual(errors,[]);
  console.log('PASS',lang,width,height,font,theme,routes.length,'routes, 46 text sizes');
  await page.close();
}
(async()=>{
  fs.mkdirSync('review',{recursive:true});
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
  try{
    await require('./medication-reader.cjs')(browser);
    const runCheck=(...args)=>require('node:child_process').execFileSync(process.execPath,args,{stdio:'inherit'});
    runCheck('qa/medications.cjs');
    runCheck('qa/medication-index.cjs','--check');
    runCheck('qa/pathway-index.cjs','--check');
    runCheck('qa/dose-review.cjs','--check');
    runCheck('qa/dose-inputs.cjs');
    for(const lang of ['uk','en'])for(const size of screens)await audit(browser,lang,size);
    await require('./interface-quick.cjs')(browser);
    await require('./landmarks.cjs')(browser);
  }
  finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
