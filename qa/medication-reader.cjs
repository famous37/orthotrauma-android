'use strict';
// Offline regression for the standalone build and the very same local files served by WebViewAssetLoader.
// The second context runs in Chrome. It does not substitute for a test on an Android device.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
async function check(browser,file='web/OrthoTrauma-1.4.0-offline.html'){
 const origin='https://appassets.androidplatform.net/assets/meds/';
 for(const native of [true,false])for(const [lang,theme,width,height,font] of [
  ['uk','amoled',320,680,130],['en','dark',844,390,100],['uk','light',412,915,100]
 ]){
  const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,offline:true});
  const errors=[];
  page.setDefaultTimeout(6000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',req=>{
   if(!req.url().startsWith(native?origin:'file:')&&!req.url().startsWith('data:'))errors.push(req.url().slice(0,150));
  });
  if(native){
   await page.route(origin+'**',route=>{
    const name=new URL(route.request().url()).pathname.split('/').pop();
    assert.match(name,/^[a-z]+\.(css|js|html)$/);
    return route.fulfill({path:path.resolve('app/src/main/assets/meds',name)});
   });
   await page.goto(origin+'index.html?lang='+lang+'&theme='+theme+'#meds');
   await page.evaluate(size=>document.documentElement.style.fontSize=size+'%',font);
  }else{
   await page.addInitScript(o=>{for(const k in o)localStorage.setItem('ortho.'+k,JSON.stringify(o[k]))},{lang,theme,font});
   await page.goto(pathToFileURL(file).href+'#home');
   await page.locator('#nav a[href="#meds"]').tap();
  }
  const l=q=>page.locator(q);
  // Android coalesces search input on the next animation frame.
  const expectCount=async(selector,count)=>{
   await page.waitForFunction(([css,n])=>document.querySelectorAll(css).length===n,[selector,count]);
   assert.equal(await l(selector).count(),count);
  };
  await l('.rx-row').first().waitFor();
  assert.equal(await l('.rx-row').count(),152);
  async function checkSearchClear(count){
   const search=l('.rx input[type=search]');
   for(const [value,expected] of [['%',0],['   ',count],['///',0],['',count]]){
    await search.fill(value);
    await expectCount('.rx-row',expected);
   }
  }
  await checkSearchClear(152);
  // Test actual deep links, radio labels, input reset, translated search and context isolation.
  const captureOrtho=async name=>{
   if(!native&&require('node:fs').existsSync('review'))
    await page.screenshot({path:'review/ortho-'+name+'-'+lang+'-'+theme+'.png'});
  };
  await l('.rx-feature[href="#meds/ortho"]').tap();
  await l('.rx-ortho').waitFor();
  await captureOrtho('triage');
  assert.equal(await l('.rx-ortho .rx-tile').count(),63);
  await l('.rx-sections button').nth(6).tap();
  assert.equal(await l('.rx-ortho .rx-tile').count(),15);
  await l('.rx-ortho input').fill('Lokelma');
  await expectCount('.rx-ortho .rx-tile',1);
  await l('a[href="#meds/p/crush-k/ortho"]').tap();
  await l('.rx-steps').waitFor();
  assert.match(await l('.rx-steps').textContent(),/300 .*360/);
  await captureOrtho('hyperkalaemia');
  await l('.rx-back').tap();
  await l('.rx-reset').tap();
  await l('.rx-sections button').nth(2).tap();
  assert.equal(await l('.rx-ortho .rx-tile').count(),5);
  await l('.rx-ortho input').fill('апіксабан');
  // The fifth match warns about a rifampicin interaction. It must not
  // offer apixaban as an implant-infection treatment.
  const dair=l('.rx-ortho .rx-tile[href="#meds/p/dair-acute/ortho"]');
  await dair.waitFor();
  await expectCount('.rx-ortho .rx-tile',5);
  await dair.tap();
  assert.match(await l('.rx-steps').textContent(),/Уникайте.*рифампіцину.*апіксабаном|Avoid.*rifampicin.*apixaban/i);
  assert.equal(await l('a[href^="#meds/d/apixaban/"]').count(),0);
  await l('.rx-back').tap();
  await l('.rx-reset').tap();
  await l('.rx-sections button').nth(3).tap();
  await captureOrtho('clot');
  // These flows run against packaged assets and standalone HTML, in both languages.
  const choice=async (k,v)=>l('input[name="'+k+'"][value="'+v+'"] + span').tap();
  const submit=async()=>l('.rx form .rx-primary').tap();
  const score=()=>l('.rx output').textContent();
  await l('.rx-fast a[href="#meds/t/trip-cast/ortho"]').tap();
  await choice('setting','other');
  await submit();
  assert.doesNotMatch(await score(),/TRiP\(cast\) ·/);
  assert.equal(await l('fieldset:visible').count(),1);
  await choice('setting','eligible');
  assert.equal(await l('fieldset:visible').count(),15);
  await choice('trauma','moderate');await choice('device','leg');
  await choice('ageBand','mid');await choice('bmi','over');
  for(const key of ['male','family','prior','hormone','cancer','pregnant','otherRest','surgery','disease','veins'])await choice(key,key==='male'?'yes':'no');
  await submit();
  assert.match(await score(),/TRiP\(cast\) · 7/);
  assert.equal(await l('.rx-tracker progress').getAttribute('value'),'15');
  await l('.rx output').evaluate(e=>e.scrollIntoView({block:'center'}));
  await captureOrtho('trip');
  await choice('male','no');assert.equal(await score(),'');
  await submit();assert.match(await score(),/TRiP\(cast\) · 6/);
  await choice('setting','other');await choice('setting','eligible');
  assert.equal(await l('.rx-options input:checked').count(),1);
  await l('.rx-back').tap();
  await l('.rx-fast a[href="#meds/t/four-ts/ortho"]').tap();
  await choice('platelets','high');await choice('timing','mid');await choice('events','low');
  await submit();assert.equal(await l('.rx-incomplete').count(),1);
  await choice('alternative','mid');await submit();assert.match(await score(),/4Ts · 4\/8/);
  await l('.rx output').evaluate(e=>e.scrollIntoView({block:'center'}));
  await captureOrtho('hit');
  await l('.rx form button[type=button]').tap();
  assert.equal(await score(),'');
  assert.equal(await l('.rx-tracker progress').getAttribute('value'),'0');
  await l('.rx-back').tap();
  await l('.rx-sections button').nth(4).tap();
  await l('.rx-fast a[href="#meds/t/iv-iron/ortho"]').tap();
  await l('[name=product]').selectOption('fc');
  await l('[name=kg]').fill('70');await l('[name=hb]').fill('99');
  await l('[name=course]').selectOption('first');
  await submit();assert.match(await score(),/Ferinject.*2000[\s\S]+1000.*20/);
  await l('[name=product]').selectOption('fd');
  assert.equal(await score(),'');assert.equal(await l('[name=course]').inputValue(),'');
  await l('[name=course]').selectOption('first');
  await submit();assert.match(await score(),/Monofer.*2000[\s\S]+1400.*14[\s\S]+600/);
  await l('.rx output').evaluate(e=>e.scrollIntoView({block:'center'}));
  await captureOrtho('iron');
  await l('[name=hb]').fill('9');
  assert.equal(await score(),'');assert.equal(await l('[name=course]').inputValue(),'');
  await l('[name=course]').selectOption('first');await submit();
  assert.equal(await l('.rx-return-drug').count(),0);
  await l('.rx-back').tap();
  await l('.rx-sections button').nth(3).tap();
  await l('a[href="#meds/p/dvt-workup/ortho"]').tap();
  await l('a[href="#meds/t/wells-dvt/dvt-workup"]').tap();
  await l('.rx-options').first().waitFor();
  assert.equal(await l('.rx-options').count(),10);
  const selectResponse=async (key,val)=>l('input[name="'+key+'"][value="'+val+'"] + span').tap();
  for(const k of ['cancer','immobilised','bed','tender','entire','calf','oedema','veins','prior','alternative']){
   await selectResponse(k,['immobilised','bed','entire','calf','alternative'].includes(k)?'yes':'no');
  }
  await l('.rx-primary').tap();
  assert.match(await l('.rx output').textContent(),/Wells · 2/);
  assert.match(await l('.rx output').textContent(),/6–8/);
  await captureOrtho('wells');
  await selectResponse('calf','no');
  assert.equal(await l('output:visible').count(),0);
  await l('.rx-primary').tap();
  assert.match(await l('output').textContent(),/Wells · 1/);
  await l('.rx-back').tap();
  await l('.rx-back[href="#meds/ortho"]').tap();
  await l('a[href="#meds/p/vte-treatment/ortho"]').tap();
  await l('.rx-actions button').tap();
  await l('a[href="#meds/d/rivaroxaban/vte-treatment"]').tap();
  await l('.rx-jump').tap();
  assert.equal(await l('.rx-ref').count(),1);
  const treatment=await l('section.rx-panel:has(.rx-ref)').textContent();
  assert.match(treatment,/1–21/);
  assert.match(treatment,/15 (мг|mg)/);
  assert.match(treatment,/20 (мг|mg)/);
  assert.doesNotMatch(treatment,/10 (мг|mg)/);
  await captureOrtho('treatment');
  await l('.rx-back').tap();
  await l('.rx-back[href="#meds/ortho"]').tap();
  await l('.rx-sections button').first().tap();
  await l('a[href="#meds/p/compartment/ortho"]').tap();
  await l('.rx-view-map').tap();
  await l('.rx-legend button').first().tap();
  assert.ok(await l('.rx-map i').isVisible());
  await l('.rx-back').tap();
  await l('.rx-ortho .rx-back').tap();
  await l('.rx-feature[href="#meds/diabetes"]').tap();

  await l('.rx-diabetes').waitFor();
  assert.equal(await l('.rx-tiles a').count(),13);
  const capture=async name=>{
   if(!native&&require('node:fs').existsSync('review'))
    await page.screenshot({path:'review/diabetes-'+name+'-'+lang+'-'+theme+'.png'});
  };
  await capture('hub');
  await l('a[href="#meds/p/dfi-mrsa/diabetes"]').tap();
  await l('a[href="#meds/d/teicoplanin/dfi-mrsa"]').tap();
  assert.match(await l('.rx-regimen').textContent(),/6 .*12 .*3 .*6 .*24/);
  await l('.rx-back').tap();
  await l('.rx-steps').waitFor();
  await l('.rx-back[href="#meds/diabetes"]').tap();
  await l('.rx-diabetes').waitFor();
  await l('a[href="#meds/p/dfi/diabetes"]').tap();
  await l('.rx-actions button').waitFor();
  await capture('infection');
  await l('.rx-actions button').tap();
  await capture('regimens');
  await l('a[href="#meds/d/flucloxacillin/dfi"]').tap();
  await l('.rx-ref').first().waitFor();
  await capture('dose');
  assert.equal(await l('.rx-ref').count(),1);
  assert.match(await l('.rx-kicker').textContent(),/PO|перорально/);
  await l('.rx-back').tap();
  await l('a[href="#meds/t/dfi/dfi"]').tap();
  const choose=async (group,value)=>l('input[name="'+group+'"][value="'+value+'"] + span').tap();
  await choose('foot','bone');
  for(const [domain,value] of [['pulse','yes'],['temperature','yes'],['cells','unknown'],['breathing','no']])await choose(domain,value);
  await l('.rx-primary').tap();
  assert.match(await l('.rx output').textContent(),/4\(O\)/);
  await capture('grade');
  await choose('pulse','no');
  assert.equal(await l('.rx output:visible').count(),0);
  await l('.rx-primary').tap();
  assert.ok(await l('output.rx-error').isVisible());
  assert.doesNotMatch(await l('.rx output').textContent(),/3\(O\)/);
  await l('.rx-back').tap();
  await l('a[href="#meds/diabetes"]').tap();
  await l('a[href="#meds/t/ulcer/diabetes"]').tap();
  await l('[name=baseline]').fill('12,375');
  await l('[name=week4]').fill('6,1875');
  await l('.rx-primary').tap();
  assert.match(await l('.rx output').textContent(),/50%/);
  assert.equal(await l('output.rx-error').count(),0);
  await l('[name=week4]').fill('7');
  assert.equal(await l('.rx output:visible').count(),0);
  await l('.rx-primary').tap();
  assert.ok(await l('output.rx-error').isVisible());
  assert.doesNotMatch(await page.evaluate(()=>JSON.stringify(localStorage)),/12[,.]375|6[,.]1875/);
  await l('.rx-back').tap();
  await l('.rx-diabetes .rx-back').tap();
  await l('.rx-tabs a[aria-current=page][href="#meds"]').waitFor();
  await l('.rx-tabs a[href="#meds/protocols"]').tap();
  // Both tabs have a diabetes option. Wait for the protocol filter to replace the drug filter.
  await l('.rx-tabs a[aria-current=page][href="#meds/protocols"]').waitFor();
  await checkSearchClear(86);
  await l('select[name=group]').selectOption('diabetes');
  assert.equal(await l('.rx-row').count(),11);
  await l('.rx input[type=search]').fill('шарко');
  await expectCount('.rx-row',1);
  await l('.rx-reset').tap();
  assert.equal(await l('.rx-row').count(),86);
  if(!native){
   await l('#nav a[href="#home"]').tap();
   const q=l('main[data-view=home] input[type=search]');
   for(const [keyword,route] of [['Пулюй','p/hip-fracture'],['aprepitant','d/aprepitant']]){
    await q.fill(keyword);
    const hit=l('.results a[href="#meds/'+route+'"]');
    const save=l('.results a[href="#meds/'+route+'"] + button.pin');
    await save.tap();
    assert.equal(await save.getAttribute('aria-pressed'),'true');
    await hit.tap();
    assert.equal(await l('.rx-pin').getAttribute('aria-pressed'),'true');
    await l('.rx-pin').tap();
    await l('.rx-back[href="#home"]').tap();
    assert.equal(await q.inputValue(),keyword);
    assert.equal(await save.getAttribute('aria-pressed'),'false');
   }
   // Both language packs should find the calculation by title. A generic
   // renal estimate, a drug monograph and prophylaxis are distinct destinations.
   for(const locale of [0,1]){
    const tools=await page.evaluate(i=>RxTools((...pair)=>pair[i]).map(([id,title])=>[id,title]),locale);
    assert.equal(tools.length,18);
    for(const [id,title] of tools){
     await q.fill(title);
     assert.ok(await l('.results a[href="#meds/t/'+id+'"]').isVisible(),title);
    }
   }
   for(const [query,target] of [['CrCl','#calc/renal'],['renal','#calc/renal'],['еноксапарин','#meds/d/enoxaparin'],
      ['enoxaparin CrCl','#meds/t/renal'],['ліміт лідокаїну','#meds/t/local'],['MME','#meds/t/mme']]){
    await q.fill(query);
    assert.equal(await l('.results a').first().getAttribute('href'),target,query);
   }
   for(const [term,path] of [['діабетична стопа','diabetes'],['glucagon','d/glucagon'],['DFO','p/dfo'],['Шарко','p/charcot'],['апфель','t/apfel'],['Wells DVT','t/wells-dvt'],['aprepitant','d/aprepitant'],['ортоПЕДІЯ','ortho'],['задишка','p/pe-workup'],['cold foot','p/arterial-injury'],['4Ts','t/four-ts'],['TRiP(cast)','t/trip-cast'],['залізо в/в','t/iv-iron'],['Wells PE','t/wells-pe']]){
    await q.fill(term);
    assert.ok(await l('.results a[href="#meds/'+path+'"]').isVisible(),term);
   }
   await l('.results a[href="#meds/t/wells-pe"]').tap();
   await l('.rx-options').first().waitFor();
   await l('.rx-back[href="#home"]').tap();
   assert.equal(await q.inputValue(),'Wells PE');
   await q.fill('');
   await l('#nav a[href="#meds"]').tap();
   await l('.rx-row').first().waitFor();
  }
  await l('.rx-tabs a[href="#meds"]').tap();
  await l('.rx-tabs a[href="#meds"][aria-current=page]').waitFor();
  await l('.rx input[type=search]').fill('цефазолін');
  await expectCount('.rx-row',1);
  await l('.rx input[type=search]').fill('');
  await l('a[href="#meds/protocols"]').tap();
  await l('a[href="#meds/p/open-fracture"]').waitFor();
  assert.equal(await l('.rx-row').count(),86);
  await l('a[href="#meds/p/open-fracture"]').tap();
  await l('.rx-legend button').nth(1).tap();
  assert.ok(await l('.rx-map i').isVisible());
  assert.ok(await l('.rx-map img').evaluate(img=>img.naturalWidth>0));
  await l('a[href^="#meds/d/cefazolin"]').first().tap();
  await l('.rx-pin').tap();
  assert.equal(await l('.rx-heading .rx-pin').count(),1);
  assert.equal(await l('.rx-heading .rx-back').count(),1);
  assert.equal(await l('.rx-heading h1').count(),1);
  await page.evaluate(()=>scrollBy(0,600));
  await l('.rx-compact').waitFor();
  assert.equal(await l('.rx-back').count(),1);
  assert.equal(await l('.rx-pin').count(),1);
  if(!native)await page.waitForSelector('body.dock-away');
  await page.evaluate(()=>scrollTo(0,0));
  await l('.rx-compact').waitFor({state:'detached'});
  await l('[name=scale]').selectOption('years');
  await l('[name=age]').fill('7');
  await l('[name=kg]').fill('24,5');
  assert.ok(await l('.rx-primary:visible').first().isDisabled());
  await l('.rx-confirm:visible').first().tap();
  await l('.rx-primary:visible').first().tap();
  assert.match(await l('.rx output:visible').first().textContent(),/^735 (мг|mg)/);
  await l('[name=kg]').fill('25');
  assert.equal(await l('.rx output:visible').count(),0);
  assert.ok(await l('.rx-primary:visible').first().isDisabled());
  await l('[name=scale]').selectOption('days');
  assert.equal(await l('[name=age]').inputValue(),'');
  assert.equal(await l('.rx-primary:visible').count(),0);
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('ortho.medPins'))),['d/cefazolin']);
  assert.doesNotMatch(await page.evaluate(()=>JSON.stringify(localStorage)),/24[,.]5/);
  await l('.rx-back').tap();
  await l('.rx-map').waitFor();
  await l(".rx-back").tap();
  await l('.rx-tabs a[href="#meds"]').last().tap();
  const cefuroxime=l('.rx-row[href="#meds/d/cefuroxime"]');
  // A direct tap must not land on a neighbouring drug after large-text reflow.
  await cefuroxime.tap();
  await page.waitForURL(url=>url.hash==='#meds/d/cefuroxime');
  await l('.rx-route [data-route=PO]').tap();
  assert.equal(await l('.rx form:visible').count(),0);
  await l('.rx-dose-start').evaluate(el=>el.scrollIntoView({block:'start'}));
  await captureOrtho('dose-filter');
  const faults=await page.evaluate(language=>{
   const failures=[],host=document.querySelector('.rx').parentElement;
   const {drugs,protocols}=medCatalog;
   const paint=route=>MedicationReader.paint(host,language,route,()=>{});
   function fit(route){
    if(!host.querySelector('.rx h1')||document.documentElement.scrollWidth>innerWidth+1||
      [...host.querySelectorAll('.rx,.rx-panel,.rx-row,.rx-primary,.rx-steps li,.rx-tile,.rx-options,.rx-links')].some(el=>el.scrollWidth>el.clientWidth+2))failures.push('layout '+route);
   }
   paint('ortho');fit('ortho');
   const filters=[...host.querySelectorAll('.rx-sections button')];
   if(filters.length!==9)failures.push('clinical groups');
   for(const b of filters){
    const r=document.createRange();
    for(const word of b.textContent.matchAll(/\S+/gu)){
     r.setStart(b.firstChild,word.index);
     r.setEnd(b.firstChild,word.index+word[0].length);
     if(r.getClientRects().length>1)failures.push('split filter '+word[0]);
    }
    if(b.clientWidth+1<b.scrollWidth||b.offsetHeight<44)failures.push('filter size '+b.textContent);
   }
   if(innerWidth>=800&&language==='en'&&new Set(filters.map(b=>b.offsetTop)).size>1)
    failures.push('landscape filters should fit in one row');
   paint('diabetes');fit('diabetes');
   for(const d of drugs){
    paint('d/'+d.id);fit(d.id);
    const note=host.querySelector('.rx-review-note');
    if(Boolean(d.review)!==Boolean(note))failures.push('review coverage '+d.id);
    if(note&&d.review){
     const panel=note.closest('details');
     if(note.offsetHeight||!panel?.querySelector('a')||note.querySelector('time')?.dateTime!==d.review.date||
       note.querySelector('p')?.textContent!==d.review.topic[language])failures.push('review '+d.id);
     panel.querySelector('summary').click();
     if(!note.offsetHeight)failures.push('hidden review '+d.id);
     fit('review '+d.id);
    }
    if(!host.querySelector('.rx-caution-label')||!host.querySelector('.rx-warn').textContent.includes(d.avoid[language==='uk'?0:1]))failures.push('precautions '+d.id);
    if(host.querySelectorAll('.rx-ref').length!==d.doses.length||host.querySelector('.rx-confirm')?.offsetWidth)failures.push(d.id);
   }
   const field=(key,v)=>{
    const i=host.querySelector('form [name='+key+']');
    i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));
   };
   const panelText=()=>[...host.querySelectorAll('.rx-regimen:not([hidden])')].map(el=>el.textContent).join(' ');
   paint('d/fentanyl');
   field('scale','years');field('age','65');field('kg','70');
   if(!panelText().includes('≥65')||panelText().includes('18–64'))failures.push('fentanyl age');
   field('age','64');
   if(!panelText().includes('18–64')||panelText().includes('≥65'))failures.push('age correction');
   field('kg','');
   if(panelText())failures.push('incomplete data leaks dose');
   paint('d/cefuroxime');
   host.querySelector('[data-route=PO]').click();
   if(host.querySelectorAll('.rx-regimen:not([hidden])').length!==1||!panelText().includes('500'))failures.push('oral axetil');
   host.querySelector('[data-route=IV]').click();
   if(/axetil|аксетил/i.test(panelText()))failures.push('IV formulation');
   paint('d/cefazolin');
   field('scale','years');field('age','8');field('kg','25');
   const visible=host.querySelector('.rx-regimen:not([hidden])');
   visible.querySelector('input[type=checkbox]').click();visible.querySelector('.rx-primary').click();
   if(!visible.querySelector('output').textContent)failures.push('pre-filter calculation');
   const filter=host.querySelector('.rx-dose-filter input');
   filter.value='unmatched';filter.dispatchEvent(new Event('input',{bubbles:true}));
   if(panelText()||visible.querySelector('output').textContent||visible.querySelector(':checked'))failures.push('stale filtered dose');
   host.querySelector('.rx-dose-filter .rx-reset').click();
   if(!panelText()||visible.querySelector('output').textContent)failures.push('filter restore');
   for(const p of protocols){
    paint('p/'+p.id);fit(p.id);
    if(p.id==='native-spine'&&host.querySelectorAll('.rx-group-title').length!==4)failures.push('NVO groups');
    if(p.drugs.length>1&&!host.querySelector('.rx-regimens + .rx-note'))failures.push('regimen selection '+p.id);
    if(host.querySelectorAll('.rx-steps li').length!==p.steps.length)failures.push(p.id);
    for(const d of p.drugs){
     paint('d/'+d+'/'+p.id);
     const active=drugs.find(item=>item.id===d);
     const targeted=active.doses.filter(q=>q.protocols?.includes(p.id));
     if(host.querySelectorAll('.rx-ref').length!==targeted.length||
        targeted.some(q=>!host.textContent.includes(q.dose[language==='uk'?0:1])))failures.push('dose context '+d);
     if(p.id==='dka'&&host.querySelector('form,.rx-confirm,.rx-primary'))failures.push('DKA automation');
     if(!host.querySelector('.rx-ref')||!host.querySelector('.rx-back[href="#meds/p/'+p.id+'"]'))failures.push(p.id+'/'+d);
    }
   }
   for(const [id] of RxTools((u,e)=>language==='uk'?u:e)){
    paint('t/'+id);fit(id);
    if(!host.querySelector('form .rx-primary'))failures.push(id);
   }
   for(const [id,yes,expected] of [['wells-pe',['leg','blood'],/Wells · 4/],['apfel',['nonsmoker','female','prior'],/61%/]]){
    paint('t/'+id);
    const form=host.querySelector('form'),out=host.querySelector('output');
    form.requestSubmit();
    if(!out.classList.contains('rx-error')||out.textContent.includes(' · '))failures.push(id+' missing options');
    for(const field of form.querySelectorAll('fieldset')){
     const input=field.querySelector('input');
     field.querySelector(yes.includes(input.name)?'[value=yes]':'[value=no]').click();
    }
    form.requestSubmit();
    if(!expected.test(out.textContent))failures.push(id+' result');
    form.querySelector('button[type=button]').click();
    if(out.textContent||form.querySelector(':checked'))failures.push(id+' reset');
   }
   for(const [drug,product] of [['ferric-carboxymaltose','fc'],['ferric-derisomaltose','fd']]){
    paint('d/'+drug+'/iv-iron');
    const move=host.querySelector('a[href="#meds/t/iv-iron/'+drug+'"]');
    if(!move)failures.push(drug+' entry');
    paint('t/iv-iron/'+drug);
    const form=host.querySelector('form');
    if(form.elements.namedItem('product').value!==product||form.elements.namedItem('course').value||
       form.elements.namedItem('kg').value||form.elements.namedItem('hb').value||
       !host.querySelector('.rx-back[href="#meds/d/'+drug+'/iv-iron"]'))failures.push(drug+' context');
   }
   paint('t/infusion');
   return failures;
  },lang);
  assert.deepEqual(faults,[]);
  await l('[name=doseUnit]').selectOption('mcgMin');
  await l('[name=stockUnit]').selectOption('mg');
  for(const [key,value] of Object.entries({kg:'60',rate:'0.05',stock:'4',final:'50'}))await l('[name='+key+']').fill(value);
  await l('.rx-primary').tap();
  assert.match(await l('.rx output').textContent(),/^2[,.]25 /);
  await l('[name=stock]').fill('0');
  assert.equal(await l('.rx output:visible').count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS',native?'Android assets in Chrome':'Offline browser',lang,theme,width,height,font+'%', '258 screens, linked doses and touch workflow');
  await page.close();
 }
}
module.exports=check;
if(require.main===module)(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
 try{await check(b,process.argv[2])}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
