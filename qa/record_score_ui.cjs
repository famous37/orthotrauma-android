// Record interface data from an existing OrthoTrauma web release, without a build.
// Usage: node qa/record_score_ui.cjs /path/to/dist/clinical.js > qa/score_ui.json
const path=require('node:path');
require(path.resolve(process.argv[2]));
const api=globalThis.orthoClinical;
const catalog=api.catalog.map(({name,items})=>({name,items:items.map(c=>{
 if(!['shock','gcs'].includes(c.id))return {id:c.id,title:c.title,subtitle:c.subtitle};
 const empty=c.fields.map(()=>'');
 const states=[empty];
 if(c.id==='shock')states.push(['108',''],['108','90']);
 if(c.id==='gcs')states.push(['3','','']);
 const samples={};
 for(const values of states){
  samples[JSON.stringify(values)]=Object.fromEntries(['uk','en'].map(lang=>[lang,api.calculate(c.id,values,lang)]));
 }
 return {...c,samples};
})}));
console.log(JSON.stringify(catalog,null,2));
