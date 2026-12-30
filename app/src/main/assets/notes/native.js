'use strict';
// Enabled only in the app's top-level bundled page. Never fall back to web
// downloads, clipboard access or external navigation if the host is missing.
(()=>{
 const root=document.documentElement, params=new URLSearchParams(location.search);
 const lang=params.get('lang')==='uk'?'uk':'en', theme=params.get('theme');
 const font=Number(params.get('font')||100);
 root.lang=lang;
 root.dataset.theme=['dark','amoled'].includes(theme)?theme:'light';
 root.style.fontSize=(Number.isInteger(font)?Math.max(85,Math.min(130,font)):100)+'%';
 const main=document.getElementById('main');
 const host=window.NoteHost;
 if(window.top!==window||location.origin!=='https://appassets.androidplatform.net'||
    location.pathname!=='/assets/notes/index.html'||typeof host?.postMessage!=='function'){
  main.textContent=lang==='uk'?'Редактор доступний лише в застосунку.':'The editor is only available in the app.';
  return;
 }
 function send(format,bytes){
  const copy=format==='copy';
  if((!copy&&!['txt','pdf','docx'].includes(format))||!(bytes instanceof Uint8Array)||
     !bytes.length||bytes.length>(copy?192*1024:8*1024*1024))throw Error('Invalid export');
  // Multiples of three avoid intermediate padding. Keep argument lists small
  // even when the document spans several pages or embeds a typeface.
  const chunks=[], step=3*4096;
  for(let i=0;i<bytes.length;i+=step){
   chunks.push(btoa(String.fromCharCode(...bytes.subarray(i,i+step))));
  }
  const data=chunks.join('');
  host.postMessage(JSON.stringify(copy?{type:'copy',data}:{type:'save',format,data}));
 }
 const editor=OrthoNotes.mount(main,{
  lang,send,
  rememberDraft(raw){
   // An oversized draft replaces the previous copy with an empty snapshot.
   const fits=raw.length<=262144;
   try{host.postMessage('draft:'+(fits?raw:''));return fits}catch{return false}
  },
  exit:()=>host.postMessage(JSON.stringify({type:'exit'}))
 });
 // The host posts data only to this bundled origin after rotation.
 // Never evaluate document contents as JavaScript.
 window.addEventListener('message',event=>{
  if(event.source!=null||typeof event.data!=='string'||event.data.length>262144)return;
  if(!editor.restore(event.data)&&main.querySelector('[data-mode=list]')){
   const warning=document.createElement('p');
   warning.textContent=lang==='uk'?'Не вдалося відновити чернетку.':'Draft could not be restored.';
   warning.setAttribute('role','alert');
   main.querySelector('h1').after(warning);
  }
 },{once:true});
 window.NoteBack=editor.leave;
 window.NoteResult=editor.result;
 window.addEventListener('pagehide',()=>{
  delete window.NoteBack;
  delete window.NoteResult;
 },{once:true});
})();
