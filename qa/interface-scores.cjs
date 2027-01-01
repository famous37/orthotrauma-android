'use strict';
// Drive the production forms with the regression inputs in web/test.cjs.
// This checks UI wiring and localized display. The clinical engine is unchanged.
const assert=require('node:assert/strict');
const samples={
  flap:['tf',160,'y'],
  tlics:['y','burst','suspect','intact'],
  slic:['y','rotation','disrupted','intact','na'],
  refracture:['y','recent','recent','n','u','n','n','u'],
  meps:['l',30,100,10,4],
  mhhs:['r',44,11,11,11,4,4,5,1],
  lysholm:['l',5,5,10,20,15,6,6,4],
  spadi:['r',5,40,8,16],
  mrust:['tibia-l',4,3,2,1],
  triss:[54,'blunt',25,12,85,8,'measured'],
  nuss:['eligible',0,0,1,1,1,2,1,1,1,0,0,0,0,0,0,0,0,0],
  'fri-criteria':['y',...Array(11).fill('u')],
  pji:['y','n','n','or','y','y','y','n','n','n','n','n','n'],
  ebjis:['y','n','n','n','d','n','n','n','d','n','d','d','d','y'],
  shock:[108,90],abi:[115,105,120,125],api:[85,110],delta:[65,40],rts:[15,120,18],
  gcs:[3,4,6],iss:[3,0,4,0,2,0],niss:[4,3,3],mess:[2,2,7,1,35],lrinec:[180,18,12,132,100,8],
  renal:[60,0,1,72],rust:['tibia',3,2,2,1],traction:[0,70,5],bmi:[35,80,180],
  bmi_child:[1,10,6,35,140],infant:[1,180,7.8,67],DASH:Array(30).fill(2),
  QuickDASH:[...Array(10).fill(2),'skip'],lefs:Array(20).fill(3),
  caprini:[2,1,1,0],follow:['2024-02-28',2]
};

module.exports=async function testAllForms(page){
  const report=await page.evaluate(async samples=>{
    const lang=document.documentElement.lang;
    const catalog=orthoClinical.catalog.flatMap(g=>g.items);
    const q=s=>document.querySelector(s);
    const stored=()=>JSON.stringify([localStorage,sessionStorage]);
    let clean=true;
    let total=0,inputs=0;
    for(const c of catalog){
      const id=c.id,hash='#calc/'+id;
      const check=(condition,why)=>{if(!condition)throw Error(lang+' '+id+': '+why)};
      if(location.hash!==hash)await new Promise(resolve=>{
        window.addEventListener('hashchange',resolve,{once:true});
        location.hash=hash;
      });
      const before=stored();
      const recent=JSON.parse(localStorage.getItem('ortho.recent'));
      check(recent[0]===id&&recent.length<=12&&new Set(recent).size===recent.length,'recent catalogue keys');
      const values=samples[id]?.map(String);
      check(values?.length===c.fields.length,'invalid test sample');
      const engine=orthoClinical.calculate(id,values,lang);
      check(engine.complete&&engine.result,'sample incomplete');
      const boxes=[...document.querySelectorAll('.score-form fieldset')];
      const progress=q('.score-meter progress'),button=q('.score-progress button');
      check(boxes.length===values.length&&button.disabled&&progress.value===0,'initial state');
      const start=boxes[0].getBoundingClientRect().top+scrollY;
      for(const [i,value] of values.entries()){
        const box=boxes[i],choice=box.querySelector('input[type=radio]');
        if(choice){
          const option=[...box.querySelectorAll('input')].find(n=>n.value===value);
          check(option&&!option.disabled,'choice '+i);
          option.click();
        }else{
          const input=box.querySelector('input');
          check(input&&!input.disabled,'input '+i);
          input.value=value;
          input.dispatchEvent(new Event('input',{bubbles:true}));
        }
        inputs++;
      }
      check(progress.max===c.fields.filter(f=>!f.optional).length,'optional fields counted');
      check(!button.disabled&&progress.value===progress.max,'progress incomplete');
      check(q('.result.ready strong')?.textContent===engine.result,'output differs from engine');
      check(q('.result p')?.textContent===engine.meaning,'meaning differs from engine');
      if(engine.safety)check(q('.result .warning')?.textContent===engine.safety,'safety text');
      check(Math.abs(boxes[0].getBoundingClientRect().top+scrollY-start)<1,'shift after input');
      check(q('.score-values').scrollWidth<=q('.score-values').clientWidth+1,'count clipped');
      q('.score-reset').click();
      check(q('.score-progress button').disabled&&!q('.result strong')&&!q('.score-form input:checked'),
        'reset did not clear score');
      check(![...document.querySelectorAll('.score-form input:not([type=radio])')].some(n=>n.value),
        'input survived reset');
      check(!q('.score-meter progress').value,'stale progress');
      clean=clean && before===stored();
      total++;
    }
    return {total,inputs,clean,lang};
  },samples);
  assert.equal(report.total,Object.keys(samples).length);
  assert.equal(report.clean,true);
  console.log('PASS',report.lang,report.total,'completed and reset forms,',report.inputs,'input actions');
};
