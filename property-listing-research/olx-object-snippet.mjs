import fs from 'node:fs/promises';
const html=await fs.readFile('property-listing-research/source-html/olx.html','utf8');
const idx=html.indexOf('"externalID":"1115526091"');
console.log('idx',idx);
console.log(html.slice(idx-2500, idx+2500).replace(/\s+/g,' '));
