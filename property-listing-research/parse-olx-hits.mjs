import fs from 'node:fs/promises';
const html=await fs.readFile('property-listing-research/source-html/olx.html','utf8');
const contentIdx=html.indexOf('"content":{"exhaustiveNbHits":true,"hits":[');
if(contentIdx<0) throw new Error('content hits not found');
const arrStart=html.indexOf('[', contentIdx);
let depth=0, inStr=false, esc=false, end=-1;
for(let i=arrStart;i<html.length;i++){
  const ch=html[i];
  if(inStr){ if(esc) esc=false; else if(ch==='\\') esc=true; else if(ch==='"') inStr=false; continue; }
  if(ch==='"') { inStr=true; continue; }
  if(ch==='[') depth++;
  else if(ch===']'){ depth--; if(depth===0){ end=i+1; break; }}
}
const hits=JSON.parse(html.slice(arrStart,end));
console.log('hits', hits.length);
for(const h of hits.slice(0,5)){
  console.log({externalID:h.externalID,title:h.title,slug:h.slug,price:h.extraFields?.price,rooms:h.extraFields?.rooms,bathrooms:h.extraFields?.bathrooms,area:h.extraFields?.ft,unit:h.extraFields?.ft_unit,photo:h.coverPhoto?.id,photos:h.photos?.length,seller:h.user?.name || h.account?.name, location:h.location?.map(x=>x.name).join(' > ')});
}
