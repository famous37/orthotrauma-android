'use strict';
window.rxNative=true;
const prefs=new URLSearchParams(location.search);
document.documentElement.dataset.theme=prefs.get('theme');
document.documentElement.lang=prefs.get('lang');
function paintMeds(){
 MedicationReader.paint(document.getElementById('rx'),document.documentElement.lang,
  location.hash.replace(/^#meds\/?/,''),()=>location.assign('/exit'));
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',paintMeds);
paintMeds();
