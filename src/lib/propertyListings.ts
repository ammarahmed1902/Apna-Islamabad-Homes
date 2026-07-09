import { PROPERTIES } from '../data';

export type PropertyCategory = 'buy' | 'rent' | 'commercial';
export type Property = (typeof PROPERTIES)[number];

export interface ListingFilters {
  keyword: string;
  selectedAreas: string[];
  selectedTypes: string[];
  selectedStatuses: string[];
  selectedAmenities: string[];
  minPrice: number;
  maxPrice: number;
}

export function isPropertyVerified(p: { badge?: string; badge2?: string }) {
  return p.badge === 'Verified' || p.badge2 === 'Verified';
}

export function amenityMatches(propertyAmenities: readonly string[], filterAmenity: string) {
  const norm = (s: string) => s.toLowerCase().replace(/^swimming /, '');
  return propertyAmenities.some(
    a => norm(a).includes(norm(filterAmenity)) || norm(filterAmenity).includes(norm(a)),
  );
}

export function filterProperties(category: PropertyCategory, filters: ListingFilters) {
  const pool = PROPERTIES.filter(p => p.category === category);

  return pool.filter(p => {
    const kw = filters.keyword.toLowerCase();
    const kwMatch =
      !kw ||
      p.title.toLowerCase().includes(kw) ||
      p.location.toLowerCase().includes(kw);

    const typeMatch =
      filters.selectedTypes.length === 0 || filters.selectedTypes.includes(p.type);

    const areaMatch =
      filters.selectedAreas.length === 0 ||
      filters.selectedAreas.some(a => p.location.toLowerCase().includes(a.toLowerCase()));

    const statusMatch =
      filters.selectedStatuses.length === 0 ||
      (p.badge && filters.selectedStatuses.includes(p.badge)) ||
      (p.badge2 && filters.selectedStatuses.includes(p.badge2));

    const priceMatch =
      category === 'rent'
        ? p.priceNum >= filters.minPrice && p.priceNum <= filters.maxPrice
        : (() => {
            const priceCrore = p.priceNum / 10_000_000;
            return priceCrore >= filters.minPrice && priceCrore <= filters.maxPrice;
          })();

    const amenityMatch =
      filters.selectedAmenities.length === 0 ||
      filters.selectedAmenities.every(a => amenityMatches(p.amenities, a));

    return kwMatch && typeMatch && areaMatch && statusMatch && priceMatch && amenityMatch;
  });
}

export function sortProperties(properties: Property[], sortBy: string) {
  return [...properties].sort((a, b) => {
    if (sortBy === 'Price Lowâ€“High') return a.priceNum - b.priceNum;
    if (sortBy === 'Price Highâ€“Low') return b.priceNum - a.priceNum;
    if (sortBy === 'Largest Area') return (b.areaNum ?? 0) - (a.areaNum ?? 0);
    if (sortBy === 'Most Popular') {
      const popularity = (p: Property) =>
        (p.badge === 'Featured' ? 3 : 0) +
        (p.badge2 === 'Featured' ? 3 : 0) +
        (p.badge === 'Hot Property' || p.badge2 === 'Hot Property' ? 2 : 0) +
        (isPropertyVerified(p) ? 1 : 0);
      return popularity(b) - popularity(a);
    }
    return b.id - a.id;
  });
}

export function listingPathForCategory(category: PropertyCategory) {
  if (category === 'rent') return '/buy';
  if (category === 'commercial') return '/commercial';
  return '/buy';
}
