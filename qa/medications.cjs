'use strict';
const assert=require('node:assert/strict');
const base='../app/src/main/assets/meds/';
for(const file of ['catalog','tools','math'])require(base+file+'.js');
const {drugs,protocols,articleLinks,figures}=medCatalog;
const {compute,patient,eligible,dose}=RxMath;
const textPair=pair=>{
 assert.equal(pair.length,2);
 for(const s of pair)assert.ok(typeof s==='string'&&s.trim().length);
 const digits=s=>s.replaceAll(',','.').match(/\d+(?:\.\d+)?/g)||[];
 assert.deepEqual(digits(pair[0]),digits(pair[1]),JSON.stringify(pair));
};
const ids=new Set(drugs.map(d=>d.id)),routes=new Set(protocols.map(d=>d.id));
assert.equal(ids.size,152);assert.equal(drugs.length,152);
assert.equal(routes.size,86);assert.equal(protocols.length,86);
assert.equal(RxTools((u,e)=>e).length,18);
const refs=new Set();
for(const d of [...drugs,...protocols]){
 assert.ok(d.refs.length);
 for(const [title,url] of d.refs){
  assert.ok(title&&new URL(url).protocol==='https:',url);refs.add(url);
 }
}
for(const p of protocols){
 assert.equal(new Set(p.drugs).size,p.drugs.length,p.id);
 for(const pair of [p.title,p.scope,p.alert,...p.steps])textPair(pair);
 assert.ok(p.steps.length>=4);
 for(const id of p.drugs){
  assert.ok(ids.has(id),id);
  assert.ok(drugs.find(d=>d.id===id).doses.some(q=>q.protocols?.includes(p.id)),p.id+'/'+id);
 }
}
const guides=require('../app/src/main/assets/library.json').articles;
for(const a of guides)assert.ok(routes.has(articleLinks[a.id]),a.id);
for(const [key,[fig,svg]] of Object.entries(figures)){
 assert.ok(routes.has(key)&&svg.startsWith('<svg'));
 assert.equal(fig.markers.length,fig.legend.length);
 assert.deepEqual(fig,guides.flatMap(a=>a.sections).find(s=>s.figure?.id===fig.id).figure);
}
let count=0,rules=0,cases=0;
for(const drug of drugs){
 for(const field of ['name','use','forms','organ','avoid','watch'])textPair(drug[field]);
 for(const [id,override] of Object.entries(drug.context||{})){
  assert.ok(protocols.find(p=>p.id===id)?.drugs.includes(drug.id));
  for(const [field,pair] of Object.entries(override)){
   assert.ok(['use','forms','watch','organ','avoid'].includes(field));
   textPair(pair);
  }
 }
 assert.ok(drug.doses.length,drug.id);
 for(const q of drug.doses){
  count++;
  textPair(q.dose);textPair(q.for);
  for(const id of q.protocols||[]){
   assert.ok(protocols.find(p=>p.id===id)?.drugs.includes(drug.id),'Orphan regimen '+drug.id+'/'+id);
  }
  assert.ok(Number.isInteger(q.ref)&&drug.refs[q.ref]&&q.route,drug.id);
  assert.ok(['neonate','infant','child','adult','all'].includes(q.age));
  const c=q.calc;
  if(q.monitoredInfusion){
   assert.equal(drug.id,'regular-insulin');
   assert.deepEqual(q.protocols,['dka']);
   assert.ok(!c&&!q.manual&&q.age==='adult'&&q.route==='IV');
   assert.match(q.dose[1],/0\.1 units\/kg\/h/);
   assert.match(q.dose[1],/0\.05 units\/kg\/h/);
  }else if(q.specialistSchedule){
   assert.ok(['teicoplanin','daptomycin','liposomal-amb','argatroban','bivalirudin','ferric-carboxymaltose','ferric-derisomaltose','iron-sucrose'].includes(drug.id)&&q.age==='adult'&&q.route==='IV'&&!q.calc&&!q.manual);
   assert.ok(q.support.length>0);
  }else if(q.dose[1].includes('/kg'))assert.ok(c||q.manual,drug.id);
  if(q.manual)assert.ok(RxTools(()=>'',null).some(a=>a[0]===q.manual.split('/')[0]));
  if(!c)continue;
  rules++;
  assert.ok(['mg','mcg','mL','units'].includes(c.unit));
  assert.ok(c.minKg>0&&c.maxKg>=c.minKg&&c.maxMonths>c.minMonths);
  assert.ok(q.age!=='adult'||c.minMonths>=216,drug.id);
  assert.ok(q.age!=='child'||c.maxMonths<=216,drug.id);
  if(c.minMonths===0)assert.ok(c.neonatal,drug.id);
  if(c.component)textPair(c.component);
  const numbers=(q.dose[1].match(/\d+(?:\.\d+)?/g)||[]).map(Number);
  if(!c.bands)assert.ok(numbers.includes(c.per),drug.id);
  if(c.perMax)assert.ok(numbers.includes(c.perMax),drug.id);
  const p={crcl:60,kg:c.minKg,months:c.minMonths,days:c.minMonths?null:0,inr:[2,4,7][c.inrBand],day:1};
  assert.equal(dose(c,p,false),null);
  for(const bad of [{months:c.maxMonths},{months:c.minMonths-1},{kg:c.minKg-.001},{kg:c.maxKg+.001}]){
   assert.equal(dose(c,{...p,...bad},true),null,drug.id);
  }
  for(const [lo,hi,value,next] of c.bands||[[c.minKg,c.maxKg]]){
   for(const kg of [lo,hi])for(const day of [1,7,8]){
    // Arithmetic band fixtures must permit the five-day anticoagulation lead-in.
    const got=dose(c,{...p,kg,day,days:next?12:p.days},true,c.per);
    assert.ok(got,drug.id);
    const expected=c.bands?(day>7&&next?next:value):Math.min(c.cap??Infinity,c.per*kg);
    assert.ok(Math.abs(got.amount-expected)<1e-8,drug.id);
    if(c.bands)assert.ok(numbers.includes(expected)||numbers.includes(expected/1000),drug.id);
    cases++;
   }
  }
 }
}
const linked=(p,d)=>drugs.find(x=>x.id===d).doses.filter(x=>x.protocols?.includes(p));
assert.deepEqual(linked('sedation','ketamine').map(q=>q.route),['IV']);
assert.deepEqual(linked('opioid-overdose','naloxone').map(q=>q.route),['IN']);
assert.deepEqual(protocols.find(x=>x.id==='last').drugs,['lipid-emulsion']);
assert.deepEqual(protocols.find(x=>x.id==='reversal').drugs,['vitamin-k','pcc','idarucizumab','protamine']);
for(const d of protocols.find(x=>x.id==='vte').drugs){
 const z=linked('vte',d);
 assert.ok(z.length===(['rivaroxaban','apixaban'].includes(d)?2:1)&&z.every(q=>q.age==='adult'&&!q.calc));
}
assert.equal(articleLinks.dislocations,'multimodal-analgesia');
assert.equal(articleLinks['limb-arterial-injury'],'arterial-injury');
const k=linked('sedation','ketamine')[0].calc,p=patient(24,8,'years');
for(const rate of [undefined,0.9,1.51,4])assert.equal(dose(k,p,true,rate),null);
assert.equal(dose(k,p,true,'1,5').amount,36);
const txa=drugs.find(d=>d.id==='tranexamic-acid').doses[1].calc;
assert.equal(dose(txa,p,true).maintenance,48);
assert.equal(dose(txa,patient(70,15,'years'),true).maintenance,125);
const nal=linked('paediatric-analgesia','naloxone')[0].calc;
assert.equal(dose(nal,p,true,5).amount,100);
assert.equal(dose(nal,p,true,10),null);
const one=(id,index,p)=>dose(drugs.find(x=>x.id===id).doses[index].calc,p,true)?.amount;
assert.equal(patient('3,5','28','days'),null);
assert.equal(patient('50','0','days'),null);
assert.equal(patient('70','0','months'),null);
assert.equal(patient('-2','10','years'),null);
assert.equal(patient('3.01','1.2','years'),null);
assert.equal(one('cefazolin',1,patient('24,5',7,'years')),735);
assert.equal(one('cefazolin',2,patient(120,18,'years')),3000);
assert.equal(one('paracetamol',3,patient(3.5,12,'days')),26.25);
assert.equal(one('paracetamol',3,patient(10,12,'months')),75);
assert.equal(one('paracetamol',4,patient(10,12,'months')),undefined);
assert.equal(one('adrenaline',1,patient(60,13,'years')),500);
assert.equal(one('pcc',0,patient(70,75,'years',4)),undefined);
assert.equal(one('pcc',1,patient(70,75,'years',6)),2450);
assert.equal(one('pcc',2,patient(120,75,'years',6.1)),5000);
assert.equal(one('apixaban',2,patient(5,2,'months',null,7)),1);
assert.equal(one('apixaban',2,patient(5,2,'months',null,8)),.5);
assert.equal(one('apixaban',2,patient(3,4,'days',null,1)),undefined);
assert.equal(one('apixaban',2,patient(3,5,'days',null,1)),.3);
assert.equal(one('apixaban',2,patient(3,11,'days',null,8)),undefined);
assert.equal(one('apixaban',2,patient(3,12,'days',null,8)),.15);
assert.equal(one('apixaban',2,patient(5,1,'months',null,120)),undefined);
assert.equal(one('fondaparinux',1,patient('17,7',5,'years')),1.8);
const riv=drugs.find(x=>x.id==='rivaroxaban').doses[2].calc;
for(const [kg,interval] of [[12,12],[29.9,12],[30,24],[50,24]])assert.equal(dose(riv,patient(kg,10,'years'),true).interval,interval);
assert.equal(one('rivaroxaban',1,patient(9.95,7,'months')),undefined);
assert.equal(one('rivaroxaban',1,patient(5,4,'months')),undefined);
assert.deepEqual(compute('single',{kg:'12,5',rate:10,max:400,conc:25}),{amount:125,volume:5});
assert.deepEqual(compute('daily',{kg:20,rate:45,max:500,dayMax:900,parts:3}),{amount:300,daily:900});
assert.ok(compute('daily',{kg:20,rate:45,max:500,dayMax:800,parts:3}).excess);
assert.ok(compute('single',{kg:50,rate:15,max:600}).excess);
assert.equal(compute('daily',{kg:10,rate:25,parts:1.5,max:500}),null);
for(const [cr,clearance,band] of [[262.99,30,'standard'],[525.98,15,'severe']]){
 const result=compute('renal',{age:21,kg:54,unit:'umol',sex:'m',cr});
 assert.equal(result.clearance,clearance);assert.equal(result.band,band);
}
assert.equal(compute('xa',{risk:'moderate',elapsed:34}),null);
assert.equal(compute('renal',{age:80,sex:'m',kg:60,unit:'umol',cr:120}).clearance.toFixed(0),'37');
assert.equal(compute('renal',{age:80,sex:'f',kg:50,unit:'mg',cr:2}).band,'severe');
assert.equal(compute('local',{setting:'plain',priorUnit:'mg',kg:80,pct:1,used:100}).volume,20);
assert.ok(compute('local',{setting:'plain',priorUnit:'mg',kg:80,pct:1,used:301}).excess);
assert.equal(compute('infusion',{doseUnit:'mcgMin',stockUnit:'mg',kg:60,rate:.05,final:50,stock:4}).speed,2.25);
assert.deepEqual(compute('dilute',{solution:'ready',stockUnit:'mg',targetUnit:'mg',step:'0.1',stock:10,target:2,final:50}),{draw:10,diluent:40,final:50,stockMg:10,targetMg:2,mass:100});
assert.equal(compute('mme',{drug:'oxycodone',amount:20}).mme,30);
assert.deepEqual(compute('redose',{drug:'cefazolin',start:'21:40'}),{clock:'01:40',day:1,interval:4});
assert.equal(compute('xa',{risk:'high',elapsed:56}).short,4);
assert.equal(compute('steroid',{from:'hydrocortisone',to:'dexamethasone',amount:20}).amount,.75);
for(const [id] of RxTools(()=>''))assert.equal(compute(id,{}),null);
// Independent score tables. Enumerate every possible complete binary form.
const riskTables=[
 ['wells-dvt',{cancer:1,immobilised:1,bed:1,tender:1,entire:1,calf:1,oedema:1,veins:1,prior:1,alternative:-2},s=>s>=2],
 ['wells-pe',{leg:3,alternative:3,pulse:1.5,immobile:1.5,prior:1.5,blood:1,cancer:1},s=>s>4],
 ['apfel',{female:1,prior:1,nonsmoker:1,opioids:1},s=>s>=3]
];
const riskForms=[RxTools(uk=>uk),RxTools((uk,en)=>en)];
let riskCases=0;
for(const [id,weights,flag] of riskTables){
 const keys=Object.keys(weights);
 const [uk,en]=riskForms.map(tools=>{
  const forms=tools.filter(t=>t[0]===id);
  assert.equal(forms.length,1,id);
  const fields=forms[0][3];
  assert.equal(fields.length,keys.length,id);
  assert.deepEqual(fields.map(([key])=>key).sort(),[...keys].sort(),id);
  return fields.map(([key,label,options])=>{
   assert.ok(label.trim(),id+'/'+key);
   const choices=Object.keys(options);
   assert.ok(choices.includes('yes')&&choices.includes('no'),id+'/'+key);
   return [key,choices];
  });
 });
 assert.deepEqual(uk,en,id);
 for(let mask=0;mask<2**keys.length;mask++){
  const v=Object.fromEntries(keys.map((key,i)=>[key,mask&(1<<i)?'yes':'no']));
  const score=keys.reduce((sum,k)=>sum+(v[k]==='yes'?weights[k]:0),0);
  const got=compute(id,v),label=id+'/'+mask;
  assert.equal(got?.score,score,label);
  assert.equal(got.excess,flag(score),label);
  if(id!=='apfel')assert.equal(got.likely,flag(score),label);
  riskCases++;
 }
 for(const missing of keys){
  const v=Object.fromEntries(keys.filter(k=>k!==missing).map(k=>[k,'yes']));
  assert.equal(compute(id,v),null,id+'/'+missing);
  assert.equal(compute(id,{...v,[missing]:'unknown'}),null,id+'/'+missing);
 }
}
assert.equal(riskCases,1168);
console.log('PASS',riskCases,'Wells DVT, Wells PE and Apfel combinations, missing and unknown inputs, bilingual forms');
// Independently exercise all possible combinations, including unknown SIRS domains.
const groups=['temperature','pulse','breathing','cells'];
let combinations=0;
for(const foot of ['clear','doubt','skin','deep','bone']){
 for(let i=0;i<81;i++){
  const domain=groups.map((k,j)=>['yes','no','unknown'][Math.floor(i/(3**j))%3]);
  const data=Object.fromEntries(groups.map((k,j)=>[k,domain[j]]));
  const response=compute('dfi',{foot,...data});
  const yes=domain.filter(v=>v==='yes').length,no=domain.filter(v=>v==='no').length;
  const expected=foot==='clear'&&no===4?1:['clear','doubt'].includes(foot)?null:
    yes>=2?4:no>=3?(foot==='skin'?2:3):null;
  assert.equal(response.grade,expected,JSON.stringify({foot,...data}));
  assert.equal(response.osteo,foot==='bone');
  assert.equal(response.sirs,yes);
  assert.equal(response.unknown,4-yes-no);
  combinations++;
 }
}
assert.equal(combinations,405);
assert.equal(compute('dfi',{foot:'deep',pulse:'no',cells:'yes',temperature:'yes'}),null);
assert.equal(compute('ulcer',{baseline:0,week4:2}),null);
assert.equal(compute('ulcer',{baseline:1,week4:''}),null);
assert.equal(compute('ulcer',{baseline:1,week4:-1}),null);
for(const [baseline,week4,change,excess] of [['2,5',1.25,50,false],[10,5.001,49.99,true],[10,4.999,50.01,false],[8,10,-25,true],[9,0,100,false],[9,9,0,true]]){
 const r=compute('ulcer',{baseline,week4});
 assert.ok(Math.abs(r.change-change)<1e-8);
 assert.equal(r.excess,excess);
 assert.equal(r.larger,change<0);
}
// Check the 50% decision against exact integer comparisons across the accepted range.
// Use both decimal separators, no change, a closed wound and a one-unit difference.
let measurements=0;
for(let initial=1;initial<=100000000;initial+=12109){
 const near=Math.floor(initial/2);
 for(const current of new Set([0,initial,initial-1,near,Math.ceil(initial/2),near+1,Math.min(initial+1,100000000)])){
  const result=compute('ulcer',{baseline:(initial/10000).toFixed(4).replace('.',','),week4:(current/10000).toFixed(4)});
  assert.equal(result.excess,2n*BigInt(current)>BigInt(initial));
  assert.equal(result.larger,current>initial);
  assert.ok(Math.abs(result.change-(initial-current)/initial*100)<1e-10);
  measurements++;
 }
}
for(const key of ['foot',...groups]){
 for(const bad of ['yesx',null,'','__proto__','constructor',123,undefined]){
  const sample={foot:'deep',temperature:'no',pulse:'yes',breathing:'no',cells:'yes',[key]:bad};
  assert.equal(compute('dfi',sample),null);
 }
}
console.log('PASS',measurements,'ulcer area comparisons and bidirectional regimen links');
assert.equal(count,362);
assert.equal(protocols.reduce((sum,p)=>sum+p.steps.length,0),521);
assert.equal(protocols.reduce((sum,p)=>sum+p.drugs.length,0),185);
assert.deepEqual(linked('dfi','flucloxacillin').map(q=>q.route),['PO']);
assert.deepEqual(linked('dfo','flucloxacillin').map(q=>q.route),['IV']);
assert.equal(linked('dfi','cefazolin').length,0);
for(const p of protocols.filter(x=>['dfi','dfo','dmperi','dka','hypo','dfprevent','dmpain','dfu','dfpad','charcot'].includes(x.id))){
 for(const d of p.drugs)for(const q of linked(p.id,d))assert.ok(q.age==='adult'&&!q.calc&&!q.manual);
}
for(const entry of [...drugs,...protocols])assert.match(entry.id,/^[a-z0-9-]+$/);
console.log('PASS',combinations,'infection inputs, ulcer thresholds, adult-only indications');
console.log('PASS',drugs.length,'drugs',count,'regimens',rules,'weight rules',cases,'boundary cases',protocols.length,'protocols',refs.size,'source URLs',Object.keys(figures).length,'figures, 18 tools');
// Adult treatment must never silently fall through to a paediatric dose, a different
// infection or the arthroplasty prevention regimen from the full drug card.
const adultPathways=['compartment','arterial-injury','knee-dislocation','hip-fracture','bite-hand','flexor-sheath',
 'flexor-tendon','delirium','opioid-constipation','dvt-workup','pe-workup','vte-treatment','gout-flare',
 'gout-ult','knee-oa','decolonisation','ponv','crush-k','native-spine','gas-fasciitis','gonococcal-joint','vibrio-wound',
 'pyomyositis','cellulitis-limb','cellulitis-prevention','hip-oa','acute-soft-pain','distal-radius','ankle-fracture','scaphoid',
 'lyme-joint','dair-acute','dfi-mrsa','clostridial-muscle','candida-joint','candida-bone','spine-fragility','denosumab-exit','paget-bone','hip-reduction','cast-vte',
 'hit','tha-vte','tka-vte','fragility-vte','preop-iron','iv-iron','postop-hb','cdi-first','cdi-recur','cdi-shock','incision','mrsa-skin','occult-hip','elbow-reduction','achilles'];
for(const id of adultPathways){
 const p=protocols.find(p=>p.id===id);
 assert.equal(p.minMonths,216,id);
 assert.ok(p.keywords&&p.steps.length>=6&&p.refs.length>=2,id);
 for(const name of p.drugs)for(const q of linked(id,name)){
  assert.equal(q.age,'adult',id+'/'+name);
  assert.ok(!q.calc&&!q.manual,id+'/'+name);
 }
}
for(const id of ['dvt-workup','pe-workup']){
 const p=protocols.find(p=>p.id===id);
 assert.deepEqual(p.drugs,[]);
 assert.ok(p.steps.some(s=>s[1].includes('before interim therapeutic anticoagulation')));
}
for(const name of ['apixaban','rivaroxaban']){
 const treatment=linked('vte-treatment',name);
 assert.equal(treatment.length,1);
 assert.equal(treatment[0].route,'PO');
 assert.ok(!linked('vte',name).includes(treatment[0]));
 assert.ok(treatment[0].dose[1].includes('3 months'));
 assert.ok(drugs.find(d=>d.id===name).context['vte-treatment'].avoid);
}
assert.deepEqual(linked('knee-oa','diclofenac').map(q=>q.route),['Topical']);
assert.deepEqual(linked('knee-oa','triamcinolone').map(q=>q.route),['IA']);
assert.deepEqual(linked('bite-hand','metronidazole').map(q=>q.route).sort(),['IV','PO']);
assert.deepEqual(linked('decolonisation','mupirocin').map(q=>q.route),['IN']);
assert.deepEqual(linked('decolonisation','chlorhexidine-wash').map(q=>q.route),['Topical']);
assert.equal(linked('ponv','amisulpride-iv').length,2);
assert.equal(linked('ponv','ondansetron').length,2);
assert.notEqual(linked('gout-flare','colchicine')[0],linked('gout-ult','colchicine')[0]);
assert.ok(drugs.find(d=>d.id==='colchicine').avoid[1].includes('14 days'));
assert.equal(Object.keys(figures).length,12);
assert.equal(articleLinks['acute-compartment-syndrome'],'compartment');
for(const id of ['femoral-neck','trochanteric-fracture'])assert.equal(articleLinks[id],'hip-fracture');
assert.equal(protocols.reduce((sum,p)=>sum+p.drugs.reduce((n,id)=>n+linked(p.id,id).length,0),0),222);
console.log('PASS 56 adult pathways, indication-specific dose separation and article shortcuts');

// A change in indication must never select the right drug at the wrong dose.
const course=(p,d)=>linked(p,d).map(q=>q.dose[1]).join(' ');
const details=p=>protocols.find(a=>a.id===p);
assert.equal(adultPathways.length,56);
assert.deepEqual(details('crush-k').drugs,['salbutamol','szc']);
const emergency=details('crush-k').steps.map(row=>row[1]).join(' ');
for(const token of ['30 mL of 10% calcium gluconate IV over 10 min','10 mL of 10% calcium chloride IV over 5 min',
 '10 units','25 g glucose','50 mL of 50%','once over 15 min into a large vein','50 mL/h for 5 h','0, 30, 60, 90, 120, 180, 240, 300 and 360','1, 2, 4, 6 and 24 h'])
 assert.ok(emergency.includes(token),token);
assert.deepEqual(linked('crush-k','salbutamol').map(q=>q.route),['Neb']);
assert.match(course('crush-k','szc'),/at most 48 h/);
assert.match(course('gonococcal-joint','ceftriaxone'),/^1 g IV every 24 h/);
assert.match(course('native-spine','ceftriaxone'),/^2 g every 24 h IV/);
for(const id of details('native-spine').drugs)assert.match(course('native-spine',id),/6 weeks/);
assert.deepEqual(details('gas-fasciitis').drugs,['penicillin-g','clindamycin']);
assert.match(course('gas-fasciitis','clindamycin'),/900 mg IV over ≥30 min every 8 h/);
assert.deepEqual(linked('vibrio-wound','doxycycline').map(q=>q.route),['IV','PO']);
assert.deepEqual(linked('gonococcal-joint','doxycycline').map(q=>q.route),['PO']);
assert.match(course('vibrio-wound','ceftazidime'),/7–14 days/);
assert.match(course('cellulitis-limb','flucloxacillin'),/5–7 days/);
for(const id of details('cellulitis-prevention').drugs){
 assert.match(course('cellulitis-prevention',id),/250 mg orally every 12 h/);
 assert.equal(linked('cellulitis-limb',id).length,0);
}
assert.match(course('acute-soft-pain','dexketoprofen'),/75 mg.*50 mg.*≤59/);
assert.deepEqual(details('hip-oa').drugs,['aceclofenac','omeprazole']);
console.log('PASS electrolyte emergency monitoring, culture-directed treatment, NSAID limits and relapse prevention');

// UKKA's general algorithm and its specific concentrated glucose example overlap at 15 minutes.
const crushGuide=guides.find(g=>g.id==='crush').sections.map(s=>s.body.en).join(' ');
assert.match(crushGuide,/10 units.*25 g of glucose .*50 mL of 50% solution.*IV over 15 minutes into a large vein/);
for(const guide of ['ankle-fracture','distal-radius'])assert.equal(articleLinks[guide],guide);
assert.equal(articleLinks['scaphoid-fracture'],'scaphoid');
// IDSA covers MSSA drug selection and duration. The deep infection dose follows UCSF.
const deep=linked('pyomyositis','cefazolin')[0];
const cfz=drugs.find(d=>d.id==='cefazolin');
assert.equal(cfz.refs[deep.ref][1],'https://idmp.ucsf.edu/content/cefazolin');
assert.match(deep.for[1],/CrCl >30 mL\/min off dialysis/);
assert.match(deep.dose[1],/^2 g IV every 8 h/);
assert.ok(details('pyomyositis').refs.some(r=>r[1]===cfz.refs[deep.ref][1]));

// Fixed-dose bands and contraindication gates must work even without a calculator.
const matches=(id,kg,age,scale='years')=>drugs.find(d=>d.id===id).doses.map((q,i)=>RxMath.fits(q,patient(kg,age,scale))?i:-1).filter(i=>i>=0);
for(const id of ['fentanyl','oxycodone']){
 assert.deepEqual(matches(id,70,64),[0]);
 assert.deepEqual(matches(id,70,65),[1]);
}
assert.deepEqual(matches('oxycodone',10,12,'months'),[2]);
assert.deepEqual(matches('oxycodone',10,13,'months'),[3]);
assert.deepEqual(matches('midazolam',14,5,'months'),[]);
assert.deepEqual(matches('midazolam',14,6,'months'),[2]);
assert.deepEqual(matches('midazolam',25,6),[3]);
assert.deepEqual(matches('midazolam',50,12),[]);
assert.deepEqual(matches('micafungin',40,52),[]);
assert.deepEqual(matches('micafungin','40,001',52),[0,1]);
assert.deepEqual(matches('metamizole',53,16),[]);
assert.deepEqual(matches('metamizole',54,14),[]);
assert.deepEqual(matches('metamizole',55,15),[0]);
assert.ok(!matches('cefazolin',120,65).includes(0));
assert.ok(!matches('paracetamol',49,62).includes(2));
assert.ok(!matches('ondansetron',39,12).includes(2));
assert.ok(!matches('linezolid',24,7).includes(1));
for(const d of drugs)for(const q of d.doses){
 if(q.limits)for(const [key,value] of Object.entries(q.limits)){
  assert.ok(['beforeMonths','minMonths','minKg','overKg','underKg'].includes(key)&&Number.isFinite(value)&&value>0,d.id);
 }
 const sources=[q.ref,...(q.support||[])];
 assert.equal(sources.length,new Set(sources).size);
 assert.ok(sources.every(i=>Number.isInteger(i)&&d.refs[i]));
 if(q.calc?.dayDoses){
  const c=q.calc;
  const test={kg:c.maxKg,months:c.minMonths,days:null};
  const result=dose(c,test,true);
  assert.equal(result.daily,c.dayDoses*result.amount);
  assert.ok(result.daily<=3600);
  assert.equal(dose({...c,maxKg:120,dayDoses:4},{...test,kg:120},true),null);
 }
}
assert.deepEqual(linked('lyme-joint','cefuroxime').map(q=>q.route),['PO']);
assert.deepEqual(linked('bite-hand','cefuroxime').map(q=>q.route),['IV']);
assert.match(course('lyme-joint','ceftriaxone'),/2 g IV every 24 h for 14–28 days/);
assert.match(course('candida-bone','fluconazole'),/6–12 months/);
assert.match(course('candida-joint','fluconazole'),/ECMM 2025.*400 mg.*6–12 months total/);
assert.match(details('candida-joint').scope[1],/IDSA 2016.*6 weeks/);
assert.match(course('candida-bone','liposomal-amb'),/3 mg.kg.*120 min.*4 weeks/);
assert.equal(linked('candida-joint','liposomal-amb').length,0);
for(const p of ['candida-joint','candida-bone']){
 for(const drug of ['caspofungin','micafungin'])assert.match(course(p,drug),/14 days/);
 assert.ok(details(p).refs[0][0].startsWith('ECMM'));
}
assert.match(course('dfi-mrsa','teicoplanin'),/6 mg.kg.*12 h.*3 doses.*24 h/);
assert.equal(linked('dfo','teicoplanin').length,0);
assert.match(course('dair-acute','daptomycin'),/6 mg.kg.*30 min.*24 h/);
assert.deepEqual(details('clostridial-muscle').drugs,['penicillin-g','clindamycin']);
assert.match(course('paget-bone','risedronate'),/30 mg.*2 months/);
assert.match(course('paget-bone','alendronate'),/40 mg.*6 months/);
assert.match(course('denosumab-exit','zoledronic-acid'),/CTX/);
assert.match(course('spine-fragility','abaloparatide'),/80 micrograms.*18 months/);
assert.deepEqual(details('cast-vte').drugs,[]);
console.log('PASS fixed age and weight filters, daily exposure, linked stages and indication-specific sources');

assert.equal(patient(10,1,'years'),null);
assert.deepEqual(matches('calcium-gluconate',3.5,18,'days'),[2]);
assert.deepEqual(matches('calcium-gluconate',5,1,'months'),[]);
assert.deepEqual(matches('calcium-gluconate',5,2,'months'),[1]);
assert.deepEqual(matches('calcium-gluconate',56,17),[]);

// An integrity check, not clinical sign-off. Re-baseline only regimens whose
// indication, qualifiers, calculations, references and label changes were reviewed.
const reviewed=require('./dose-snapshot.json');
const {createHash}=require('node:crypto');
// Bind each dated note to the entire card, including the references and both languages.
const revisions=require('./medicine-reviews11.json');
assert.deepEqual(Object.keys(revisions).sort(),drugs.filter(d=>d.review).map(d=>d.id).sort());
const haemostasis=drugs.filter(d=>d.group==='hemostasis');
assert.equal(haemostasis.length,21);
const analgesia=drugs.filter(d=>d.group==='pain');
assert.equal(analgesia.length,25);
assert.equal(analgesia.reduce((n,d)=>n+d.doses.length,0),52);
assert.equal(haemostasis.reduce((n,d)=>n+d.doses.length,0),48);
for(const d of drugs){
 if(['hemostasis','pain'].includes(d.group))assert.ok(d.review,d.id);
 if(!d.review)continue;
 const {date,topic}=d.review;
 assert.match(date,/^\d{4}-\d{2}-\d{2}$/);
 assert.equal(new Date(date).toISOString().slice(0,10),date);
 textPair([topic.uk,topic.en]);
 assert.notEqual(topic.uk,topic.en);
 assert.equal(createHash('sha256').update(JSON.stringify(d)).digest('hex'),revisions[d.id],
  d.id+': recheck the changed monograph, scope and date before updating the review');
}
const actual={};
for(const d of drugs)for(const [i,q] of d.doses.entries()){
 const refs=[q.ref,...(q.support||[])].map(ix=>d.refs[ix]);
 const context=(q.protocols||[]).map(k=>[k,d.context?.[k]||null]);
 const body=[d.name,d.forms,d.avoid,d.organ,d.watch,q,refs,context];
 actual[d.id+'/'+(i+1)]=createHash('sha256').update(JSON.stringify(body)).digest('hex');
}
assert.equal(Object.keys(reviewed).length,count);
for(const [key,value] of Object.entries(actual))assert.equal(value,reviewed[key],'Review regimen or monograph change: '+key);
console.log('PASS',count,'regimen fingerprints including linked precautions, calculations and labels');

// ASH/ISTH table 7 supersedes the historical two-band schedule discussed in the text.
const pedLMWH=drugs.find(d=>d.id==='enoxaparin').doses.slice(2);
assert.deepEqual(pedLMWH.map(q=>[q.calc.minMonths,q.calc.maxMonths,q.calc.per,q.calc.perMax]),
 [[0,3,1.5,1.7],[3,12,1,1.5],[12,60,1,1.2],[60,216,1,undefined]]);
for(const [n,kg,band,rate,expected] of [[1,3,0,1.5,4.5],[2,5,0,1.7,8.5],[3,5,1,1.5,7.5],[11,8,1,1,8],[12,10,2,1.2,12],[59,16,2,1,16],[60,17,3,null,17],[215,68,3,null,68]]){
 const child=patient(kg,n,'months');
 assert.deepEqual(matches('enoxaparin',kg,n,'months'),[band+2]);
 const c=pedLMWH[band].calc;
 if(c.perMax){
  for(const v of [null,c.per-.01,c.perMax+.01])assert.equal(dose(c,child,true,v),null);
 }
 assert.equal(dose(c,child,false,rate),null);
 assert.equal(dose(c,child,true,rate).amount,expected);
}
assert.deepEqual(matches('enoxaparin',4,14,'days'),[2]);
assert.deepEqual(matches('enoxaparin',70,18),[0,1]);
console.log('PASS paediatric enoxaparin treatment age transitions, rate entry and anti-Xa pathway');

// ASH pocket guide, not the 5–10 day adaptation of 4Ts. Test all 3^4 responses.
const tsKeys=['platelets','timing','events','alternative'];
const tripWeights={male:1,family:2,prior:4,hormone:4,cancer:3,pregnant:3,otherRest:2,surgery:2,disease:1,veins:1};
const tri={setting:'eligible',trauma:'moderate',device:'leg',ageBand:'mid',bmi:'over',
 ...Object.fromEntries(Object.keys(tripWeights).map(k=>[k,k==='male'?'yes':'no']))};
for(const [id,keys] of [['four-ts',tsKeys],['trip-cast',Object.keys(tri)],['iv-iron',['product','kg','hb','course']]]){
 const fields=riskForms.map(arr=>arr.find(item=>item[0]===id)[3].map(([k,caption,v])=>[k,Object.keys(v||{})]));
 assert.deepEqual(fields[0],fields[1]);
 assert.deepEqual(fields[0].map(item=>item[0]),keys);
 const complete=id==='four-ts'?Object.fromEntries(keys.map(k=>[k,'mid'])):id==='trip-cast'?tri:{product:'fc',kg:'60',hb:'90',course:'first'};
 for(const k of keys)for(const val of [undefined,'','?', 'constructor'])assert.equal(compute(id,{...complete,[k]:val}),null,id+' '+k);
}
for(let code=0;code<81;code++){
 const points=tsKeys.map((_,j)=>Math.floor(code/3**j)%3);
 const score=points.reduce((a,b)=>a+b);
 const r=compute('four-ts',Object.fromEntries(tsKeys.map((k,j)=>[k,['low','mid','high'][points[j]]])));
 assert.equal(r.score,score);
 assert.equal(r.band,score<=3?'low':score>=6?'high':'intermediate');
 assert.equal(r.excess,score>=4);
}
// Published example, then the full Cartesian product of all 14 scored items.
assert.equal(compute('trip-cast',tri).score,7);
assert.equal(compute('trip-cast',{...tri,male:'no'}).excess,false);
assert.equal(compute('trip-cast',{setting:'other'}).score,undefined);
let tv=0;
for(let mask=0;mask<1024;mask++){
 const fields={setting:'eligible'};
 let patientPoints=0;
 Object.entries(tripWeights).forEach(([k,w],j)=>{
  const bit=(mask>>j)&1;
  fields[k]=bit?'yes':'no';patientPoints+=bit*w;
 });
 for(const [i,trauma] of ['low','moderate','high'].entries())
 for(const [j,device] of ['support','foot','leg','thigh'].entries())
 for(const [a,ageBand] of ['young','mid','older','oldest'].entries())
 for(const [b,bmi] of ['under','over','high'].entries()){
  const r=compute('trip-cast',Object.assign(fields,{trauma,device,ageBand,bmi}));
  const score=1+i+j+a+b+patientPoints;
  assert.equal(r.score,score);
  assert.equal(r.special,fields.pregnant==='yes'||fields.prior==='yes');
  assert.equal(r.excess,score>=7||r.special);tv++;
 }
}
assert.equal(tv,147456);
const fe=(product,kg,hb,course='first')=>compute('iv-iron',{product,kg,hb,course});
for(const [kg,hb] of [[49.9,110],[301,89],[65,9],[60,130],[75,49],[58.75,106],['64 kg','111']])assert.equal(fe('fc',kg,hb),null);
assert.equal(fe('fc',60,90,'other').initial,undefined);
for(const [kg,hb,total,firstFC,firstFD] of [[50,50,1500,1000,1000],[50,100,1000,1000,1000],
 [69.9,'99,9',1500,1000,1398],[70,100,1500,1000,1400],[70,99,2000,1000,1400],
 [75,100,1500,1000,1500],[100,90,2000,1000,2000],[300,129.9,1500,1000,1500]]){
 for(const [key,amt,concentration] of [['fc',firstFC,50],['fd',firstFD,100]]){
  const r=fe(key,kg,hb);
  assert.deepEqual([r.total,r.initial,r.remaining,r.volume],[total,amt,total-amt,amt/concentration]);
 }
}
for(const d of ['apixaban','rivaroxaban']){
 assert.match(course('tha-vte',d),/35 days/);assert.doesNotMatch(course('tha-vte',d),/12 days/);
 assert.match(course('tka-vte',d),/12 days/);assert.doesNotMatch(course('tka-vte',d),/35 days/);
 assert.equal(linked('fragility-vte',d).length,0);
}
assert.deepEqual(details('fragility-vte').drugs,['fondaparinux']);
assert.deepEqual(linked('cdi-first','vancomycin').map(q=>q.route),['PO']);
assert.deepEqual(linked('cdi-shock','metronidazole').map(q=>q.route),['IV']);
assert.match(course('cdi-shock','vancomycin'),/500 mg enterally every 6 h/);
assert.match(course('cdi-recur','fidaxomicin'),/Omit day 6/);
assert.doesNotMatch(course('cdi-first','vancomycin'),/500 mg/);
assert.match(course('hit','argatroban'),/2 mcg\/kg\/min/);
assert.match(course('hit','bivalirudin'),/0.15 mg\/kg\/h/);
assert.equal(linked('mrsa-skin','ceftaroline').length,4);
assert.equal(linked('mrsa-skin','tedizolid').length,2);
assert.equal(linked('mrsa-skin','dalbavancin').length,2);
assert.ok(['fri','pji','dfo'].every(p=>!details(p).drugs.some(d=>details('mrsa-skin').drugs.includes(d))));
console.log('PASS 147456 TRiP(cast) and 81 ASH 4Ts combinations, initial IV iron infusion limits and clinical indication separation');
