'use strict';
// All coordinates and images belong to this session only. Never persist
// patient data, identifiers, filenames or measurements in navigation or storage.
globalThis.OrthoMeasure=(()=>{
 const G=globalThis.OrthoGeometry,methods=globalThis.OrthoMeasurementData;
 const mm=new Set(['distance','ulnar','mad','tad']);
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const length=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 function node(tag,cls='',text){
  const n=document.createElement(tag);n.className=cls;
  if(text!=null)n.textContent=text;
  return n;
 }
 function button(title,fn,cls=''){
  const b=node('button',cls,title);
  b.type='button';b.onclick=fn;return b;
 }
 const icons={
  out:'M5 12H19',in:'M5 12H19M12 5V19',
  fit:'M9 4H4V9M15 4H20V9M9 20H4V15M15 20H20V15M9 12H15',
  rotate:'M20 5V10H15M20 10A8 8 0 1 0 19 16',
  undo:'M9 5L3 11L9 17M3 11H14Q21 11 21 18',
  redo:'M15 5L21 11L15 17M21 11H10Q3 11 3 18',
  clear:'M4 6H20M10 3H14M6 6L7 21H17L18 6M10 10V17M14 10V17',
  full:'M4 9V4H9M15 4H20V9M4 15V20H9M15 20H20V15',
  collapse:'M4 9H9V4M15 4V9H20M4 15H9V20M15 20V15H20'
 };
 function icon(name,title,fn){
  const b=button('',fn,'m-icon m-'+name);
  b.title=title;b.setAttribute('aria-label',title);
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  const path=document.createElementNS(ns,'path');path.setAttribute('d',icons[name]);
  svg.append(path);b.append(svg);
  return b;
 }
 const stack=()=>({points:[],past:[],future:[]});
 function clearRedo(s,previous){
  s.past.push(previous);if(s.past.length>50)s.past.shift();s.future=[];
 }
 const slot=()=>({source:null,frame:null,bytes:null,cal:stack(),known:'',tools:{},
   rotation:0,zoom:1,dx:0,dy:0,supplement:false});
 const realLength=s=>/^\d{1,5}(?:[.,]\d{1,5})?$/.test(s.trim())?Number(s.trim().replace(',','.')):0;
 const scale=s=>s.frame?null:G.scale(s.cal.points,realLength(s.known));
 const identical=(a,b)=>a&&b&&a.length===b.length&&a.every((n,i)=>n===b[i]);

 // Validate image dimensions and reject animations before decoding.
 function raster(bytes){
  const d=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  const type=(i,n)=>String.fromCharCode(...bytes.subarray(i,i+n));
  const size=(w,h)=>w>=2&&h>=2&&w<=8192&&h<=8192&&w*h<=16000000;
  if(bytes.length<26)return '';
  if(d.getUint32(0)===0x89504e47&&d.getUint32(4)===0x0d0a1a0a&&type(12,4)==='IHDR'){
   for(let i=8;i+12<=bytes.length;i+=12+d.getUint32(i)){
    if(type(i+4,4)==='acTL')return '';
    if(type(i+4,4)==='IDAT')break;
   }
   return size(d.getUint32(16),d.getUint32(20))?'image/png':'';
  }
  if(d.getUint16(0)===0xffd8){
   for(let i=2;i+9<bytes.length;){
    if(bytes[i++]!==255)return '';
    while(bytes[i]===255)i++;
    const tag=bytes[i++];if(!tag||tag===218||tag===217||i+7>bytes.length)break;
    if([192,193,194].includes(tag))return size(d.getUint16(i+3),d.getUint16(i+5))?'image/jpeg':'';
    const block=d.getUint16(i);if(block<2)break;i+=block;
   }
  }
  if(type(0,4)==='RIFF'&&type(8,4)==='WEBP'&&bytes.length>=30){
   const field=i=>d.getUint32(i,true)&0xffffff;
   let ok=false;
   switch(type(12,4)){
    case 'VP8 ':ok=size(d.getUint16(26,true)&16383,d.getUint16(28,true)&16383);break;
    case 'VP8L':{
     const flags=d.getUint32(21,true);ok=size(1+(flags&16383),1+((flags>>>14)&16383));break;
    }
    case 'VP8X':ok=!(bytes[20]&2)&&size(1+field(24),1+field(27));break;
   }
   if(ok)return 'image/webp';
  }
  return '';
 }
 function mount(root,api,initial,example,close){
  const {state}=api;
  const t=(uk,en)=>state.lang==='uk'?uk:en;
  const l=p=>p[state.lang];
  const letters='ABCDE';
  const slots=[slot(),slot(),slot()];
  const current=()=>slots[id==='tad'?projection:0];
  const active=()=>calibrating?current().cal:(current().tools[id]??=stack());
  const format=(n,unit)=>((Math.abs(n)<.05?0:n).toFixed(1)).replace('.',t(',','.'))+(unit==='°'?'°':t(' мм',' mm'));
  const getResult=(s,key)=>G.compute(key,s.tools[key]?.points||[],scale(s),s.supplement);
  const method=()=>methods[id];
  let id=initial?.id==='normal_wrist_pa'?'inclination':'angle',projection=1,calibrating=false;
  let selected=-1,paired=false,loading=false,closed=false,request=0,pending=null;
  let ui={},observer=null,notice='',width=0,height=0,base=1,ratio=1;
  const pointers=new Map();
  let gesture=null,magnifier=null;
  const maxBytes=20*1024*1024;
  const invalid=()=>t('Виберіть нерухомий знимок JPEG, PNG або WebP до 20 МіБ, 16 Мп і 8192 px на бік.',
    'Choose a still JPEG, PNG or WebP up to 20 MiB, 16 MP and 8192 px per side.');
  const privateHint=()=>t('Вибирайте лише знеособлені знимки. Зображення й точки залишаються в пам’яті до виходу.','Use de-identified images only. Images and points stay in memory until you leave.');
  function release(s){s.source?.close?.();s.source=null;s.bytes=null}
  async function load(input,frame=null){
   if(!input||closed||loading)return;
   const seq=++request,index=slots.indexOf(current());
   loading=true;notice='';refresh();
   let source,bytes=null;
   try{
    if(frame){
     source=new Image();source.src=input;await source.decode();
    }else{
     let blob=input;
     if(typeof input==='string'){
      const response=await fetch(input,{cache:'no-store'});
      if(!response.ok)throw Error();
      blob=await response.blob();
     }
     if(!blob.size||blob.size>maxBytes)throw Error();
     bytes=new Uint8Array(await blob.arrayBuffer());
     const mime=raster(bytes);
     if(!mime)throw Error();
     if(index&&identical(slots[3-index].bytes,bytes)){
      notice=t('Це той самий файл. Виберіть другу проєкцію.','Same file. Choose the other projection.');return;
     }
     source=await createImageBitmap(new Blob([bytes],{type:mime}));
     if(!source.width||!source.height||source.width>8192||source.height>8192||source.width*source.height>16000000)throw Error();
    }
    if(closed||seq!==request)return;
    stopCalibration(false);release(slots[index]);
    slots[index]=Object.assign(slot(),{frame,source,bytes});
    source=null;
    if(index)paired=false;
    if(slots[index]===current()){
     selected=-1;if(mm.has(id)&&!frame)beginCalibration();
     if(frame&&mm.has(id))id='angle';
    }
   }catch(e){notice=frame?t('Не вдалося відкрити приклад.','Could not load example.'):invalid()}
   finally{
    source?.close?.();
    if(!closed&&seq===request){loading=false;render()}
   }
  }
  function pick(){
   if(loading)return;
   if(window.radSettings){
    pending=slots.indexOf(current());
    location.href='/pick-image';
   }else{ui.file.value='';ui.file.click()}
  }
  if(window.radSettings)window.radPicked=path=>{
   const index=pending;pending=null;
   if(index==null||closed||!path||!/^\/local-image\/[a-f\d-]+\.(jpg|png|webp)$/i.test(path))return;
   if(current()===slots[index])load(path);
  };
  // One invertible transform between image pixels and CSS pixels.
  // The backing canvas DPR never enters any clinical calculation.
  function matrix(){
   const s=current(),im=s.source,k=base*s.zoom,c=[1,0,-1,0][s.rotation],b=[0,1,0,-1][s.rotation];
   const ox=width/2+s.dx,oy=height/2+s.dy;
   return {
    forward(p){
     const x=p.x-im.width/2,y=p.y-im.height/2;
     return {x:ox+k*(c*x-b*y),y:oy+k*(b*x+c*y)};
    },
    inverse(p){
     const x=(p.x-ox)/k,y=(p.y-oy)/k;
     return {x:im.width/2+c*x+b*y,y:im.height/2-b*x+c*y};
    },
    draw(ctx){
     ctx.save();ctx.translate(ox,oy);ctx.transform(c*k,b*k,-b*k,c*k,0,0);
     ctx.drawImage(im,-im.width/2,-im.height/2);ctx.restore();
    }
   };
  }
  function layout(){
   const s=current(),im=s.source;
   if(!im||!ui.canvas)return;
   const w=ui.canvas.clientWidth,h=ui.canvas.clientHeight;
   if(w<1||h<1)return;
   const iw=s.rotation%2?im.height:im.width,ih=s.rotation%2?im.width:im.height;
   const fit=Math.min(w/iw,h/ih);
   if(base){s.dx*=fit/base;s.dy*=fit/base}
   base=fit;width=w;height=h;ratio=Math.min(window.devicePixelRatio||1,2);
   const canvas=ui.canvas;
   const sw=Math.round(w*ratio),sh=Math.round(h*ratio);
   if(canvas.width!==sw||canvas.height!==sh){canvas.width=sw;canvas.height=sh}
   paint();
  }
  function fit(rotate=false){
   const s=current();if(rotate)s.rotation=(s.rotation+1)%4;
   s.zoom=1;s.dx=s.dy=0;layout();
  }
  function zoom(value,at={x:width/2,y:height/2}){
   const s=current(),next=clamp(value,1,12);
   s.dx=(at.x-width/2)*(1-next/s.zoom)+s.dx*next/s.zoom;
   s.dy=(at.y-height/2)*(1-next/s.zoom)+s.dy*next/s.zoom;
   s.zoom=next;paint();
  }
  function names(){
   if(!calibrating)return method().points.map(l);
   return id==='tad'?[t('Один край стрижня ґвинта','One edge of the screw shaft'),t('Протилежний край упоперек осі','Opposite edge, perpendicular to shaft')]:
    [t('Початок еталонного відрізка','Start of reference line'),t('Кінець еталонного відрізка','End of reference line')];
  }
  function paint(){
   const s=current(),im=s.source;
   if(!im||!ui.canvas||!width||!height)return;
   const xmax=Math.max(0,((s.rotation%2?im.height:im.width)*base*s.zoom-width)/2);
   const ymax=Math.max(0,((s.rotation%2?im.width:im.height)*base*s.zoom-height)/2);
   s.dx=clamp(s.dx,-xmax,xmax);s.dy=clamp(s.dy,-ymax,ymax);
   const ctx=ui.canvas.getContext('2d');
   ctx.setTransform(ratio,0,0,ratio,0,0);
   ctx.fillStyle='#05090c';ctx.fillRect(0,0,width,height);
   const transform=matrix(),screen=transform.forward;
   transform.draw(ctx);
   const points=active().points;
   const result=calibrating?null:getResult(s,id);
   const ink=calibrating?'#ffce76':'#63fae0';
   function segments(lines,dashed=false){
    ctx.beginPath();
    for(const [a,b] of lines){
     const p=screen(a),q=screen(b);
     ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
    }
    ctx.setLineDash(dashed?[6,4]:[]);
    ctx.lineWidth=dashed?3:4;ctx.strokeStyle='#02121bd9';ctx.stroke();
    ctx.lineWidth=dashed?1.25:2;ctx.strokeStyle=dashed?'#ffce76':ink;ctx.stroke();
    ctx.setLineDash([]);
   }
   function arc(a,b,c,reflex=false){
    const radius=Math.min(36,.45*length(a,b),.45*length(c,b));
    if(radius<9)return;
    const start=Math.atan2(a.y-b.y,a.x-b.x),end=Math.atan2(c.y-b.y,c.x-b.x);
    const reverse=((end-start+2*Math.PI)%(2*Math.PI)>Math.PI)!==reflex;
    ctx.beginPath();ctx.arc(b.x,b.y,radius,start,end,reverse);
    ctx.lineWidth=4;ctx.strokeStyle='#05121d';ctx.stroke();
    ctx.lineWidth=2;ctx.strokeStyle='#ffce76';ctx.stroke();
   }
   if(result&&!result.error){
    segments(result.guides,true);segments(result.lines);
    const [a,b,c,d]=points.map(screen);
    if(['angle','gissane','mhka'].includes(id))arc(a,b,c,result.value>180);
    if(id==='bohler')arc({x:2*b.x-a.x,y:2*b.y-a.y},b,c);
    if(id==='inclination'&&result.guides.length)arc(screen(result.guides[0][1]),d,c);
   }else if(points.length>1){
    const [a,b,c,d]=points,lines=[[a,b]];
    if(c&&['angle','gissane','bohler','mhka','mad'].includes(id))lines.push([b,c]);
    if(d&&['inclination','cobb','neck','baumann'].includes(id))lines.push([c,d]);
    segments(lines);
   }
   const labels=[];
   const dots=points.map(screen);
   for(const [i,p] of dots.entries()){
    if(p.x<0||p.x>width||p.y<0||p.y>height)continue;
    const colour=selected===i?'#ffda8a':ink;
    let best=-Infinity,pos;
    for(let j=0;j<12;j++){
     const a=(j-1.5)*Math.PI/6;
     const q={x:p.x+24*Math.cos(a),y:p.y+24*Math.sin(a)};
     if(q.x<11||q.x>width-11||q.y<11||q.y>height-11)continue;
     const gap=Math.min(45,...dots.filter((_,k)=>k!==i).map(m=>length(q,m)),...labels.map(m=>length(q,m)-6));
     if(gap>best){best=gap;pos=q}
    }
    ctx.strokeStyle=colour;ctx.lineWidth=1.6;
    if(pos){
     labels.push(pos);
     ctx.beginPath();ctx.moveTo((p.x*3+pos.x)/4,(p.y*3+pos.y)/4);ctx.lineTo(pos.x,pos.y);ctx.stroke();
     ctx.beginPath();ctx.arc(pos.x,pos.y,10,0,2*Math.PI);ctx.fillStyle=colour;ctx.fill();
     ctx.strokeStyle='#091620';ctx.lineWidth=1;ctx.stroke();
     ctx.fillStyle='#06141c';ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
     ctx.fillText(letters[i],pos.x,pos.y);
    }
    ctx.beginPath();ctx.arc(p.x,p.y,6,0,2*Math.PI);
    ctx.strokeStyle='#071620';ctx.lineWidth=4;ctx.stroke();ctx.strokeStyle=colour;ctx.lineWidth=2;ctx.stroke();
    ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,2*Math.PI);ctx.fillStyle=colour;ctx.fill();
   }
   if(magnifier){
    const p=screen(magnifier),r=47,cx=p.x<width/2?width-r-9:r+9,cy=r+9;
    ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.clip();
    ctx.fillStyle='#05090c';ctx.fillRect(cx-r,cy-r,r*2,r*2);
    ctx.translate(cx,cy);ctx.scale(3,3);ctx.translate(-p.x,-p.y);
    transform.draw(ctx);ctx.restore();
    ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);
    for(const d of [-1,1]){
     ctx.moveTo(cx+3*d,cy);ctx.lineTo(cx+20*d,cy);ctx.moveTo(cx,cy+3*d);ctx.lineTo(cx,cy+20*d);
    }
    ctx.strokeStyle='#05121d';ctx.lineWidth=3;ctx.stroke();
    ctx.strokeStyle=ink;ctx.lineWidth=1.5;ctx.stroke();
   }
   ui.zoom.textContent=Number(s.zoom.toFixed(1))+'×';
   ui.plus.disabled=s.zoom>=12;ui.minus.disabled=s.zoom<=1;
  }
  function history(redo){
   const s=active(),take=redo?s.future:s.past,put=redo?s.past:s.future;
   if(!take.length||gesture)return;
   put.push(s.points);s.points=take.pop();selected=-1;refresh();
  }
  function selectPoint(i){
   selected=i;
   const s=current(),p=matrix().forward(active().points[i]);
   s.dx+=width/2-p.x;s.dy+=height/2-p.y;
   refresh();ui.canvas.focus({preventScroll:true});
  }
  function bindCanvas(canvas){
   const pos=e=>{
    const box=canvas.getBoundingClientRect();
    return {x:e.clientX-box.left,y:e.clientY-box.top};
   };
   function onImage(p){
    const im=current().source;
    return p.x>=0&&p.y>=0&&p.x<=im.width&&p.y<=im.height;
   }
   const centre=()=>{
    const [a,b]=pointers.values();
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,gap:length(a,b)};
   };
   canvas.onpointerdown=e=>{
    if(e.button!==0||pointers.size>=2||loading)return;
    e.preventDefault();
    // A wider numeric result must not move the canvas while dragging.
    if(!pointers.size)ui.strip.style.height=ui.strip.getBoundingClientRect().height+'px';
    canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
    const p=pos(e);pointers.set(e.pointerId,p);
    if(pointers.size===2){
     if(gesture?.before)active().points=gesture.before;
     gesture={pinch:true};magnifier=null;refresh();return;
    }
    const transform=matrix(),pt=transform.inverse(p);
    const distances=active().points.map(a=>length(transform.forward(a),p));
    let idx=distances.indexOf(Math.min(...distances));
    if(idx!==-1&&distances[idx]>(e.pointerType==='mouse'?11:18))idx=-1;
    if(selected>=0&&distances[selected]<=distances[idx]+1)idx=selected;
    gesture={idx,start:p,before:active().points,drag:false};
    if(idx!==-1){selected=idx;magnifier=active().points[idx]}
    else if(onImage(pt)&&active().points.length<names().length)magnifier=pt;
    paint();
   };
   canvas.onpointermove=e=>{
    const prev=pointers.get(e.pointerId);if(!prev||!gesture)return;
    const p=pos(e),s=current();
    if(pointers.size===2){
     const old=centre();pointers.set(e.pointerId,p);
     const next=centre();s.dx+=next.x-old.x;s.dy+=next.y-old.y;
     if(old.gap>1)zoom(s.zoom*next.gap/old.gap,next);return;
    }
    if(gesture.pinch)return;
    if(!gesture.drag&&length(gesture.start,p)<4)return;
    gesture.drag=true;
    pointers.set(e.pointerId,p);
    if(gesture.idx>=0){
     const q=matrix().inverse(p);
     q.x=clamp(q.x,0,s.source.width);q.y=clamp(q.y,0,s.source.height);
     active().points=gesture.before.map((v,i)=>gesture.idx===i?q:v);
     magnifier=q;refresh();
    }else{
     magnifier=null;s.dx+=p.x-prev.x;s.dy+=p.y-prev.y;paint();
    }
   };
   function finish(e,cancelled){
    if(!pointers.delete(e.pointerId)||!gesture)return;
    if(pointers.size)return;
    const a=active();
    if(!gesture.pinch){
     if(cancelled)a.points=gesture.before;
     else if(gesture.idx>=0){
      if(gesture.drag)clearRedo(a,gesture.before);
     }else if(!gesture.drag&&a.points.length<names().length){
      const pt=matrix().inverse(pos(e));
      if(onImage(pt)){
       clearRedo(a,a.points);a.points=[...a.points,pt];selected=a.points.length-1;
      }
     }
    }
    magnifier=null;gesture=null;ui.strip.style.height='';refresh();
   }
   canvas.onpointerup=e=>finish(e,false);
   canvas.onlostpointercapture=canvas.onpointercancel=e=>finish(e,true);
   canvas.onwheel=e=>{
    if(!e.ctrlKey&&!state.fullscreen)return;
    e.preventDefault();zoom(current().zoom*Math.exp(-e.deltaY*.002),pos(e));
   };
   canvas.onkeydown=e=>{
    if(gesture)return;
    const a=active();
    if(e.key==='+'||e.key==='=')zoom(current().zoom*1.5);
    else if(e.key==='-')zoom(current().zoom/1.5);
    else if(e.key==='0')fit();
    else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z')history(e.shiftKey);
    else if(selected>=0&&a.points[selected]&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
     const transform=matrix(),q=transform.forward(a.points[selected]),d=base*current().zoom*(e.shiftKey?5:1);
     q.x+=e.key==='ArrowRight'?d:e.key==='ArrowLeft'?-d:0;
     q.y+=e.key==='ArrowDown'?d:e.key==='ArrowUp'?-d:0;
     const pt=transform.inverse(q);if(!onImage(pt))return;
     clearRedo(a,a.points);a.points=a.points.map((v,i)=>selected===i?pt:v);refresh();
    }else return;
    e.preventDefault();
   };
  }
  function changeTool(key){
   id=key;selected=-1;notice='';
   if(current().source&&mm.has(id)&&!scale(current())&&!current().frame)beginCalibration();
   render();
  }
  function back(){
   if(ui.confirm&&!ui.confirm.hidden){ui.confirm.hidden=true;return}
   if(calibrating){stopCalibration(false);render();return}
   if(slots.some(s=>s.bytes||Object.values(s.tools).some(a=>a.points.length))){
    ui.confirm.hidden=false;ui.confirm.querySelector('button').focus();
    ui.confirm.scrollIntoView({block:'nearest'});return;
   }
   close();
  }
  function refresh(){
   const s=current(),a=active(),pts=a.points,labels=names(),n=pts.length;
   const valid=scale(s),result=getResult(s,id);
   ui.open.disabled=loading;ui.method.disabled=loading;
   ui.notice.textContent=loading?t('Відкриваю…','Opening…'):notice+
    (notice&&s.source?t(' Попередній знимок залишено.',' The previous image is unchanged.'):'');
   ui.notice.hidden=!ui.notice.textContent;
   if(id==='tad'){
    const ap=getResult(slots[1],'tad'),lat=getResult(slots[2],'tad');
    const mismatch=scale(slots[1])&&scale(slots[2])&&realLength(slots[1].known)!==realLength(slots[2].known);
    const total=mismatch||!paired||calibrating?null:G.tad(ap,lat);
    ui.sum.textContent='TAD  '+(total===null?'—':format(total,'mm'));
    ui.subtotal.textContent=[ap,lat].map((v,i)=>(i?'LAT':'AP')+'  '+(v.error||(calibrating&&i===projection-1)?'—':format(v.value,'mm'))).join('    +    ');
    ui.mismatch.hidden=!mismatch;
   }
   if(!s.source)return;
   const next=labels[n];
   ui.undo.disabled=!a.past.length;ui.redo.disabled=!a.future.length;
   ui.clear.disabled=!n;
   ui.result.textContent=calibrating?(valid?valid.toPrecision(4).replace('.',t(',','.'))+t(' мм/px',' mm/px'):'—'):
    result.error?'—':format(result.value,result.unit);
   ui.result.dataset.complete=String(calibrating?!!valid:!result.error);
   if(ui.known){
    ui.apply.disabled=!valid;
    ui.known.setAttribute('aria-invalid',String(!!s.known&&!realLength(s.known)));
   }
   if(ui.scaleButton)ui.scaleButton.textContent=valid?t('Змінити масштаб','Recalibrate'):t('Калібрувати','Calibrate');
   let prompt;
   if(calibrating&&n===2&&!valid)prompt=length(pts[0],pts[1])<1e-9?
    t('Точки збігаються. Перемістіть одну.','Coincident points. Move one.'):
    t('Введіть відому довжину в мм.','Enter the known length in mm.');
   else if(!calibrating&&mm.has(id)&&!valid)prompt=s.frame?
    t('Еталонного масштабу немає. Відкрийте власний знимок.','No reference scale. Open your own image.'):
    t('Для результату в мм відкалібруйте знимок.','Calibrate this image to see a result in mm.');
   else if(next)prompt=letters[n]+'  ·  '+next;
   else if(!calibrating&&result.error)prompt=t('Перевірте точки та напрямки осей.','Check points and axis directions.');
   else if(calibrating)prompt=t('Перевірте еталон і застосуйте масштаб.','Check the reference and apply the scale.');
   else prompt=t('Пересуньте точку для уточнення.','Drag a point to refine its position.');
   if(!gesture||!ui.prompt.textContent)ui.prompt.textContent=prompt;
   ui.canvas.setAttribute('aria-label',l(method().title)+'. '+prompt);
   for(const [i,b] of ui.points.entries()){
    b.disabled=!pts[i];b.setAttribute('aria-pressed',String(selected===i&&!!pts[i]));
   }
   paint();
  }
  function check(label,checked,fn,cls){
   const wrap=node('label','m-check '+cls),input=node('input');
   input.type='checkbox';input.checked=checked;input.onchange=()=>fn(input.checked);
   wrap.append(input,node('span','',label));return wrap;
  }
  function render(){
   observer?.disconnect();pointers.clear();gesture=magnifier=null;
   base=width=height=0;
   const s=current(),im=s.source,info=method(),isTad=id==='tad';
   const wrap=node('section',im?'measure has-image':'measure');
   document.documentElement.classList.add('rad-measuring');
   root.replaceChildren(wrap);
   ui={};
   const lead=node('div','lead'),title=node('h1','',t('Вимірювання','Measurements'));
   lead.append(button('‹ '+t('Назад','Back'),back,'back'),title,icon('collapse',t('Згорнути','Exit full screen'),api.full));
   const chooser=ui.method=node('select','m-method');
   chooser.setAttribute('aria-label',t('Методика','Measurement method'));
   for(const key of ['angle','distance','cobb','baumann','bohler','gissane','neck','inclination','ulnar','mhka','mad','tad']){
    chooser.add(new Option(l(methods[key].title),key));
   }
   chooser.value=id;chooser.onchange=()=>{stopCalibration(false);changeTool(chooser.value)};
   const header=node('div','m-header');
   ui.file=node('input');ui.file.type='file';ui.file.hidden=true;ui.file.accept='image/jpeg,image/png,image/webp';
   ui.file.onchange=()=>load(ui.file.files[0]);
   ui.open=button(im?t('Замінити','Replace'):t('Вибрати знимок','Open image'),pick,'m-open');
   header.append(chooser,ui.file,ui.open);
   wrap.append(lead,header);
   if(isTad){
    const tabs=node('div','m-tabs');
    for(const which of [1,2]){
     const tab=button(which===1?t('Пряма · AP','AP'):t('Бічна · LAT','Lateral'),()=>{
      if(loading)return;stopCalibration(false);projection=which;changeTool('tad');
     });
     tab.setAttribute('aria-pressed',String(projection===which));tabs.append(tab);
    }
    wrap.append(tabs);
   }
   ui.notice=node('p','m-notice');ui.notice.setAttribute('role','alert');wrap.append(ui.notice);
   ui.confirm=node('div','m-confirm');
   ui.confirm.hidden=true;ui.confirm.setAttribute('role','alert');
   ui.confirm.append(node('p','',t('Завершити сеанс і вилучити з пам’яті знимки та вимірювання?','End the session and discard the images and measurements?')),
    button(t('Продовжити','Keep editing'),()=>{ui.confirm.hidden=true}),
    button(t('Завершити','End session'),close,'m-end'));
   wrap.append(ui.confirm);
   const grid=node('div','m-grid'),board=node('div','m-board'),side=node('div','m-side');
   grid.append(board,side);wrap.append(grid);
   if(!im){
    const welcome=node('div','m-empty');
    const emptyIcon=icon('fit','',()=>{}).firstChild;
    welcome.append(emptyIcon,node('h2','',isTad?(projection===1?t('Відкрийте пряму проєкцію','Open the AP view'):t('Відкрийте бічну проєкцію','Open the lateral view')):
     t('Виберіть знимок на пристрої','Select an image on this device')),
     node('p','',t('JPEG, PNG або WebP · до 20 МіБ, 16 Мп, 8192 px на бік. Без DICOM.','JPEG, PNG or WebP · up to 20 MiB, 16 MP, 8192 px per side. No DICOM.')),
     node('p','',privateHint()));
    if(!isTad)welcome.append(button(t('Спробувати на знимку зап’ястка','Try a wrist radiograph'),()=>{
     if(loading)return;id='inclination';selected=-1;load(api.src(example),example);
    },'m-example'));
    board.append(welcome);
   }else{
    if(s.frame){
     board.append(node('small','m-example-info',t('Атлас · лише кути в межах однієї проєкції.','Atlas · angles within a single view only.')));
    }
    if(calibrating){
     const card=node('div','m-cal');
     const field=node('label','',isTad?t('Дійсний діяметр стрижня ґвинта, мм','Known screw shaft diameter, mm'):
      t('Довжина еталона, мм','Reference length, mm'));
     ui.known=node('input','m-known');ui.known.inputMode='decimal';ui.known.autocomplete='off';
     ui.known.maxLength=11;ui.known.value=s.known;
     ui.known.oninput=()=>{s.known=ui.known.value;refresh()};
     field.append(ui.known);
     ui.apply=button(t('Застосувати','Apply'),()=>{stopCalibration(true);render()},'m-apply');
     card.append(field,ui.apply,button(t('Скасувати','Cancel'),()=>{stopCalibration(false);render()},'m-cancel'));
     board.append(card);
    }else if(mm.has(id)&&!s.frame){
     const calibration=node('div','m-scale');
     ui.scaleButton=button('',()=>{beginCalibration();render()},'m-calibrate');
     calibration.append(node('span','',scale(s)?t('Еталон ','Reference ')+s.known+t(' мм',' mm'):t('Немає масштабу','Not calibrated')),ui.scaleButton);
     board.append(calibration);
    }
    const strip=ui.strip=node('div','m-strip'+(calibrating||mm.has(id)?' m-wide':''));
    ui.result=node('output','m-result');
    ui.prompt=node('span','m-prompt');ui.prompt.setAttribute('role','status');
    strip.append(ui.prompt,ui.result);board.append(strip);
    const stage=node('div','m-stage');
    ui.canvas=node('canvas','m-canvas');ui.canvas.tabIndex=0;
    bindCanvas(ui.canvas);
    ui.zoom=node('span','m-zoom','1×');
    const expand=icon('full',t('На весь екран','Full screen'),api.full);
    const collapse=icon('collapse',t('Згорнути','Exit full screen'),api.full);
    stage.append(ui.canvas,ui.zoom,expand,collapse);
    const tools=node('div','m-toolbar');
    ui.minus=icon('out',t('Зменшити','Zoom out'),()=>zoom(s.zoom/1.5));
    ui.plus=icon('in',t('Збільшити','Zoom in'),()=>zoom(s.zoom*1.5));
    ui.undo=icon('undo',t('Скасувати останню дію','Undo'),()=>history(false));
    ui.redo=icon('redo',t('Повторити','Redo'),()=>history(true));
    ui.clear=icon('clear',t('Очистити точки','Clear points'),()=>{
     const a=active();clearRedo(a,a.points);a.points=[];selected=-1;refresh();
    });
    tools.append(ui.minus,ui.plus,icon('fit',t('Вмістити','Fit'),()=>fit()),
      icon('rotate',t('Повернути на 90°','Rotate 90°'),()=>fit(true)),ui.undo,ui.redo,ui.clear);
    board.append(stage,tools);
    if(id==='cobb')board.append(check(t('Суміжний кут від 90° до 180°','Supplementary angle from 90° to 180°'),
     s.supplement,v=>{s.supplement=v;refresh()},'m-supplement'));
    ui.points=names().map((name,i)=>{
     const item=button('',()=>selectPoint(i),'m-point');
     item.append(node('b','',letters[i]),node('span','',name));
     return item;
    });
    observer=new ResizeObserver(layout);observer.observe(ui.canvas);
   }
   if(isTad){
    const outcome=node('div','m-total');
    ui.sum=node('output','m-sum');ui.subtotal=node('span','m-subtotal');
    ui.mismatch=node('p','m-notice m-mismatch',t('Перевірте діяметр. Для того самого ґвинта він має збігатися.','Check the diameter. Use the same known diameter for the same screw.'));
    outcome.append(ui.sum,ui.subtotal,ui.mismatch,check(t('Це пряма й бічна проєкції того самого стегна й ґвинта.',
     'These are AP and lateral views of the same hip and screw.'),paired,v=>{paired=v;refresh()},'m-pair'));
    side.append(outcome);
   }
   const guidance=node('section','m-guidance');
   guidance.append(node('h2','',calibrating?t('Калібрування','Calibration'):l(info.title)),
    node('p','',calibrating?(isTad?t('Позначте діяметр стрижня, перпендикулярно до осі. Калібруйте кожну проєкцію окремо.',
     'Mark the diameter across the shaft, perpendicular to its axis. Calibrate each projection separately.'):
     t('Виберіть еталон у площині досліджуваної структури. Не користуйтеся розміром екрана.',
     'Use a known reference in the plane of the structure. Screen size is not a reference.')):l(info.view)));
   const points=node('div','m-points');
   if(im)points.append(...ui.points);
   else for(const [j,name] of names().entries())points.append(node('p','',letters[j]+' · '+name));
   guidance.append(points);
   if(!calibrating)guidance.append(node('p','m-hint',l(info.hint)));
   side.append(guidance);
   const guide=node('details','m-help');
   guide.append(node('summary','',t('Керування й обмеження','Controls and limitations')),
    node('p','',t('Торкніться знимка, щоб поставити точку. Пересувайте її за допомогою лупи. Щоб уточнити положення, виберіть точку зі списку й натискайте клавіші зі стрілками.',
     'Tap the image to place a point. Drag it with the magnifier. Select a point in the list and use arrow keys to adjust it.')),
    node('p','',t('Змінюйте масштаб двома пальцями або кнопками. Проведіть по вільній ділянці, щоб пересунути збільшений знимок. Скасування діє в межах поточного інструмента й проєкції.',
     'Pinch or use the zoom controls. Drag away from the points to pan. Undo applies to the active tool and view.')),
    node('p','',t('Одна проєкція на одному файлі, квадратні пікселі, без розтягування. Не вимірюйте на світлинах екрана. Перевірте результат у клінічній системі. Заміна знимка скидає його розмітку.',
     'Use one projection per file, square pixels and no stretching. Avoid photographs of screens. Verify results in your clinical system. Replacing an image clears its measurements.')));
   const sources=node('details','m-sources');
   sources.append(node('summary','',t('Джерела методики','Method references')));
   for(const source of info.sources){
    const link=node('a','',source.name);link.href=source.url;
    if(!window.radSettings){link.target='_blank';link.rel='noopener noreferrer'}
    sources.append(link);
   }
   side.append(guide,sources);
   if(im)side.append(node('small','',privateHint()));
   layout();refresh();
  }
  let snapshot=null;
  function beginCalibration(){
   const s=current();
   snapshot={s,cal:s.cal,known:s.known};
   s.cal={...stack(),points:s.cal.points};
   calibrating=true;selected=-1;
  }
  function stopCalibration(apply){
   if(!calibrating)return;
   if(snapshot&&!apply){
    snapshot.s.cal=snapshot.cal;snapshot.s.known=snapshot.known;
   }
   snapshot=null;calibrating=false;selected=-1;
  }
  function destroy(){
   closed=true;request++;pending=null;observer?.disconnect();
   document.documentElement.classList.remove('rad-measuring');
   if(window.radSettings)delete window.radPicked;
   for(const s of slots)release(s);
   pointers.clear();
   if(ui.canvas)ui.canvas.width=0;
   root.replaceChildren();
  }
  render();
  if(initial)load(api.src(initial),initial);
  return {back,destroy,localise:render};
 }
 return {mount};
})();
