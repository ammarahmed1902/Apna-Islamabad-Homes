import { Link, useParams } from '../router';
import { MapPin, Bed, Bath, Maximize2, ArrowLeft, Phone, MessageCircle, CheckCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import AgentCard from '../components/AgentCard';
import FadeInSection from '../components/FadeInSection';
import CTABand from '../components/CTABand';
import { PROPERTIES, AGENTS, COMPANY } from '../data';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const propertyId = Number(id);
  const property = PROPERTIES.find(p => p.id === propertyId);
  const agent = property ? AGENTS.find(a => a.id === property.agentId) : undefined;

  if (!property) {
    return (
      <main className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 section-pad">
        <h1 className="font-poppins font-bold text-[#0A2342] text-3xl mb-3">Property Not Found</h1>
        <p className="text-gray-500 mb-8">This listing may have been sold or removed.</p>
        <Link to="/buy" className="btn-gold">Browse Properties</Link>
      </main>
    );
  }

  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Buy', path: '/buy' }, { label: property.title }]}
        title={property.title}
        subtitle={property.location}
        image={property.image}
      />

      <section className="section-pad">
        <div className="container-luxury">
          <Link to="/buy" className="inline-flex items-center gap-2 text-sm text-[#0A2342] hover:text-[#D4AF37] mb-8 transition-colors">
            <ArrowLeft size={16} /> Back to listings
          </Link>

          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <div className="rounded-2xl overflow-hidden shadow-luxury">
                <img src={property.image} alt={property.title} className="w-full h-80 md:h-[420px] object-cover" />
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {[property.badge, property.badge2, property.status].filter(Boolean).map(tag => (
                    <span key={tag} className="badge-gold text-xs">{tag}</span>
                  ))}
                  <span className="badge text-xs bg-[#0A2342] text-white">{property.type}</span>
                </div>
                <p className="text-2xl sm:text-3xl font-poppins font-bold text-[#D4AF37] mb-4">{property.price}</p>
                <p className="text-gray-600 leading-relaxed">{property.description}</p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {property.beds !== null && (
                  <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
                    <Bed size={20} className="text-[#D4AF37]" />
                    <div>
                      <p className="text-xs text-gray-500">Bedrooms</p>
                      <p className="font-semibold text-[#0A2342]">{property.beds}</p>
                    </div>
                  </div>
                )}
                {property.baths !== null && (
                  <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
                    <Bath size={20} className="text-[#D4AF37]" />
                    <div>
                      <p className="text-xs text-gray-500">Bathrooms</p>
                      <p className="font-semibold text-[#0A2342]">{property.baths}</p>
                    </div>
                  </div>
                )}
                <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
                  <Maximize2 size={20} className="text-[#D4AF37]" />
                  <div>
                    <p className="text-xs text-gray-500">Area</p>
                    <p className="font-semibold text-[#0A2342]">{property.area}</p>
                  </div>
                </div>
              </div>

              {property.amenities.length > 0 && (
                <div>
                  <h2 className="font-poppins font-bold text-[#0A2342] text-xl mb-4">Amenities</h2>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {property.amenities.map(a => (
                      <li key={a} className="flex items-center gap-2 text-gray-600 text-sm">
                        <CheckCircle size={14} className="text-[#D4AF37] shrink-0" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-luxury p-6 sticky top-24">
                <h2 className="font-poppins font-bold text-[#0A2342] text-lg mb-4">Interested in this property?</h2>
                <div className="flex items-center gap-2 text-gray-600 text-sm mb-6">
                  <MapPin size={14} className="text-[#D4AF37]" />
                  {property.location}
                </div>
                <div className="space-y-3">
                  <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} className="btn-gold w-full justify-center">
                    <Phone size={16} /> Call Us
                  </a>
                  <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline-navy w-full justify-center">
                    <MessageCircle size={16} /> WhatsApp
                  </a>
                  <Link to="/contact" className="btn-outline-navy w-full justify-center">
                    Schedule a Property Visit
                  </Link>
                </div>
              </div>

              {agent && (
                <FadeInSection>
                  <h3 className="font-poppins font-bold text-[#0A2342] mb-4">Listing Agent</h3>
                  <AgentCard agent={agent} />
                </FadeInSection>
              )}
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Find Your Dream Property"
        subtitle="Explore more verified listings across Islamabad."
        primaryLabel="Explore Premium Listings"
        primaryPath="/buy"
        secondaryLabel="Contact Our Team"
        secondaryPath="/contact"
      />
    </main>
  );
}
