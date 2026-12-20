'use strict';
window.rxNative=true;
const prefs=new URLSearchParams(location.search);
document.documentElement.dataset.theme=prefs.get('theme');
document.documentElement.lang=prefs.get('lang');
const entry=prefs.get('entry');
// Keep only the originating list, selected resource and offset for this WebView visit.
// The reader retains its own search and filters in memory. No input goes in a URL.
let listVisit=null;
document.addEventListener('click',event=>{
 const link=event.target.closest('a.rx-row[href^="#meds/"],a.rx-feature[href^="#meds/"]');
 if(link&&['#meds','#meds/protocols','#meds/tools'].includes(location.hash)){
  listVisit={list:location.hash,detail:link.hash,top:scrollY};
 }
});
function paintMeds(change){
 const host=document.getElementById('rx'),lang=document.documentElement.lang;
 MedicationReader.paint(host,lang,
  location.hash.replace(/^#meds\/?/,''),()=>location.assign('/exit'));
 const back=host.querySelector('a.rx-back');
 if(back&&entry&&entry!=='meds'&&location.hash==='#'+entry){
  const article=prefs.get('from')==='article';
  back.href='/exit';
  back.textContent=article?(lang==='uk'?'← До статті':'← Back to guide'):(lang==='uk'?'← Головна':'← Home');
 }else if(back&&location.hash===listVisit?.detail){
  back.href=listVisit.list;
  if(listVisit.list==='#meds')back.textContent=lang==='uk'?'← Медикаменти':'← Medications';
  // Popping a direct result avoids opening it again on the next Android Back.
  if(change?.oldURL&&new URL(change.oldURL).hash===listVisit.list){
   back.onclick=event=>{event.preventDefault();history.back()};
  }
 }
 const returning=location.hash===listVisit?.list;
 window.scrollTo(0,returning?listVisit.top:0);
 if(returning)listVisit=null;
}
window.addEventListener('hashchange',paintMeds);
paintMeds();
