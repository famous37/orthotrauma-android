'use strict';
(()=>{
 const query=new URLSearchParams(location.search);
 const state={id:location.hash.slice(1),lang:query.get('lang')==='uk'?'uk':'en',
  theme:query.get('theme'),font:query.get('font'),fullscreen:query.get('fullscreen')==='1'};
 let view;
 const root=document.getElementById('radiology');
 window.radBack=()=>view?.back()??false;
 window.radSettings=opts=>{
  const redraw=state.lang!==opts.lang;
  Object.assign(state,opts);
  if(redraw)view?.render();else view?.size();
 };
 const load=async path=>{
  const r=await fetch(path);if(!r.ok)throw Error(path);return r.json();
 };
 Promise.all([load('/assets/library.json'),load('normal.json')]).then(([library,normal])=>{
  view=OrthoRad.mount(root,{articles:library.articles,normal,state,
   src:f=>f.file?'normal/'+f.file:'/images/'+f.id+'.webp',
   guide:slug=>'/article/'+slug,full:()=>{location.href='/fullscreen'},exit:()=>{location.href='/exit'},
   route:id=>{
    state.id=id;state.compare='';state.marks=false;
    history.replaceState(null,'',location.pathname+location.search+(id?'#'+id:''));
    view.render();window.scrollTo(0,id?0:state.scroll||0);
   }});
 }).catch(()=>{
  root.style.cssText='padding:24px;color:white';
  root.textContent=state.lang==='uk'?'Атлас не вдалося відкрити. ':'Unable to open the atlas. ';
  const a=document.createElement('a');a.href='/exit';a.style.color='inherit';
  a.textContent=state.lang==='uk'?'Назад':'Back';root.append(a);
 });
})();
