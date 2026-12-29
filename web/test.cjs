const assert=require('node:assert/strict');
require(require('node:path').resolve(process.argv[2]));
const a=globalThis.orthoClinical;
assert(a);
const ids=a.catalog.flatMap(g=>g.items.map(c=>c.id));
assert.equal(ids.length,35);
function calc(id,v,expected){for(const lang of ['uk','en']){const r=a.calculate(id,v.map(String),lang);assert(r.complete,id+': '+JSON.stringify(r));assert.match(r.result,expected,id)}}
calc('flap',['tf',160,'y'],/90 (?:mm|мм)/);
calc('tlics',['y','burst','suspect','intact'],/TLICS = 4/);
calc('slic',['y','rotation','disrupted','intact','na'],/SLIC = 6/);
calc('refracture',['y','recent','recent','n','u','n','n','u'],/NOGG/);
calc('meps',['l',30,100,10,4],/75 \/ 100/);
calc('mhhs',['r',44,11,11,11,4,4,5,1],/100 \/ 100/);
calc('lysholm',['l',5,5,10,20,15,6,6,4],/71 \/ 100/);
calc('spadi',['r',5,40,8,16],/50 \/ 100/);
calc('mrust',['tibia-l',4,3,2,1],/10 \/ 16/);
calc('triss',[54,'blunt',25,12,85,8,'measured'],/87[.,]89%/);
calc('nuss',['eligible',0,0,1,1,1,2,1,1,1,0,0,0,0,0,0,0,0,0],/30 \/ 100/);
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
const additions=['shock','abi','api','delta','rts'];
assert.equal(new Set(ids).size,35);
for (const lang of ['uk','en']) {
    const dec = s=>lang==='uk'?s.replaceAll('.',','):s;
    function run(id,args) {
        const r=a.calculate(id,args.map(String),lang);
        assert.equal(r.complete,true,id+JSON.stringify(r));
        assert.ok(r.safety.length>10 && r.meaning.length>10, id);
        return r;
    }
    for(const id of additions){
        const item=a.catalog.flatMap(g=>g.items).find(c=>c.id===id);
        assert.ok(item.purpose[lang] && item.example[lang] && item.note[lang],id);
        assert.ok(item.sources.length>0 && item.sources.every(s=>s.url.startsWith('https://')));
        assert.ok(item.fields.every(f=>f.label[lang] && f.whole));
        const sample=item.fields.map(f=>String(f.min));
        for(let i=0;i<sample.length;i++){
            for(const invalid of ['','-1','1.5','NaN','Infinity',String(item.fields[i].max+1)]) {
                const v=sample.slice();v[i]=invalid;
                assert.equal(a.calculate(id,v,lang).complete,false,id+' '+v);
            }
        }
    }
    assert.equal(run('shock',[108,90]).result,dec('SI = 1.20'));
    assert.equal(run('shock',[100,100]).meaning,run('shock',[99,100]).meaning);
    assert.notEqual(run('shock',[100,100]).meaning,run('shock',[101,100]).meaning);
    assert.equal(run('abi',[96,108,120,115]).result,dec('ABI = 0.90'));
    const abi=n=>run('abi',[n,80,98,100]).meaning;
    assert.notEqual(abi(90),abi(91));assert.equal(abi(91),abi(99));
    assert.notEqual(abi(99),abi(100));assert.equal(abi(100),abi(140));assert.notEqual(abi(140),abi(141));
    assert.equal(run('api',[98,109]).result,dec('API = 0.8991'));
    assert.ok(run('api',[98,109]).meaning.startsWith(dec('API <0.90')));
    assert.ok(run('api',[108,120]).meaning.startsWith(dec('API ≥0.90')));
    assert.match(run('delta',[45,50]).result,/ΔP = -5 /);
    assert.match(run('delta',[69,40]).meaning,/ΔP <30/);
    assert.match(run('delta',[70,40]).meaning,/ΔP = 30/);
    assert.doesNotMatch(run('delta',[70,40]).meaning,/>40/);
    assert.match(run('delta',[85,41]).meaning,/>40/);
    const mixed=run('rts',[12,85,8]);
    assert.match(mixed.result,/T-RTS = 8 \/ 12/);
    assert.ok(mixed.result.endsWith(dec('5.5898')));
    assert.ok(run('rts',[15,110,29]).result.endsWith(dec('7.8408')));
    assert.ok(run('rts',[3,0,0]).result.endsWith(dec('0.0000')));
    assert.match(run('rts',[13,90,30]).result,/T-RTS = 11 \/ 12/);
    for (const id of ['shock','api']) {
        assert.equal(a.calculate(id,['80','0'],lang).complete,false);
    }
}
console.log('All 35 clinical modules passed smoke tests in both languages.');
