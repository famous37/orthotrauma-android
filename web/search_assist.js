// Only curated labels are candidates. Never rewrite input or infer clinical values.
globalThis.makeSearchAssist=function(entries,fold){
 const index=new Map(),words=[];
 const units=new Set('mg mcg ug g ml l kg iu mmol meq мг мкг г мл л кг од мо ммоль'.split(' '));
 const tokens=text=>{
  if(text.length>256||!/^[A-Za-zА-Яа-яЁёІіЇїЄєҐґ’ʼ'‘\x60 –‐‑-]+$/u.test(text.trim().normalize('NFKC')))return null;
  const value=fold(text);
  if(value.length<5||value.length>64)return null;
  const parts=value.split(' ');
  return parts.some(part=>units.has(part))?null:parts;
 };
 for(const {key,aliases} of entries){
  for(const label of aliases){
   const normal=fold(label);
   if(!index.has(normal))index.set(normal,new Set());
   index.get(normal).add(key);
   const parts=tokens(label);
   if(parts)words.push({label,normal,key,parts});
  }
 }
 function oneEdit(a,b){
  if(a.length<5||b.length<5||Math.abs(a.length-b.length)>1)return false;
  if(!/^[a-z]+$/.test(a+b)&&!/^[а-яёіїєґ]+$/u.test(a+b))return false;
  if(a.length>b.length)[a,b]=[b,a];
  let i=0;
  while(i<a.length&&a[i]===b[i])i++;
  if(a.length!==b.length)return a.slice(i)===b.slice(i+1);
  return i<a.length&&(a.slice(i+1)===b.slice(i+1)||
   (a[i]===b[i+1]&&b[i]===a[i+1]&&a.slice(i+2)===b.slice(i+2)));
 }
 function suggestions(query,scope){
  const parts=tokens(query);
  if(!parts||index.has(fold(query)))return [];
  const found=new Map();
  for(const word of words){
   if(parts.length!==word.parts.length||!scope(word.key))continue;
   let edited=false;
   if(parts.every((p,i)=>{
    const candidate=word.parts[i];
    if(p===candidate)return true;
    if(edited||!oneEdit(p,candidate))return false;
    edited=true;
    return true;
   })&&edited)found.set(word.normal,word.label);
   if(found.size===3)break;
  }
  return [...found.values()];
 }
 return {exact:query=>index.get(fold(query))||new Set(),suggestions};
};
