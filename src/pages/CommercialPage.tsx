import { useState, useEffect } from 'react';
import { useSearchParams } from '../router';
import { Search, BarChart3 } from 'lucide-react';
import PageHero from '../components/PageHero';
import PropertyCard from '../components/PropertyCard';
import CTABand from '../components/CTABand';
import OfficeMap from '../components/OfficeMap';
import FadeInSection from '../components/FadeInSection';
import AnimatedCounter from '../components/AnimatedCounter';
import PageMeta from '../components/PageMeta';
import { PROPERTIES } from '../data';
import { sortProperties } from '../lib/propertyListings';

function getAllCommercialListings() {
  return PROPERTIES.filter(p => p.category === 'commercial');
}

const GUIDES = [
  { title: 'Commercial Listing Review', desc: 'Compare location, size, price, legal status and image quality before shortlisting.' },
  { title: 'Location Quality Check', desc: 'Prioritize commercial zones such as Blue Area, The Centaurus, malls, and mixed-use towers.' },
  { title: 'Image Verification', desc: 'Each card uses clean local media selected for professional website display.' },
];

export default function CommercialPage() {
  const allCommercialListings = getAllCommercialListings();
  const [searchParams, setSearchParams] = useSearchParams();
  const [propType, setPropType] = useState('');
  const [location, setLocation] = useState('');
  const [minArea, setMinArea] = useState('');
  const [sortBy, setSortBy] = useState('Newest');
  const heroImage = allCommercialListings[0]?.image ?? PROPERTIES[0]?.image;

  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    setLocation(q);
  }, [searchParams]);

  const applySearch = () => setSearchParams(location.trim() ? { q: location.trim() } : {});

  const filtered = allCommercialListings.filter(p => {
    const kw = location.trim().toLowerCase();
    const kwMatch = !kw || p.title.toLowerCase().includes(kw) || p.location.toLowerCase().includes(kw);
    const typeMatch = !propType || p.type === propType;
    const areaMatch = !minArea || (p.areaNum ?? 0) >= Number(minArea);
    return kwMatch && typeMatch && areaMatch;
  });

  const sorted = sortProperties(filtered, sortBy);
  const grouped = ['Commercial Apartment', 'Shop', 'Commercial'].map(type => ({
    type,
    listings: allCommercialListings.filter(p => p.type === type),
  })).filter(group => group.listings.length > 0);

  return (
    <main>
      <PageMeta
        title="Commercial Properties"
        description="Latest commercial-location listings for Islamabad."
        image={heroImage}
      />
      <PageHero
        crumbs={[{ label: 'Commercial Properties' }]}
        title="Commercial Properties in Islamabad"
        subtitle="Commercial-location listings updated with clean approved media and current property details."
        image={heroImage}
      />

      <section className="py-8 bg-white shadow-sm">
        <div className="container-luxury">
          <div className="glass-panel p-6 shadow-luxury-lg">
            <form onSubmit={event => { event.preventDefault(); applySearch(); }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-4">
              <select className="input-field" aria-label="Property type" value={propType} onChange={e => setPropType(e.target.value)}>
                <option value="">Property Type</option>
                <option value="Commercial Apartment">Commercial Apartment</option>
                <option value="Shop">Shop</option>
                <option value="Commercial">Commercial</option>
              </select>
              <input className="input-field" placeholder="Location" aria-label="Location" value={location} onChange={e => setLocation(e.target.value)} />
              <input className="input-field" placeholder="Min Area (sq m)" type="number" min="0" step="any" aria-label="Minimum area" value={minArea} onChange={e => setMinArea(e.target.value)} />
              <select className="input-field sm:col-span-2 lg:col-span-1" aria-label="Sort by" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                {['Newest', 'Price Low-High', 'Price High-Low', 'Largest Area', 'Most Popular'].map(o => <option key={o}>{o}</option>)}
              </select>
              <button type="submit" className="btn-gold justify-center">
                <Search size={16} /> Search Commercial
              </button>
            </form>
          </div>
        </div>
      </section>

      <FadeInSection>
        <section className="section-pad">
          <div className="container-luxury">
            <div className="text-center mb-12">
              <p className="text-gold-ink font-semibold text-sm uppercase tracking-widest mb-2">Latest Listings</p>
              <h2 className="font-poppins font-bold text-[#0A2342] text-3xl md:text-4xl mb-3" id="listings" tabIndex={-1}>Commercial Properties</h2>
              <p className="text-gray-500 text-sm mt-2" aria-live="polite">Showing {sorted.length} {sorted.length === 1 ? 'listing' : 'listings'}</p>
              <div className="gold-divider mt-2" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {sorted.length > 0 ? sorted.map((p, i) => (
                <FadeInSection key={p.id} delay={i * 100}><PropertyCard property={p} /></FadeInSection>
              )) : (
                <div className="col-span-full text-center py-16 text-gray-600"><Search size={40} className="mx-auto mb-3 opacity-30" /><p>No commercial properties match your search.</p></div>
              )}
            </div>
          </div>
        </section>
      </FadeInSection>

      {grouped.map((group, ri) => (
        <FadeInSection key={group.type}>
          <section className={`section-pad ${ri % 2 === 0 ? 'bg-[#F8F9FB]' : 'bg-white'}`}>
            <div className="container-luxury">
              <div className="mb-8">
                <p className="text-gold-ink font-semibold text-sm uppercase tracking-widest mb-2">{group.type}</p>
                <h2 className="font-poppins font-bold text-[#0A2342] text-2xl md:text-3xl">{group.type} Listings</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.listings.map(p => <PropertyCard key={p.id} property={p} />)}
              </div>
            </div>
          </section>
        </FadeInSection>
      ))}

      <section className="bg-[#0A2342] py-16">
        <div className="container-luxury">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { end: allCommercialListings.length, suffix: '', label: 'Live Commercial Listings' },
              { end: 100, suffix: '%', label: 'Apna Islamabad Homes Image Match' },
              { end: 3, suffix: '+', label: 'Commercial Zones' },
              { end: 24, suffix: '', label: 'Total New Listings' },
            ].map((stat, i) => (
              <FadeInSection key={stat.label} delay={i * 100}>
                <div><div className="font-poppins font-bold text-[#D4AF37] text-2xl sm:text-3xl md:text-4xl mb-2"><AnimatedCounter end={stat.end} suffix={stat.suffix} /></div><div className="text-white/70">{stat.label}</div></div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <FadeInSection>
        <section className="section-pad">
          <div className="container-luxury">
            <div className="text-center mb-12">
              <p className="text-gold-ink font-semibold text-sm uppercase tracking-widest mb-2">Review Checklist</p>
              <h2 className="font-poppins font-bold text-[#0A2342] text-3xl md:text-4xl mb-3">Commercial Listing Guide</h2>
              <div className="gold-divider mt-2" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GUIDES.map((g, i) => (
                <FadeInSection key={g.title} delay={i * 80}>
                  <div className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-luxury hover:-translate-y-1 transition-all border border-gray-50 text-center">
                    <div className="w-12 h-12 bg-[#0A2342] rounded-2xl flex items-center justify-center mx-auto mb-4"><BarChart3 size={20} className="text-[#D4AF37]" /></div>
                    <h3 className="font-poppins font-semibold text-[#0A2342] mb-2 text-sm">{g.title}</h3>
                    <p className="text-gray-500 text-sm mb-4">{g.desc}</p>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      <CTABand title="Ready to Review Commercial Listings?" subtitle="Our team will help verify location details, image quality and investment suitability." primaryLabel="Talk to a Specialist" primaryPath="/contact" secondaryLabel="View Listings" secondaryPath="/commercial#listings" />
      <OfficeMap />
    </main>
  );
}
