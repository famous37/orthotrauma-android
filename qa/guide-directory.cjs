// All article destinations, including studies inserted between surgical steps.
// Run after assembling the portable document. Never requires a network connection.
'use strict';
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const url=pathToFileURL(process.argv[2]||'web/OrthoTrauma-1.3.0-offline.html').href;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
 try{
  for(const [lang,width,height,theme,font] of [['uk',393,850,'light',100],['en',320,700,'dark',130]]){
   const page=await browser.newPage({offline:true,viewport:{width,height},isMobile:true,hasTouch:true});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())});
   await page.addInitScript(prefs=>{
    for(const [k,v] of Object.entries(prefs))localStorage.setItem('ortho.'+k,JSON.stringify(v));
   },{lang,font,theme});
   await page.goto(url);
   const result=await page.evaluate(async lang=>{
    const other=lang==='uk'?'en':'uk';
    const go=hash=>new Promise(done=>{window.addEventListener('hashchange',done,{once:true});location.hash=hash});
    const close=d=>new Promise(done=>{d.addEventListener('close',done,{once:true});d.close()});
    const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
    let actions=0,images=0,cases=0;
    for(const a of orthoLibrary.articles){
     await go('#article/'+a.id);
     const verify=(ok,n)=>{if(!ok)throw Error(a.id+' '+n)};
     const headings=all('article>h2');
     const buttons=all('.rapid-actions > button');
     verify(buttons.length===4&&q('.guide-decision').hidden,'initial actions');
     const refs=[...new Set(a.onCall.map(p=>p.source))].map(i=>a.sources[i].url);
     verify(refs.join()===all('.rapid-actions a').map(r=>r.href).join(),'rapid evidence');
     for(const [i,b] of buttons.entries()){
      const point=a.onCall[i];
      verify(b.querySelector('.rapid-copy').textContent===point[lang]&&b.scrollWidth<=b.clientWidth+1,'quick text');
      b.click();verify(document.activeElement===headings[point.section],'quick jump');actions++;
     }
     q('.guide-switch button:last-child').click();
     verify(!q('.guide-decision').hidden && q('.rapid-actions').hidden,'overview switch');
     q('.guide-case summary').click();
     verify(a.caseEvidence.length>0&&all('.case-evidence a').map(e=>e.getAttribute('href')).join()===
       a.caseEvidence.map(i=>a.sources[i].url).join(),'case evidence');cases++;
     const open=()=>q('.reader-contents').click();
     const find=value=>{
      const input=q('.reader-find input');input.value=value;input.dispatchEvent(new Event('input'));
     };
     open();
     verify(all('.reader-index button').length===all('article h1, article h2').length,'index positions');
     find('???');verify(!q('.reader-index button')&&q('.reader-index [role=status]'),'empty state');
     find('');q('.gallery-switch').click();
     const pictures=all('article img[data-image]');
     verify(all('.reader-index button').length===pictures.length,'gallery count');
     const plate=a.sections.find(s=>s.figure).figure;
     find(plate.legend[0][other]);
     verify(all('.reader-index button img').some(im=>im.src===pictures.find(p=>p.dataset.image===plate.id).src),'other language landmark');
     find('');
     const sheet=q('.reader-sheet');
     verify(sheet.scrollWidth<=sheet.clientWidth+1,'sheet bounds');
     for(const [i,b] of all('.reader-index button').entries()){
      verify(b.querySelector('img').src===pictures[i].src&&b.scrollWidth<=b.clientWidth+1,'preview');
      b.click();
      const modal=q('.study-viewer[open]');
      verify(modal&&modal.querySelector('img').src===pictures[i].src,'viewer source');
      await close(modal);
      verify(sheet.open&&q('.gallery-switch').getAttribute('aria-pressed')==='true','return to gallery');
      images++;
     }
     q('.gallery-switch').click();
     const last=a.sections.at(-1);
     find(last.title[other]);
     const dest=all('.reader-index button').find(b=>b.lastElementChild.textContent===last.title[lang]);
     verify(dest,'localized section');
     dest.click();
     verify(document.activeElement===headings[a.sections.length-1],'actual heading after gallery');
    }
    return {actions,images,cases};
   },lang);
   assert.deepEqual(result,{actions:108,images:126,cases:27});
   assert.deepEqual(errors,[]);
   console.log('PASS',lang,width,height,font,theme,result);
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
