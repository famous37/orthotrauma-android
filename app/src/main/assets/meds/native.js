'use strict';
window.rxNative=true;
const prefs=new URLSearchParams(location.search);
document.documentElement.dataset.theme=prefs.get('theme');
document.documentElement.lang=prefs.get('lang');
const entry=prefs.get('entry');
// Reserve only the actual cutout. The page's expanded padding never animates.
let lastGeometry='';
window.rxInsets=(top,bottom,toolbar=top,gap=0,left=0,right=0)=>{
 const html=document.documentElement,style=html.style;
 const values=[top,bottom,toolbar,gap,left,right].map(n=>Math.max(0,Number(n)||0));
 const geometry=values.join('/');
 if(lastGeometry===geometry)return;
 lastGeometry=geometry;
 ['--header','--dock','--rx-top','--rx-gap','--rx-left','--rx-right'].forEach((key,i)=>{
  const value=values[i]+'px';
  if(style.getPropertyValue(key)!==value)style.setProperty(key,value);
 });
 html.classList.toggle('rx-cutout',values[3]>0);
 html.classList.toggle('rx-reading',values[2]<values[0]);
 window.dispatchEvent(new Event('rxinsets'));
};
window.rxInsets(prefs.get('top'),prefs.get('bottom'));
document.documentElement.classList.toggle('rx-still',prefs.get('motion')==='0');
const allowMotion=()=>prefs.get('motion')!=='0' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
window.rxTop=()=>scrollTo({top:0,behavior:allowMotion()?'smooth':'instant'});
history.scrollRestoration='manual';
// Retain only internal routes and offsets, never search or clinical inputs.
let pending=null;
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#meds"]');
 if(!link||link.hash===location.hash||event.defaultPrevented||link.classList.contains('rx-back'))return;
 // An estimate for a skipped, wrapping row is not an exact scroll coordinate.
 // Save the visible result's internal route and position, never its search text.
 const anchor=scrollY>0 && link.matches('.native-results > .rx-row')
  ? {row:link.hash,top:link.getBoundingClientRect().top}:null;
 history.replaceState({...history.state,offset:scrollY,anchor},'');
 pending={from:location.hash,to:link.hash};
});
function directory(host,lang){
 const root=host.firstElementChild;
 MedicationReader.navigation(host,lang);
 const glyph=MedicationReader.glyph;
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
  if(back.tagName==='A')back.href=history.state.parent;
  back.onclick=event=>{event.preventDefault();history.back()};
 }
 directory(host,lang);
 const {offset=0,anchor}=history.state||{};
 const row=anchor && [...host.querySelectorAll('.native-results > .rx-row')].find(a=>a.hash===anchor.row);
 window.scrollTo(0,row?scrollY+row.getBoundingClientRect().top-anchor.top:offset);
 if(change && !scrollY && allowMotion()){
  // Animate only the incoming header. A transformed WebView root would
  // make a fixed toolbar move with the document during a quick gesture.
  const slot=host.querySelector('.rx-heading-slot');
  slot?.animate([{opacity:.65},{opacity:1}],{duration:140,easing:'ease-out'});
 }
}
window.addEventListener('hashchange',paintMeds);
paintMeds();
