import fs from 'node:fs/promises';
const data = JSON.parse(await fs.readFile('property-listing-research/imported_property_data.json', 'utf8'));
function publicDescription(property) {
  const facts = [
    property.type || 'Property',
    property.location ? `in ${property.location}` : '',
    property.area ? `with an area of ${property.area}` : '',
    property.beds ? `${property.beds} bedroom${property.beds === 1 ? '' : 's'}` : '',
    property.baths ? `${property.baths} bathroom${property.baths === 1 ? '' : 's'}` : '',
  ].filter(Boolean).join(', ');
  const amenities = property.amenities?.length ? ` Key features include ${property.amenities.filter(a => !/source|verified/i.test(a)).slice(0, 5).join(', ') || 'verified listing details'}.` : '';
  return `${facts}. The price, location, property size, bedroom count, bathroom count, and available features have been organized in clean wording for buyer review.${amenities}`;
}
const publicProperties = data.properties.map(property => ({
  id: property.id,
  title: property.title,
  location: property.location,
  price: property.price,
  priceNum: property.priceNum,
  type: property.type,
  category: property.category,
  beds: property.beds,
  baths: property.baths,
  area: property.area,
  areaNum: property.areaNum,
  badge: 'Imported',
  badge2: property.image ? 'Source Image' : undefined,
  image: property.image,
  imageAuditStatus: property.imageAuditStatus,
  publicVisibility: property.publicVisibility,
  yearBuilt: null,
  amenities: property.amenities.filter(a => !/source/i.test(a)),
  description: publicDescription(property),
  status: property.status,
  gallery: property.gallery,
  agentName: property.agentName,
  contactInfo: property.contactInfo,
}));
const audit = data.imageAudit.map(item => ({
  ...item,
  sourceWebsite: item.sourceWebsite,
  listingUrl: item.listingUrl,
  sourcePageUrl: item.sourcePageUrl,
}));
const generatedAt = new Date().toISOString();
await fs.writeFile('src/data/importedProperties.ts', `// Generated public listing data. Source URLs are kept in src/admin/importedPropertySourceAudit.ts.\n// Last generated ${generatedAt}\n\nexport const IMPORTED_PROPERTIES = ${JSON.stringify(publicProperties, null, 2)} as const;\n`);
await fs.writeFile('src/admin/importedPropertySourceAudit.ts', `// Generated admin-only import audit. Do not render these source URLs on public pages.\n// Last generated ${generatedAt}\n\nexport const IMPORT_SOURCE_REPORTS = ${JSON.stringify(data.sourceReports, null, 2)} as const;\n\nexport const IMPORTED_PROPERTY_SOURCE_AUDIT = ${JSON.stringify(audit, null, 2)} as const;\n`);
console.log(JSON.stringify({ publicProperties: publicProperties.length, adminAudit: audit.length }, null, 2));
