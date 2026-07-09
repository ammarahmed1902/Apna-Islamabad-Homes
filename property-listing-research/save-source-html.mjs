import fs from 'node:fs/promises';
const sources = [
  ['kunjee', 'https://kunjee.com/Sale/House/Islamabad'],
  ['sabzproperty', 'https://www.sabzproperty.com/'],
  ['olx', 'https://www.olx.com.pk/islamabad_g4060615/houses_c1721'],
];
await fs.mkdir('property-listing-research/source-html', { recursive: true });
for (const [name, url] of sources) {
  try {
    const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
    const text = await res.text();
    await fs.writeFile(`property-listing-research/source-html/${name}.html`, text);
    console.log(name, res.status, text.length);
  } catch (error) {
    console.log(name, 'error', error.message);
  }
}
