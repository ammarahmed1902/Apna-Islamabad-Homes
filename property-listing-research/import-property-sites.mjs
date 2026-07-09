import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const SOURCES = [
  { id: 'kunjee-islamabad-houses', website: 'Kunjee', url: 'https://kunjee.com/Sale/House/Islamabad' },
  { id: 'sabzproperty-islamabad-sale', website: 'SabzProperty', url: 'https://www.sabzproperty.com/properties/for/sale/in/Islamabad' },
  { id: 'olx-islamabad-houses', website: 'OLX Pakistan', url: 'https://www.olx.com.pk/islamabad_g4060615/houses_c1721' },
];

const root = process.cwd();
const htmlDir = path.join(root, 'property-listing-research', 'source-html');
const imageDir = path.join(root, 'public', 'source-property-images');
await fs.mkdir(htmlDir, { recursive: true });
await fs.mkdir(imageDir, { recursive: true });

function cleanText(value = '') {
  return String(value)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function absUrl(url, base) {
  if (!url) return '';
  return new URL(url.trim(), base).toString();
}

function slugify(value) {
  return cleanText(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'property';
}

function parsePriceNum(textOrNumber) {
  if (typeof textOrNumber === 'number') return textOrNumber;
  const text = cleanText(textOrNumber).toLowerCase().replace(/,/g, '');
  const match = text.match(/([0-9]+(?:\.[0-9]+)?)/);
  if (!match) return 0;
  const value = Number(match[1]);
  if (text.includes('crore')) return Math.round(value * 10000000);
  if (text.includes('lac') || text.includes('lakh')) return Math.round(value * 100000);
  if (text.includes('arab')) return Math.round(value * 1000000000);
  return Math.round(value);
}

function formatPrice(value) {
  if (!value) return 'Price on request';
  if (value >= 10000000) return `PKR ${(value / 10000000).toFixed(value % 10000000 ? 2 : 0).replace(/\.00$/, '')} Crore`;
  if (value >= 100000) return `PKR ${(value / 100000).toFixed(value % 100000 ? 2 : 0).replace(/\.00$/, '')} Lakh`;
  return `PKR ${value.toLocaleString('en-PK')}`;
}

function rewriteDescription(record) {
  const facts = [
    record.type ? `${record.type}` : 'Property',
    record.location ? `in ${record.location}` : '',
    record.area ? `with an area of ${record.area}` : '',
    record.beds ? `${record.beds} bedroom${record.beds === 1 ? '' : 's'}` : '',
    record.baths ? `${record.baths} bathroom${record.baths === 1 ? '' : 's'}` : '',
  ].filter(Boolean).join(', ');
  const amenities = record.amenities?.length ? ` Key features include ${record.amenities.slice(0, 6).join(', ')}.` : '';
  const sourceNote = record.sourceWebsite ? ` This listing was imported from ${record.sourceWebsite} for internal review and is shown in our website format after data normalization.` : '';
  return `${facts}. The property details, price, location, and available features have been organized for clear buyer review.${amenities}${sourceNote}`;
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
  return { status: res.status, text: await res.text(), contentType: res.headers.get('content-type') || '' };
}

function extractOlxHits(html) {
  const contentIdx = html.indexOf('"content":{"exhaustiveNbHits":true,"hits":[');
  if (contentIdx < 0) return [];
  const arrStart = html.indexOf('[', contentIdx);
  let depth = 0, inStr = false, esc = false, end = -1;
  for (let i = arrStart; i < html.length; i++) {
    const ch = html[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') inStr = true;
    else if (ch === '[') depth++;
    else if (ch === ']') {
      depth--;
      if (depth === 0) { end = i + 1; break; }
    }
  }
  if (end < 0) return [];
  return JSON.parse(html.slice(arrStart, end));
}

function olxImageUrl(photoId, ext = 'jpeg') {
  return photoId ? `https://images.olx.com.pk/thumbnails/${photoId}-400x300.${ext}` : '';
}

function normalizeOlx(html, source) {
  return extractOlxHits(html).slice(0, 12).map(hit => {
    const locationNames = (hit.location || []).map(x => x.name).filter(Boolean);
    const localLocation = locationNames.slice(2).join(', ') || locationNames.join(', ');
    const priceNum = Number(hit.extraFields?.price || 0);
    const area = hit.extraFields?.ft ? `${hit.extraFields.ft} ${String(hit.extraFields.ft_unit || '').replace(/^./, c => c.toUpperCase())}`.trim() : '';
    const bedsRaw = String(hit.extraFields?.rooms || '').replace(/\D/g, '');
    const bathsRaw = String(hit.extraFields?.bathrooms || '').replace(/\D/g, '');
    const imageUrls = (hit.photos || []).slice(0, 4).map(photo => olxImageUrl(photo.id, 'jpeg')).filter(Boolean);
    return {
      sourceWebsite: source.website,
      sourcePageUrl: source.url,
      externalListingId: hit.externalID,
      title: cleanText(hit.title),
      location: cleanText(localLocation),
      price: formatPrice(priceNum),
      priceNum,
      area,
      areaNum: Number(hit.area || hit.extraFields?.ft || 0),
      beds: bedsRaw ? Number(bedsRaw) : null,
      baths: bathsRaw ? Number(bathsRaw) : null,
      type: 'House',
      category: 'buy',
      amenities: [hit.extraFields?.furnished === 'yes' ? 'Furnished' : 'Unfurnished', 'Seller Contact Available'].filter(Boolean),
      agentName: cleanText(hit.user?.name || hit.account?.name || 'OLX seller'),
      contactInfo: hit.contactInfo?.roles?.includes('show_phone_number') ? 'Phone available on source listing' : 'Contact through source listing',
      listingUrl: `https://www.olx.com.pk/item/${hit.slug}-iid-${hit.externalID}`,
      sourceImageUrls: imageUrls,
      rawDescription: cleanText(hit.description),
    };
  });
}

function extractSabzCards(html, source) {
  const parts = html.split('<div class="p-item row"').slice(1, 13);
  return parts.map((part, index) => {
    const block = '<div class="p-item row"' + part;
    const link = absUrl(block.match(/href=["']([^"']*\/property\/[^"']+)["']/i)?.[1] || '', source.url);
    const id = link.match(/\/property\/(\d+)/)?.[1] || `sabz-${index + 1}`;
    const title = cleanText(block.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i)?.[1] || block.match(/alt=["']([^"']+)["']/i)?.[1] || 'Property for sale');
    const location = cleanText(block.match(/properties\/for\/sale\/city\/[^"']+['"][^>]*>([\s\S]*?)<\/a>/i)?.[1] || 'Islamabad');
    const agent = cleanText(block.match(/Agent:<\/span>\s*<span[^>]*>([\s\S]*?)<\/span>/i)?.[1] || 'SabzProperty agent');
    const details = cleanText(block.match(/<span class="project-beds">([\s\S]*?)<\/span>/i)?.[1] || '');
    const beds = Number(details.match(/(\d+)\s*Bed/i)?.[1] || '') || null;
    const baths = Number(details.match(/(\d+)\s*Bath/i)?.[1] || '') || null;
    const area = cleanText(details.match(/(?:Bath\s*)?(\d+(?:\.\d+)?\s*(?:Marla|Kanal|Square Feet|Sq\. Feet|Sq Feet))/i)?.[1] || '');
    const priceText = cleanText(block.match(/class="property-price"[^>]*>([\s\S]*?)<\/span>/i)?.[1] || '');
    const imageUrls = [...block.matchAll(/(?:data-lazy|src)=["']([^"']*\/assets\/content\/properties\/[^"']+)["']/gi)]
      .map(m => absUrl(m[1], source.url))
      .filter((url, pos, arr) => arr.indexOf(url) === pos)
      .slice(0, 4);
    return {
      sourceWebsite: source.website,
      sourcePageUrl: source.url,
      externalListingId: id,
      title,
      location,
      price: priceText ? `PKR ${priceText.replace(/^PKR:?\s*/i, '')}` : 'Price on request',
      priceNum: parsePriceNum(priceText),
      area,
      areaNum: Number(area.match(/[0-9.]+/)?.[0] || 0),
      beds,
      baths,
      type: /apartment|flat/i.test(title) ? 'Apartment' : 'House',
      category: 'buy',
      amenities: ['Verified Source Listing'].concat(/verified/i.test(block) ? ['Verified'] : []),
      agentName: agent,
      contactInfo: 'Contact through source listing',
      listingUrl: link,
      sourceImageUrls: imageUrls,
      rawDescription: title,
    };
  }).filter(record => record.listingUrl && record.sourceImageUrls.length > 0);
}

async function saveImage(url, fileBase) {
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`image ${res.status}`);
  const contentType = res.headers.get('content-type') || '';
  const buffer = Buffer.from(await res.arrayBuffer());
  if (buffer.length < 1000) throw new Error('image too small');
  const ext = contentType.includes('webp') ? 'webp' : contentType.includes('png') ? 'png' : 'jpg';
  const fileName = `${fileBase}.${ext}`;
  await fs.writeFile(path.join(imageDir, fileName), buffer);
  return { localPath: `/source-property-images/${fileName}`, bytes: buffer.length, sha256: crypto.createHash('sha256').update(buffer).digest('hex'), contentType };
}

const sourceReports = [];
const normalized = [];

for (const source of SOURCES) {
  try {
    const { status, text } = await fetchText(source.url);
    await fs.writeFile(path.join(htmlDir, `${source.id}.html`), text);
    sourceReports.push({ ...source, status, bytes: text.length });
    if (status !== 200) continue;
    if (source.id.startsWith('olx')) normalized.push(...normalizeOlx(text, source));
    if (source.id.startsWith('sabzproperty')) normalized.push(...extractSabzCards(text, source));
  } catch (error) {
    sourceReports.push({ ...source, status: 'error', error: error.message });
  }
}

const imported = [];
const imageAudit = [];
let nextId = 1001;
for (const record of normalized) {
  const id = nextId++;
  const slug = `${record.sourceWebsite.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${record.externalListingId}`;
  const gallery = [];
  const imageAttempts = [];
  for (const [idx, imageUrl] of record.sourceImageUrls.entries()) {
    try {
      const saved = await saveImage(imageUrl, `${slug}-${idx + 1}`);
      gallery.push(saved.localPath);
      imageAttempts.push({ sourceImageUrl: imageUrl, ok: true, ...saved });
    } catch (error) {
      imageAttempts.push({ sourceImageUrl: imageUrl, ok: false, error: error.message });
    }
  }
  const imageAuditStatus = gallery.length > 0 ? 'clean_original' : 'download_failed';
  const publicVisibility = gallery.length > 0 ? 'public' : 'blocked_no_source_image';
  const property = {
    id,
    title: record.title,
    location: record.location || 'Islamabad',
    price: record.price,
    priceNum: record.priceNum,
    type: record.type,
    category: record.category,
    beds: record.beds,
    baths: record.baths,
    area: record.area || 'Area not listed',
    areaNum: record.areaNum,
    badge: record.sourceWebsite,
    badge2: imageAuditStatus === 'clean_original' ? 'Source Image' : undefined,
    image: gallery[0] || '',
    imageAuditStatus,
    publicVisibility,
    yearBuilt: null,
    amenities: record.amenities,
    description: rewriteDescription(record),
    status: 'Imported Listing',
    gallery,
    sourceWebsite: record.sourceWebsite,
    sourceListingUrl: record.listingUrl,
    sourcePageUrl: record.sourcePageUrl,
    externalListingId: record.externalListingId,
    agentName: record.agentName,
    contactInfo: record.contactInfo,
  };
  imported.push(property);
  imageAudit.push({ propertyId: id, externalListingId: record.externalListingId, sourceWebsite: record.sourceWebsite, listingUrl: record.listingUrl, sourcePageUrl: record.sourcePageUrl, imageAuditStatus, publicVisibility, imageAttempts, rawDescription: record.rawDescription });
}

const generatedAt = new Date().toISOString();
const module = `// Generated by property-listing-research/import-property-sites.mjs on ${generatedAt}\n\nexport const IMPORT_SOURCE_REPORTS = ${JSON.stringify(sourceReports, null, 2)} as const;\n\nexport const IMPORTED_PROPERTIES = ${JSON.stringify(imported, null, 2)} as const;\n\nexport const IMPORTED_PROPERTY_SOURCE_AUDIT = ${JSON.stringify(imageAudit, null, 2)} as const;\n`;
await fs.writeFile(path.join(root, 'src', 'data', 'importedProperties.ts'), module);
await fs.writeFile(path.join(root, 'property-listing-research', 'imported_property_data.json'), JSON.stringify({ generatedAt, sourceReports, properties: imported, imageAudit }, null, 2));
console.log(JSON.stringify({ generatedAt, sourceReports, imported: imported.length, publicImages: imported.filter(x => x.image).length }, null, 2));
