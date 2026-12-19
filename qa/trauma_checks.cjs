// Independent output checks on the delivered JS bundle, including inputs near rounding boundaries.
const {strict:assert} = require('node:assert');
require(require('node:path').resolve(process.argv[2]));
let cases=0;
function read(id,inputs,lang){
  const out=globalThis.orthoClinical.calculate(id,inputs.map(String),lang);
  assert.equal(out.complete,true,id+' '+inputs);
  cases++;
  return {value:out.result.replaceAll(',','.'),text:out.meaning.replaceAll(',','.')};
}
for(const lang of ['uk','en']){
  for(let arm=1;arm<=400;arm++){
    for(const value of new Set([1,Math.floor(arm*.9)-1,Math.floor(arm*.9),Math.floor(arm*.9)+1,arm,400])){
      if(value<1)continue;
      const api=read('api',[value,arm],lang);
      assert.equal(api.text.startsWith('API <0.90'),value*10<arm*9);
      assert.ok(Math.abs(Number(api.value.split('= ')[1])-value/arm)<0.000050001);
      const abi=read('abi',[1,value,arm,1],lang);
      assert.ok(Math.abs(Number(abi.value.split('= ')[1])-value/arm)<0.0050001);
    }
    for(const rate of [1,arm-1,arm,arm+1,350]){
      if(rate<1||rate>350)continue;
      const si=read('shock',[rate,arm],lang);
      assert.ok(Math.abs(Number(si.value.split('= ')[1])-rate/arm)<0.000050001);
    }
  }
  for(let dbp=1;dbp<=300;dbp++){
    for(const pressure of [0,dbp-31,dbp-30,dbp-29,40,41,300]){
      if(pressure<0)continue;
      const result=read('delta',[dbp,pressure],lang);
      assert.equal(Number(result.value.split(' ')[2]),dbp-pressure);
      assert.equal(result.text.includes('>40'),pressure>40);
    }
  }
  // Cartesian product of every coded band, both sides of every cut point and range limits.
  const gc=[ [3],[4,5],[6,7,8],[9,10,11,12],[13,14,15] ];
  const bp=[ [0],[1,49],[50,75],[76,89],[90,400] ];
  const rr=[ [0],[1,5],[6,9],[30,150],[10,29] ];
  for(const [i,gs] of gc.entries())for(const [j,ps] of bp.entries())for(const [k,rs] of rr.entries()){
    for(const g of gs)for(const p of ps)for(const r of rs){
      const result=read('rts',[g,p,r],lang).value;
      assert.ok(result.includes('T-RTS = '+(i+j+k)+' / 12'));
      assert.ok(result.endsWith((.9368*i+.7326*j+.2908*k).toFixed(4)));
    }
  }
}
console.log('PASS',cases,'synthetic bilingual trauma calculations');
