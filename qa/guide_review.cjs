'use strict';
const internal=require('./inner_review.cjs');
const {chromium}=require('playwright-core');
const fs=require('node:fs'), assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const series=a=>a.studies??(a.imaging?[a.imaging]:[]);
const data=JSON.parse(fs.readFileSync('app/src/main/assets/library.json','utf8'));
const {execFileSync}=require('node:child_process');
const art=JSON.parse(execFileSync('python3',['-c',"from web.guide_art import guide_art; import json;print(json.dumps(guide_art('app/src/main/res/drawable')))"]));
const studies=JSON.parse(execFileSync('python3',['-c',"from web.guide_art import study_art; import json;print(json.dumps(study_art('app/src/main/res/drawable-nodpi')))"],{maxBuffer:16*1024*1024}));
const vectors=JSON.parse(execFileSync('python3',['-c',"from web.guide_art import ui_icons; import json;print(json.dumps(ui_icons('app/src/main/res/drawable')))"]));
const logo=fs.readFileSync('app/src/main/res/drawable-nodpi/brand_tree.png').toString('base64');
const shell=fs.readFileSync('web/site/index.html','utf8').replace(/<head>[^]*?<\/head>/,'').replace('brand.png','data:image/png;base64,'+logo);
fs.mkdirSync('review',{recursive:true});
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome'});
 try {
  for(const [width,scale,theme] of [[320,1.3,'light'],[390,1,'light'],[768,1.3,'dark'],[1280,1,'dark']]){
   const page=await browser.newPage({viewport:{width,height:820},deviceScaleFactor:width===390?2:1,offline:true,colorScheme:theme});
   page.setDefaultTimeout(3500);
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
   const check=async label=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label);
   for(const [stage,count] of [['01',3],['02',4],['03',5],['04',4],['05',4],['06',4],['07',3],['all',27]]){
    await page.goto(pathToFileURL('docs/OrthoTrauma-guides-'+stage+'.html').href);
    await page.evaluate(s=>document.documentElement.style.fontSize=s*100+'%',scale);
    await page.evaluate(()=>document.querySelectorAll('details').forEach(n=>n.open=true));
    assert.equal(await page.locator('.jumps a').count(),count*4);
    if(stage==='all')assert.equal(await page.locator('figure svg').count(),Object.keys(art).length*2);
    await check('editorial document '+stage);
    assert.equal(await page.locator('nav a').count(),2*count);
    const brokenNumbers = await page.locator('nav a span').evaluateAll(numbers => numbers.filter(n=>{
     const range=document.createRange();
     range.selectNodeContents(n);
     return range.getClientRects().length!==1 || n.scrollWidth>n.clientWidth+1;
    }).map(n=>n.textContent));
    assert.deepEqual(brokenNumbers,[],'Contents numbers must fit on a single line');
    if(stage==='all'){
     assert.equal(await page.locator('nav h2').count(),14);
     const titles=await page.locator('#uk article h2').allTextContents();
     assert.deepEqual(titles.sort(),data.articles.map(a=>a.title.uk).sort());
     if(width<=390)for(const lang of ['uk','en']){
      await page.locator('#'+lang+' nav').screenshot({timeout:15000,scale:'css',path:'review/contents-'+lang+'-'+width+'.png'});
     }
    }
    assert.deepEqual(await page.evaluate(()=>Array.from(document.querySelectorAll('a[href^="#"]'))
        .filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash)),[]);
    for(let i=1;i<=count;i++){
     await page.click('#uk-'+i+' a[href="#en-'+i+'"]');
     assert.ok(page.url().endsWith('#en-'+i));
     for (const lang of ['uk','en']){
      const article=page.locator('#'+lang+'-'+i);
      const title=await article.locator('h2').textContent();
      const src=data.articles.find(a=>a.title[lang]===title);
      assert.deepEqual(await article.locator('.paths summary').allTextContents(),src.pivot.map(p=>p.trigger[lang]));
      assert.deepEqual(await article.locator('.paths p').allTextContents(),src.pivot.map(p=>p.action[lang]));
      assert.deepEqual(await article.locator('.paths details > a').allTextContents(),src.pivot.map(p=>src.sections[p.section].title[lang]));
      assert.deepEqual(await article.locator('dl dd').allTextContents(),src.decision.map(v=>v[lang]));
      assert.equal(await article.locator('.study img').count(),series(src).length);
      for(const [j,im] of series(src).entries()){
        const panel=article.locator('.study').nth(j);
        await panel.locator('img').evaluate(img=>img.decode());
        assert.equal(await panel.locator('img').getAttribute('alt'),im.technique[lang]);
        assert.deepEqual(await panel.locator('a').evaluateAll(ns=>ns.map(n=>n.href)),[im.url,im.licenseUrl]);
        assert.ok((await panel.textContent()).includes(im.impression[lang]));
      }
      assert.equal(await article.locator('aside details p').textContent(),src.case.answer[lang]);
      assert.deepEqual(await article.locator(':scope > details a').evaluateAll(ns=>ns.map(n=>n.getAttribute('href'))),src.sources.map(s=>s.url));
      assert.deepEqual(await article.locator('strong').allTextContents(),src.sections.flatMap(s=>(s.emphasis||[]).map(p=>p[lang])));
      assert.equal(await article.locator('aside > p').textContent(),src.case.question[lang]);
      assert.deepEqual(await article.locator('figcaption li').allTextContents(),
        src.sections.flatMap(s=>s.figure?.legend.map(key=>key[lang])||[]));
      const figures=src.sections.filter(s=>s.figure);
      assert.equal(await article.locator('figure svg').count(),figures.length);
      for(const s of src.sections.filter(s=>s.target)){
        assert.equal(await article.locator('#'+lang+'-'+i+'-'+s.target).textContent(),s.title[lang]);
      }
     }
    }
    if(width===390)await page.locator('#uk-1').screenshot({scale:'css',path:'review/proof-'+stage+'.png'});
   }
   await page.goto(pathToFileURL('docs/OrthoTrauma-guides-operative.html').href);
   await page.evaluate(s=>document.documentElement.style.fontSize=s*100+'%',scale);
   await page.evaluate(()=>document.querySelectorAll('details').forEach(n=>n.open=true));
   await check('operative review');
   assert.equal(await page.locator('article').count(),54);
   assert.equal(await page.locator('article h3[id]').count(),108);
   assert.equal(await page.locator('article figure svg').count(),102);
   assert.equal(await page.locator('article aside,script').count(),0);
   assert.equal(await page.locator('article .study img').count(),68);
   assert.deepEqual(await page.evaluate(()=>Array.from(document.querySelectorAll('a[href^="#"]'))
     .filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash)),[]);
   for(const locale of ['uk','en']){
    const names=await page.locator('#'+locale+' h3[id]').allTextContents();
    assert.deepEqual(names.sort(),data.articles.flatMap(a=>a.sections.filter(s=>s.target).map(s=>s.title[locale])).sort());
    await page.locator('#'+locale+'-5 .jumps a').last().click();
    assert.ok(page.url().endsWith('#'+locale+'-5-rehab'));
   }
   await page.goto(pathToFileURL('docs/OrthoTrauma-techniques.html').href);
   await page.evaluate(s=>document.documentElement.style.fontSize=s*100+'%',scale);
   await check('techniques');
   assert.equal(await page.locator('article figure svg').count(),102);
   assert.equal(await page.locator('script').count(),0);
   assert.equal(await page.locator('article .study img').count(),68);
   assert.deepEqual(await page.evaluate(()=>Array.from(document.querySelectorAll('a[href^="#"]'))
     .filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash)),[]);
   for(const locale of ['uk','en']){
     const other=locale==='uk'?'en':'uk';
     const cases=['acute-compartment-syndrome','child-supracondylar-fracture','distal-radius','tibial-rust',
                  'ankle-fracture','septic-joint','dislocations','spine',
                  'patella-transverse', 'distal-humeral-shaft', 'proximal-humerus', 'lateral-tibial-plateau',
                  'olecranon', 'calcaneus', 'bennett'];
     assert.equal(await page.locator('#'+locale+' article').count(),cases.length);
     for(let i=1;i<=cases.length;i++){
       const article=page.locator('#'+locale+'-'+i);
       const steps=data.articles.find(a=>a.id===cases[i-1]).sections.filter(s=>s.step);
       assert.equal(steps.length,i<=4?5:i<=8?6:8);
       assert.deepEqual(await article.locator('nav a').allTextContents(),steps.map(s=>s.title[locale]));
       assert.equal(await article.locator('figure').count(),steps.filter(s=>s.figure).length);
       assert.deepEqual(await article.locator('figcaption li').allTextContents(),steps.flatMap(s=>s.figure?.legend.map(t=>t[locale])||[]));
       for(let j=1;j<=steps.length;j++){
         const key=j===1?'operative':'step-'+j;
         assert.equal(await article.locator('nav a').nth(j-1).getAttribute('href'),'#'+locale+'-'+i+'-'+key);
         assert.equal(await page.locator('#'+other+'-'+i+'-'+key).textContent(),steps[j-1].title[other]);
         assert.equal(await article.locator('.step').nth(j-1).locator('a').last().getAttribute('href'),'#'+other+'-'+i+'-'+key);
       }
     }
   }
   // Exercise only the checked-in reader source with local fixtures, no app build.
   await page.goto('about:blank');
   await page.setContent(shell);
   await page.evaluate(svg=>globalThis.orthoIcons=svg,vectors);
   await page.addStyleTag({path:'web/site/style.css'});
   await page.evaluate(({data,art,studies})=>{globalThis.orthoLibrary=data;globalThis.orthoFigures=art;globalThis.orthoStudies=studies},{data,art,studies});
   await internal.mount(page);
   await page.addScriptTag({path:'web/site/app.js'});
   assert.deepEqual(errors,[]);
   const skip=page.locator('.skip');
   await skip.focus();
   assert.equal(await skip.evaluate(n=>getComputedStyle(n).clipPath),'none');
   await skip.press('Enter');
   assert.ok(await page.evaluate(()=>document.activeElement===document.getElementById('main')));
   assert.notEqual(await skip.evaluate(n=>getComputedStyle(n).clipPath),'none');
   for(const locale of ['uk','en']){
    await page.evaluate(({scale,theme,locale})=>{lang=locale; font=scale*100; globalThis.setPalette=theme;},{scale,theme,locale});
    await page.evaluate(()=>{theme=globalThis.setPalette});
    await page.evaluate(()=>{render();window.scrollTo(0,0)});
    const verifyDock=async id=>{
     const tabs=page.locator('#nav a');
     assert.deepEqual(await tabs.allTextContents(),['','','','','']);
     assert.deepEqual(await tabs.evaluateAll(as=>as.map(a=>a.getAttribute('aria-label'))),locale==='uk'?
      ['Головна','Браузер','Обране','Медикаменти','Шкали й калькулятори']:['Home','Browser','Saved','Medications','Scores and calculators']);
     assert.ok(await tabs.evaluateAll((as,id)=>as.every(a=>{
      const selected=a.hash==='#'+id, glyph=a.querySelector('.glyph');
      return (a.getAttribute('aria-current')==='page')===selected && a.children.length===1 &&
        glyph.getBoundingClientRect().width>=24 && glyph.getAttribute('aria-hidden')==='true' &&
        decodeURIComponent(glyph.style.getPropertyValue('--icon')).includes(selected?'stroke="none"':'fill="none"');
     }),id),'icon-only navigation with matching selected glyph for '+id);
    };
    const go=async id=>{
     await page.locator('#nav a[href="#'+id+'"]').click();
     await page.waitForSelector('#nav a[aria-current][href="#'+id+'"]');
     await verifyDock(id);
    };
    assert.equal(await page.locator('.launchers .row').count(),6);
    assert.equal(await page.locator('.launchers a[href="#notes"]').count(),1);
    assert.equal(await page.locator('main a[href^="http"]').count(),0);
    assert.equal(await page.locator('#nav a').count(),5);
    await verifyDock('home');
    assert.ok(await page.evaluate(()=>{
      const rect=q=>document.querySelector(q).getBoundingClientRect();
      const n=rect('#nav');
      return n.left>7 && innerWidth-n.right>7 && n.bottom<innerHeight-6 &&
       rect('.brand').left>0 && rect('.brand').right<rect('.actions').left && rect('.actions').right<innerWidth &&
       Array.from(document.querySelectorAll('#nav a')).every(a=>a.offsetWidth>=48 && a.scrollWidth<=a.offsetWidth+1 && a.offsetHeight>=48) &&
       Array.from(document.querySelectorAll('.glyph')).every(g=>g.style.getPropertyValue('--icon'));
    }),'brand on the left and icon-only dock at '+width+' '+locale);
    const contrast=async()=>assert.ok(await page.evaluate(()=>{
      function luminance(color){
       const rgb=color.match(/[\d.]+/g).slice(0,3).map(c=>Number(c)/255)
        .map(c=>c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4));
       return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
      }
      return [...document.querySelectorAll('.launchers strong,.launchers small')].every(el=>{
       const fg=luminance(getComputedStyle(el).color);
       const bg=luminance(getComputedStyle(el.closest('.row')).backgroundColor);
       return (Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)>=4.5;
      });
    }),'menu contrast immediately after a palette change');
    await check('home');
    await contrast();
    await page.mouse.move(0,0);
    await page.screenshot({scale:'css',path:'review/home-'+width+'-'+locale+'.png'});
    await page.click('#actions');
    await page.click('#options button');
    assert.notEqual(await page.locator('html').getAttribute('data-theme'),theme);
    await contrast();
    await page.mouse.move(0,0);
    if(width===390)await page.screenshot({scale:'css',path:'review/home-390-'+locale+'-dark.png'});
    await page.click('#actions');
    await page.click('#options button');
    await page.click('#actions');
    assert.ok(await page.locator('#options').evaluate(el=>{
     const box=el.getBoundingClientRect(),actions=el.parentElement.getBoundingClientRect();
     return box.left>=0 && box.right<=innerWidth && Math.abs(box.right-actions.right)<2 && box.bottom<=innerHeight;
    }),'actions menu aligned at right, inside viewport');
    if(width===390)await page.screenshot({scale:'css',path:'review/actions-'+locale+'.png'});
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#options').isVisible(),false);
    await page.click('#actions');
    await page.click('#options a');
    await page.waitForSelector('main input[type=range]');
    await check('settings');
    await go('calculators');
    await go('website');
    assert.equal(await page.locator('.online-row').count(),6);
    assert.equal(await page.locator('a[href$="blog-page_23.html"] strong').textContent(),locale==='uk'?'Бібліотека':'Library');
    await page.locator('.pin').nth(1).click();
    await check('browser');
    await page.mouse.move(0,0);
    await page.screenshot({scale:'css',path:'review/browser-'+width+'-'+locale+'.png'});
    if(width===390){
     await page.click('#actions');
     await page.click('#options button');
     await page.mouse.move(0,0);
     await page.screenshot({scale:'css',path:'review/browser-390-'+locale+'-dark.png'});
     await page.click('#actions');
     await page.click('#options button');
    }
    await page.fill('.web-search input','test');
    assert.equal(await page.locator('.web-search button').isEnabled(),true);
    await go('saved');
    assert.equal(await page.locator('main a[href$="blog-page_23.html"]').count(),1);
    await go('home');
    assert.equal(await page.locator('main a[href^="http"]').count(),0);
    assert.equal(await page.inputValue('main input'),'');
    await go('website');
    await page.locator('.pin').nth(1).click();
    await page.fill('.web-search input','');
    await go('home');
    console.log('PASS brand left, actions right, five icon-only tabs, local menu and saved links',width,locale);
    await internal.review(page,width,locale,check);
    for(const a of data.articles){
      await page.evaluate(id=>{const m=document.getElementById('main');m.replaceChildren();appearance();article(m,id,false)},a.id);
      assert.equal(await page.locator('article h1').textContent(),a.title[locale]);
      const rapid=page.locator('.rapid-actions');
      assert.deepEqual(await rapid.locator('.rapid-copy').allTextContents(),a.onCall.map(v=>v[locale]));
      assert.ok(await rapid.isVisible());
      await page.locator('.guide-switch button').last().evaluate(b=>b.click());
      const summary=page.locator('article dl.guide-decision');
      assert.ok(await summary.isVisible() && !await rapid.isVisible());
      assert.deepEqual(await summary.locator('dd').allTextContents(),a.decision.map(v=>v[locale]));
      assert.equal(await summary.locator('dt').count(),3);
      assert.ok(await summary.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
      if(a.id==='open-fracture'&&(width===390||width===768))
        await summary.screenshot({scale:'css',style:'header,nav,.reader-tools{visibility:hidden}',path:'review/decision-'+width+'-'+locale+'.png'});
      assert.deepEqual(await page.locator('article .prose').allTextContents(),a.sections.map(s=>s.body[locale]));
      assert.deepEqual(await page.locator('article > p a').evaluateAll(ns=>ns.map(n=>n.getAttribute('href'))),a.sources.map(s=>s.url));
      assert.deepEqual(await page.locator('article .prose strong').allTextContents(),
        a.sections.flatMap(s=>(s.emphasis||[]).map(item=>item[locale])));
      const branchReport=await page.locator('article').evaluate((root,{a,locale})=>{
        const list=[...root.querySelectorAll('.pivot-item')];
        const sections=[...root.querySelectorAll(':scope > h2')];
        const urls=(n,selector='.guide-evidence a')=>[...n.querySelectorAll(selector)].map(e=>e.getAttribute('href'));
        const issues=[];
        if(list.length!==a.pivot.length)issues.push('number of branches');
        for(const [i,node] of list.entries()){
          const branch=a.pivot[i],summary=node.querySelector('summary'),button=node.querySelector('.pivot-jump');
          if(node.open || summary.textContent!==branch.trigger[locale])issues.push('trigger');
          summary.click();
          if(!node.open||node.querySelector('p').textContent!==branch.action[locale])issues.push('action');
          const refs=node.querySelector('.guide-evidence');
          refs.querySelector('summary').click();
          if(!refs.open || urls(node).join()!==branch.evidence.map(n=>a.sources[n].url).join())issues.push('references');
          if([summary,button,node,...node.querySelectorAll('a')].some(n=>n.clientWidth<n.scrollWidth-2))issues.push('clipping');
          button.click();
          if(document.activeElement!==sections[branch.section]||button.textContent!==a.sections[branch.section].title[locale])issues.push('jump');
          refs.open=false;node.open=false;
        }
        if(urls(root,':scope > .guide-evidence a').join()!==a.sections.flatMap(s=>(s.evidence||[]).map(i=>a.sources[i].url)).join())issues.push('section sources');
        return issues;
      },{a,locale});
      assert.deepEqual(branchReport,[],a.id+' '+locale+' '+width+' clinical branches');
      if(a.id==='open-fracture' && (width===390 || width===320)){
        const first=page.locator('.pivot-item').first();
        await first.locator(':scope > summary').click();
        await page.locator('.clinical-pivots').screenshot({scale:'css',style:'header,nav,.reader-tools{visibility:hidden}',path:'review/branches-'+width+'-'+locale+'.png'});
        await first.locator(':scope > summary').click();
      }
      const figures=a.sections.filter(x=>x.figure).map(x=>x.figure);
      assert.equal(await page.locator('article figure img').count(),figures.length);
      for(const [i,f] of figures.entries()){
        const panel=page.locator('article figure').nth(i);
        await panel.locator('img').evaluate(img=>img.decode());
        assert.equal(await panel.locator('h3').textContent(),f.title[locale]);
        assert.deepEqual(await panel.locator('li').allTextContents(),f.legend.map(x=>x[locale]));
        assert.ok(await page.evaluate(q=>catalogSearch(q.word).test(articleIndex.get(q.id)),{id:a.id,word:f.legend[1][locale]}));
        if(width===390 || width===320 || width===768)await panel.screenshot({timeout:15000,scale:'css',style:"body > nav{visibility:hidden}",path:'review/'+width+'-'+locale+'-'+f.id+'.png'});
      }
      for(const [i,section] of a.sections.filter(s=>s.target).entries()){
        await page.locator('.guide-jumps button:not(.study-jump)').nth(i).click();
        const target=page.locator('h2[data-target="'+section.target+'"]');
        assert.equal(await target.textContent(),section.title[locale]);
        assert.ok(await target.evaluate(n=>n===document.activeElement && n.getBoundingClientRect().top>=60 && n.getBoundingClientRect().top<innerHeight));
      }
      {
        const answer=page.locator('.guide-case details p');
        assert.equal(await answer.isVisible(),false);
        await page.locator('.guide-case summary').click();
        assert.equal(await answer.textContent(),a.case.answer[locale]);
        assert.ok(await answer.isVisible());
      }
      const images=series(a);
      assert.equal(await page.locator('article .study').count(),images.length);
      if(images.length>1){
        await page.locator('.study-jump').click();
        assert.ok(await page.locator('.study h2').first().evaluate(el=>el===document.activeElement));
      }
      for(const [j,im] of images.entries()){
        const panel=page.locator('.study').nth(j);
        await panel.scrollIntoViewIfNeeded();
        if(im.afterStep){
          const h=await panel.evaluate(el=>{
            let p=el.previousElementSibling;
            while(p && !p.matches('h2'))p=p.previousElementSibling;
            return p?.textContent;
          });
          assert.equal(h,a.sections.find(s=>s.step===im.afterStep).title[locale]);
        }
        await panel.locator('img').evaluate(img=>img.decode());
        assert.equal(await panel.locator('img').getAttribute('alt'),im.technique[locale]);
        assert.deepEqual(await panel.locator('a').evaluateAll(ns=>ns.map(n=>n.href)),[im.url,im.licenseUrl]);
        assert.equal(await panel.locator('details.image-credit[open]').count(),0);
        assert.ok(!await panel.locator('.image-credit a').first().isVisible());
        for(const key of ['title','findings','impression','changes']){
          assert.ok((await panel.textContent()).includes(im[key][locale]));
        }
        assert.ok(await page.evaluate(q=>catalogSearch(q.word).test(articleIndex.get(q.id)),{id:a.id,word:im.findings[locale]}));
        if((width===320 && locale==='uk')||(width===768 && locale==='en'))
          await panel.screenshot({timeout:15000,scale:'css',style:'body > nav{visibility:hidden}',path:'review/'+width+'-'+locale+'-'+im.id+'.png'});
        await panel.locator('.study-open').click();
        const dialog=page.locator('dialog[open]');
        await dialog.locator('img').evaluate(img=>img.decode());
        await dialog.locator('button').first().click();
        assert.ok(await dialog.locator('.study-scroll').evaluate(n=>{
          const image=n.querySelector('img');
          const scale=2*Math.min(n.clientWidth/image.naturalWidth,n.clientHeight/image.naturalHeight);
          return (n.scrollWidth>n.clientWidth || n.scrollHeight>n.clientHeight)
            && Math.abs(image.width-image.naturalWidth*scale)<2
            && Math.abs(image.height-image.naturalHeight*scale)<2;
        }));
        await dialog.locator('button').first().click();
        if(locale==='uk')await page.keyboard.press('Escape');
        else await dialog.locator('button').last().click();
        await page.waitForSelector('dialog',{state:'detached'});
      }
      if(a.id==='ankle-fracture'){
        await page.evaluate(()=>window.scrollTo(0,0));
        await page.locator('.reader-contents').click();
        const sheet=page.locator('.reader-sheet[open]');
        const entries=sheet.locator('.reader-index button');
        assert.equal(await entries.count(),a.sections.length+4);
        const target=a.sections.findIndex(s=>s.step===3);
        assert.ok(target>0);
        await entries.nth(target+1).click();
        const heading=page.locator('article > h2').nth(target);
        assert.equal(await heading.textContent(),a.sections[target].title[locale]);
        await page.waitForFunction(n=>document.querySelector('.reader-count').textContent.startsWith(n+' /'),target+1);
        const unobscured=()=>page.evaluate(()=>{
          const bar=document.querySelector('.reader-tools').getBoundingClientRect();
          const focus=document.activeElement.getBoundingClientRect();
          return document.activeElement.tagName==='H2' && focus.top>=bar.bottom-1 && focus.bottom<innerHeight;
        });
        assert.ok(await unobscured(),'section visible below toolbar');
        for(const [i,offset] of [[1,1],[0,0]]){
          await page.locator('.reader-move').nth(i).click();
          assert.equal(await page.evaluate(()=>document.activeElement.textContent),a.sections[target+offset].title[locale]);
          assert.ok(await unobscured());
        }
        await page.locator('.reader-contents').click();
        assert.equal(await sheet.locator('[aria-current]').evaluate(x=>x.lastElementChild.textContent),a.sections[target].title[locale]);
        await page.keyboard.press('Escape');
        await page.waitForSelector('.reader-sheet',{state:'detached'});
        const plate=page.locator('article figure').nth(3);
        await plate.locator('.plate-open').click();
        const modal=page.locator('.study-viewer[open]');
        await modal.locator('img').evaluate(img=>img.decode());
        const action=modal.locator('.study-controls button');
        await action.first().click();
        await action.nth(1).click();
        assert.deepEqual(await modal.locator('.viewer-key li').allTextContents(),a.sections[target].figure.legend.map(k=>k[locale]));
        assert.ok(await modal.locator('.viewer-key').isVisible());
        assert.ok(await modal.evaluate(d=>d.scrollWidth<=d.clientWidth+1),'viewer fits');
        if(width===390 || width===320)await page.screenshot({scale:'css',path:'review/reader-key-'+width+'-'+locale+'.png'});
        await action.nth(1).click();
        await action.last().click();
        await page.waitForSelector('dialog',{state:'detached'});
        assert.ok(await plate.locator('.plate-open').evaluate(el=>el===document.activeElement));
        console.log('PASS reader controls, contents, diagram zoom and labels',width,locale);
      }
      await check(a.id+' '+width+' '+locale);
    }
   }
   const switchReaderLanguage=async()=>{
    // As on a phone, scroll back slightly to bring the language control into view.
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    if(await page.evaluate(()=>document.body.classList.contains('dock-away'))){
     await page.evaluate(()=>window.scrollBy(0,-20));
    }
    await page.waitForFunction(()=>!document.body.classList.contains('dock-away') &&
      document.querySelector('header').getBoundingClientRect().top===0 &&
      document.querySelector('.reader-tools').getBoundingClientRect().top>=65);
    await page.click('#language');
   };
   await page.evaluate(()=>{location.hash='article/ankle-fracture'});
   await page.waitForSelector('.reader-contents');
   await page.locator('.reader-contents').click();
   const ankle=data.articles.find(a=>a.id==='ankle-fracture');
   const step=ankle.sections.findIndex(s=>s.step===4);
   await page.locator('.reader-index button').nth(step+1).click();
   await switchReaderLanguage();
   assert.equal(await page.locator('article > h2').nth(step).textContent(),ankle.sections[step].title.uk);
   await page.waitForFunction(n=>document.querySelector('.reader-count').textContent.startsWith(n+' /'),step+1);
   await switchReaderLanguage();
   await page.evaluate(()=>{location.hash='article/open-fracture'});
   await page.waitForSelector('.guide-case summary');
   await page.click('.guide-case summary');
   await switchReaderLanguage();
   assert.equal(await page.locator('.guide-case details p').textContent(),data.articles[0].case.answer.uk);
   assert.ok(await page.locator('.guide-case details p').isVisible());
   assert.deepEqual(errors,[]);
   console.log('PASS',width,scale,theme,'both languages, all 27 source articles and editorial proof');
   await page.close();
  }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
