'use strict';
// node qa/scores11.cjs web/dist/clinical.js [--jvm]
// Run without an Android build. Compare the actual offline bundle with the source used by Compose.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const jvm = process.argv.includes('--jvm');
const bundle = process.argv.slice(2).find(a => a !== '--jvm') || 'web/dist/clinical.js';
require(path.resolve(bundle));
const api = globalThis.orthoClinical;
const tools = api.catalog.flatMap(g => g.items);
const cases = {
 shock: [[122,105], 'SI = 1.1619'],
 abi: [[105,106,119,115], 'ABI = 0.89'],
 api: [[98,109], 'API = 0.8991'],
 delta: [[63,42], 'ΔP = 21 '],
 rts: [[8,65,30], 'T-RTS = 7 / 12', '4.2112'],
 gcs: [[2,3,5], '10 / 15', 'E2 V3 M5'],
 iss: [[5,3,4,4,2,1], 'ISS = 57 / 75'],
 niss: [[5,5,3], 'NISS = 59 / 75'],
 triss: [[55,'penetrating',19,13,88,28,'measured'], '89.59%', '7.1082'],
 mess: [[2,1,6,1,30], 'MESS = 5'],
 rust: [['humerus',3,3,2,3], '11 / 12'],
 mrust: [['tibia-r',4,2,3,4], '13 / 16'],
 nuss: [['eligible',3,3,3,3,1,2,1,2,5,1,2,1,1,1,2,1,1,1], '100 / 100', 'IV'],
 traction: [[1,46.5,5], '4.65 '],
 tlics: [['y','rotation','suspect','root'], 'TLICS = 7'],
 slic: [['y','compression','suspect','incomplete','y'], 'SLIC = 6'],
 flap: [['tt',141,'y'], '151 ', '15.1 '],
 infant: [[2,0,3.2322,50], 'WAZ = +0.00','WLZ = -0.40'],
 bmi_child: [[2,8,4,25,125], '16 kg/m²', '50.49'],
 bmi: [[20,100,200], '25 kg/m²'],
 'fri-criteria': [['n','n','pair','n','n','n','n','n','n','n','n','n'], {category:'confirmed'}],
 pji: [['y','n','n','pre','y','n','y','n','y','n','u','u','u'], {category:'confirmed'}],
 ebjis: [['y','n','n','n','d','n','n','n','d','n','d','d','d','y'], {category:'unlikely'}],
 lrinec: [[150,25,11,135,141,10], '6 / 13'],
 renal: [[65,1,1.3,65], '46 mL/min/1.73 m² · G3a','CrCl: 44.27 mL/min'],
 spadi: [['l',4,11,7,29], '34.46 / 100'],
 meps: [['r',30,49,10,2], '55 / 100'],
 mhhs: [['l',40,8,7,8,2,4,5,1], '83 / 100'],
 lysholm: [['l',5,5,10,20,15,6,6,4], '71 / 100'],
 DASH: [[...Array(27).fill(4),'skip','skip','skip'], '75 / 100'],
 QuickDASH: [[...Array(10).fill(3),'skip'], '50 / 100'],
 lefs: [Array.from({length:20},(_,i)=>i%5), '40 / 80'],
 refracture: [['y','recent','n','n','n','n','n','n'], {category:'recent'}],
 caprini: [[1,2,3,4], 'Caprini = 34'],
 follow: [['2099-12-31',60], '2100-03-01']
};
const ids = Object.keys(cases).sort();
assert.equal(ids.length,35);
assert.deepEqual(tools.map(c=>c.id).sort(),ids);
const library = JSON.parse(fs.readFileSync(path.join(root,'app/src/main/assets/library.json'),'utf8'));
assert.deepEqual(Object.keys(library.tools).sort(),ids);

const replay=[];
let valid=0,invalid=0;
function run(id,fields,lang,ok=true) {
 const v=fields.map(String), out=api.calculate(id,v,lang);
 const key=[lang,id,...v].join('\t');
 assert.equal(out.complete,ok,key);
 if(ok){
  assert(out.result?.trim() && out.meaning?.trim(),key);
  assert.doesNotMatch(out.result+' '+out.meaning,/NaN|undefined|Infinity/);
  valid++;
 }else {
  assert(!out.result&&!out.meaning,key);
  invalid++;
 }
 if(jvm)replay.push({key,expected:ok?[out.result,out.meaning,out.category??'',String(out.blocked)]:null});
 return out;
}
const sourceUrls=new Set();
for(const tool of tools){
 const {id,fields,sources}=tool;
 assert(sources.length>0,id);
 for(const s of sources){
  const url=new URL(s.url);
  assert(s.label.trim() && url.protocol==='https:' && url.hostname && !url.username && !url.password,id);
  sourceUrls.add(s.url);
 }
 for(const lang of ['uk','en']){
  const [inputs,...expected]=cases[id];
  assert.equal(inputs.length,fields.length,id);
  for(const k of ['note','purpose','example','subtitle'])assert(tool[k][lang].trim(),id);
  const result=run(id,inputs,lang);
  for(const x of expected){
   if(typeof x==='string')assert(result.result.replaceAll(',','.').includes(x),id+' '+result.result);
   else assert.equal(result.category,x.category,id);
  }
  fields.forEach((field,i)=>{
   assert(field.label[lang].trim(),id);
   assert(field.choices.every(c=>c.name[lang].trim()),id);
   assert.equal(new Set(field.choices.map(c=>c.value)).size,field.choices.length);
   const bad=field.date?['2100-02-29','0000-01-01','2026-13-01','2026-02-29']:
     field.choices.length?['?']:['-1','1e2','Infinity','NaN','0x10',field.max+1,field.min-1,'1.2.3'];
   if(field.whole && !field.choices.length)bad.push(field.min+0.5);
   for(const wrong of bad)run(id,inputs.map((v,j)=>j===i?wrong:v),lang,false);
   run(id,inputs.map((v,j)=>j===i?'':v),lang,field.optional);
  });
 }
}

// Evaluate actual cut points independently of the other platform's string formatter.
for(const lang of ['en','uk']){
 const score=(id,...v)=>run(id,v,lang).result.replaceAll(',','.');
 const bmi=(id,fields,value,category)=>{
  const out=run(id,fields,lang);
  const rendered=out.result.replaceAll(',','.').split('\n');
  assert(value.endsWith('kg/m²')?rendered[0]===value:rendered[1].startsWith(value),out.result);
  assert(out.meaning.replaceAll(',','.').startsWith(category),out.meaning);
 };
 const adult=['<18.5','18.5–<25','25–<30','30–<35','35–<40','≥40'];
 let group=0;
 for(const [mass,cut] of [[43.3,18.5],[57,25],[68.4,30],[79.8,35],[91.2,40]]){
  const height=cut===18.5?153:151;
  assert(mass/(height/100)**2<cut);
  bmi('bmi',[33,mass,height],'<'+cut+' kg/m²',adult[group]);
  group++;
  bmi('bmi',[33,4*cut,200],cut+' kg/m²',adult[group]);
 }
 assert.match(score('bmi',49,'76,5',170),/^26.47 /);
 const severe=lang==='uk'?'Тяжке ожиріння':'Severe obesity';
 bmi('bmi_child',[2,19,11,79.8,151],'<35 kg/m²','≥P95');
 bmi('bmi_child',[2,19,11,140,200],'35 kg/m²',severe);
 bmi('bmi_child',[1,2,8,15.3,83],'≥ P95 · <120% P95','≥P95');
 bmi('bmi_child',[1,2,8,15.31,83],'≥ P95 · 120.',severe);
 // Boys, first CDC monthly band. Values just below each actual category threshold.
 const percentile=lang==='uk'?'Перцентиль ':'Percentile ';
 for(const [p,b,lower,higher] of [[5,14.71929257,'<P5','P5–<P85'],
  [85,18.11954923,'P5–<P85','P85–<P95'],[95,19.27889813,'P85–<P95','≥P95']]){
  bmi('bmi_child',[1,2,0,b-0.0001,100],percentile+'<'+p,lower);
  bmi('bmi_child',[1,2,0,b+0.0001,100],p===95?'≥ P95':percentile+'≈ '+p,higher);
 }
 for(const [age,sex,weight,creatinine] of [[18,1,45,0.55],[36,1,55,0.7],[50,1,60,1.5],
  [32,0,68,0.65],[60,0,80,0.9],[85,0,59,2.7],[99,1,48,5.2]]){
  // Sex-specific branches from NIDDK table 1, serum creatinine expressed in mg/dL.
  const base=sex?0.7:0.9, exponent=creatinine<=base?(sex?-0.241:-0.302):-1.2;
  const gfr=142*(sex?1.012:1)*0.9938**age*(creatinine/base)**exponent;
  const crcl=(140-age)*weight*(sex?0.85:1)/(72*creatinine);
  const text=score('renal',age,sex,creatinine,weight);
  assert.equal(Number(text.split(' ')[0]),Math.round(gfr));
  assert(Math.abs(Number(text.match(/CrCl: ([\d.]+)/)[1])-crcl)<=0.00500001);
 }
 for(const turn of [0,1]){
  for(const age of [18,29,30,50,51,120])for(const hours of [5.99,6,6.01]){
   const expected=3+turn*(hours>6?2:1)+(age<30?0:age<=50?1:2);
   assert.equal(score('mess',2,turn,hours,1,age),'MESS = '+expected);
  }
 }
 for(const [id,length,min] of [['QuickDASH',11,10],['DASH',30,27]]){
  for(let n=min-1;n<=length;n++){
   const values=Array.from({length},(_,i)=>i<n?(i%5)+1:'skip');
   const value=run(id,values,lang,n>=min);
   if(n>=min){
    const expected=25*values.slice(0,n).reduce((sum,x)=>sum+x-1,0)/n;
    assert(Math.abs(parseFloat(value.result.replace(',','.'))-expected)<=0.00500001);
   }
  }
 }
 for(const [birthday,days,after] of [['2000-02-28',1,'2000-02-29'],['2024-02-28',2,'2024-03-01'],
  ['2024-12-31',1,'2025-01-01'],['2027-03-28',30,'2027-04-27'],['9999-12-31',0,'9999-12-31']]){
  assert.equal(score('follow',birthday,days),after);
 }
 run('follow',['9999-12-31',1],lang,false);
 run('nuss',cases.nuss[0].map((x,i)=>i===0?'outside':x),lang,false);
 run('triss',[60,'blunt',7,13,88,28,'measured'],lang,false);
 assert(run('traction',[1,'4,2','0.41'],lang).blocked);
 assert(!run('traction',[1,'4.2','0,42'],lang).blocked);
}
console.log('PASS',ids.length,'tools,',tools.reduce((n,c)=>n+c.fields.length,0),'fields,',sourceUrls.size,
 'distinct HTTPS addresses (syntax only),',valid,'accepted and',invalid,'rejected bilingual inputs');

if(jvm){
 const dir=path.join(root,'app/src/main/java/com/drshlemko/orthotrauma');
 const input=fs.readFileSync(path.join(dir,'ClinicalCalculators.kt'),'utf8');
 function extract(a,b){
  const start=input.indexOf(a), end=input.indexOf(b,start);
  assert(start>=0 && start<end,a);
  return input.slice(start,end);
 }
 // Same non-Compose catalogue segments as web/prepare.py. Use the original
 // JVM date, locale and formatter. The harness has no formula implementation.
 const source='package com.drshlemko.orthotrauma\nimport java.util.Locale\n'+
  extract('private data class L(', 'private fun groupIcon(')+
  extract('private val aisLabels=', '@Composable private fun CalculatorIntro(')+
  fs.readFileSync(path.join(__dirname,'Scores11.kt'),'utf8');
 const dependencies=['ClinicalMath','Triss','NonunionScore','Assessment','FlapGeometry','JointScores',
  'SpineTrauma','RepeatFracture','InfectionForm','FractureInfection','PeriprostheticInfection','Ebjis',
  'InfantGrowth','PediatricBmi','WhoInfantAge','WhoInfantLength'].map(file=>path.join(dir,file+'.kt'));
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'orthotrauma-scores11-'));
 try{
  const driver=path.join(tmp,'Scores11.kt');
  fs.writeFileSync(driver,source);
  const local=process.env.KOTLIN_COMPILER_DIR;
  const output=path.join(tmp,'scores.jar'),args=[driver,...dependencies,'-d',output];
  let cp=output;
  if(local){
   const stdlib=path.join(local,'kotlin-stdlib.jar');
   execFileSync('java',['-cp',path.join(local,'*'),'org.jetbrains.kotlin.cli.jvm.K2JVMCompiler',
     '-no-stdlib','-no-reflect','-classpath',stdlib,...args],{stdio:'inherit'});
   cp+=path.delimiter+stdlib;
  } else {
   execFileSync('kotlinc',['-include-runtime',...args],{stdio:'inherit'});
  }
  const out=execFileSync('java',['-Dfile.encoding=UTF-8','-cp',cp,'com.drshlemko.orthotrauma.Scores11Kt'],
   {encoding:'utf8',maxBuffer:32*1024*1024,input:replay.map(c=>c.key+'\n').join('')}).trimEnd().split(/\r?\n/);
  assert.equal(out.length,replay.length);
  replay.forEach(({key,expected},i)=>{
   if(!expected)assert.equal(out[i],'-',key);
   else assert.deepEqual(out[i].split('\t').map(s=>Buffer.from(s,'base64').toString('utf8')),expected,key);
  });
  console.log('PASS matching JVM and Kotlin/JS decisions, results and interpretations for',replay.length,'inputs');
 }finally{
  fs.rmSync(tmp,{recursive:true,force:true});
 }
}
