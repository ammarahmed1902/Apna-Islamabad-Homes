import fs from 'node:fs/promises';
const olx = await fs.readFile('property-listing-research/source-html/olx.html', 'utf8');
const sabz = await fs.readFile('property-listing-research/source-html/sabzproperty.html', 'utf8');

console.log('OLX assignments');
for (const re of [/window\.__[^=]+=/g, /window\.[A-Z_]+\s*=/g, /window\['[^']+'\]\s*=/g]) {
  const found = [...olx.matchAll(re)].slice(0, 20).map(m => `${m[0]} @${m.index}`);
  console.log(found.join('\n'));
}
for (const term of ['"ads"', '"adIds"', '"ad_ids"', '"items"', '"listing"', '"search"', '"enabled":true,"params"']) {
  const idx = olx.indexOf(term);
  console.log('OLX term', term, idx, idx >= 0 ? olx.slice(Math.max(0, idx - 300), idx + 500).replace(/\s+/g, ' ') : '');
}

console.log('\nSabz likely blocks');
for (const term of ['property-box', 'property-list', 'featured', 'For Sale', 'PKR', 'Islamabad', 'bed', 'bath']) {
  const idx = sabz.toLowerCase().indexOf(term.toLowerCase());
  console.log('Sabz term', term, idx, idx >= 0 ? sabz.slice(Math.max(0, idx - 300), idx + 700).replace(/\s+/g, ' ') : '');
}
const hrefs = [...sabz.matchAll(/href=["']([^"']+)["'][^>]*>([^<]{0,120})/gi)]
  .map(m => ({ href: m[1], text: m[2].replace(/\s+/g, ' ').trim() }))
  .filter(x => /property|sale|islamabad|buy/i.test(x.href + ' ' + x.text))
  .slice(0, 80);
console.log('Sabz hrefs', hrefs);
