import { useState, useEffect } from 'react';
import { Link, useSearchParams } from '../router';
import {
  Search, Grid3X3, List, ChevronDown,
  TrendingUp, CheckCircle, Users, Award, Home, Shield,
  ArrowRight, X, Filter
} from 'lucide-react';
import PageHero from '../components/PageHero';
import PropertyCard from '../components/PropertyCard';
import TestimonialCard from '../components/TestimonialCard';
import CTABand from '../components/CTABand';
import OfficeMap from '../components/OfficeMap';
import FadeInSection from '../components/FadeInSection';
import { PROPERTIES, TESTIMONIALS } from '../data';
import PageMeta from '../components/PageMeta';
import { filterProperties, sortProperties, isPropertyVerified } from '../lib/propertyListings';

const WHY_BUY = [
  { icon: CheckCircle, title: 'Verified Listings', desc: 'All properties are legally verified and authenticated.' },
  { icon: Shield, title: 'No Hidden Charges', desc: 'Full transparency on all fees and transaction costs.' },
  { icon: Award, title: 'Legal Documentation', desc: 'Expert legal team handles all property documentation.' },
  { icon: TrendingUp, title: 'Investment Consultancy', desc: 'Expert guidance to maximize your investment returns.' },
  { icon: Home, title: 'Home Loan Assistance', desc: 'We connect you with leading banking partners.' },
  { icon: Users, title: 'Property Evaluation', desc: 'Accurate market-based property valuations.' },
];

const INVESTMENT_OPPORTUNITIES = PROPERTIES.filter(p => p.category === 'buy').slice(0, 3).map(p => ({
  id: p.id,
  title: p.title,
  roi: p.badge === 'Hot Property' ? 'High' : 'Live',
  from: p.price,
  desc: p.description,
  image: p.image,
}));

const GUIDES = [
  { title: 'How to Buy Property in Islamabad', desc: 'Step-by-step guide to navigating the Islamabad property market.' },
  { title: 'Property Verification Checklist', desc: 'Essential checks before finalizing any property purchase.' },
  { title: 'Investment Tips for First-Time Buyers', desc: 'Smart strategies to make the most of your first property investment.' },
];

const inventory = PROPERTIES.filter(property => property.category === 'buy');
const AREAS = [...new Set(inventory.flatMap(property =>
  property.location.split(',').map(part => part.trim()).filter(part => part && part !== 'Islamabad')
))].sort();
const PROP_TYPES = [...new Set(inventory.map(property => property.type))];
const STATUSES = [...new Set(inventory.flatMap(property => [property.badge, property.badge2]))]
  .filter((badge): badge is string => Boolean(badge));
const AMENITIES = [...new Set(inventory.flatMap(property => [...property.amenities]))].sort();

export default function BuyPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('Newest');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchMinPrice, setSearchMinPrice] = useState('');
  const [searchMaxPrice, setSearchMaxPrice] = useState('');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100);
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (showFilters) document.getElementById('close-filters')?.focus();
  }, [showFilters]);

  const closeFilters = () => {
    setShowFilters(false);
    requestAnimationFrame(() => document.getElementById('open-filters')?.focus());
  };

  const PER_PAGE = 9;

  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    setKeyword(q);
    setSearchLocation(q);
    setPage(1);
  }, [searchParams]);

  const invalidRange = Boolean(searchMinPrice && searchMaxPrice && Number(searchMinPrice) > Number(searchMaxPrice));
  const applySearch = () => {
    if (invalidRange) return;
    setKeyword(searchLocation.trim());
    if (searchLocation.trim()) {
      setSearchParams({ q: searchLocation.trim() });
    } else {
      setSearchParams({});
    }
    if (searchType) setSelectedTypes([searchType]);
    if (searchMinPrice) setMinPrice(Number(searchMinPrice));
    if (searchMaxPrice) setMaxPrice(Number(searchMaxPrice));
    setPage(1);
  };

  const filtered = filterProperties('buy', {
    keyword,
    selectedAreas,
    selectedTypes,
    selectedStatuses,
    selectedAmenities,
    minPrice,
    maxPrice,
  });

  const sorted = sortProperties(filtered, sortBy);
  const verifiedCount = filtered.filter(isPropertyVerified).length;

  const pageProps = sorted.slice(0, page * PER_PAGE);

  const toggle = (arr: string[], setArr: (v: string[]) => void, val: string) => {
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);
    setPage(1);
  };

  return (
    <main>
      <PageMeta
        title="Buying Property"
        description="Browse the latest buying property listings and verified sale opportunities in Islamabad."
      />
      <PageHero
        crumbs={[{ label: 'Buying Property' }]}
        title="Buying Property"
        subtitle="Latest sale listings with clean approved media and current property details."
        image={PROPERTIES[0]?.image}
      />

      <section className="section-pad">
        <div className="container-luxury">
          {/* Search Bar */}
          <div className="glass-panel p-6 mb-8 -mt-8 relative z-10 shadow-luxury-lg">
            <form onSubmit={event => { event.preventDefault(); applySearch(); }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input
                className="input-field"
                placeholder="Location"
                aria-label="Location"
                value={searchLocation}
                onChange={e => setSearchLocation(e.target.value)}
              />
              <select
                className="input-field"
                aria-label="Property type"
                value={searchType}
                onChange={e => { setSearchType(e.target.value); if (!e.target.value) setSelectedTypes([]); }}
              >
                <option value="">Property Type</option>
                {PROP_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <input
                className="input-field"
                placeholder="Min Price (Crore)"
                type="number" min="0" step="any"
                aria-label="Minimum price"
                value={searchMinPrice}
                onChange={e => { setSearchMinPrice(e.target.value); if (!e.target.value) setMinPrice(0); }}
              />
              <input
                className="input-field"
                placeholder="Max Price (Crore)"
                type="number" min="0" step="any"
                aria-label="Maximum price"
                value={searchMaxPrice}
                onChange={e => { setSearchMaxPrice(e.target.value); if (!e.target.value) setMaxPrice(100); }}
              />
              <button type="submit" className="btn-gold justify-center">
                <Search size={16} />
                Search Buying Property
              </button>
              {invalidRange && (
                <p className="col-span-full text-red-700" role="alert">Maximum price must be at least the minimum price.</p>
              )}
            </form>
          </div>

          {/* Filters + Results */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside id="filters" className={`${showFilters ? 'block' : 'hidden lg:block'} lg:w-72 flex-shrink-0`}>
              <div className="bg-white rounded-2xl shadow-luxury p-5">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-poppins font-bold text-[#0A2342]">Advanced Filters</h2>
                  <button
                    className="p-2 text-gray-600 hover:text-red-700 transition-colors lg:hidden"
                    onClick={closeFilters}
                    id="close-filters" aria-label="Close filters"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Keyword */}
                <div className="mb-5">
                  <label className="text-sm font-semibold text-[#0A2342] block mb-2" htmlFor="keywords">Keywords</label>
                  <input
                    className="input-field text-sm"
                    id="keywords" placeholder="Title or location"
                    value={keyword}
                    onChange={e => { setKeyword(e.target.value); setSearchLocation(e.target.value); setPage(1); }}
                  />
                </div>

                {/* Areas */}
                <div className="mb-5">
                  <label className="text-sm font-semibold text-[#0A2342] block mb-2">Area</label>
                  <div className="flex flex-wrap gap-2">
                    {AREAS.map(a => (
                      <button
                        key={a}
                        className={`text-xs px-3 py-2 rounded-full border transition-all ${selectedAreas.includes(a) ? 'bg-[#D4AF37] text-[#0A2342] border-[#D4AF37]' : 'border-gray-200 text-gray-600 hover:border-[#D4AF37]'}`}
                        onClick={() => toggle(selectedAreas, setSelectedAreas, a)}
                        aria-pressed={selectedAreas.includes(a)}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Property Type */}
                <div className="mb-5">
                  <label className="text-sm font-semibold text-[#0A2342] block mb-2">Property Type</label>
                  <div className="space-y-2">
                    {PROP_TYPES.map(t => (
                      <label key={t} className="flex min-h-8 items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-[#0A2342]">
                        <input
                          type="checkbox"
                          checked={selectedTypes.includes(t)}
                          onChange={() => {
                            setSearchType('');
                            toggle(selectedTypes, setSelectedTypes, t);
                          }}
                          className="rounded"
                        />
                        {t}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-5">
                  <label className="text-sm font-semibold text-[#0A2342] block mb-2">
                    Price Range: PKR {minPrice}-{maxPrice} Crore
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range" min={0} step={0.01} max={100} value={minPrice}
                      onChange={e => {
                        const value = Math.min(Number(e.target.value), maxPrice);
                        setMinPrice(value);
                        setSearchMinPrice(String(value));
                      }}
                      className="range-slider w-full"
                      aria-label="Minimum price in crore"
                    />
                    <input
                      type="range" min={0} step={0.01} max={100} value={maxPrice}
                      onChange={e => {
                        const value = Math.max(Number(e.target.value), minPrice);
                        setMaxPrice(value);
                        setSearchMaxPrice(String(value));
                      }}
                      className="range-slider w-full"
                      aria-label="Maximum price in crore"
                    />
                  </div>
                </div>

                {/* Status */}
                <div className="mb-5">
                  <label className="text-sm font-semibold text-[#0A2342] block mb-2">Status</label>
                  <div className="flex flex-wrap gap-2">
                    {STATUSES.map(s => (
                      <button
                        key={s}
                        className={`text-xs px-3 py-2 rounded-full border transition-all ${selectedStatuses.includes(s) ? 'bg-[#D4AF37] text-[#0A2342] border-[#D4AF37]' : 'border-gray-200 text-gray-600 hover:border-[#D4AF37]'}`}
                        onClick={() => toggle(selectedStatuses, setSelectedStatuses, s)}
                        aria-pressed={selectedStatuses.includes(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-[#0A2342] block mb-2">Amenities</label>
                  <div className="space-y-2">
                    {AMENITIES.map(a => (
                      <label key={a} className="flex min-h-8 items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-[#0A2342]">
                        <input
                          type="checkbox"
                          checked={selectedAmenities.includes(a)}
                          onChange={() => toggle(selectedAmenities, setSelectedAmenities, a)}
                        />
                        {a}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    className="btn-gold flex-1 justify-center text-sm py-2.5 lg:hidden"
                    onClick={closeFilters}
                  >
                    Apply Filters
                  </button>
                  <button
                    type="button"
                    className="btn-outline-navy flex-1 justify-center text-sm py-2.5"
                    onClick={() => {
                      setSelectedAreas([]);
                      setSelectedTypes([]);
                      setSelectedStatuses([]);
                      setSelectedAmenities([]);
                      setKeyword('');
                      setMinPrice(0);
                      setMaxPrice(100);
                      setSearchLocation('');
                      setSearchType('');
                      setSearchMinPrice('');
                      setSearchMaxPrice('');
                      setPage(1);
                      setSearchParams({});
                    }}
                  >
                    Reset
                  </button>
                </div>
              </div>
            </aside>

            {/* Results */}
            <div className="flex-1 min-w-0">
              <h2 className="sr-only">Property results</h2>
              {/* Results header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <button
                    className="lg:hidden btn-outline-navy text-sm py-2.5 px-4 flex items-center gap-2"
                    id="open-filters" aria-controls="filters" aria-expanded={showFilters}
                    onClick={() => setShowFilters(true)}
                  >
                    <Filter size={15} />
                    Filters
                  </button>
                  <p className="text-gray-600 text-sm" aria-live="polite">
                    Showing <span className="font-semibold text-[#0A2342]">{filtered.length}</span>{' '}
                    {filtered.length === 1 ? 'property' : 'properties'}
                    {verifiedCount > 0 && (
                      <span className="text-gray-600"> ({verifiedCount} verified)</span>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
                  <select
                    className="input-field text-sm py-2 pr-8 flex-1 min-w-[140px] sm:w-auto sm:flex-none sm:min-w-0"
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    aria-label="Sort by"
                  >
                    {['Newest', 'Price Low-High', 'Price High-Low', 'Most Popular', 'Largest Area'].map(o => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                  <div className="flex border border-gray-200 rounded-xl overflow-hidden">
                    <button
                      className={`p-2.5 transition-colors ${viewMode === 'grid' ? 'bg-[#0A2342] text-white' : 'text-gray-500 hover:bg-gray-50'}`}
                      onClick={() => setViewMode('grid')}
                      aria-pressed={viewMode === 'grid'}
                      aria-label="Grid view"
                    >
                      <Grid3X3 size={16} />
                    </button>
                    <button
                      className={`p-2.5 transition-colors ${viewMode === 'list' ? 'bg-[#0A2342] text-white' : 'text-gray-500 hover:bg-gray-50'}`}
                      onClick={() => setViewMode('list')}
                      aria-pressed={viewMode === 'list'}
                      aria-label="List view"
                    >
                      <List size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Property Grid */}
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                {pageProps.map((p, i) => (
                  <FadeInSection key={p.id} delay={i * 60}>
                    <PropertyCard property={p} />
                  </FadeInSection>
                ))}
              </div>

              {pageProps.length < sorted.length && (
                <div className="text-center mt-10">
                  <button className="btn-navy" onClick={() => setPage(p => p + 1)}>
                    Load More Properties
                    <ChevronDown size={16} />
                  </button>
                </div>
              )}

              {pageProps.length === 0 && (
                <div className="text-center py-20 text-gray-600">
                  <Search size={48} className="mx-auto mb-4 opacity-30" />
                  <p className="text-lg font-medium">No buying properties found</p>
                  <p className="text-sm">Try adjusting your filters</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* INVESTMENT OPPORTUNITIES */}
      <FadeInSection>
        <section className="section-pad bg-[#F8F9FB]">
          <div className="container-luxury">
            <div className="text-center mb-12">
              <p className="text-gold-ink font-semibold text-sm uppercase tracking-widest mb-2">ROI Focused</p>
              <h2 className="font-poppins font-bold text-[#0A2342] text-3xl md:text-4xl mb-3">Latest Property Opportunities</h2>
              <div className="gold-divider mt-2" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {INVESTMENT_OPPORTUNITIES.map((inv, i) => (
                <FadeInSection key={inv.title} delay={i * 100}>
                  <div className="card-luxury group overflow-hidden">
                    <div className="relative h-44 overflow-hidden">
                      <img src={inv.image} alt={inv.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A2342]/80 to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <span className="bg-[#D4AF37] text-[#0A2342] font-bold text-sm px-3 py-1 rounded-full">ROI {inv.roi}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-poppins font-bold text-[#0A2342] mb-1">{inv.title}</h3>
                      <p className="text-gray-500 text-sm mb-3">{inv.desc}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-gold-ink font-bold">From {inv.from}</span>
                        <Link to={`/property/${inv.id}`} className="text-sm font-semibold text-[#0A2342] hover:text-[#795d08] flex items-center gap-1 transition-colors">
                          Explore <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* WHY BUY WITH US */}
      <FadeInSection>
        <section className="section-pad">
          <div className="container-luxury">
            <div className="text-center mb-12">
              <p className="text-gold-ink font-semibold text-sm uppercase tracking-widest mb-2">Our Promise</p>
              <h2 className="font-poppins font-bold text-[#0A2342] text-3xl md:text-4xl mb-3">Why Buy With Us?</h2>
              <div className="gold-divider mt-2" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_BUY.map((item, i) => (
                <FadeInSection key={item.title} delay={i * 80}>
                  <div className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm hover:shadow-luxury transition-all border border-gray-50">
                    <div className="w-11 h-11 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon size={20} className="text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="font-poppins font-semibold text-[#0A2342] mb-1 text-sm">{item.title}</h3>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* BUYING GUIDE */}
      <FadeInSection>
        <section className="section-pad">
          <div className="container-luxury">
            <div className="text-center mb-12">
              <p className="text-gold-ink font-semibold text-sm uppercase tracking-widest mb-2">Resources</p>
              <h2 className="font-poppins font-bold text-[#0A2342] text-3xl md:text-4xl mb-3">Buying Guide</h2>
              <div className="gold-divider mt-2" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GUIDES.map((g, i) => (
                <FadeInSection key={g.title} delay={i * 80}>
                  <div className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-luxury hover:-translate-y-1 transition-all border border-gray-50 text-center">
                    <div className="w-12 h-12 bg-[#0A2342] rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Award size={20} className="text-[#D4AF37]" />
                    </div>
                    <h3 className="font-poppins font-semibold text-[#0A2342] mb-2 text-sm">{g.title}</h3>
                    <p className="text-gray-500 text-sm mb-4">{g.desc}</p>
                    <Link to="/blog" className="text-sm font-semibold text-gold-ink hover:text-[#0A2342] transition-colors flex items-center justify-center gap-1">
                      Browse Articles <ArrowRight size={13} />
                    </Link>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* TESTIMONIALS */}
      <FadeInSection>
        <section className="section-pad bg-[#F8F9FB]">
          <div className="container-luxury">
            <div className="text-center mb-12">
              <h2 className="font-poppins font-bold text-[#0A2342] text-3xl md:text-4xl mb-3">What Our Buyers Say</h2>
              <div className="gold-divider mt-2" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.slice(0, 3).map((t, i) => (
                <FadeInSection key={t.id} delay={i * 100}>
                  <TestimonialCard testimonial={t} />
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      <CTABand
        title="Can't Find the Right Property?"
        subtitle="Let our experts find the perfect property based on your requirements."
        primaryLabel="Talk to an Expert"
        primaryPath="/contact"
        secondaryLabel="Request a Callback"
        secondaryPath="/contact"
      />

      <OfficeMap />
    </main>
  );
}
