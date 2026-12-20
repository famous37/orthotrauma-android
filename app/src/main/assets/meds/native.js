'use strict';
window.rxNative=true;
const prefs=new URLSearchParams(location.search);
document.documentElement.dataset.theme=prefs.get('theme');
document.documentElement.lang=prefs.get('lang');
const entry=prefs.get('entry');
window.rxInsets=(top,bottom)=>{
 const style=document.documentElement.style;
 style.setProperty('--header',Math.max(0,Number(top)||0)+'px');
 style.setProperty('--dock',Math.max(0,Number(bottom)||0)+'px');
};
window.rxInsets(prefs.get('top'),prefs.get('bottom'));
const allowMotion=()=>prefs.get('motion')!=='0' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
window.rxTop=()=>scrollTo({top:0,behavior:allowMotion()?'smooth':'instant'});
history.scrollRestoration='manual';
// Retain only internal routes and offsets, never search or clinical inputs.
let pending=null;
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#meds"]');
 if(!link||link.hash===location.hash||event.defaultPrevented)return;
 // An estimate for a skipped, wrapping row is not an exact scroll coordinate.
 // Save the visible result's internal route and position, never its search text.
 const anchor=scrollY>0 && link.matches('.native-results > .rx-row')
  ? {row:link.hash,top:link.getBoundingClientRect().top}:null;
 history.replaceState({...history.state,offset:scrollY,anchor},'');
 pending={from:location.hash,to:link.hash};
});
// Paths match the 24 dp Android vector resources.
const vectors={
 back:'M20.5 12H3.5M11 4.5L3.5 12L11 19.5',
 search:'M3 10.5A7.5 7.5 0 1 1 18 10.5A7.5 7.5 0 1 1 3 10.5ZM15.9 15.9L21 21',
 bookmark:'M5 5.5Q5 2.8 7.7 2.8H16.3Q19 2.8 19 5.5V20Q19 21.7 17.6 20.8L12 17.1L6.4 20.8Q5 21.7 5 20Z'
};
function glyph(name){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
 svg.setAttribute('viewBox','0 0 24 24');
 svg.setAttribute('aria-hidden','true');
 svg.classList.add('native-icon');
 path.setAttribute('d',vectors[name]);svg.append(path);return svg;
}
function directory(host,lang){
 const root=host.firstElementChild,back=root.querySelector('.rx-back'),title=root.querySelector('h1');
 const line=back.closest('.rx-line'),heading=document.createElement('header');
 heading.className='native-heading';
 back.setAttribute('aria-label',lang==='uk'?'Назад':'Back');
 back.replaceChildren(glyph('back'));
 heading.append(back,title);
 const pin=root.querySelector('.rx-pin');
 if(pin){
  const sync=()=>pin.replaceChildren(glyph('bookmark'));
  sync();pin.addEventListener('click',sync);heading.append(pin);
 }
 if(line&&!line.childElementCount)line.remove();
 root.prepend(heading);
 const search=root.querySelector(':scope > input[type=search]');
 if(search){
  // Coalesce rapid IME edits. Commit on blur before following a result.
  const filterNow=search.oninput;
  if(filterNow){
   let frame=0;
   const flush=()=>{
    if(!frame)return;
    cancelAnimationFrame(frame);frame=0;
    if(search.isConnected)filterNow.call(search);
   };
   search.oninput=()=>{if(!frame)frame=requestAnimationFrame(flush)};
   search.addEventListener('blur',flush);
  }
  const field=document.createElement('div');
  field.className='native-search';search.before(field);
  field.append(glyph('search'),search);
  const filter=root.querySelector('.rx-filter button');
  if(!filter)return;
  const results=root.querySelector('.rx-total')?.parentElement;
  if(results){
   results.classList.add('native-results');
   // Measure every wrapping row when restoring a deep history entry.
   if(!history.state?.offset)results.classList.add('native-defer');
  }
  filter.textContent=filter.textContent.replace(/^★\s*/,'');
  filter.prepend(glyph('bookmark'));
 }
}
function paintMeds(change){
 const host=document.getElementById('rx'),lang=document.documentElement.lang;
 MedicationReader.paint(host,lang,
  location.hash.replace(/^#meds\/?/,''),()=>location.assign('/exit'));
 if(pending?.to===location.hash && change && new URL(change.oldURL).hash===pending.from){
  history.replaceState({parent:pending.from},'');
 }
 pending=null;
 const back=host.querySelector('.rx-back');
 if(location.hash==='#'+entry){
  back.onclick=event=>{event.preventDefault();location.assign('/exit')};
 }else if(history.state?.parent){
  back.onclick=event=>{event.preventDefault();history.back()};
 }
 directory(host,lang);
 const {offset=0,anchor}=history.state||{};
 const row=anchor && [...host.querySelectorAll('.native-results > .rx-row')].find(a=>a.hash===anchor.row);
 window.scrollTo(0,row?scrollY+row.getBoundingClientRect().top-anchor.top:offset);
 if(change && allowMotion()){
  // Keep document tiles opaque. Translating the viewport avoids an alpha
  // surface for the full result list, even when a deep item is restored.
  host.animate([{transform:'translateY(9px)'},{transform:'none'}],
   {duration:160,easing:'cubic-bezier(0,0,.2,1)'});
 }
}
window.addEventListener('hashchange',paintMeds);
paintMeds();
