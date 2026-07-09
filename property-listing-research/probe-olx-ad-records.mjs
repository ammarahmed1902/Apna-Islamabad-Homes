import fs from 'node:fs/promises';
const html = await fs.readFile('property-listing-research/source-html/olx.html', 'utf8');
for (const id of ['1115526091','1116488308','1116525492']) {
  let start = 0;
  console.log('\nID', id);
  while (true) {
    const idx = html.indexOf(id, start);
    if (idx === -1) break;
    console.log('idx', idx, html.slice(Math.max(0, idx - 250), idx + 800).replace(/\s+/g, ' '));
    start = idx + id.length;
    if (start > idx + 10 && start > 1000000) break;
  }
}
for (const term of ['adMap','searchResult','searchResults','listingData','adsByID','elements','data-testid="listing-card"','aria-label="Listing"']) {
  const idx = html.indexOf(term);
  console.log('\nterm', term, idx, idx >= 0 ? html.slice(Math.max(0, idx - 300), idx + 800).replace(/\s+/g, ' ') : '');
}
