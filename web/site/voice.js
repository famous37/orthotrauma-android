// Optional single-phrase dictation. A third-party recogniser may need a network
// connection. Never instantiate it on page load or pass it a typed query.
globalThis.OrthoVoice=(()=>{
 'use strict';
 function node(tag,cls,text=''){
  const e=document.createElement(tag);
  e.className=cls;e.textContent=text;
  if(tag==='button')e.type='button';
  return e;
 }
 function attach(input,lang,icon){
  const field=input.parentElement;
  if(!field||field.querySelector('.voice-search'))return;
  const t=(uk,en)=>lang==='uk'?uk:en;
  const label=t('Голосовий пошук','Voice search');
  const trigger=node('button','icon-action voice-search');
  trigger.title=label;
  trigger.setAttribute('aria-label',label);
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.append(icon);
  field.querySelector(':scope > .glyph')?.remove();
  field.prepend(trigger);
  trigger.onclick=()=>{
   const dialog=node('dialog','voice-dialog');
   const unsupported=t('Голосове введення недоступне в цьому браузері. Введіть запит вручну.',
    'Voice input is unavailable in this browser. Type your search instead.');
   if(!dialog.showModal){alert(unsupported);return}
   const title=node('h2','voice-title',label),copy=node('p','voice-copy');
   const status=node('p','voice-status'),actions=node('div','voice-controls');
   title.id='voice-title';copy.id='voice-copy';
   dialog.setAttribute('aria-labelledby',title.id);
   dialog.setAttribute('aria-describedby',copy.id);
   status.setAttribute('role','status');status.setAttribute('aria-atomic','true');
   const cancel=node('button','voice-cancel',t('Скасувати','Cancel'));
   const start=node('button','voice-start',t('Почати','Start'));
   const insert=node('button','voice-insert',t('Вставити','Insert'));
   actions.append(cancel,start);
   dialog.append(title,copy,status,actions);
   const original=input.value;
   let active=null,timer,disposed=false;
   function stop(){
    const session=active;
    active=null;clearTimeout(timer);
    if(!session)return;
    session.onresult=session.onerror=session.onend=null;
    try{session.abort()}catch{}
   }
   function close(){
    if(disposed)return;
    disposed=true;
    stop();
    window.removeEventListener('pagehide',close);
    window.removeEventListener('hashchange',close);
    document.removeEventListener('visibilitychange',visibility);
    input.removeEventListener('input',close);
    if(dialog.open)dialog.close();
    dialog.remove();
   }
   function visibility(){if(document.hidden)close()}
   function fail(message){
    stop();
    copy.textContent=message;status.textContent='';
    cancel.textContent=t('Закрити','Close');
    actions.replaceChildren(cancel);
    cancel.focus();
   }
   cancel.onclick=close;
   dialog.onclose=dialog.oncancel=close;
   let Recognition;
   try{Recognition=globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition}catch{}
   if(typeof Recognition!=='function')fail(unsupported);
   else copy.textContent=t(
    'Служба розпізнавання мовлення браузера може передати аудіо через інтернет. Не називайте даних пацієнта. Перед вставленням перевірте фразу.',
    'Your browser’s speech service may send audio over the internet. Do not speak patient details. Review the phrase before inserting it.');
   const noSpeech=t('Фразу не розпізнано. Спробуйте ще раз або введіть запит вручну.',
    'No phrase recognised. Try again or type your search.');
   const denied=t('Немає доступу до мікрофона. Введіть запит вручну.',
    'Microphone access is unavailable. Type your search instead.');
   start.onclick=()=>{
    if(disposed||active||!dialog.open)return;
    actions.replaceChildren(cancel);cancel.focus();
    status.textContent=t('Вимовте термін…','Say a search term…');
    try{
     const session=active=new Recognition();
     const current=()=>session===active&&dialog.open&&input.isConnected&&dialog.isConnected;
     session.lang=lang==='uk'?'uk-UA':'en-GB';
     session.continuous=false;session.interimResults=false;session.maxAlternatives=1;
     session.onresult=event=>{
      if(!current())return;
      const result=event.results?.[event.resultIndex||0];
      if(result?.isFinal===false)return;
      const raw=result?.[0]?.transcript;
      if(typeof raw!=='string'||raw.length>256||!raw.trim()||/[\p{Cf}\x00-\x08\x0e-\x1f\x7f-\x9f]/u.test(raw)){
       fail(noSpeech);return;
      }
      stop();
      const phrase=raw.trim().replace(/\s+/gu,' ');
      title.textContent=t('Перевірте запит','Review your search');
      copy.textContent=t('Вставте фразу для пошуку на пристрої.','Insert the phrase to search on this device.');
      status.textContent=phrase;
      insert.onclick=()=>{
       if(disposed||!input.isConnected||input.value!==original||!dialog.open){close();return}
       close();
       input.value=phrase;
       input.dispatchEvent(new Event('input',{bubbles:true}));
       input.focus({preventScroll:true});
      };
      actions.append(insert);
     };
     session.onend=()=>{if(current())fail(noSpeech)};
     session.onerror=event=>{
      if(!current())return;
      const code=event.error;
      if(code==='aborted'){close();return}
      if(['not-allowed','service-not-allowed','audio-capture'].includes(code))fail(denied);
      else if(code==='no-speech')fail(noSpeech);
      else if(code==='network')fail(t('Служба не має зв’язку з мережею. Введіть запит вручну.',
       'The speech service needs a network connection. Type your search instead.'));
      else fail(unsupported);
     };
     timer=setTimeout(()=>{if(current())fail(noSpeech)},20000);
     session.start();
    }catch(e){fail(e.name==='NotAllowedError'?denied:unsupported)}
   };
   window.addEventListener('pagehide',close);
   window.addEventListener('hashchange',close);
   document.addEventListener('visibilitychange',visibility);
   input.addEventListener('input',close);
   field.closest('main').append(dialog);
   dialog.showModal();
  };
 }
 return Object.freeze({attach});
})();
