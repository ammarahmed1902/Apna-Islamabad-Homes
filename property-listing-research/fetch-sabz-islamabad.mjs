import fs from 'node:fs/promises';
const url='https://www.sabzproperty.com/properties/for/sale/in/Islamabad';
const res=await fetch(url,{headers:{'user-agent':'Mozilla/5.0'}});
const text=await res.text();
await fs.writeFile('property-listing-research/source-html/sabzproperty-islamabad-sale.html', text);
console.log(res.status, text.length, text.slice(0,200).replace(/\s+/g,' '));
const links=[...text.matchAll(/href=["']([^"']*\/property\/[^"']+)["']/gi)].map(m=>m[1]);
console.log('property links', links.length, [...new Set(links)].slice(0,10));
for(const term of ['project_card-box','project_profile-info-name','recent-images','PKR','fa-bed','fa-bath','fa-building-o']){
 const idx=text.indexOf(term); console.log(term, idx, idx>=0?text.slice(Math.max(0,idx-300),idx+800).replace(/\s+/g,' '):'');
}
