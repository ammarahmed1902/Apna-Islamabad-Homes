import fs from 'node:fs/promises';
const html=await fs.readFile('property-listing-research/source-html/sabzproperty-islamabad-sale.html','utf8');
const idx=html.indexOf('https://www.sabzproperty.com/property/36831');
console.log(idx);
console.log(html.slice(idx-1800,idx+2500).replace(/\s+/g,' '));
