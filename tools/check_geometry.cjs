'use strict';

// Offline analytic controls for both measurement viewers. These are geometric
// fixtures, not clinical reference ranges or validation of landmark selection.
const assert = require('node:assert/strict');
require('../app/src/main/assets/radiology/geometry.js');
const {compute, scale, tad} = globalThis.OrthoGeometry;
const p = (x,y) => ({x,y});
const O = p(0,0), X = p(10,0), Y = p(0,10);
const points = (...list) => list.map(([x,y]) => p(x,y));
const almost = (actual,expected,label) => assert.ok(
  Number.isFinite(actual) && Math.abs(actual-expected) < 1e-8,
  label+' received '+actual+' instead of '+expected
);
const fail = (result,error) => assert.deepEqual(result,{error});
const right = p(10,10), left = p(-10,10);
const controls = [
  ['distance', [O,p(3,4)], 2.5, .5],
  ['angle', [X,O,Y], 90],
  ['angle', [X,O,p(-10,0)], 180],
  ['angle', [X,O,p(20,0)], 0],
  ['cobb', [O,X,Y,p(10,20)], 45],
  ['cobb', [O,X,p(10,20),Y], 135, null, true],
  ['cobb', [O,X,right,Y], 0],
  ['baumann', [O,X,Y,p(10,10+10*Math.tan(75*Math.PI/180))], 75],
  ['baumann', [X,O,Y,p(10,10+10*Math.tan(75*Math.PI/180))], 75],
  ['bohler', [O,p(5,-5/Math.sqrt(3)),X,Y], 60],
  ['bohler', [O,p(5,5/Math.sqrt(3)),X,Y], -60],
  ['bohler', [O,p(5,0),X,Y], 0],
  ['gissane', [O,p(5,5/Math.sqrt(3)),X], 120],
  ['neck', [O,p(10,-10),O,Y], 135],
  ['neck', [O,p(10,-10),Y,O], 45],
  ['inclination', [O,Y,right,p(0,5)], 26.56505117707799],
  ['inclination', [O,Y,p(10,5),Y], -26.56505117707799],
  ['inclination', [O,Y,right,Y], 0],
  ['ulnar', [O,Y,p(1,7),p(9,10)], 1.5, .5],
  ['ulnar', [O,Y,p(1,10),p(9,7)], -1.5, .5],
  ['ulnar', [O,Y,right,Y], 0, .5],
  ['hka', [O,right,p(0,20)], 90],
  ['hka', [O,Y,p(0,20)], 180],
  ['mhka', [O,Y,p(0,20),right], 180],
  ['mhka', [O,p(1,10),p(0,20),right], 191.4211862749993],
  ['mhka', [O,p(1,10),p(0,20),left], 168.5788137250007],
  ['mad', [O,p(-3,10),p(0,20)], 1.5, .5],
  ['mad', [O,p(3,10),p(0,20)], 1.5, .5],
  ['mad', [O,Y,p(0,20)], 0, .5],
  ['tad', [p(10,5),p(22,10)], 6.5, .5]
];

let checks = 0;
for (const [id,base,expected,ratio=null,supplement=false] of controls) {
  for (const z of [.25,1,7.3]) {
    for (const theta of [0,Math.PI/2,.73,Math.PI,3*Math.PI/2]) {
      for (const reflect of [-1,1]) {
        const transform = ({x,y}) => p(
          500+z*(reflect*x*Math.cos(theta)-y*Math.sin(theta)),
          500+z*(reflect*x*Math.sin(theta)+y*Math.cos(theta))
        );
        const dots = Object.freeze(base.map(transform).map(Object.freeze));
        const mmPerPixel = ratio && scale([O,X].map(transform),10*ratio);
        const result = compute(id,dots,mmPerPixel,supplement);
        assert.equal(result.id,id);
        assert.equal(result.unit,ratio ? 'mm' : '°');
        almost(result.value,expected,id);
        assert.ok(result.lines.length);
        for (const segment of [...result.lines,...result.guides]) {
          assert.equal(segment.length,2);
          for (const point of segment) assert.ok(Number.isFinite(point.x) && Number.isFinite(point.y));
        }
        checks++;
      }
    }
  }
  for (let n=0; n<base.length; n++) fail(compute(id,base.slice(0,n),ratio),'missing');
  fail(compute(id,[...base,Y],ratio),'invalid');
  fail(compute(id,[O,O,...base.slice(2)],ratio),'degenerate');
  for (const bad of [p(1,NaN),p(Infinity,0),p('5',0),null]) {
    fail(compute(id,[bad,...base.slice(1)],ratio),'invalid');
  }
  if (ratio) {
    for (const bad of [null,0,-2,'2',Infinity,NaN,true]) fail(compute(id,base,bad),'scale');
  }
}

// Degeneracy must not become a plausible zero, neutral angle or default scale.
for (const id of ['angle','bohler','gissane','hka','mhka','mad']) {
  fail(compute(id,['bohler','mhka'].includes(id) ? [O,X,X,Y] : [O,X,X],1),'degenerate');
}
for (const id of ['neck','cobb','baumann','inclination','ulnar']) {
  fail(compute(id,[O,X,Y,Y],1),'degenerate');
}
for (const id of ['bohler','mhka']) {
  fail(compute(id,[O,Y,X,p(5,0)]),'degenerate');
  fail(compute(id,[O,Y,X,Y]),'degenerate');
  fail(compute(id,[O,X,O,Y]),'degenerate');
  fail(compute(id,[O,p(15,0),X,Y]),'degenerate');
}
for (const id of ['toString','__proto__','other','',null]) fail(compute(id,[O,X]),'invalid');
fail(compute('angle',null),'invalid');
fail(compute('distance',new Array(2),.5),'invalid');
fail(compute('distance',[O,X],Number.MAX_VALUE),'invalid');
fail(compute('distance',[O,p(.25,0)],Number.MIN_VALUE),'invalid');
fail(compute('cobb',[O,X,Y,right],null,'false'),'invalid');
almost(scale([O,p(6,8)],2.5),.25,'metric scale');
for (const pts of [null,[],[X],[X,X],[O,X,Y],[O,p(NaN,3)],[O,null]]) assert.equal(scale(pts,10),null);
for (const n of [0,-1,'3',NaN,Infinity,null,undefined]) assert.equal(scale([O,X],n),null);

// Each projection has a separate apparent screw diameter. Never round the
// individual components or silently reuse calibration from the first view.
const ap = compute('tad',[O,p(36,0)],scale([O,p(23,0)],10));
const lat = compute('tad',[O,p(0,17)],scale([O,p(0,31)],10));
almost(tad(ap,lat),360/23+170/31,'combined TAD');
assert.equal(tad(ap,ap),null);
for (const bad of [null,undefined,{},compute('distance',[O,Y],.25),compute('tad',[O,Y]),
  {...lat,unit:'°'}, {...lat,value:NaN}, {...lat,value:-1}, {...lat,error:'invalid'}]) {
  assert.equal(tad(ap,bad),null);
  assert.equal(tad(bad,lat),null);
}

// Verify visible auxiliary segments against independent geometric controls.
const mad = compute('mad',[p(10,10),p(14,16),p(10,30)],.5);
assert.deepEqual(mad.lines,[[p(10,10),p(10,30)],[p(14,16),p(10,16)]]);
const wrist = compute('ulnar',points([0,0],[0,12],[2,20],[8,23]),.4);
assert.deepEqual(wrist.lines[1],[p(8,20),p(8,23)]);
assert.deepEqual(wrist.guides,[[p(2,20),p(8,20)],[p(2,23),p(8,23)]]);
const neck = compute('neck',points([1,-1],[5,-5],[0,1],[0,6]));
for (const [,meet] of neck.guides) {
  almost(meet.x,0,'axis crossing X');
  almost(meet.y,0,'axis crossing Y');
}
assert.equal(neck.guides.length,2);
console.log('PASS',new Set(controls.map(c=>c[0])).size,'methods,',controls.length,
  'controls,',checks,'transformed cases, calibration, TAD, overlays and invalid inputs');

// The clinical labels must match the actual input sequence in both viewers.
require('../app/src/main/assets/radiology/measurement-data.js');
const data=globalThis.OrthoMeasurementData;
const exposed=new Set(controls.map(c=>c[0]).filter(id=>id!=='hka'));
assert.deepEqual(new Set(Object.keys(data)),exposed);
const links=new Set();
let marks=0;
for(const [id,record] of Object.entries(data)){
  const test=controls.find(c=>c[0]===id);
  assert.equal(record.points.length,test[1].length,id);
  marks+=record.points.length;
  for(const pair of [record.title,record.view,record.hint,...record.points]){
    assert.match(pair.uk,/[а-яієґї]/iu,id);
    assert.match(pair.en,/[a-z]/i,id);
    assert.doesNotMatch(pair.en,/\p{Script=Cyrillic}/u,id);
  }
  assert(record.sources.length,id);
  for(const {name,url} of record.sources){
    assert(name.trim() && new URL(url).protocol==='https:',id);
    links.add(url);
  }
}
console.log('PASS',exposed.size,'bilingual methods,',marks,'point labels,',links.size,'references');
