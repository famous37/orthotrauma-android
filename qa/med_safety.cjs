'use strict';
// Independent, exact reference in integer hundredths of a millilitre.
const assert=require('node:assert/strict');
require('../app/src/main/assets/meds/math.js');
const local=(fields={})=>RxMath.compute('local',{setting:'plain',kg:80,priorUnit:'mg',used:0,pct:'1',...fields});
for(const setting of ['mixed','other','unknown']){
 assert.deepEqual(RxMath.compute('local',{setting}),{outside:setting,excess:true});
}
for(const [priorUnit,used] of [['mg','136,35'],['ml05','27.27'],['ml1','13.635']]){
 // An already exhausted ceiling must not require a proposed strength or volume.
 assert.deepEqual(local({priorUnit,kg:'30.3',used,pct:'',plan:'?'}),{excess:true});
}
for(const field of ['setting','kg','priorUnit','used','pct'])assert.equal(local({[field]:''}),null);
for(const fields of [{kg:29.999},{kg:200.001},{kg:30.0001},{used:'-1'},{used:'1.1234'},{priorUnit:'ml2'},
 {pct:'2'},{plan:'1e2'},{plan:'10mg'},{plan:0},{plan:'0.0001'},{setting:'constructor'}]){
 assert.equal(local(fields),null,JSON.stringify(fields));
}
assert.deepEqual(local({used:'299.999'}),{limit:300,remaining:.001,volume:.0001,given:299.999});
assert.deepEqual(local({kg:'30.001',used:'135'}),{limit:135.0045,remaining:.0045,volume:.00045,given:135});
for(const [priorUnit,used] of [['mg',100],['ml05',20],['ml1',10]]){
 assert.deepEqual(local({priorUnit,used,pct:'0.5',plan:'10,5'}),{given:100,increment:52.5,total:152.5,limit:300,remaining:147.5});
 assert.equal(local({priorUnit,used,plan:'19.999'}).remaining,.01);
 for(const plan of [20,20.001])assert.deepEqual(local({priorUnit,used,plan}),{
  given:100,increment:plan===20?200:200.01,total:plan===20?300:300.01,limit:300,excess:true,proposed:true});
}
const dilute=fields=>RxMath.compute('dilute',{solution:'ready',stockUnit:'mg',stock:10,targetUnit:'mg',target:2,final:50,step:'0.1',...fields});
assert.deepEqual(RxMath.compute('dilute',{solution:'other'}),{excess:true,outside:true});
for(const field of ['solution','stockUnit','stock','targetUnit','target','final','step'])assert.equal(dilute({[field]:''}),null);
for(const [stockUnit,stock] of [['mg',10],['mcg',10000],['pct',1]]){
 for(const [targetUnit,target] of [['mg',2],['mcg',2000],['pct','0,2']]){
  assert.deepEqual(dilute({stockUnit,stock,targetUnit,target}),{draw:10,diluent:40,final:50,stockMg:10,targetMg:2,mass:100});
 }
}
for(const bad of [{targetUnit:'pct',target:1},{targetUnit:'mcg',target:11000},{stockUnit:'mcg',stock:20},
 {stockUnit:'IU'},{target:'1e-3'},{stock:'0.0000001'},{target:0},{step:'0.001'},{final:'0.111'},{targetUnit:'mcg',target:'0.0011'}]){
 assert.equal(dilute(bad),null,JSON.stringify(bad));
}
assert.deepEqual(dilute({target:.25,final:10}),{unmeasurable:true,excess:true});
assert.equal(dilute({target:.25,final:10,step:'0.05'}).draw,.25);
assert.deepEqual(dilute({stock:1000,target:999,final:10000,step:'5'}),{draw:9990,diluent:10,final:10000,stockMg:1000,targetMg:999,mass:9990000});
assert.deepEqual(dilute({stock:.000002,target:.000001,final:.02,step:'0.01'}),{draw:.01,diluent:.01,final:.02,stockMg:.000002,targetMg:.000001,mass:.00000002});
let allowed=0,blocked=0;
for(let stock=2;stock<=50;stock++)for(let target=1;target<stock;target++){
 for(const volume of [1,10,25,49,50,100,500,1000,1999,2000,5000,10000]){
  for(const grad of [1,2,5,10,20,50,100,200,500]){
   const result=dilute({stock,target,final:volume/100,step:String(grad/100)});
   const num=BigInt(target*volume),den=BigInt(stock);
   if(num%den===0n&&Number(num/den)%grad===0&&(volume-Number(num/den))%grad===0){
    allowed++;
    assert.equal(result.draw,Number(num/den)/100);
    assert.equal(result.diluent,(volume-Number(num/den))/100);
    assert.equal(result.mass,target*volume/100);
   }else{
    blocked++;
    assert.deepEqual(result,{unmeasurable:true,excess:true});
   }
  }
 }
}
console.log('PASS prior and prospective exposure, nine concentration pairs, syringe checks',{allowed,blocked});
