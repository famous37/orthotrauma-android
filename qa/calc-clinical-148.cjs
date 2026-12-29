'use strict';
// Exercise the same production definitions as the Compose screens.
const assert=require('node:assert/strict');
require(require('node:path').resolve(process.argv[2]||'web/dist/clinical.js'));
const api=globalThis.orthoClinical;
const samples={
 flap:[['tt',120,'y'],'130 '],
 tlics:[['y','burst','suspect','intact'],'TLICS = 4'],slic:[['y','rotation','disrupted','intact','na'],'SLIC = 6'],
 refracture:[['y','recent','recent','n','u','n','n','u'],'NOGG'], meps:[['l',30,100,10,4],'75 / 100'],
 lysholm:[['l',5,5,10,20,15,6,6,4],'71 / 100'],mhhs:[['r',44,11,11,11,4,4,5,1],'100 / 100'],
 spadi:[['r',5,40,8,16],'50 / 100'],
 'fri-criteria':[['y',...Array(11).fill('u')],'FRI'],
 pji:[['y','n','n','pre','y','y','y','n','n','n','u','u','u'],'PJI'],
 ebjis:[['y','n','n','n','d','n','n','n','d','n','d','d','d','y'],'EBJIS'],
 mrust:[['tibia-r',4,3,2,1],'10 / 16'],triss:[[54,'blunt',25,12,85,8,'measured'],'87.89%'],
 nuss:[['eligible',0,0,1,1,1,2,1,1,1,0,0,0,0,0,0,0,0,0],'30 / 100'],
 shock:[[108,90],'1.20'],abi:[[115,105,120,125],'0.92'],api:[[85,110],'0.7727'],delta:[[65,40],'25'],
 rts:[[15,120,18],'7.8408'],gcs:[[3,4,6],'13 / 15'],iss:[[3,0,4,0,2,0],'29 / 75'],
 niss:[[4,3,3],'34 / 75'],mess:[[2,2,7,1,35],'MESS = 8'],lrinec:[[180,18,12,132,100,8],'8 / 13'],
 renal:[[60,0,1,72],'CrCl: 80'],rust:[['tibia',3,2,2,1],'8 / 12'],traction:[[0,70,5],'7'],
 bmi:[[35,80,180],'24.69'],bmi_child:[[1,10,6,35,140],'65.84'],infant:[[1,180,7.8,67],'WAZ = -0.12'],
 DASH:[Array(30).fill(2),'25 / 100'],QuickDASH:[[...Array(10).fill(2),'skip'],'25 / 100'],
 lefs:[Array(20).fill(3),'60 / 80'],caprini:[[2,1,1,0],'Caprini = 7'],follow:[['2024-02-28',2],'2024-03-01']
};
const tools=api.catalog.flatMap(g=>g.items);
assert.deepEqual(tools.map(c=>c.id).sort(),Object.keys(samples).sort());
for(const lang of ['uk','en']){
 const run=(id,...v)=>api.calculate(id,v.map(String),lang);
 const checked=(id,...v)=>{
  const r=run(id,...v);
  assert.ok(r.complete&&r.result&&!/NaN|Infinity|undefined/.test(r.result),lang+' '+id+' '+v);
  return r;
 };
 for(const {id,fields,sources} of tools){
  const [inputs,expected]=samples[id];
  assert.ok(sources.some(s=>s.url.startsWith('https://')),id);
  const out=checked(id,...inputs);
  assert.ok(out.result.replace(/,/g,'.').includes(expected),id+' '+out.result);
  fields.forEach((f,i)=>{
   assert.ok(f.label[lang].trim(),id);
   const set=value=>run(id,...inputs.map((x,j)=>j===i?value:x));
   assert.equal(set('').complete,!!f.optional,id+' '+i);
   for(const bad of ['NaN','1e3','Infinity','-1','?']){
    const r=set(bad);
    assert.ok(!r.complete&&!r.result&&!r.valid[i],id+' '+i+' '+bad);
   }
   if(!f.date&&!f.choices.length){
    assert.equal(set(f.max+1).complete,false,id+' '+i);
    if(f.whole)assert.equal(set(f.min+.5).complete,false,id+' '+i);
   }
  });
 }
 const score=(id,...values)=>checked(id,...values).result;
 for(const id of ['iss','niss']){
  const count=id==='iss'?6:3;
  for(let i=0;i<count;i++){
   const v=Array(count).fill(1);v[i]=6;
   assert.match(score(id,...v),/75 \/ 75/);
  }
 }
 for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)for(let c=0;c<=6;c++){
  const expected=Math.max(a,b,c)===6?75:a*a+b*b+c*c;
  assert.equal(score('niss',a,b,c),'NISS = '+expected+' / 75');
 }
 for(let e=0;e<=4;e++)for(let v=0;v<=5;v++)for(let m=0;m<=6;m++){
  const result=score('gcs',e,v,m);
  if(!e||!v||!m){assert.ok(result.includes('NT'));assert.ok(!result.includes('/ 15'))}
  else assert.ok(result.startsWith((e+v+m)+' / 15'));
 }
 for(const [age,points] of [[29,0],[30,1],[50,1],[51,2]])for(const hours of [5.99,6,6.01])
  assert.equal(score('mess',2,2,hours,1,age),'MESS = '+(3+points+(hours>6?4:2)));
 for(const bone of ['tibia','femur','humerus']){
  for(const x of [1,2,3])assert.ok(score('rust',bone,x,x,x,x).startsWith(x*4+' / 12'));
  assert.equal(run('rust',bone,'',3,3,3).complete,false);
 }
 for(const [id,n,allow] of [['DASH',30,3],['QuickDASH',11,1]]){
  for(let skip=0;skip<=allow+1;skip++){
   const r=run(id,...Array(skip).fill('skip'),...Array(n-skip).fill(5));
   if(skip>allow)assert.equal(r.complete,false);
   else assert.equal(r.result,'100 / 100');
  }
 }
 assert.equal(score('lefs',...Array(20).fill(0)),'0 / 80');
 assert.equal(score('lefs',...Array(20).fill(4)),'80 / 80');
 assert.ok(score('renal',60,1,1,'').startsWith('64 '));
 assert.doesNotMatch(score('renal',60,1,1,''),/CrCl/);
 assert.match(score('infant',1,0,3.3464,50),/WAZ = \+0[,.]00/);
 assert.equal(run('bmi_child',1,20,0,50,150).complete,false);
 assert.equal(run('bmi',19,60,170).complete,false);
 assert.equal(score('follow','2024-02-28',1),'2024-02-29');
 assert.equal(run('follow','2023-02-29',1).complete,false);
 assert.equal(run('follow','2024-02-30',1).complete,false);
}
// Build 148. High-risk hypotension despite a low shock index and strict ISO years.
for(const lang of ['uk','en']){
 const run=(id,...v)=>api.calculate(id,v.map(String),lang);
 const low=run('shock',65,89);
 assert.ok(low.meaning.includes('<90')&&low.safety.includes('<110'));
 assert.ok(!run('shock',65,90).meaning.includes('<90'));
 assert.match(run('abi',110,120,120,115).safety,/пальцевий|toe pressure/);
 assert.ok(run('bmi',35,72.25,170).meaning.includes('25–<30'));
 for(const date of ['0000-01-01','9999-12-31','2024-2-28'])assert.equal(run('follow',date,1).complete,false);
}
console.log('PASS 35 bilingual tools, invalid inputs, GCS, AIS, MESS, PROMs, growth, perfusion, renal and calendar boundaries');
