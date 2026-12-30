'use strict';
// The same searchable A4 file is produced in WebView and offline browsers.
// Only the localised preview is read. No canvas, printer service or network.
globalThis.OrthoPdf=(()=>{
 const width=595.28,height=841.89,side=56,top=68,bottom=height-70;
 const ink='.078 .165 .231',teal='0 .424 .404',slate='.224 .325 .404';
 // Face, point size, baseline spacing and colour.
 const title=['B',19,27,ink],heading=['B',12.5,18,teal];
 const label=['B',10,14,slate],body=['R',11,15.5,ink];
 const brand=['B',9,13,teal],running=['R',9,13,slate];
 const hex=n=>n.toString(16).padStart(4,'0');
 const num=n=>String(Math.round(n*100)/100);
 const bytes=s=>Uint8Array.from(atob(s),ch=>ch.charCodeAt(0));
 function words(data){
  const source=new DataView(bytes(data).buffer);
  return Array.from({length:source.byteLength/2},(_,i)=>source.getUint16(2*i));
 }
 let fonts;
 function embedded(){
  if(fonts)return fonts;
  const {codes,regular,bold}=OrthoNoteFonts;
  const characters=words(codes),map=new Map();
  characters.forEach((code,id)=>{if(code)map.set(code,id)});
  const load=face=>({...face,widths:words(face.widths),binary:bytes(face.data)});
  fonts={map,characters,R:load(regular),B:load(bold)};
  return fonts;
 }
 function layout(report,font){
  // PDF character codes are TrueType glyph indices. Use exactly the
  // advances that will be written to /W, including on long unbroken words.
  const used=new Set();
  function wrap(text,style){
   if(typeof text!=='string')throw new TypeError('Expected plain text in the document preview');
   const widths=font[style[0]].widths,limit=(width-side*2-2)*1000/style[1];
   const lines=[];
   for(const source of text.replace(/\t/g,'    ').split(/\r\n?|\n|\u2028|\u2029/)){
    let begin=0;
    do{
     let end=begin,breakAt=begin,advance=0;
     while(end<source.length){
      const code=source.charCodeAt(end),id=font.map.get(code);
      if(!id)throw Object.assign(new Error('Glyph unavailable in embedded fonts'),{code:'unsupportedGlyph'});
      if(advance+widths[id]>limit)break;
      used.add(id);advance+=widths[id];end++;
      if(code===32||code===45)breakAt=end;
     }
     if(end<source.length&&breakAt>begin)end=breakAt;
     let glyphs='',size=0;
     for(let i=begin;i<end;i++){
      const id=font.map.get(source.charCodeAt(i));
      glyphs+=hex(id);size+=widths[id];
     }
     lines.push({glyphs,width:size*style[1]/1000});
     begin=end;
    }while(begin<source.length);
   }
   return {style,lines,height:lines.length*style[2]};
  }
  const pages=[[]];
  let page=pages[0],y=top;
  const line=at=>'0.73 0.81 0.83 RG 0.6 w '+side+' '+num(height-at)+' m '+num(width-side)+' '+num(height-at)+' l S';
  const text=(row,style,at,right=false)=>{
   const [face,pt,,colour]=style;
   return 'BT /'+face+' '+pt+' Tf '+colour+' rg 1 0 0 1 '+num(right?width-side-row.width:side)+' '+num(height-at)+' Tm <'+row.glyphs+'> Tj ET';
  };
  function next(){
   page=[];pages.push(page);y=top;
  }
  function reserve(space){
   if(y>top&&y+space>bottom)next();
  }
  function write(block){
   const {lines,style}=block,lead=style[2];
   let i=0;
   while(i<lines.length){
    const remaining=lines.length-i,capacity=Math.floor((bottom-y)/lead);
    if(capacity<Math.min(2,remaining)){next();continue}
    let count=Math.min(remaining,capacity);
    if(count>2&&remaining===count+1)count--; // avoid a single trailing line
    while(count--){
     const row=lines[i++];
     if(row.glyphs)page.push(text(row,style,y+style[1]));
     y+=lead;
    }
   }
  }
  write(wrap(report.title,title));
  for(const section of report.sections){
   const header=wrap(section.title,heading);
   const fields=section.fields.map(field=>{
    const name=wrap(field.label,label),value=wrap(field.value,body);
    return {name,value,start:name.height+Math.min(2,value.lines.length)*body[2]};
   });
   // Keep the section, first field label and start of its value together.
   reserve(13+header.height+10+(fields[0]?.start||0));
   if(y>top)y+=13;
   write(header);page.push(line(y+1));y+=10;
   for(const field of fields){
    reserve(field.start);write(field.name);write(field.value);y+=7;
   }
  }
  const uk=report.lang==='uk';
  const logo=wrap('OrthoTrauma',brand).lines[0];
  const legend=wrap(uk?'Клінічна документація':'Clinical documentation',running).lines[0];
  pages.forEach((commands,index)=>{
   const number=wrap((uk?'Сторінка ':'Page ')+(index+1)+' / '+pages.length,running).lines[0];
   commands.unshift(text(logo,brand,39),text(legend,running,39,true),line(48));
   commands.push(line(height-49),text(number,running,height-32,true));
  });
  return {pages,ids:[...used].sort((a,b)=>a-b)};
 }
 function unicodeMap(ids,characters){
  const parts=['/CIDInit /ProcSet findresource begin','12 dict begin','begincmap',
   '/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def',
   '/CMapName /OrthoUnicode def','/CMapType 2 def',
   '1 begincodespacerange','<0000> <ffff>','endcodespacerange'];
  for(let start=0;start<ids.length;start+=100){
   const group=ids.slice(start,start+100);
   parts.push(group.length+' beginbfchar');
   for(const id of group)parts.push('<'+hex(id)+'> <'+hex(characters[id])+'>');
   parts.push('endbfchar');
  }
  parts.push('endcmap','CMapName currentdict /CMap defineresource pop','end','end');
  return parts.join('\n');
 }
 function create(report){
  if(!report||!['uk','en'].includes(report.lang))throw new TypeError('Expected a localised document preview');
  const font=embedded(),{pages,ids}=layout(report,font);
  const encoder=new TextEncoder();
  const objects=[];
  const ref=id=>id+' 0 R';
  const object=(...parts)=>objects.push(parts);
  const stream=(content,attr='')=>{
   const data=typeof content==='string'?encoder.encode(content):content;
   return object('<< /Length '+data.length+' '+attr+'>>\nstream\n',data,'\nendstream');
  };
  const unicode=stream(unicodeMap(ids,font.characters));
  function register(name,face,bold){
   const file=stream(face.binary,'/Filter /FlateDecode /Length1 '+face.length+' ');
   const descriptor=object('<< /Type /FontDescriptor /FontName /'+name+
    ' /Flags 4 /FontBBox ['+face.box.join(' ')+'] /ItalicAngle 0 /Ascent '+face.ascent+
    ' /Descent '+face.descent+' /CapHeight '+face.cap+' /StemV '+(bold?125:80)+
    ' /FontFile2 '+ref(file)+' >>');
   const widths=ids.map(n=>n+' ['+face.widths[n]+']').join(' ');
   const cid=object('<< /Type /Font /Subtype /CIDFontType2 /BaseFont /'+name+
    ' /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >>'+
    ' /CIDToGIDMap /Identity /FontDescriptor '+ref(descriptor)+' /W ['+widths+'] >>');
   return object('<< /Type /Font /Subtype /Type0 /BaseFont /'+name+
    ' /Encoding /Identity-H /DescendantFonts ['+ref(cid)+'] /ToUnicode '+ref(unicode)+' >>');
  }
  const regular=register('OTNOTE+DejaVuSans',font.R,false);
  const bold=register('OTBOLD+DejaVuSans-Bold',font.B,true);
  const parent=object();
  const kids=pages.map(commands=>{
   const content=stream(commands.join('\n'));
   return ref(object('<< /Type /Page /Parent '+ref(parent)+' /Contents '+ref(content)+' >>'));
  });
  objects[parent-1]=['<< /Type /Pages /Count '+kids.length+' /Kids ['+kids.join(' ')+
   '] /MediaBox [0 0 '+width+' '+height+'] /Resources << /Font << /R '+ref(regular)+
   ' /B '+ref(bold)+' >> >> >>'];
  const catalog=object('<< /Type /Catalog /Pages '+ref(parent)+' /Lang ('+(report.lang==='uk'?'uk-UA':'en-GB')+') >>');
  // Accumulate offsets from byte lengths, not JS string lengths. Font data
  // is binary and every variable text run above contains only hex digits.
  const chunks=[],offsets=['0000000000 65535 f '];
  let length=0;
  function append(value){
   const data=typeof value==='string'?encoder.encode(value):value;
   length+=data.length;chunks.push(data);
  }
  append('%PDF-1.7\n%âãÏÓ\n');
  objects.forEach((parts,index)=>{
   offsets.push(String(length).padStart(10,'0')+' 00000 n ');
   append((index+1)+' 0 obj\n');parts.forEach(append);append('\nendobj\n');
  });
  const start=length;
  append('xref\n0 '+offsets.length+'\n'+offsets.join('\n')+'\ntrailer\n<< /Size '+offsets.length+
   ' /Root '+ref(catalog)+' >>\nstartxref\n'+start+'\n%%EOF\n');
  const result=new Uint8Array(length);
  let offset=0;
  for(const chunk of chunks){result.set(chunk,offset);offset+=chunk.length}
  return result;
 }
 return Object.freeze({create});
})();
