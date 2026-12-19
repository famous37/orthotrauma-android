const assert=require('node:assert/strict');
require(require('node:path').resolve(process.argv[2]));
const a=globalThis.orthoClinical;
assert(a);
const ids=a.catalog.flatMap(g=>g.items.map(c=>c.id));
assert.equal(ids.length,16);
function calc(id,v,expected){for(const lang of ['uk','en']){const r=a.calculate(id,v.map(String),lang);assert(r.complete,id+': '+JSON.stringify(r));assert.match(r.result,expected,id)}}
calc('gcs',[3,4,6],/13 \/ 15/);
calc('gcs',[3,0,6],/NT/);
calc('iss',[3,0,4,0,2,0],/29 \/ 75/);
calc('niss',[4,3,3],/34 \/ 75/);
calc('niss',[6,1,1],/75 \/ 75/);
calc('mess',[2,2,7,1,35],/8/);
calc('lrinec',[180,18,12,132,100,8],/8 \/ 13/);
calc('renal',[60,0,1,72],/CrCl: 80 mL\/min/);
calc('renal',[60,0,1,''],/G2/);
for(const lang of ['uk','en']){
    function report(age,creatinine,value,category) {
        const r=a.calculate('renal',[String(age),'0',String(creatinine),''],lang);
        assert.equal(r.complete,true);
        assert.equal(r.result, value+' mL/min/1.73 m² · '+category);
        assert.ok(r.meaning.startsWith(category+' '));
    }
    report(69,'1,64',45,'G3a');
    // Use inputs either side of each rounding boundary in the adult male equation.
    const categories=['G5','G4','G3b','G3a','G2','G1'];
    [15,30,45,60,90].forEach((cutoff,i)=>{
        const scrFor=raw=>0.9 * Math.pow((142 * Math.pow(0.9938,40))/raw, 1/1.2);
        report(40,scrFor(cutoff-0.51),cutoff-1,categories[i]);
        report(40,scrFor(cutoff-0.49),cutoff,categories[i+1]);
    });
    for(const value of ['','0','4']){
        assert.equal(a.calculate('rust',['tibia','1','2','2',value],lang).complete,false);
    }
}
calc('rust',['tibia',3,2,2,1],/8 \/ 12/);
calc('traction',[0,70,5],/7/);
assert.match(a.calculate('traction',['0','70','5'],'en').meaning,/do not apply/);
calc('bmi',[35,80,180],/24\.69/);
calc('bmi_child',[1,10,6,35,140],/17\.86/);
calc('infant',[1,180,7.8,67],/WLZ.*\nWAZ/);
calc('DASH',Array(30).fill(2),/25 \/ 100/);
calc('QuickDASH',[...Array(10).fill(2),'skip'],/25 \/ 100/);
calc('lefs',Array(20).fill(3),/60 \/ 80/);
calc('caprini',[2,1,1,0],/7/);
calc('follow',['2024-02-28',2],/2024-03-01/);
assert.equal(a.calculate('follow',['2024-02-30','2'],'en').complete,false);
assert.equal(a.calculate('gcs',['3','','6'],'en').complete,false);
assert.equal(a.calculate('QuickDASH',[...Array(9).fill('2'),'skip','skip'],'en').complete,false);
console.log('All 16 clinical modules passed smoke tests in both languages.');
