'use strict';
// Editable WordprocessingML in a deterministic, uncompressed OPC package.
// The only report-specific bytes are in the document and its language style.
// No storage, clock, network, author details, third-party scripts or native API.
globalThis.OrthoDocx=(()=>{
 const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 const word='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
 const rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
 const pkg='http://schemas.openxmlformats.org/package/2006/';
 const mime='application/vnd.openxmlformats-officedocument.wordprocessingml.';
 const ink='142A3B',accent='006C67',slate='395367',hairline='B9CFD4';
 const a4={width:11906,height:16838,side:1150,vertical:1360};
 const utf8=new TextEncoder();

 // Classic ZIP with fixed part names, no data descriptors, encryption or ZIP64.
 const table=new Uint32Array(256);
 for(let i=0;i<table.length;i++){
  let n=i;
  for(let j=0;j<8;j++)n=(n>>>1)^((n&1)?0xedb88320:0);
  table[i]=n;
 }
 function crc32(bytes){
  let n=0xffffffff;
  for(const b of bytes)n=(n>>>8)^table[(n^b)&255];
  return (n^0xffffffff)>>>0;
 }
 function pack(files){
  const entries=Object.entries(files).map(([name,body])=>({
   path:utf8.encode(name),data:utf8.encode(body)
  }));
  const size=entries.reduce((n,e)=>n+30+46+2*e.path.length+e.data.length,22);
  if(size>0xffffffff)throw new RangeError('DOCX exceeds ZIP32 capacity');
  const bytes=new Uint8Array(size),view=new DataView(bytes.buffer);
  let pos=0;
  function u16(n){view.setUint16(pos,n,true);pos+=2}
  function u32(n){view.setUint32(pos,n,true);pos+=4}
  function append(data){bytes.set(data,pos);pos+=data.length}
  function descriptor(e){
   u16(20);u16(0x0800);u16(0);                // version, UTF-8, stored
   u16(0);u16(0x21);                           // ZIP epoch, never the case date
   u32(e.crc);u32(e.data.length);u32(e.data.length);
   u16(e.path.length);u16(0);
  }
  for(const e of entries){
   e.offset=pos;e.crc=crc32(e.data);
   u32(0x04034b50);descriptor(e);append(e.path);append(e.data);
  }
  const start=pos;
  for(const e of entries){
   u32(0x02014b50);u16(20);descriptor(e);
   u16(0);u16(0);u16(0);u32(0);u32(e.offset);append(e.path);
  }
  const length=pos-start;
  u32(0x06054b50);u16(0);u16(0);u16(entries.length);u16(entries.length);
  u32(length);u32(start);u16(0);
  return bytes;
 }

 // All user text stays in w:t nodes. Mark illegal XML controls visibly instead
 // of silently joining numbers on either side of them. Preserve handwriting
 // such as leading spaces, blank lines, tabs and non-BMP Unicode characters.
 function run(text){
  if(typeof text!=='string')throw new TypeError('Expected plain text in the document preview');
  const safe=text.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'\ufffd')
   .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const open='<w:t xml:space="preserve">',close='</w:t>';
  return '<w:r>'+open+safe.replace(/\r\n?|\n|\t/g,c=>close+(c==='\t'?'<w:tab/>':'<w:br/>')+open)+close+'</w:r>';
 }
 function paragraph(style,content){
  return '<w:p><w:pPr><w:pStyle w:val="'+style+'"/></w:pPr>'+content+'</w:p>';
 }
 function pageField(code){
  return '<w:r><w:fldChar w:fldCharType="begin" w:dirty="true"/></w:r>'+
   '<w:r><w:instrText xml:space="preserve"> '+code+' </w:instrText></w:r>'+
   '<w:r><w:fldChar w:fldCharType="separate"/></w:r>'+run('1')+
   '<w:r><w:fldChar w:fldCharType="end"/></w:r>';
 }
 function part(tag,body){
  return xml+'<w:'+tag+' xmlns:w="'+word+'" xmlns:r="'+rel+'">'+body+'</w:'+tag+'>';
 }
 const border=side=>'<w:pBdr><w:'+side+' w:val="single" w:sz="5" w:space="5" w:color="'+hairline+'"/></w:pBdr>';
 const spacing=(before,after,line=260)=>'<w:spacing w:before="'+before+'" w:after="'+after+'" w:line="'+line+'" w:lineRule="auto"/>';
 function style(id,name,next,layout,size,colour,bold=false){
  return '<w:style w:type="paragraph" w:styleId="'+id+'"><w:name w:val="'+name+'"/>'+
   '<w:basedOn w:val="Normal"/><w:next w:val="'+next+'"/><w:qFormat/>'+
   '<w:pPr>'+layout+'</w:pPr><w:rPr>'+(bold?'<w:b/>':'')+'<w:color w:val="'+colour+'"/>'+
   '<w:sz w:val="'+size+'"/><w:szCs w:val="'+size+'"/></w:rPr></w:style>';
 }
 function styles(uk){
  // Heading → label → start of value stay together. Long values may run
  // across pages. No text boxes, fixed-height rows or manual page breaks.
  const keep='<w:keepNext/><w:keepLines/>';
  const width=a4.width-2*a4.side;
  return part('styles',
   '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/>'+
    '<w:qFormat/><w:pPr><w:widowControl/>'+spacing(0,115,267)+'</w:pPr>'+
    '<w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>'+
    '<w:color w:val="'+ink+'"/><w:sz w:val="23"/><w:szCs w:val="23"/>'+
    '<w:lang w:val="'+(uk?'uk-UA':'en-GB')+'"/></w:rPr></w:style>'+
   style('Title','Title','Heading1',keep+spacing(0,40,245),42,ink,true)+
   style('Heading1','heading 1','NoteLabel',keep+border('bottom')+spacing(195,160)+'<w:outlineLvl w:val="0"/>',27,accent,true)+
   style('NoteLabel','Field label','Normal',keep+spacing(40,5,246),21,slate,true)+
   style('NoteHeader','Note header','NoteHeader',border('bottom')+
    '<w:tabs><w:tab w:val="right" w:pos="'+width+'"/></w:tabs>'+spacing(0,0),19,accent,true)+
   style('NoteFooter','Note footer','NoteFooter',border('top')+spacing(0,0)+'<w:jc w:val="right"/>',18,slate));
 }
 function documentXml(report){
  const body=[paragraph('Title',run(report.title))];
  for(const section of report.sections){
   body.push(paragraph('Heading1',run(section.title)));
   for(const field of section.fields){
    body.push(paragraph('NoteLabel',run(field.label)),paragraph('Normal',run(field.value)));
   }
  }
  body.push('<w:sectPr><w:headerReference w:type="default" r:id="rHeader"/>'+
   '<w:footerReference w:type="default" r:id="rFooter"/>'+
   '<w:pgSz w:w="'+a4.width+'" w:h="'+a4.height+'"/>'+
   '<w:pgMar w:top="'+a4.vertical+'" w:right="'+a4.side+'" w:bottom="'+a4.vertical+'" w:left="'+a4.side+
    '" w:header="655" w:footer="655" w:gutter="0"/></w:sectPr>');
  return part('document','<w:body>'+body.join('')+'</w:body>');
 }
 function relationships(entries){
  return xml+'<Relationships xmlns="'+pkg+'relationships">'+
   entries.map(([id,type,path])=>'<Relationship Id="'+id+'" Type="'+rel+'/'+type+'" Target="'+path+'"/>').join('')+
   '</Relationships>';
 }
 function create(report){
  if(!report||!['uk','en'].includes(report.lang))throw new TypeError('Expected a localised document preview');
  const uk=report.lang==='uk';
  const parts=[
   ['rStyles','styles','styles.xml'],['rHeader','header','header1.xml'],['rFooter','footer','footer1.xml']
  ];
  return pack({
   '[Content_Types].xml':xml+'<Types xmlns="'+pkg+'content-types">'+
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
    '<Default Extension="xml" ContentType="application/xml"/>'+
    '<Override PartName="/word/document.xml" ContentType="'+mime+'document.main+xml"/>'+
    parts.map(([,type,path])=>'<Override PartName="/word/'+path+'" ContentType="'+mime+type+'+xml"/>').join('')+'</Types>',
   '_rels/.rels':relationships([['rDoc','officeDocument','word/document.xml']]),
   'word/_rels/document.xml.rels':relationships(parts),
   'word/document.xml':documentXml(report),
   'word/styles.xml':styles(uk),
   'word/header1.xml':part('hdr',paragraph('NoteHeader',run('OrthoTrauma\t'+(uk?'Клінічна документація':'Clinical documentation')))),
   'word/footer1.xml':part('ftr',paragraph('NoteFooter',run(uk?'Сторінка ':'Page ')+pageField('PAGE')+run(' / ')+pageField('NUMPAGES')))
  });
 }
 return Object.freeze({create});
})();
