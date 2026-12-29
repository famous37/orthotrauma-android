'use strict';
// Verify the actual cross-platform engine with synthetic inputs.
const assert=require('node:assert/strict');
require(require('node:path').resolve(process.argv[2]||'web/dist/clinical.js'));
const api=globalThis.orthoClinical;
let checks=0;
for(const lang of ['uk','en']){
 const run=(id,...args)=>api.calculate(id,args.map(String),lang);
 const verify=(id,v,status)=>{
  const r=run(id,...v);
  assert.equal(r.category,status,[id,...v].join(' '));
  if(['scope','conflict'].includes(status)||id==='spadi'&&status==='sum'||id!=='refracture'&&status==='incomplete'){
   assert.ok(!r.complete&&!r.result&&r.reason);
  }else assert.ok(r.complete&&r.result&&r.meaning&&r.safety);
  checks++;
  return r;
 };
 for(const count of [4,5])for(const count2 of [7,8]){
  for(let p=0;p<=10*count;p++)for(let d=0;d<=10*count2;d++){
   const r=verify('spadi',['l',count,p,count2,d],'scored');
   const score=Number(r.result.split(' = ')[1].split(' / ')[0].replace(',','.'));
   const expected=5*(p/count+d/count2);
   assert.ok(Math.abs(score-expected)<=0.005000001);
  }
 }
 verify('spadi',['r',4,41,8,0],'sum');
 verify('spadi',['l',5,0,7,71],'sum');
 for(let n=0;n<=210;n++){
  const r=verify('meps',['r',30,n,10,4],'scored');
  assert.ok(r.result.includes('= '+(n<50?65:n<=100?75:80)+' /'));
 }
 for(const [id,v] of [['lysholm',['l',5,5,15,25,25,10,10,5]],['mhhs',['l',44,11,11,11,4,4,5,1]]]){
  const r=verify(id,v,'scored');assert.ok(r.result.endsWith('100 / 100'));
  assert.equal(api.jointChange(id,v.map(String),['r',...v.slice(1)].map(String),lang),null);
 }
 verify('slic',['y','rotation','disrupted','intact','y'],'conflict');
 verify('slic',['y','rotation','disrupted','intact','na'],'high');
 verify('tlics',['y','burst','u','intact'],'incomplete');
 verify('tlics',['y','burst','suspect','intact'],'equivocal');
 for(const [history,status] of [
  ['y recent recent n u n n u','refer'],['y old old y n n n n','refer'],
  ['y old recent n n n n n','conflict'],['y recent n n n n n n','recent'],
  ['y old n n u y n u','urgent'],['y old n n n n n n','prevention'],
  ['y old n n u u u u','incomplete'],['n recent recent y y y y y','scope']
 ])verify('refracture',history.split(' '),status);
}
console.log('PASS',checks,'bilingual joint, spine and secondary prevention checks');
