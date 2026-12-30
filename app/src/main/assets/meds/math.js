'use strict';
// One pure arithmetic layer, executed unchanged in the local Android reader and browser.
globalThis.RxMath=(()=>{
 const num=(text,lo=0,hi=1e6,places=6)=>{
  const s=String(text??'').trim().replace(',','.');
  if(s.length>15||!/^\d+(?:\.\d+)?$/.test(s)||(s.split('.')[1]||'').length>places)return null;
  const n=Number(s);
  return Number.isFinite(n)&&n>=lo&&n<=hi?n:null;
 };
 function patient(weight,age,scale,inr,day){
  const kg=num(weight,.2,400,3);
  const n=num(age,0,{days:27,months:215,years:129}[scale],0);
  if(kg===null||n===null||!['days','months','years'].includes(scale))return null;
  if(scale==='months'&&n===0||scale==='years'&&n<2)return null;
  const months=scale==='years'?12*n:scale==='days'?0:n;
  // Outlier gate for entry errors, not an indication or a growth reference.
  if((months===0&&kg>10)||(months<12&&kg>35)||(months<24&&kg>55)||
     (months<60&&kg>90)||(months>=216&&kg<20))return null;
  // Reject impossible treatment histories even when only a completed age
  // is known. The upper bound is deliberately conservative for calendar ages.
  const maxAgeDays=scale==='days'?n:scale==='months'?(n+1)*31-1:(n+1)*366-1;
  return {kg,months,maxAgeDays,days:scale==='days'?n:null,inr:num(inr,0,30,2),day:num(day,1,3650,0)};
 }
 function apixabanAgeFits(p){
  // US ELIQUIS, paediatric VTE. Five days of initial anticoagulation
  // precede day ONE of apixaban. Birth is postnatal day zero.
  if(!p||!Number.isInteger(p.day)||p.day<1||p.day>3650)return false;
  const max=p.days??p.maxAgeDays??((p.months+1)*31-1);
  return Number.isInteger(max)&&max>=5+(p.day-1);
 }
 function eligible(c,p){
  if(!p||!c||![c.minMonths,c.maxMonths,c.minKg,c.maxKg].every(Number.isFinite))return false;
  if(!Number.isFinite(p.kg)||!Number.isInteger(p.months)||p.months<0)return false;
  if(p.months===0?(!Number.isInteger(p.days)||p.days<0||p.days>27):p.days!==null)return false;
  if(!['mg','mcg','units','mL'].includes(c.unit))return false;
  if(c.inrBand!=null&&(!Number.isFinite(p.inr)||p.inr<2||c.inrBand!==(p.inr<4?0:p.inr<=6?1:2)))return false;
  const band=c.bands?.find(([lo,hi])=>p.kg>=lo&&p.kg<=hi);
  const valid=c.bands?band&&band.every(x=>Number.isFinite(x)&&x>0)&&
   (band.length===3||band.length===4&&apixabanAgeFits(p)):
   Number.isFinite(c.per)&&c.per>0&&(c.cap===null||Number.isFinite(c.cap)&&c.cap>0);
  return !!valid &&
   p.months>=c.minMonths && p.months<c.maxMonths && p.kg>=c.minKg && p.kg<=c.maxKg &&
   (p.days===null||c.neonatal===true&&p.days>=(c.minDays??0)&&p.days<=(c.maxDays??27));
 }
 // Static schedules often have narrower age and weight limits than the tab label.
 // Matching here never infers high-risk conditions (e.g. ASA status or CrCl).
 function fits(q,p,scope){
  if(!p||!q||!Number.isFinite(p.kg)||!Number.isFinite(p.months))return false;
  if(p.months<(scope?.minMonths??0)||p.months>=(scope?.maxMonths??1560))return false;
  if(q.calc)return eligible(q.calc,p);
  const l=q.limits||{};
  const age=q.age==='all'||q.age==='adult'&&p.months>=216||q.age==='neonate'&&p.days!=null||
   q.age==='infant'&&p.months<12||q.age==='child'&&p.months>=1&&p.months<216;
  return age&&p.months>=(l.minMonths??0)&&p.months<(l.beforeMonths??1560)&&
   p.kg>=(l.minKg??0)&&p.kg>(l.overKg??0)&&p.kg<(l.underKg??Infinity);
 }
 function dose(c,p,confirmed,rate){
  if(confirmed!==true||!eligible(c,p))return null;
  if(c.renalSchedule){
   if(c.renalSchedule!=='enoxaparin-dvt')return null;
   // Adult DVT treatment only. Non-indexed Cockcroft–Gault CrCl,
   // stable renal function, no dialysis. Do not round across a dose boundary.
   const crcl=num(p.crcl,15,400,3);
   if(crcl==null)return null;
   return {amount:p.kg*c.per,per:c.per,unit:c.unit,capped:false,interval:crcl<30?24:12,crcl};
  }
  if(c.bands){
   const b=c.bands.find(([lo,hi])=>p.kg>=lo&&p.kg<=hi);
   const amount=b.length===4&&p.day>7?b[3]:b[2];
   const interval=c.intervals?c.intervals[c.bands.indexOf(b)]:c.interval;
   if(!Number.isInteger(interval)||interval<0)return null;
   return {amount,unit:c.unit,interval};
  }
  const per=c.perMax?num(rate,c.per,c.perMax,3):c.per;
  if(per==null)return null;
  const raw=per*p.kg, limited=Math.min(raw,c.cap??Infinity);
  const amount=c.roundToTenth?Math.round((limited+Number.EPSILON)*10)/10:limited;
  const maintenance=c.maintenancePerHour?Math.min(c.maintenanceLimit,c.maintenancePerHour*p.kg):null;
  if(c.dayDoses){
   const daily=amount*c.dayDoses;
   if(!Number.isInteger(c.dayDoses)||c.dayDoses<=0||!(c.usualDayMax>0)||daily>c.usualDayMax)return null;
   return {amount,per,capped:limited<raw,unit:c.unit,maintenance,daily};
  }
  return {amount,per,capped:limited<raw,unit:c.unit,maintenance};
 }
 function time(start,hours){
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(start)||!Number.isInteger(hours))return null;
  const h=Number(start.slice(0,2))+hours;
  return {clock:String(h%24).padStart(2,'0')+start.slice(2),day:Math.floor(h/24)};
 }
 const opioids={morphine:1,oxycodone:1.5,hydromorphone:5};
 const steroids={hydrocortisone:20,prednisolone:5,methylprednisolone:4,dexamethasone:.75};
 // Keep validation in one place. The reader can highlight the first rejected
 // field without duplicating numeric bounds or changing the arithmetic API.
 function compute(id,v,onInvalid){
  const reject=(key,kind='choice',bounds={})=>{
   throw Object.assign(new RangeError(key),{field:{key,kind,...bounds}});
  };
  const val=(key,min=.000001,max=1e6,dec=6)=>{
   const x=num(v[key],min,max,dec);if(x===null)reject(key,'number',{min,max,dec});return x;
  };
  const pick=(key,dict)=>{
   if(!Object.prototype.hasOwnProperty.call(dict,v[key]))reject(key);
   return dict[v[key]];
  };
  const kg=()=>val('kg',.2,400,3);
  try{
   switch(id){
    case 'trip-cast':{
     // The first item is a population check, not a fifteenth score component.
     if(!pick('setting',{eligible:true,other:false}))return {outside:true,excess:true};
     const yes=k=>pick(k,{yes:1,no:0});
     const injury=pick('trauma',{high:3,moderate:2,low:1});
     const device=pick('device',{thigh:3,leg:2,foot:1,support:0});
     const risks=pick('ageBand',{young:0,mid:1,older:2,oldest:3})+yes('male')+
      pick('bmi',{under:0,over:1,high:2})+2*yes('family')+4*yes('prior')+4*yes('hormone')+
      3*yes('cancer')+3*yes('pregnant')+2*yes('otherRest')+2*yes('surgery')+yes('disease')+yes('veins');
     const score=injury+device+risks;
     const special=!!(yes('pregnant')||yes('prior'));
     return {score,injury,device,risks,special,excess:score>=7||special};
    }
    case 'four-ts':{
     const part=k=>pick(k,{high:2,mid:1,low:0});
     const score=part('platelets')+part('timing')+part('events')+part('alternative');
     return {score,band:score<4?'low':score<6?'intermediate':'high',excess:score>=4};
    }
    case 'iv-iron':{
     // Restricted initial infusion planner. No repeat dosing or generic IV iron conversion.
     if(!pick('course',{first:true,other:false}))return {outside:true,excess:true};
     const product=pick('product',{fc:'Ferinject',fd:'Monofer'});
     const weight=val('kg',50,300,1),hb=val('hb',50,129.9,1);
     const total=(hb<100?1500:1000)+(weight>=70?500:0);
     const fc=product==='Ferinject';
     const initial=Math.min(total,Math.round(weight*20),fc?1000:Infinity);
     return {product,total,initial,remaining:total-initial,volume:initial/(fc?50:100),fc};
    }
    case 'wells-dvt':case 'wells-pe':case 'apfel':{
     // Only explicit binary answers are scored. Never impute an unchecked criterion.
     const yes=key=>pick(key,{yes:1,no:0});
     if(id==='apfel'){
      const score=yes('female')+yes('prior')+yes('nonsmoker')+yes('opioids');
      return {score,excess:score>=3};
     }
     const dvt=id==='wells-dvt';
     const score=dvt?
      ['cancer','immobilised','bed','tender','entire','calf','oedema','veins','prior'].reduce((sum,k)=>sum+yes(k),0)-2*yes('alternative'):
      3*(yes('leg')+yes('alternative'))+1.5*(yes('pulse')+yes('immobile')+yes('prior'))+yes('blood')+yes('cancer');
     const likely=dvt?score>=2:score>4;
     return {score,likely,excess:likely};
    }
    case 'dfi':{
     // IWGDF/IDSA 2023, table 1. Each SIRS domain contributes at most once.
     const foot=pick('foot',{clear:'clear',doubt:'doubt',skin:'skin',deep:'deep',bone:'bone'});
     const status=['temperature','pulse','breathing','cells'].map(k=>pick(k,{yes:1,no:0,unknown:null}));
     const sirs=status.filter(x=>x===1).length,unknown=status.filter(x=>x===null).length;
     const infected=['skin','deep','bone'].includes(foot);
     const osteo=foot==='bone';
     // Unknown observations must never default to normal. Do not call an isolated
     // sign an infection or attribute systemic signs to an unconfirmed source.
     const grade=infected&&sirs>=2?4:
      !infected?(foot==='clear'&&!sirs&&!unknown?1:null):
      sirs+unknown>=2?null:foot==='skin'?2:3;
     return {grade,sirs,unknown,osteo,infected,excess:grade===null||grade===4};
    }
    case 'ulcer':{
     // Compare on the same decimal scale before rounding the displayed percent.
     const start=Math.round(val('baseline',.0001,10000,4)*10000);
     const end=Math.round(val('week4',0,10000,4)*10000);
     return {change:100*(start-end)/start,larger:end>start,excess:2*end>start};
    }
    case 'single':case 'daily':{
     const n=id==='daily'?val('parts',1,24,0):1,raw=kg()*val('rate')/n;
     const max=val('max');
     // Compare on the scale of the dose. A fixed absolute tolerance can
     // turn a genuine excess into a permitted dose at very small magnitudes.
     const exceeds=(actual,limit)=>actual-limit>4*Number.EPSILON*limit;
     if(exceeds(raw,max))return {excess:true,limit:'single'};
     const result={amount:raw};
     if(id==='daily'){
      result.daily=raw*n;
      if(exceeds(result.daily,val('dayMax')))return {excess:true,limit:'daily'};
     }
     if(String(v.conc??'').trim())result.volume=raw/val('conc');
     return result;
    }
    case 'renal':{
     const age=val('age',18,120,0),sex=pick('sex',{m:1,f:.85}),weight=val('kg',25,250,3);
     const mg=pick('unit',{mg:true,umol:false});
     const cr=mg?val('cr',.1,35):val('cr',8.84,3000)/88.4;
     const raw=(140-age)*weight*sex/(72*cr);
     const clearance=Number(raw.toFixed(10));
     return {clearance,band:clearance<15?'specialist':clearance<30?'severe':'standard'};
    }
    case 'local':{
     // This label-specific ceiling applies only to plain lidocaine for a single
     // infiltration. No reset interval or allowance for a second anaesthetic.
     const context=pick('setting',{plain:'plain',mixed:'mixed',other:'other',unknown:'unknown'});
     if(context!=='plain')return {outside:context,excess:true};
     const weight=val('kg',30,200,3);
     const factor=pick('priorUnit',{mg:1,ml05:5,ml1:10});
     // Integer millionths of mg. Do not round a nearly exhausted margin up.
     const limit=Math.min(4500*Math.round(weight*1000),300000000);
     const prior=Math.round(val('used',0,5000,3)*1e6)*factor;
     if(prior>=limit)return {excess:true};
     const strength=pick('pct',{'0.5':5,'1':10});
     const margin=limit-prior;
     const given=prior/1e6;
     const volume=margin/(1e6*strength);
     const planned=String(v.plan??'').trim();
     if(!planned)return {limit:limit/1e6,remaining:margin/1e6,volume,given};
     const increment=Math.round(val('plan',0.001,1000,3)*1000)*strength*1000;
     const total=prior+increment;
     const audit={given,increment:increment/1e6,total:total/1e6,limit:limit/1e6};
     if(total>=limit)return {...audit,excess:true,proposed:true};
     return {...audit,remaining:(limit-total)/1e6};
    }
    case 'infusion':{
     const weight=kg();
     // First convert to mcg/kg/hour. No preset dose or pump setting.
     const timeFactor=pick('doseUnit',{mcgMin:60,mcgHour:1,mgHour:1000});
     const rate=val('rate');
     const maxRate=String(v.maxRate??'').trim()?val('maxRate'):null;
     if(maxRate!=null&&rate>maxRate)return {excess:true,limit:'rate'};
     const massFactor=pick('stockUnit',{mg:1000,mcg:1});
     const stock=val('stock'),volume=val('final',.001,10000,3);
     const pump=String(v.pump??'').trim()?val('pump'):null;
     const concentration=stock*massFactor/volume;
     const speed=weight*rate*timeFactor/concentration;
     if(pump!=null){
      // Compare exact decimal products, never the rendered (rounded) speed.
      // Unsupported WebViews cannot confirm the setting.
      if(typeof BigInt!=='function')return {excess:true,limit:'unsupported'};
      const scaled=(value,scale)=>BigInt(Math.round(value*scale));
      const prescribed=scaled(weight,1000)*scaled(rate,1e6)*BigInt(timeFactor)*scaled(volume,1000);
      const programmed=scaled(pump,1e6)*scaled(stock,1e6)*BigInt(massFactor);
      if(programmed!==prescribed)return {excess:true,limit:'pump',higher:programmed>prescribed};
     }
     // Enforce the same technical range for a computed and an entered rate.
     if(pump==null&&(speed<1e-6||speed>1e6))return {excess:true,limit:'range'};
     return {speed:pump??speed,concentration,maxRate,checked:pump!=null};
    }
    case 'dilute':{
     if(!pick('solution',{ready:true,other:false}))return {outside:true,excess:true};
     // Express both concentrations in millionths of mg/mL. Limit input precision
     // so comparisons across units never depend on binary floating point.
     function strength(key){
      const [max,places,factor]=pick(key+'Unit',{mg:[1000,6,1],mcg:[1000000,3,0.001],pct:[100,6,10]});
      const reading=val(key,10**(-places),max,places);
      return Math.round(reading*1e6*factor);
     }
     const initial=strength('stock'),target=strength('target');
     if(target>=initial)reject('target','dilution');
     const final=Math.round(val('final',0.01,10000,2)*100);
     const step=pick('step',{'0.01':1,'0.02':2,'0.05':5,'0.1':10,'0.2':20,'0.5':50,'1':100,'2':200,'5':500});
     // Products <= 10^15, exactly representable. Do not suggest rounding
     // an unmeasurable withdrawal to the nearest syringe graduation.
     const numerator=target*final;
     if(numerator%(initial*step)!==0||final%step!==0)return {unmeasurable:true,excess:true};
     const draw=numerator/initial;
     return {draw:draw/100,diluent:(final-draw)/100,final:final/100,stockMg:initial/1e6,targetMg:target/1e6,mass:numerator/1e8};
    }
    case 'mme':return {mme:val('amount')*pick('drug',opioids)};
    case 'redose':{
     const interval=pick('drug',{cefazolin:4,clindamycin:6});
     const result=time(v.start,interval);
     if(!result)reject('start','clock');
     return {...result,interval};
    }
    case 'xa':{
     const min=pick('risk',{low:30,high:60});
     const elapsed=val('elapsed',0,720,2);
     const short=Math.max(0,min-elapsed);
     return {short,min,max:min===30?36:68,excess:short>0};
    }
    case 'steroid':return {amount:val('amount')*pick('to',steroids)/pick('from',steroids)};
    default:return null;
   }
  }catch(e){
   if(!e.field)throw e;
   onInvalid?.(e.field);
   return null;
  }
 }
 // Optional case estimate, restricted to a confirmed steady state with an
 // appropriate weight. See https://sps.nhs.uk/articles/calculating-kidney-function/
 // Return absolute Cockcroft–Gault CrCl only. A case has no drug indication.
 function caseRenal(p,fields){
  const invalid=field=>({status:'invalid',field});
  if(!p||!Number.isInteger(p.months)||p.months<0||!Number.isFinite(p.kg)||p.kg<=0)return invalid('patient');
  if(p.months<216)return {status:'paediatric'};
  // RxMath.patient accepts adult ages only in completed years.
  if(p.months%12||p.days!==null)return invalid('patient');
  const status=fields?.status??'unknown';
  if(status==='')return {status:'unknown'};
  if(['unknown','unstable','dialysis','outside'].includes(status))return {status};
  if(status!=='stable')return invalid('status');
  // Screen the shared tool's technical limits before asking for lab data.
  if(p.months>120*12||num(p.kg,25,250,3)===null)return {status:'outside'};
  const scalar=x=>typeof x==='string'||typeof x==='number'?x:null;
  const values={age:p.months/12,kg:p.kg,sex:scalar(fields.sex),unit:scalar(fields.unit),cr:scalar(fields.cr)};
  let issue;
  const result=compute('renal',values,field=>{issue=field.key});
  if(!result)return invalid(issue);
  return {status:'estimated',clearance:result.clearance};
 }
 // Under an active case, verify an independent manual entry for the
 // adult enoxaparin DVT tool. Never round across its 15/30 mL/min limits.
 function matchesCaseRenal(r,entry){
  const v=r?.clearance;
  if(r?.status!=='estimated'||!Number.isFinite(v)||v<15||v>400)return false;
  if(v<30&&Number(v.toFixed(3))>=30)return false;
  if(entry===undefined)return true;
  const x=num(entry,15,400,3);
  if(x===null||(x<30)!==(v<30))return false;
  const places=(String(entry).trim().split(/[.,]/)[1]||'').length;
  return x===Number(v.toFixed(places));
 }
 // Renal checks for the paediatric VTE cards only. Never substitute adult CrCl.
 function paediatricRenal(id,p,entry){
  if(!['apixaban','rivaroxaban','dabigatran'].includes(id))return null;
  if(!p||!Number.isInteger(p.months)||p.months<0||p.months>=216)return null;
  const m=p.months;
  if(id==='rivaroxaban'&&m<12)return {mode:'creatinine',ok:m>=6&&entry==='verified'};
  if(id==='apixaban'&&m<2){
   if(m===0&&(!Number.isInteger(p.days)||p.days<7))return {mode:'unassigned',ok:false};
   // A completed month can straddle the eight-week boundary.
   if(m===1)return {mode:'postnatal',ok:entry==='verified'};
  }
  const threshold=id==='apixaban'?(m===0?(p.days<14?8:12):m<24?22:30):50;
  const exclusive=id==='dabigatran';
  const value=num(entry,0,1000,3);
  const ok=value!==null&&(exclusive?value>threshold:value>=threshold);
  return {mode:'egfr',ok,threshold,exclusive,value};
 }
 // Arithmetic for an already prescribed UFH bolus. Never cap or extrapolate an order.
 function ufhBolus(p,order,confirmed){
  if(confirmed!==true||!p||!Number.isInteger(p.months)||p.months<1||p.months>=216||p.days!==null)return null;
  const rate=num(order,75,100,3),kg=num(p.kg,0.2,400,3);
  if(rate===null||kg===null)return null;
  const amount=Math.round(kg*1000)*Math.round(rate*1000)/1e6;
  return amount<=5000?amount:null;
 }
 // Weight-based PO (MSF) and IV (ALTAN) schedules only. No prediction of redosing time.
 function paracetamolTotal(q,p,history){
  if(!q?.calc||!['IV','PO'].includes(q.route)||q.calc.unit!=='mg'||!history)return null;
  const single=dose(q.calc,p,true);
  if(!single)return null;
  const {route,mg,count}=history;
  if(!['none','PO','IV','both'].includes(route))return null;
  const none=route==='none';
  if(none&&(mg!==''||count!==''))return null;
  const previous=none?0:num(mg,.000001,1e6);
  const administrations=none?0:num(count,1,999,0);
  if(previous===null||administrations===null||route==='both'&&administrations<2)return null;
  // Compare integer millionths of a milligram, before display rounding.
  const grams=Math.round(p.kg*1000);
  const oral=grams*(p.months===0?40:60)*1000;
  const iv=Math.min(grams*(grams<=10000?30:60)*1000,grams<=33000?2e9:3e9);
  const change=!none&&route!==q.route;
  const ceiling=change?Math.min(oral,iv):q.route==='IV'?iv:oral;
  const used=Math.round(previous*1e6);
  const sum=used+Math.round(single.amount*1e6);
  return {ok:administrations<4&&sum<=ceiling,previous,administrations,change,
   exceeded:used>ceiling||administrations>4,total:sum/1e6,limit:ceiling/1e6};
 }
 return {paracetamolTotal,num,patient,eligible,fits,dose,time,compute,apixabanAgeFits,caseRenal,matchesCaseRenal,paediatricRenal,ufhBolus};
})();
