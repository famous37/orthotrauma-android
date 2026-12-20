// Run with Node against the production Kotlin/JS bundle. All cases are synthetic.
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
require(path.resolve(process.argv[2] || 'web/dist/clinical.js'));
const {articleResult} = globalThis.orthoClinical;
const counts = new Map();
const numbers = s => (s.replaceAll(',', '.').match(/\d+(?:\.\d+)?/g) || []).map(Number);
function check(id, values, expected, extra) {
  for (const lang of ['uk','en']) {
    const data = values.map(v => String(v).replace('.',lang === 'uk' ? ',' : '.'));
    const result = articleResult(id,lang,data,true);
    const where = [id,lang,...data].join(' ');
    if (expected === null) {
      assert.equal(result.valid,false,where);
      assert.equal(result.value,'',where);
    } else {
      assert.equal(result.valid,true,where);
      // The Ukrainian syringe warning names its 0.01 mL resolution.
      const numericLines = result.value.split('\n').filter(line =>
        !line.startsWith('Об’єм не можна') && !line.startsWith('Volume requires'));
      assert.deepEqual(numbers(numericLines.join('\n')),expected,where);
      if (extra) extra(result,where);
    }
    counts.set(id,(counts.get(id)||0)+1);
  }
}

// Independent fixed-point reference. Weight and rate use hundredths.
// Dose is in 1/10000 mg. Only exact volumes of at least 0.10 mL are shown.
for (const [id,age,low,high,rates,strengths] of [
  ['adult-iv',18,4000,12000,[100],[10,50]],
  ['adult-im',64,4000,12000,[400],[50,100]],
  ['child-iv',13,700,5000,[100,101,110,125,149,150],[10,50]],
  ['child-im',215,700,5000,[400],[50,100]],
  ['pain',45,4000,12000,[10,11,15,20,25,29,30],[10,50]]
]) {
  for (let w=low;w<=high;w+=10) for (const rate of rates) for (const strength of strengths) {
    const fixed = w*rate, dose = fixed/10000;
    const data = [age,w/100];
    if (rates.length>1) data.push(rate/100);
    data.push(strength);
    const display = fixed>=1000*strength && fixed%(100*strength)===0;
    const answer = [w/100,rate/100,dose];
    if (display) answer.push(dose,strength,(fixed/(100*strength))/100);
    check(id,data,answer,(r,where) => {
      assert.equal(r.value.includes('÷'),display,where);
      if (!display) assert.match(r.value.split('\n')[2],/^(Об’єм не можна|Volume requires)/,where);
    });
  }
}

for (let w=30;w<=120;w++) for (const actual of [30,45,50,60,85,120]) {
  const v = Math.min(40,w/2);
  check('hip-adult',[80,actual,w],v*2.5>2*Math.min(actual,w)?null:[0.25,v,2.5,v*2.5]);
}
for (let w=15;w<=100;w++) {
  const v = [12,14,16,19,22,25,30][[20,25,30,40,50,60].filter(b=>w>=b).length];
  check('hip-child',[12,w],[0.2,v,2,2*v]);
}
for (let tenth=25;tenth<=2000;tenth++) {
  const expected = tenth<=700?[15*tenth/100,2,3,tenth/40,1.5*tenth]:[100,2,3,250,15,20];
  check('last',[tenth/10],expected,(r,where)=>assert.equal(numbers(r.detail)[0],12*tenth/10,where));
}
for (let v=10;v<=1000;v++) check('polytrauma',[v],[v/8,125]);
for (let systolic=30;systolic<=300;systolic+=3) for (let diastolic=10;diastolic<=200;diastolic+=5) {
  const map = diastolic+(systolic-diastolic)/3;
  check('spine',[systolic,diastolic],systolic>diastolic?[Math.round(map*10)/10]:null);
}
for (const w of [30,50,70,100,120,250]) for (const minutes of [5,30,60,120]) {
  for (const hourly of [0,0.5*w,w,2*w,3*w,300,450]) {
    const collected = Math.round(hourly*minutes/60*100)/100;
    const rate = collected*60/minutes;
    check('crush',[w,collected,minutes],[Math.round(rate*100)/100,Math.round(rate/w*100)/100],(r,where)=>{
      const max = Math.min(w*3,300);
      assert.deepEqual(numbers(r.detail).slice(0,2),[w,max],where);
      assert.ok(0<=r.band.observed && r.band.observed<=1,where);
      assert.ok(Math.abs(r.band.observed/r.band.low-rate/w)<1e-8,where);
    });
  }
}
for (const [strength,ml] of [[10,250],[20,125],[50,50]]) check('glucose',[strength],[strength,ml,strength,100,ml,25]);
for (const s of ['','5','20.0','25','40','020']) check('glucose',[s],null);
assert.equal(counts.size,12);
console.log('PASS',Array.from(counts.values()).reduce((n,v)=>n+v,0),'bilingual results and rejections',Object.fromEntries(counts));
