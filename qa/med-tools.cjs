'use strict';
// Exercise shared medication JS using the actual offline Android resources.
// Pass an assembled HTML file to repeat the same assertions in the web shell.
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');
require('../app/src/main/assets/meds/math.js');
const {compute} = RxMath;
assert.deepEqual(compute('local',{setting:'plain',priorUnit:'mg',kg:'30.3',pct:'1',used:'136.35'}),{excess:true});
assert.equal(compute('single',{kg:'1.001',rate:'0.000001',max:'0.000001'}).limit,'single');
assert.equal(compute('daily',{kg:'30',rate:'15',max:'150',parts:3,dayMax:'449'}).limit,'daily');
assert.equal(compute('daily',{kg:'30',rate:'15',max:'149',parts:3,dayMax:'450'}).limit,'single');
assert.equal(compute('single',{kg:'1.1',rate:'0.1',max:'0.11'}).excess,undefined);
assert.equal(compute('renal',{age:21,kg:54,unit:'umol',sex:'m',cr:'262.990001'}).band,'severe');
assert.equal(compute('renal',{age:21,kg:54,unit:'umol',sex:'m',cr:'525.980001'}).band,'specialist');

(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
 try{
  for(const [lang,width,theme,size] of [['uk',320,'amoled',130],['en',412,'light',100]]){
   const page=await b.newPage({offline:true,isMobile:true,hasTouch:true,viewport:{width,height:875}});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   const url=pathToFileURL(process.argv[2]||'app/src/main/assets/meds/index.html');
   url.search=new URLSearchParams({lang,theme}).toString();
   url.hash='#meds';
   if(process.argv[2])await page.addInitScript(lang=>localStorage.setItem('ortho.lang',JSON.stringify(lang)),lang);
   await page.goto(url.href);
   await page.waitForSelector('.rx-row');
   const counts=await page.evaluate(({lang,size})=>{
    document.documentElement.style.fontSize=size+'%';
    const host=document.querySelector('.rx').parentElement;
    const paint=path=>MedicationReader.paint(host,lang,path,()=>{});
    const node=selector=>host.querySelector(selector);
    const check=(ok,test)=>{if(!ok)throw Error(lang+' '+test)};
    const fit=test=>check(document.documentElement.scrollWidth<=innerWidth+1&&
     ![...host.querySelectorAll('form,.rx-check,.rx-manual,.rx-field-error,output')].some(n=>n.scrollWidth>n.clientWidth+2),test+' overflow');
    const put=(form,values)=>{
     for(const [key,value] of Object.entries(values)){
      const control=form.elements.namedItem(key);
      control.value=value;
      control.dispatchEvent(new Event('input',{bubbles:true}));
     }
    };
    const storage=()=>JSON.stringify([sessionStorage,localStorage,history.state,location.hash]);
    const before=storage();
    const uk=lang==='uk',index=uk?0:1;
    let numeric=0,manual=0;
    for(const [key] of RxTools((u,e)=>uk?u:e)){
     paint('t/'+key);
     if(node('fieldset'))continue;
     const form=node('form');
     form.requestSubmit();
     const field=node('[aria-invalid=true]');
     check(field&&field===document.activeElement&&node('#'+field.getAttribute('aria-describedby')).textContent,key+' missing field');
     check(!node('output').textContent&&!node('.rx-check').textContent,key+' stale result');
     fit(key);
     form.querySelector('button[type=button]').click();
     check(!node('[aria-invalid]')&&!node('.rx-field-error'),key+' error survived reset');
     numeric++;
    }
    for(const drug of medCatalog.drugs){
     if(!drug.doses.some(q=>q.manual))continue;
     paint('d/'+drug.id);
     const panels=host.querySelectorAll('.rx-regimen');
     for(const [i,q] of drug.doses.entries()){
      if(!q.manual)continue;
      const panel=panels[i],button=panel.querySelector('.rx-manual');
      if(drug.id==='heparin'){check(!button&&panel.querySelector('[name=ufhBolus]')&&panel.querySelector('.rx-confirm input:not(:checked)'),'UFH confirmation');manual++;continue}
      check(button,drug.id+' missing control '+i);
      button.click();
      const form=panel.querySelector('form');
      const output=form.querySelector('output');
      check(host.querySelectorAll('.rx-manual+form').length===1&&button.getAttribute('aria-expanded')==='true',drug.id+' duplicate forms');
      check(panel.textContent.includes(q.for[index])&&panel.textContent.includes(q.dose[index]),drug.id+' missing context');
      const u=q.manual.endsWith('/units')?(uk?'ОД':'units'):q.manual.endsWith('/mcg')?(uk?'мкг':'mcg'):(uk?'мг':'mg');
      check(button.textContent.includes(u+'/')&&form.elements.namedItem('rate').closest('label').textContent.includes(u+'/'),drug.id+' rate unit');
      // Pure arithmetic fixture. No dose, limit, or patient value is pre-populated.
      check([...new FormData(form).values()].every(v=>!v),drug.id+' carried data');
      put(form,{kg:'12,5',rate:'2',max:'100',conc:'5'});
      if(q.manual==='daily')put(form,{parts:'2',dayMax:'100'});
      form.requestSubmit();
      const dose=q.manual==='daily'?(uk?'12,5':'12.5'):'25';
      check(output.textContent.includes(drug.name[index])&&output.textContent.includes(dose+' '+u),drug.id+' units or identity');
      check(form.querySelector('.rx-check').textContent.includes(u+'/'),drug.id+' no calculation review');
      fit(drug.id);
      put(form,{kg:'12,6'});
      check(!output.textContent&&!form.querySelector('.rx-check').textContent,drug.id+' stale output');
      manual++;
     }
     const filter=node('.rx-dose-filter input');
     if(filter){
      filter.value='zzzzzz';filter.dispatchEvent(new Event('input',{bubbles:true}));
      check(!node('.rx-manual+form')&&!node('.rx-manual[aria-expanded=true]'),drug.id+' stale filter');
     }
    }
    paint('d/oxycodone');
    const filterForm=node('form');
    put(filterForm,{scale:'months',age:'10',kg:'8'});
    node('.rx-regimen:not([hidden]) .rx-manual').click();
    const inline=node('.rx-manual+form');
    put(inline,{kg:'18'});
    check(inline.querySelector('.rx-weight-mismatch')?.textContent.includes('8'),'mismatched dosing weight');
    put(inline,{kg:'8'});
    check(!inline.querySelector('.rx-weight-mismatch'),'weight correction');
    put(filterForm,{kg:'9'});
    check(!node('.rx-manual+form'),'stale manual calculation after weight change');
    const run=(key,values)=>{
     paint('t/'+key);
     const form=node('form');
     put(form,values);form.requestSubmit();fit(key);return form;
    };
    let form=run('infusion',{doseUnit:'mcgMin',stockUnit:'mg',kg:60,rate:'0,05',stock:4,final:50});
    check(/^2[,.]25 /.test(node('output').textContent)&&node('.rx-check').textContent.includes(uk?'80 мкг/мл':'80 mcg/mL'),'infusion mass units');
    put(form,{stock:'0000000000000049'});
    form.requestSubmit();
    check(node('[aria-invalid]')?.name==='stock'&&!node('output').textContent,'silent paste truncation');
    run('dilute',{solution:'ready',stockUnit:'mg',targetUnit:'mg',step:'0.1',stock:10,target:11,final:20});
    check(node('[aria-invalid]')?.name==='target','dilution strength');
    run('local',{setting:'plain',priorUnit:'mg',kg:'30.3',pct:'1',used:'136.35'});
    check(node('output a[href="#meds/p/last"]')&&!node('.rx-check').textContent,'LAST referral');
    for(const [key,values,reset,field] of [
     ['renal',{age:21,sex:'m',kg:54,unit:'umol',cr:'262.990001'},{unit:'mg'},'cr'],
     ['redose',{drug:'cefazolin',start:'21:45'},{drug:'clindamycin'},'start'],
     ['steroid',{from:'hydrocortisone',amount:20,to:'dexamethasone'},{from:'prednisolone'},'amount'],
     ['mme',{drug:'morphine',amount:20},{drug:'oxycodone'},'amount']
    ]){
     form=run(key,values);
     check(node('output').textContent,key+' no result');
     if(key==='renal')check(node('output').textContent.includes('CrCl <30'),'rounded to wrong band');
     put(form,reset);
     check(!form.elements.namedItem(field).value&&!node('output').textContent&&!node('.rx-check').textContent,key+' stale value');
    }
    check(before===storage(),'stored inputs or changed route');
    return {numeric,manual};
   },{lang,size});
   assert.deepEqual(errors,[]);
   assert.deepEqual(counts,{numeric:12,manual:36});
   console.log('PASS',lang,counts,'field validation, unit read-back, regimen context, reset, escalation and privacy');
   await page.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
