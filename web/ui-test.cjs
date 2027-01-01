'use strict';
// Run from web/ after python3 assemble.py, with playwright-core and Chrome.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');
const chrome = process.env.CHROME_BIN ||
  ['/usr/bin/google-chrome','/usr/bin/chromium'].find(f=>fs.existsSync(f));
const mime = {
  html:'text/html', js:'text/javascript', css:'text/css', json:'application/json',
  webmanifest:'application/manifest+json', png:'image/png', txt:'text/plain'
};
const server = http.createServer((req,res)=>{
  const route = new URL(req.url, 'http://localhost').pathname;
  if(['/index.html','/about/index.html','/info/index.html'].includes(route)){
    res.writeHead(308,{Location:route.replace(/index\.html$/,'')}).end(); return;
  }
  const file = route.slice(1)+(route.endsWith('/')?'index.html':'');
  if (!/^(?:(?:about|info)\/)?[\w.-]+$/.test(file) || !mime[path.extname(file).slice(1)]) {
    res.writeHead(404).end(); return;
  }
  fs.readFile(path.join(__dirname,'dist',file),(err,body)=>{
    if (err) { res.writeHead(404).end(); return; }
    res.writeHead(200,{'Content-Type':mime[path.extname(file).slice(1)],'Cache-Control':'no-store'});
    res.end(body);
  });
});

async function exercise(browser,url,standalone){
  const locale = standalone ? 'en-US' : 'uk-UA';
  const context = await browser.newContext({
    locale, viewport:standalone ? {width:1280,height:850} : {width:320,height:690}
  });
  const page = await context.newPage();
  page.setDefaultTimeout(9000);
  const errors = [], externalRequests = [];
  page.on('pageerror',e=>{ console.error(e); errors.push(e.message); });
  page.on('request',r=>{
    if(/^https?:/.test(r.url()) && !r.url().startsWith('http://127.0.0.1:'))externalRequests.push(r.url());
  });
  const click = async css=>{
    if(css==='#actions'||css==='#language'||css.startsWith('nav a')){
      // Reveal the glass bars with the same short reversal used on a phone.
      await page.evaluate(async()=>{
        // A radio selection near the end of a long form may still have a pending scroll.
        // Deliver it before the reverse gesture so the browser cannot combine both moves.
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
        if(document.body.classList.contains('dock-away'))scrollBy(0,-72);
      });
      await page.waitForSelector('body:not(.dock-away)');
    }
    await page.locator(css).first().click();
  };
  const nav = async route=>{
    // The atlas and home both have a search input. Wait for hashchange to
    // replace the previous view before filling the new page's field.
    const oldHeading=await page.locator('main h1').first().elementHandle();
    if(route==='settings'){
      await click('#actions');
      await click('#options a[href="#settings"]');
    } else await click('nav a[href="#'+route+'"]');
    await page.waitForFunction(({node,route})=>!node.isConnected && location.hash==='#'+route,{node:oldHeading,route});
    await oldHeading.dispose();
  };
  const resumeFromSettings = async (viaBrowser=false)=>{
    const previous=await page.evaluate(()=>location.hash||'#home');
    await nav('settings');
    assert.equal(await page.getAttribute('.section-heading a','href'),previous);
    if(viaBrowser)await page.goBack();
    else await click('.section-heading a');
    await page.waitForFunction(hash=>(location.hash||'#home')===hash &&
      document.querySelector('main').dataset.view!=='settings',previous);
  };
  const search = q=>page.locator('input[type=search]').fill(q);
  const width = async()=>{
    const extra = await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
    assert.ok(extra<=1,'Overflow by '+extra+' px on '+page.url());
  };
  const check = (i,v)=>page.check('input[name="f'+i+'"][value="'+v+'"]');
  const score = async n=>{ for(let i=1;i<=4;i++)await check(i,n); };
  try {
    if(standalone)await context.setOffline(true);
    await page.goto(url);
    await page.waitForSelector('#main input[type=search]');
    if(!standalone){
      await page.waitForFunction(()=>Boolean(navigator.serviceWorker?.controller));
      await context.setOffline(true);
      const about=await context.newPage();
      for(const route of ['about/index.html','about/','info/'])for(const lang of ['uk','en']){
        await about.goto(new URL(route+'?lang='+lang,url).href);
        assert.equal(await about.getAttribute('html','lang'),lang);
        assert.equal(await about.getAttribute('a.primary','href'),'../');
        assert.ok(await about.locator('a[href="https://github.com/famous37/orthotrauma-android"]').count());
        assert.ok(await about.locator('a[href="https://play.google.com/store/apps/details?id=com.drshlemko.orthotrauma"]').count());
        await about.waitForFunction(()=>['home','digit'].every(id=>document.getElementById(id).naturalWidth>0));
        assert.ok(await about.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      }
      await about.close();
      console.log('PASS offline project pages, images, links and mobile width UA/EN');
      await page.reload();
      await page.waitForSelector('#main input[type=search]');
    }
    assert.equal(await page.getAttribute('html','lang'),locale.slice(0,2));
    assert.equal(await page.evaluate(()=>globalThis.orthoClinical.catalog.flatMap(g=>g.items).length),35);
    assert.ok(await page.evaluate(()=>globalThis.orthoLibrary.articles.length===27));
    await width();
    const stored=()=>page.evaluate(()=>JSON.stringify([localStorage,sessionStorage]));
    const atlas=await page.evaluate(()=>globalThis.orthoAtlas);
    assert.equal(atlas.regions.length,7);
    const sample=atlas.systems.find(s=>s.steps.length>1);
    const pathToResult=(id='start')=>{
      const step=sample.steps.find(s=>s.id===id);
      if(!step){
        const result=sample.results.find(r=>r.id===id);
        return result.code==='?'?null:{result,choices:[]};
      }
      for(const [i,option] of step.options.entries()){
        const target=pathToResult(option.to);
        if(target)return {result:target.result,choices:[i,...target.choices]};
      }
    };
    const swipe=async(selector,from,to)=>page.locator(selector).evaluate((area,[start,end])=>{
      for(const [type,x] of [['pointerdown',start],['pointerup',end]]){
        area.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:250,pointerId:3,pointerType:'touch',isPrimary:true}));
      }
    },[from,to]);
    const route='#atlas/'+sample.id;
    const openSystem=()=>click('a[href="'+route+'"]');
    await click('a[href="#atlas"]');
    await page.waitForSelector('.atlas-list a');
    await width();
    for(const pop of ['adult','child']){
      await click('[data-population="'+pop+'"]');
      const ids=atlas.systems.filter(s=>s.population===pop).map(s=>s.id);
      assert.ok(ids.length);
      assert.deepEqual(await page.locator('.atlas-list a').evaluateAll(a=>a.map(n=>n.dataset.system)),ids);
    }
    await click('[data-population="all"]');
    await click('[data-region="'+sample.region+'"]');
    assert.equal(await page.locator('.atlas-list a').count(),atlas.systems.filter(s=>s.region===sample.region).length);
    await search(sample.title[standalone?'uk':'en']);
    await openSystem();
    await page.waitForSelector('#atlas-question');
    const beforeClassification=await stored();
    assert.equal(await page.getAttribute('#atlas-question','data-step'),'start');
    await click('#atlas-unsure');
    assert.equal(await page.getAttribute('#atlas-result','data-code'),'?');
    await swipe('.atlas-surface',8,180); // Browser edge gesture stays native.
    assert.equal(await page.locator('#atlas-result').count(),1);
    await swipe('.atlas-surface',55,210);
    await page.waitForSelector('#atlas-question');
    const {choices,result}=pathToResult();
    for(const i of choices){
      await page.waitForSelector('#atlas-unsure');
      await click('button[data-choice="'+i+'"]');
    }
    assert.equal(await page.getAttribute('#atlas-result','data-code'),result.code);
    assert.ok((await page.textContent('.atlas-surface')).includes(result.why[locale.slice(0,2)]));
    assert.ok(page.url().endsWith(route));
    await resumeFromSettings();
    assert.equal(await page.getAttribute('#atlas-result','data-code'),result.code);
    assert.equal(await stored(),beforeClassification);
    await width();
    await click('#language');
    assert.ok((await page.textContent('.atlas-surface')).includes(result.check[standalone?'uk':'en']));
    await click('#language');
    await click('#atlas-back');
    await page.waitForSelector('#atlas-question');
    await click('#atlas-unsure');
    await click('[data-revise="0"]');
    assert.equal(await page.getAttribute('#atlas-question','data-step'),'start');
    await click('[data-choice="0"]');
    await click('#atlas-reset');
    assert.equal(await page.locator('.atlas-history button').count(),0);
    await click('#atlas-unsure');
    await click('.toolbar button[aria-pressed="false"]');
    await nav('saved');
    await openSystem();
    await page.waitForSelector('#atlas-question');
    assert.equal(await page.locator('#atlas-result').count(),0);
    await click('.toolbar button[aria-pressed="true"]');
    await click('.toolbar a[href="#saved"]');
    await page.waitForSelector('main[data-view=saved]');
    await nav('home');
    await click('a[href="#atlas"]');
    await click('#atlas-clear');
    assert.equal(await page.locator('.atlas-list a').count(),atlas.systems.length);
    await nav('home');await search(sample.name);
    await page.waitForSelector('a[href="'+route+'"]');
    await search('');
    // Test the entire on-call path without a network connection.
    await click('a[href="#duty"]');
    await page.waitForSelector('.quick-tools');
    assert.equal(await page.locator('.quick-tools a').count(),6);
    assert.equal(await page.locator('a[href^="#duty/article/"]').count(),12);
    await width();
    await search('compound fracture');
    await click('a[href="#duty/article/open-fracture"]');
    await page.waitForSelector('article .prose');
    await click('.toolbar a[href="#duty"]');
    await search('');
    for(const [id,values] of Object.entries({
      shock:[120,100],abi:[115,105,120,125],api:[85,110],delta:[65,40],rts:[15,120,18]
    })){
      await click('a[href="#duty/calc/'+id+'"]');
      await page.waitForSelector('form fieldset');
      const inputs=page.locator('form fieldset input');
      assert.equal(await inputs.count(),values.length,id);
      for(let j=0;j<values.length;j++)await inputs.nth(j).fill(String(values[j]));
      await page.waitForSelector('.result strong');
      const expected={shock:/1[.,]20/,abi:/0[.,]92/,api:/0[.,]7727/,delta:/25/,rts:/7[.,]8408/};
      assert.match(await page.textContent('.result strong'),expected[id],id);
      await width();
      await click('.toolbar a[href="#duty"]');
    }
    const beforeExam=await stored();
    await click('a[href="#exam"]');
    const select=(key,value)=>page.selectOption('#nv-'+key,value);
    await select('region','upper');
    await select('affected','right');
    await select('stage','initial');
    const radial='#nv-field-radial_pulse';
    assert.equal(await page.inputValue(radial),'');
    assert.ok(await page.isDisabled('#nv-record'));
    await select('field-radial_pulse','present');
    assert.ok(await page.isDisabled('#nv-affected'));
    await click('[data-side="left"]');
    assert.equal(await page.inputValue(radial),'');
    await select('field-radial_pulse','nt');
    await click('#nv-record');
    assert.equal(await page.inputValue(radial),'');
    assert.equal(await page.inputValue('#nv-stage'),'');
    assert.equal(await page.locator('.nv-table').count(),2);
    await select('stage','post-reduction');
    await select('field-radial_pulse','absent');
    await click('#nv-record');
    assert.equal(await page.locator('.nv-table .changed').count(),1);
    if(!standalone) {
      const labelsFillRow=await page.locator('.nv-table tbody th').evaluateAll(labels=>
        labels.length>0 && labels.every(label=>label.offsetWidth>=label.parentElement.offsetWidth-2));
      assert.ok(labelsFillRow,'Mobile comparison labels must span the full row');
    }
    assert.equal(await page.locator('.nv-info').count(),2);
    assert.equal(await stored(),beforeExam);
    await width();
    await swipe('#nv-history',50,205);
    assert.equal(await page.locator('.nv-info').count(),1);
    await swipe('#nv-history',205,50);
    assert.equal(await page.locator('.nv-info').count(),2);
    const examTitle=await page.textContent('main h1');
    await click('#language');
    assert.notEqual(await page.textContent('main h1'),examTitle);
    assert.equal(await page.locator('.nv-table .changed').count(),1);
    await click('#language');
    await click('.section-heading a[href="#duty"]');
    await click('a[href="#exam"]');
    await page.waitForSelector('.nv-table .changed');
    page.once('dialog',d=>d.dismiss());
    await click('#nv-reset');
    assert.equal(await page.locator('.nv-info').count(),2);
    page.once('dialog',d=>d.accept());
    await click('#nv-reset');
    assert.equal(await page.inputValue('#nv-region'),'');
    assert.equal(await page.locator('.nv-info').count(),0);
    await select('region','lower');
    await select('affected','left');
    await select('stage','post-op');
    await select('field-dp_pulse','weak');
    await click('#nv-record');
    await page.waitForSelector('.nv-info');
    await page.reload();
    await page.waitForSelector('#nv-region');
    assert.equal(await page.inputValue('#nv-region'),'');
    assert.equal(await page.locator('.nv-info').count(),0);
    await nav('home');
    await click('a[href="#library"]');
    await page.waitForSelector('a[href="#article/open-fracture"]');
    assert.ok(await page.locator('a[href^="#article/"]').count()===27);
    await click('a[href="#article/open-fracture"]');
    await page.waitForSelector('article .prose');
    const title=await page.textContent('article h1');
    await page.evaluate(()=>scrollTo(0,1860));
    await page.waitForSelector('body.dock-away');
    await page.evaluate(()=>scrollBy(0,-200));
    await page.waitForSelector('body:not(.dock-away)');
    const y=await page.evaluate(()=>scrollY);
    await resumeFromSettings(true);
    assert.equal(await page.evaluate(()=>scrollY),y,'Reader offset lost');
    assert.equal(await page.getAttribute('.reader-tools .back-link','href'),'#library');
    await page.evaluate(()=>scrollTo(0,0));
    await click('.toolbar [aria-pressed="false"]');
    await click('#language');
    assert.notEqual(await page.textContent('article h1'),title);
    assert.equal(await page.locator('.toolbar button[aria-pressed]').getAttribute('aria-pressed'),'true');
    await width();
    await nav('saved');
    await page.waitForSelector('.saved-row a[href="#article/open-fracture"]');
    await nav('home');
    let imaging;
    const searchHits=()=>page.locator('.results a.row').evaluateAll(rows=>rows.map(a=>a.hash));
    for(const term of ['рентґен','рентген','X-ray','Пулюй','пулюївський','X‑rays','radiographs']){
      await search(term);
      const hits=await searchHits();
      assert.ok(hits.includes('#calc/rust'),term);
      assert.deepEqual(hits,imaging??=hits,term);
      assert.equal(await page.locator('.results .pin').count(),hits.filter(h=>h!=='#connections').length);
    }
    await search('---');
    assert.deepEqual(await searchHits(),[]);
    await search('GCS');
    assert.equal((await searchHits())[0],'#calc/gcs');
    await search('ＱｕｉｃｋＤＡＳＨ');
    assert.equal((await searchHits())[0],'#calc/QuickDASH');
    await page.locator('input[type=search]').press('Escape');
    assert.equal(await page.inputValue('input[type=search]'),'');
    assert.ok(await page.locator('.clear-search').isHidden());
    await search('compound fracture');
    await page.waitForSelector('a[href="#article/open-fracture"]');
    await search('креатинін');
    await click('a[href="#calc/renal"]');
    await page.locator('form fieldset').first().locator('input').fill('69');
    await check(1,'0');
    await page.selectOption('.unit select','1');
    await page.fill('.unit input','144,976'); // 1.64 mg/dL
    await click('.toolbar [aria-pressed="false"]');
    await click('#language');
    await click('main details:first-of-type summary');
    await resumeFromSettings();
    assert.ok(await page.locator('main details').first().evaluate(e=>e.open));
    assert.equal(await page.getAttribute('.toolbar .back-link','href'),'#home');
    assert.equal(await page.inputValue('.unit input'),'144,976');
    assert.equal(await page.inputValue('.unit select'),'1');
    assert.equal(await page.textContent('.result strong'),'45 mL/min/1.73 m² · G3a');
    await page.selectOption('.unit select','0');
    assert.equal(await page.inputValue('.unit input'),'1.64');
    await width();
    await nav('calculators');
    await click('a[href="#calc/rust"]');
    await check(0,'tibia');await score(2);
    await click('.result button');
    assert.equal(await page.textContent('tbody tr:last-child td'),'8');
    assert.equal(await page.locator('.result strong').count(),0);
    await score(3);await click('#language');
    await resumeFromSettings(true);
    assert.equal(await page.textContent('tbody tr:last-child td'),'8');
    assert.equal(await page.textContent('tbody tr:last-child td:last-child'),'12');
    await width();
    await check(0,'radius');
    assert.equal(await page.locator('.comparison').count(),0);
    assert.equal(await page.locator('.result strong').count(),0);
    await score(1);await click('.result button');await click('.score-reset');
    assert.equal(await page.locator('.comparison').count(),0);
    assert.equal(await page.locator('input:checked').count(),0);
    await check(0,'tibia');await score(2);
    await nav('settings');
    await nav('calculators');await click('a[href="#calc/rust"]');
    await page.waitForSelector('form fieldset');
    assert.equal(await page.locator('input:checked').count(),0,'Leaving a visit must clear the tool');
    assert.equal(await page.locator('.comparison').count(),0);
    await nav('settings');
    await page.locator('input[type=range]').press('End');
    assert.equal(await page.locator('.theme-choices input').count(),4);
    assert.equal(await page.locator('.text-scale button').last().isDisabled(),true);
    await click('.text-scale button:first-child');
    assert.equal(await page.textContent('main output'),'125%');
    await click('.text-scale button:last-child');
    assert.equal(await page.textContent('main output'),'130%');
    for(const theme of ['dark','light','system','amoled']){
      await page.check('.theme-choices input[value="'+theme+'"]');
      assert.equal(await page.locator('.theme-choices input:checked').count(),1);
      if(theme!=='system')assert.equal(await page.getAttribute('html','data-theme'),theme);
    }
    await width();
    await nav('home');await search('');await width();
    await page.waitForSelector('a[href="#article/open-fracture"]');
    await page.waitForSelector('a[href="#calc/renal"]');
    if(!standalone){
      await page.reload();
      await page.waitForSelector('a[href="#calc/renal"]');
      await click('a[href="#article/open-fracture"]');
      await page.waitForSelector('article .prose');
      await page.reload();
      await page.waitForSelector('article .prose');
      const keys=await page.evaluate(()=>Object.keys(localStorage));
      assert.ok(keys.every(k=>['ortho.lang','ortho.theme','ortho.font','ortho.saved','ortho.recent','ortho.reading'].includes(k)));
      assert.ok(!await page.evaluate(()=>JSON.stringify(localStorage).includes('144,976')));
      assert.ok(await page.evaluate(()=>{
        const keys=new Set([...orthoLibrary.articles.map(a=>'article:'+a.id),
          ...orthoAtlas.systems.map(a=>'atlas:'+a.id),...orthoClinical.catalog.flatMap(g=>g.items.map(c=>c.id))]);
        const recent=JSON.parse(localStorage.getItem('ortho.recent'));
        const marks=JSON.parse(localStorage.getItem('ortho.reading')||'[]');
        return recent.length<=12&&recent.every(id=>keys.has(id))&&new Set(recent).size===recent.length&&
          marks.every(m=>m.length===4&&keys.has('article:'+m[0])&&m.slice(1).every(Number.isInteger));
      }));
    }
    assert.deepEqual(errors,[]);
    assert.deepEqual(externalRequests,[]);
    console.log('PASS',standalone?'standalone offline desktop':'offline PWA mobile',locale,
      'atlas, reversible classification, gestures, on call, five acute tools, serial bilateral findings, settings return and reset, privacy, search, saved items, articles, units, eGFR, RUST, themes and width');
  } finally { await context.close(); }
}

(async()=>{
  const browser=await chromium.launch({executablePath:chrome,headless:true});
  try{
    await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve));
    await exercise(browser,'http://127.0.0.1:'+server.address().port+'/',false);
    await exercise(browser,pathToFileURL(path.resolve(__dirname,'OrthoTrauma-1.4.0-offline.html')).href,true);
  } finally { server.close();await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
