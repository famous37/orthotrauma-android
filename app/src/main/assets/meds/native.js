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
history.scrollRestoration='manual';
// Retain only internal routes and offsets, never search or clinical inputs.
let pending=null;
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#meds"]');
 if(!link||link.hash===location.hash||event.defaultPrevented)return;
 history.replaceState({...history.state,offset:scrollY},'');
 pending={from:location.hash,to:link.hash};
});
function paintMeds(change){
 const host=document.getElementById('rx'),lang=document.documentElement.lang;
 MedicationReader.paint(host,lang,
  location.hash.replace(/^#meds\/?/,''),()=>location.assign('/exit'));
 if(pending?.to===location.hash && change && new URL(change.oldURL).hash===pending.from){
  history.replaceState({parent:pending.from},'');
 }
 pending=null;
 const back=host.querySelector('a.rx-back');
 if(back&&entry&&entry!=='meds'&&location.hash==='#'+entry){
  const article=prefs.get('from')==='article';
  back.href='/exit';
  if(article)back.textContent=lang==='uk'?'← До статті':'← Back to guide';
  else back.textContent=lang==='uk'?'← Назад':'← Back';
 }else if(back&&history.state?.parent){
  back.href=history.state.parent;
  back.textContent=lang==='uk'?'← Назад':'← Back';
  back.onclick=event=>{event.preventDefault();history.back()};
 }
 window.scrollTo(0,history.state?.offset||0);
}
window.addEventListener('hashchange',paintMeds);
paintMeds();
