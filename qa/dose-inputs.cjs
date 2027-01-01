'use strict';
// Execute each actual medication form, including confirmation and a stale-result check.
// Run from the repository root after web/assemble.py, or pass a standalone build as argv[2].
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'});
 try{
  const page=await browser.newPage({offline:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(process.argv[2]||'web/OrthoTrauma-1.4.0-offline.html').href+'#meds');
  await page.locator('.rx-panel,.rx-row').first().waitFor();
  const checked=await page.evaluate(()=>{
   const host=document.createElement('main');document.body.append(host);
   const input=(form,key,value)=>{
    const el=form.querySelector('[name="'+key+'"]');
    if(!el)throw new Error('Missing '+key);
    el.value=String(value);el.dispatchEvent(new Event('input',{bubbles:true}));
   };
   const demand=(ok,msg)=>{if(!ok)throw Error(msg)};
   // Independent worked examples. Exercise form submission, output formatting and clear.
   const examples=[
    ['iv-iron',{product:'fc',kg:69,hb:99,course:'first'},[1500,1000,20,15,30,500,7]],
    ['iv-iron',{product:'fd',kg:75,hb:110,course:'first'},[1500,1500,15,30,30]],
    ['ulcer',{baseline:8,week4:4},[50,50]],
    ['single',{kg:'12,5',rate:10,max:400,conc:25},[125,5]],
    ['daily',{kg:20,rate:45,parts:3,max:500,dayMax:900},[300,900]],
    ['renal',{age:80,sex:'f',kg:50,unit:'mg',cr:2},[17.708333,15,30,30,24]],
    ['local',{setting:'plain',priorUnit:'mg',kg:80,pct:1,used:100},[300,200,20]],
    ['infusion',{doseUnit:'mcgMin',stockUnit:'mg',kg:60,rate:'0,05',stock:4,final:50},[2.25]],
    ['dilute',{solution:'ready',stockUnit:'mg',targetUnit:'mg',step:'0.1',stock:10,target:2,final:50},[10,40,50]],
    ['mme',{drug:'oxycodone',amount:20},[30]],
    ['redose',{drug:'cefazolin',start:'21:40'},[1,40,4]],
    ['xa',{risk:'high',elapsed:56},[60,68,4]],
    ['steroid',{from:'hydrocortisone',to:'dexamethasone',amount:20},[0.75]]
   ];
   const checked={uk:0,en:0};
   for(const lang of Object.keys(checked)){
    for(const [key,fields,expected] of examples){
     MedicationReader.paint(host,lang,'t/'+key,()=>{});
     const form=host.querySelector('form');
     for(const [field,value] of Object.entries(fields))input(form,field,value);
     const output=form.querySelector('output');
     form.requestSubmit();
     const actual=(output.textContent.replaceAll(',','.').match(/\d+(?:\.\d+)?/g)||[]).map(Number);
     demand(JSON.stringify(actual)===JSON.stringify(expected),lang+' '+key+' '+output.textContent);
     form.querySelector('button[type=button]').click();
     demand(output.textContent===''&&[...new FormData(form).values()].every(value=>!value),key+' reset');
    }
    for(const drug of medCatalog.drugs){
     const render=()=>MedicationReader.paint(host,lang,'d/'+drug.id,()=>{});
     for(const [i,q] of drug.doses.entries()){
      const c=q.calc;
      if(!c)continue;
      const test=lang+' '+drug.id+'/'+i;
      for(const band of c.bands||[null]){
       render();
       const form=host.querySelector('form');
       const kg=band?band[0]:c.minKg;
       const age=Math.max(c.minMonths,kg>=70?Math.min(c.maxMonths-1,192):kg>=25?Math.min(c.maxMonths-1,96):kg>=10?Math.min(c.maxMonths-1,24):0);
       input(form,'scale',age>=216?'years':age>0?'months':'days');
       input(form,'age',age>=216?age/12:band?.length===4&&age===0?12:age);
       if(c.inrBand!=null)input(form,'inr',[2,4,7][c.inrBand]);
       if(band?.length===4)input(form,'day',8);
       input(form,'kg',lang==='uk'?String(kg).replace('.',','):kg);
       const panel=host.querySelectorAll('.rx-ref')[i].closest('section');
       const button=panel.querySelector('.rx-primary'),tick=panel.querySelector('input[type=checkbox]'),result=panel.querySelector('output');
       demand(!panel.hidden&&!button.parentElement.hidden&&button.disabled&&result.textContent==='',test+' eligibility');
       if(drug.id==='paracetamol')input(host,'priorRoute','none');
       if(c.perMax)input(panel,'prescribed',c.perMax);
       if(['apixaban','rivaroxaban','dabigatran'].includes(drug.id)){
        demand(tick.disabled,test+' renal verification required');
        const decision=panel.querySelector('select[name=renalVerified]');
        if(!decision.closest('label').hidden){
         decision.value='outside';
         decision.dispatchEvent(new Event('change'));
         demand(tick.disabled,test+' renal verification refused');
         decision.value='verified';
         decision.dispatchEvent(new Event('change'));
        }else{
         input(panel,'egfr','5');
         demand(tick.disabled,test+' below renal threshold');
         input(panel,'egfr','90');
        }
        demand(!tick.disabled&&!tick.checked&&button.disabled,test+' separate confirmation');
       }
       if(c.renalSchedule){
        for(const v of ['','14.99','15','29,999','30']){
         input(panel,'crcl',v);
         demand(!tick.checked&&button.disabled&&!result.textContent,'CrCl invalidation');
         tick.click();button.click();
         if(!v||Number(v)<15)demand(!result.querySelector('strong')&&result.textContent.includes('CrCl'),'renal exclusion');
         else demand(result.textContent.includes(v==='30'?'12 ':'24 '),'renal interval');
        }
        input(panel,'crcl','60');
       }
       tick.click();demand(!button.disabled,test+' confirmation');button.click();
       const amount=band?band.at(-1):Math.min(c.cap??Infinity,(c.perMax??c.per)*kg);
       const expected=c.roundToTenth?Number(amount.toFixed(1)):amount;
       const match=result.querySelector('strong')?.textContent.match(/[0-9]+(?:[.,][0-9]+)?/);
       demand(match&&Math.abs(Number(match[0].replace(',','.'))-expected)<1e-6,test+' '+kg+' kg '+result.textContent);
       demand(result.textContent.includes(drug.name[lang==='uk'?0:1]),test+' identity');
       input(form,'kg','');
       demand(result.textContent===''&&!tick.checked&&button.disabled,test+' stale');
       checked[lang]++;
      }
     }
    }
   }
   return checked;
  });
  assert.deepEqual(errors,[]);
  assert.ok(checked.uk>=100&&checked.uk===checked.en);
  console.log('PASS 12 numeric calculators in both languages and dose controls, displayed dose, drug name, confirmation and reset',checked);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
