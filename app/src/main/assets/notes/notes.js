'use strict';
// One volatile draft. Templates contain prompts only. No default observations,
// cross-patient lookup, URL parameters, patient identifiers or web storage.
globalThis.OrthoNotes=(()=>{
 const status={unknown:['Невідомо','Unknown'],unchecked:['Не оцінено','Not assessed'],na:['Не стосується','Not applicable']};
 const text=(pair,lang)=>pair[lang==='uk'?0:1];
 const normalise=s=>s.replace(/\r\n?/g,'\n').normalize('NFC').trim();
 function model(template){
  let revision=0;
  const groups=template.sections.map(s=>({section:s,rows:[new Map()]}));
  function change(i,j,id,type,value=''){
   const {section,rows}=groups[i];
   const f=section.fields.find(x=>x.id===id);
   if(!f||!rows[j])throw Error('Field');
   if(type==='value'){
    if(typeof value!=='string'||(value&&f.kind==='choice'&&!f.options.some(o=>o.id===value)))throw Error('Value');
    if(!value)rows[j].delete(id);
    else rows[j].set(id,{type,value});
   }else if(Object.prototype.hasOwnProperty.call(status,type))rows[j].set(id,{type});
   else throw Error('Status');
   revision++;
  }
  function repeat(i,j){
   const {section,rows}=groups[i];
   if(!section.repeatable)throw Error('Single section');
   if(j==null)rows.push(new Map());
   else if(rows[j]&&rows.length>1)rows.splice(j,1);
   else throw Error('Row');
   revision++;
  }
  function snapshot(lang){
   const tr=pair=>text(pair,lang);
   const missing=[],sections=[],stats=[];
   let answered=0,entered=0,total=0,free=false;
   for(const [i,{section:s,rows}] of groups.entries()){
    const start=answered;
    rows.forEach((row,j)=>{
     const title=tr(s.title)+(rows.length>1?' · '+(j+1):'');
     const fields=[];
     for(const f of s.fields){
      total++;
      const entry=row.get(f.id),label=tr(f.label);
      let value='';
      if(entry?.type==='value'){
       value=f.kind==='choice'?tr(f.options.find(o=>o.id===entry.value).label):normalise(entry.value);
       if(value){entered++;if(f.kind!=='choice')free=true}
      }else if(entry)value=tr(status[entry.type]);
      if(value)answered++;
      else if(f.important){
       missing.push({i,j,id:f.id,title,label});
       value=tr(['Не вказано','Not recorded']);
      }
      if(value)fields.push({label,value});
     }
     if(fields.length)sections.push({title,fields});
    });
    stats.push({answered:answered-start,total:s.fields.length*rows.length});
   }
   return {revision,answered,total,entered,free,missing,stats,report:{title:tr(template.title),lang,sections}};
  }
  return {template,groups,change,repeat,snapshot,dirty:()=>groups.some(g=>g.rows.some(row=>row.size))};
 }
 const plain=r=>[r.title,...r.sections.map(s=>[s.title,...s.fields.map(f=>f.label+'\n'+f.value)].join('\n\n'))].join('\n\n')+'\n';
 const E=(tag,cls,content)=>{
  const el=document.createElement(tag);
  if(cls)el.className='otn-'+cls;
  if(content!=null)el.textContent=content;
  return el;
 };
 const add=(el,...children)=>{el.append(...children.filter(Boolean));return el};
 const btn=(name,handler,cls='button')=>{
  const el=E('button',cls,name);el.type='button';el.onclick=handler;return el;
 };
 const paths={
  exam:'M9 4H6a2 2 0 0 0-2 2v14h16V6a2 2 0 0 0-2-2h-3M9 3h6v4H9zM7 14h3l2-4 2 7 1-3h2',
  imaging:'M4 3h16v18H4zM9 7l6 10M8 10a2 2 0 1 1 4-3M12 17a2 2 0 1 0 4-3',
  reduction:'M4 17l4-4-3-3-3 3M20 7l-4 4 3 3 3-3M5 4h6v6M11 4L5 10M19 20h-6v-6M13 20l6-6',
  operation:'M4 19l2-5 7-7 4 4-7 7-6 1ZM14 6l3-3 4 4-3 3M4 21h16',
  orders:'M4 16a4 4 0 0 0 6 4L20 10a4 4 0 0 0-6-6L4 14zM9 9l6 6',
  discharge:'M13 4H5v16h8M10 12h11m-5-5 5 5-5 5',
  advice:'M5 3h14v18H5zM8 8h8M8 12h8M8 16h5',
  referral:'M9 3H4v18h16v-5M9 15 20 4m-7 0h7v7',
  back:'M20 12H4m7 7-7-7 7-7',next:'M9 5l7 7-7 7'
 };
 function glyph(key){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  const path=document.createElementNS(ns,'path');path.setAttribute('d',paths[key]||paths.exam);svg.append(path);
  return svg;
 }
 function mount(host,options){
  let lang=options.lang==='uk'?'uk':'en',draft=null,mode='list',expanded=new Set(),pending=false;
  let visible=null,alive=true,dialog,progress,summary,previewButton,feedback;
  const tr=pair=>text(pair,lang),t=(u,e)=>tr([u,e]);
  const main=E('div','root');host.replaceChildren(main);
  const native=!!options.send;
  const jump=node=>{
   node.focus({preventScroll:true});node.scrollIntoView({block:'center'});
  };
  function confirm(message,action,yes){
   if(dialog?.open)return;
   dialog=E('dialog','dialog');
   const no=btn(t('Скасувати','Cancel'),()=>dialog.close());
   const commit=btn(yes,()=>{dialog.close();action()},'danger');
   const heading=E('h2','confirm-title',message);heading.id='otn-confirm';
   dialog.setAttribute('aria-labelledby',heading.id);
   add(dialog,heading,add(E('div','actions'),no,commit));
   main.append(dialog);
   const shown=dialog;shown.onclose=()=>shown.remove();
   dialog.showModal();no.focus();
  }
  // Android may recreate the editor on rotation. Retain entries in the
  // current session only, never the export confirmation or a rendered file.
  function rememberDraft(){
   if(!options.rememberDraft)return;
   const raw=draft?.dirty()?JSON.stringify({
    v:1,id:draft.template.id,lang,
    sections:draft.groups.map(({section,rows})=>[section.id,rows.map(row=>[...row.entries()])])
   }):'';
   const saved=options.rememberDraft(raw);
   const warning=main.querySelector('.otn-rotation-warning');
   if(warning)warning.hidden=saved;
  }
  function restore(raw){
   if(!native||!alive||draft||mode!=='list'||!raw)return false;
   try{
    const data=JSON.parse(raw);
    if(data.v!==1||!['uk','en'].includes(data.lang))return false;
    const template=OrthoTemplates.find(t=>t.id===data.id);
    if(!template||data.sections.length!==template.sections.length)return false;
    const restored=model(template),open=new Set();
    data.sections.forEach(([key,rows],i)=>{
     if(template.sections[i].id!==key||!rows.length)throw Error('Section');
     rows.forEach((row,j)=>{
      if(j>0)restored.repeat(i);
      for(const [id,entry] of row){
       if(restored.groups[i].rows[j].has(id))throw Error('Duplicate field');
       restored.change(i,j,id,entry.type,entry.value);
       open.add(i);
      }
     });
    });
    if(!restored.dirty())return false;
    draft=restored;expanded=open;lang=data.lang;render();
    const notice=E('p','hint',t('Чернетку відновлено. Перевірте останні зміни.','Draft restored. Review your last changes.'));
    notice.setAttribute('role','status');
    main.querySelector('h1').after(notice);
    return true;
   }catch{return false}
  }
  function discard(){
   if(!draft.dirty()){draft=null;rememberDraft();render();return}
   confirm(t('Вилучити чернетку й повернутися до шаблонів?','Discard this draft and return to templates?'),
    ()=>{draft=null;rememberDraft();render()},t('Вилучити','Discard'));
  }
  function back(){
   if(pending)return true;
   if(dialog?.open){dialog.close();return true}
   if(mode==='preview'){render();return true}
   if(draft){discard();return true}
   return false;
  }
  function leave(){if(!back())options.exit()}
  function list(){
   const intro=E('div','intro');
   add(intro,E('h1','title',t('Медична документація','Clinical documentation')),
    E('p','hint',t('Виберіть шаблон. Заповніть потрібні поля й перевірте текст перед експортом.',
    'Choose a template, enter the relevant details and review the text before export.')));
   const grid=E('div','cards');
   for(const item of OrthoTemplates){
    const tile=btn(null,()=>{draft=model(item);expanded=new Set([0]);render()},'tile');
    tile.dataset.template=item.id;
    grid.append(add(tile,add(E('span','badge'),glyph(item.id)),
     add(E('span','tile-text'),E('strong',null,tr(item.title)),E('small',null,tr(item.subtitle))),glyph('next')));
   }
   add(main,intro,grid,E('p','privacy',t(
    'Чернетка зберігається лише в пам’яті. Не вводьте імен та інших ідентифікаторів пацієнта. Закриття або перезавантаження очищає дані.',
    'Drafts stay in memory only. Omit patient names and identifying details. Closing or reloading clears the draft.')));
  }
  function setLanguage(){
   const y=scrollY;
   lang=lang==='uk'?'en':'uk';render(mode==='preview',false);
   if(mode==='preview')rememberDraft();
   window.scrollTo(0,y);
  }
  function header(){
   const bar=E('div','header');
   const backButton=add(btn(null,leave,'back'),glyph('back'));
   backButton.setAttribute('aria-label',t('Назад','Back'));
   const language=btn(lang==='uk'?'EN':'UA',setLanguage,'language');
   language.setAttribute('aria-label',t('Switch to English','Перемкнути українською'));
   const caption=mode==='list'?'OrthoTrauma':mode==='edit'?t('Чернетка','Draft'):t('Перегляд','Review');
   main.append(add(bar,backButton,E('strong','caption',caption),language));
  }
  const fieldKey=(i,j,id)=>'n-'+i+'-'+j+'-'+id;
  function input(f,i,j){
   const cell=E('div','cell'),key=fieldKey(i,j,f.id);
   const record=draft.groups[i].rows[j].get(f.id);
   const title=E('label','label',tr(f.label));title.htmlFor=key;
   if(f.important){
    const dot=E('span','important',' •');dot.setAttribute('aria-hidden','true');title.append(dot);
   }
   const input=E(f.kind==='choice'?'select':f.kind==='text'?'input':'textarea','input');
   input.id=key;input.dataset.field=f.id;input.autocomplete='off';input.spellcheck=false;
   if(f.kind==='choice'){
    input.append(new Option(t('Вибрати','Choose'),''));
    for(const o of f.options)input.append(new Option(tr(o.label),o.id));
   }else if(f.kind==='text')input.type='text';
   else input.rows=2;
   if(f.hint){
    const hint=E('small','field-hint',tr(f.hint));hint.id=key+'-hint';
    input.setAttribute('aria-describedby',hint.id);cell.append(hint);
   }
   const state=E('select','status');
   state.setAttribute('aria-label',t('Стан поля · ','Field status · ')+tr(f.label));
   state.append(new Option(t('Ввести','Enter'),''));
   for(const [id,pair] of Object.entries(status))state.append(new Option(tr(pair),id));
   const top=add(E('div','field-line'),title,state);
   cell.prepend(top);cell.append(input);
   if(record?.type==='value')input.value=record.value;
   else if(record)state.value=record.type;
   const sync=()=>{
    state.disabled=!!input.value;
    state.options[0].textContent=state.disabled?t('Введено','Entered'):t('Ввести','Enter');
    input.disabled=!!state.value;input.hidden=!!state.value;title.htmlFor=state.value?key+'-status':key;
    cell.classList.toggle('otn-explicit',!!state.value);
   };
   state.id=key+'-status';
   state.onchange=()=>{
    draft.change(i,j,f.id,state.value||'value');
    sync();refresh();
    if(!state.value)input.focus();
   };
   input.oninput=()=>{draft.change(i,j,f.id,'value',input.value);sync();refresh()};
   sync();return cell;
  }
  function refresh(){
   const s=draft.snapshot(lang);
   progress.max=s.total;progress.value=s.answered;
   summary.textContent=t('Заповнено ','Completed ')+s.answered+' / '+s.total;
   progress.setAttribute('aria-label',summary.textContent);
   const counts=main.querySelectorAll('.otn-count');
   s.stats.forEach(({answered,total},i)=>{
    counts[i].textContent=answered+' / '+total;
    counts[i].classList.toggle('otn-full',answered===total);
   });
   previewButton.disabled=!s.entered;
   rememberDraft();
  }
  function section({section:s,rows},i){
   const panel=E('details','section');
   const first=E('summary','summary');
   add(first,E('span','section-title',tr(s.title)),E('span','count'),glyph('next'));
   add(panel,first);panel.open=expanded.has(i);panel.dataset.section=s.id;
   panel.ontoggle=()=>{
    if(panel.isConnected){if(panel.open)expanded.add(i);else expanded.delete(i)}
   };
   const redraw=()=>{
    expanded.add(i);render(false,false);
    const current=main.querySelectorAll('.otn-section')[i];
    return current;
   };
   rows.forEach((row,j)=>{
    const box=E('div','fields');
    if(rows.length>1){
     const remove=btn(t('Вилучити','Remove'),()=>{
      const del=()=>{draft.repeat(i,j);jump(redraw().querySelector('summary'))};
      if(row.size)confirm(t('Вилучити цей запис?','Remove this entry?'),del,t('Вилучити','Remove'));else del();
     },'remove');
     box.append(add(E('div','field-line'),E('strong',null,tr(s.title)+' · '+(j+1)),remove));
    }
    for(const f of s.fields)box.append(input(f,i,j));
    panel.append(box);
   });
   if(s.repeatable)panel.append(btn(t('＋ Додати запис','＋ Add entry'),()=>{
    draft.repeat(i);
    const row=redraw().querySelectorAll('.otn-fields')[rows.length-1];
    jump(row.querySelector('.otn-input'));
   },'repeat'));
   return panel;
  }
  function edit(){
   const template=draft.template;
   const all=btn(null,()=>{
    const expand=main.querySelector('.otn-section:not([open])')!=null;
    main.querySelectorAll('.otn-section').forEach((el,i)=>{
     el.open=expand;
     if(expand)expanded.add(i);else expanded.delete(i);
    });
    updateLabel();
   },'toggle');
   const updateLabel=()=>{all.textContent=main.querySelector('.otn-section:not([open])')?
    t('Розгорнути всі','Expand all'):t('Згорнути всі','Collapse all')};
   const form=E('form','form');form.autocomplete='off';form.onsubmit=e=>e.preventDefault();
   form.addEventListener('toggle',updateLabel,true);
   progress=E('progress','progress');summary=E('span','counter');
   add(main,E('h1','title',tr(template.title)),add(E('div','meter'),summary,all),progress,
    E('p','hint',t('• Ключові поля. Пропуски в них буде позначено. Не вводьте даних, що ідентифікують пацієнта.',
     '• Key fields. Missing entries will be marked. Omit identifying information.')),form);
   if(options.rememberDraft){
    const warning=E('p','rotation-warning',t('Поворот екрана може стерти цю чернетку. Збережіть документ перед поворотом.',
     'Rotating the screen may discard this draft. Export before rotating.'));
    warning.setAttribute('role','alert');warning.hidden=true;form.before(warning);
   }
   draft.groups.forEach((g,i)=>form.append(section(g,i)));
   if(template.refs?.length){
    const refs=add(E('details','sources'),E('summary',null,t('Джерела шаблону','Template sources')));
    for(const [name,url] of template.refs){
     const link=E(native?'span':'a','ref',name);
     if(!native){link.href=url;link.target='_blank';link.rel='noopener noreferrer'}
     else link.append(E('small',null,new URL(url).hostname));
     refs.append(link);
    }
    main.append(refs);
   }
   previewButton=btn(t('Переглянути','Preview'),()=>render(true),'primary');
   add(main,E('p','hint',t('Для перегляду введіть хоча б один запис. Уведений текст залишається мовою ориґіналу.',
    'Enter at least one observation to preview. Typed text stays in its original language.')),
    add(E('div','footer'),btn(t('Очистити','Clear'),()=>{
     if(!draft.dirty())return;
     confirm(t('Очистити всі поля цієї чернетки?','Clear all fields in this draft?'),()=>{
      draft=model(template);expanded=new Set([0]);render();
     },t('Очистити','Clear'));
    },'remove'),previewButton));
   updateLabel();refresh();
  }
  function showReport(r){
   const sheet=add(E('article','paper'),E('h1','title',r.title));
   for(const section of r.sections){
    const group=add(E('section','group'),E('h2',null,section.title));
    for(const {label,value} of section.fields){
     group.append(add(E('div','line'),E('strong',null,label),E('p',null,value)));
    }
    sheet.append(group);
   }
   return sheet;
  }
  function tell(message){
   pending=false;
   if(!alive||!feedback)return;
   feedback.textContent=message;
   for(const b of main.querySelectorAll('button'))b.disabled=false;
   enableExport();
  }
  function result(code){
   if(!alive||!pending)return;
   tell(({
    saved:t('Збережено.','Saved.'),copied:t('Скопійовано.','Copied.'),
    cancel:t('Збереження скасовано.','Save cancelled.')
   })[code]||t('Не вдалося виконати дію. Чернетка залишається доступною.','Action failed. Your draft is still available.'));
  }
  function enableExport(){
   const confirm=main.querySelector('.otn-verify input');
   if(confirm)for(const b of main.querySelectorAll('[data-export]'))b.disabled=pending||!confirm.checked;
  }
  async function emit(format){
   if(pending||!alive||mode!=='preview'||!main.querySelector('.otn-verify input')?.checked)return;
   const latest=draft.snapshot(lang);
   if(!visible||visible.revision!==latest.revision||visible.report.lang!==lang||!latest.entered){render();return}
   pending=true;
   for(const b of main.querySelectorAll('button'))b.disabled=true;
   feedback.textContent=t('Підготовка…','Preparing…');
   const report=visible.report;
   try{
    const value=plain(report);
    const bytes=format==='docx'?OrthoDocx.create(report):format==='pdf'?OrthoPdf.create(report):new TextEncoder().encode(value);
    if(native){options.send(format,bytes);return}
    if(format==='copy'){
     if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(value);
     else{
      const buffer=E('textarea','clipboard');
      buffer.value=value;buffer.readOnly=true;main.append(buffer);
      try{
       buffer.select();
       if(!document.execCommand('copy'))throw Error('Clipboard unavailable');
      }finally{buffer.remove()}
     }
     result('copied');return;
    }
    const mime={txt:'text/plain;charset=utf-8',pdf:'application/pdf',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}[format];
    const href=URL.createObjectURL(new Blob([bytes],{type:mime}));
    const a=document.createElement('a');a.href=href;a.download='OrthoTrauma-'+draft.template.id+'-'+lang+'.'+format;
    main.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),30000);
    tell(t('Завантаження розпочато.','Download requested.'));
   }catch(error){
    if(error?.code==='unsupportedGlyph')tell(t('PDF не підтримує деякі символи. Виберіть DOCX або TXT, щоб не втратити текст.',
     'Some characters are unsupported in PDF. Choose DOCX or TXT to keep the complete text.'));
    else result('error');
   }
  }
  function review(){
   visible=draft.snapshot(lang);
   const {report,missing,free}=visible;
   if(!visible.entered){render();return}
   if(missing.length){
    const gaps=add(E('details','gaps'),E('summary',null,t('Не заповнено ключових полів · ','Missing key fields · ')+missing.length));
    for(const {i,j,id,title,label} of missing)gaps.append(btn(title+' · '+label,()=>{
     expanded.add(i);render();jump(document.getElementById(fieldKey(i,j,id)));
    },'fix'));
    main.append(gaps);
   }
   const controls=E('div','export');
   const check=E('input');check.type='checkbox';check.autocomplete='off';check.onchange=enableExport;
   const verify=add(E('label','verify'),check,E('span',null,t('Перевірено зміст, пропуски й місце збереження.','Content, omissions and destination reviewed.')));
   const buttons=E('div','actions');
   for(const [key,label] of [['copy',t('Копіювати','Copy')],['txt','TXT'],['pdf','PDF'],['docx','DOCX']]){
    if((key==='pdf'&&!globalThis.OrthoPdf)||(key==='docx'&&!globalThis.OrthoDocx))continue;
    const action=btn(label,()=>emit(key),'action');action.dataset.export=key;action.disabled=true;
    buttons.append(action);
   }
   feedback=E('div','feedback');feedback.setAttribute('role','status');
   add(main,free&&E('p','hint',t('Перемикання мови змінює заголовки й варіянти відповідей. Уведений текст не перекладається.',
     'Changing language updates headings and selected options. Typed text is not translated.')),showReport(report),
    add(controls,E('h2',null,t('Експорт','Export')),
     E('p','hint',t('Файл або вміст буфера обміну залишиться поза застосунком. Звірте конфіденційність даних.',
      'Files and clipboard contents remain outside the app. Review confidentiality before sharing.')),verify,buttons,feedback),
    add(E('div','footer'),btn(t('Редагувати','Edit'),()=>render()),
     btn(t('До експорту','Go to export'),()=>jump(check),'primary')));
  }
  function render(preview=false,top=true){
   mode=draft?(preview?'preview':'edit'):'list';
   visible=null;feedback=null;
   main.replaceChildren();main.lang=lang;main.dataset.mode=mode;header();
   if(mode==='list')list();else if(mode==='edit')edit();else review();
   if(top){
    window.scrollTo(0,0);
    const h=main.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});
   }
  }
  function unload(event){
   if(draft?.dirty()){event.preventDefault();event.returnValue=''}
  }
  function destroy(){
   alive=false;draft=null;visible=null;pending=false;
   window.removeEventListener('beforeunload',unload);
   window.removeEventListener('pagehide',destroy);
   main.replaceChildren();main.remove();
  }
  if(!native)window.addEventListener('beforeunload',unload);
  window.addEventListener('pagehide',destroy);
  render();
  return {destroy,back,leave,result,restore};
 }
 return {mount,model,plain};
})();
