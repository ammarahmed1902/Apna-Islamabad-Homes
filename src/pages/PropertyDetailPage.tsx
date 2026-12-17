import { Link, useParams } from '../router';
import { MapPin, Bed, Bath, Maximize2, ArrowLeft, Phone, CheckCircle, UserRound } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import PageHero from '../components/PageHero';
import PropertyGallery from '../components/PropertyGallery';
import PropertyEnquiryForm from '../components/PropertyEnquiryForm';
import CTABand from '../components/CTABand';
import PageMeta from '../components/PageMeta';
import { PROPERTIES, COMPANY, getPropertyImages } from '../data';
import { listingPathForCategory } from '../lib/propertyListings';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const propertyId = Number(id);
  const property = PROPERTIES.find(p => p.id === propertyId);

  if (!property) {
    return (
      <main className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 section-pad">
        <PageMeta title="Property Not Found" description="This listing may have been sold or removed." />
        <h1 className="font-poppins font-bold text-[#0A2342] text-3xl mb-3">Property Not Found</h1>
        <p className="text-gray-500 mb-8">This listing may have been sold or removed.</p>
        <Link to="/buy" className="btn-gold">Browse Properties</Link>
      </main>
    );
  }

  const backPath = listingPathForCategory(property.category as 'buy' | 'rent' | 'commercial');
  const backLabel =
    property.category === 'rent' ? 'Back to rentals' :
    property.category === 'commercial' ? 'Back to commercial' :
    'Back to listings';
  const images = getPropertyImages(property);
  const agentName = 'agentName' in property ? property.agentName : '';
  const contactInfo = 'contactInfo' in property ? property.contactInfo : '';

  return (
    <main>
      <PageMeta
        title={property.title}
        description={property.description}
        image={property.image}
      />
      <PageHero
        crumbs={[
          { label: property.category === 'rent' ? 'Rent' : property.category === 'commercial' ? 'Commercial' : 'Buy', path: backPath },
          { label: property.title },
        ]}
        title={property.title}
        subtitle={property.location}
        image={property.image}
      />

      <section className="section-pad">
        <div className="container-luxury">
          <Link to={backPath} className="inline-flex items-center gap-2 text-sm text-[#0A2342] hover:text-[#795d08] mb-8 transition-colors">
            <ArrowLeft size={16} /> {backLabel}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 min-w-0 space-y-8 [overflow-wrap:anywhere]">
              <PropertyGallery key={property.id} images={images} title={property.title} />

              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {[property.badge, property.badge2, property.status].filter(Boolean).map(tag => (
                    <span key={tag} className="badge-gold text-xs">{tag}</span>
                  ))}
                  <span className="badge text-xs bg-[#0A2342] text-white">{property.type}</span>
                </div>
                <p className="text-2xl sm:text-3xl font-poppins font-bold text-gold-ink mb-4">{property.price}</p>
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

              {(agentName || contactInfo) && (
                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                  <h2 className="font-poppins font-bold text-[#0A2342] text-xl mb-4">Seller Details</h2>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    {agentName && (
                      <div className="flex items-start gap-3">
                        <UserRound size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-gray-500">Agent / seller</p>
                          <p className="font-semibold text-[#0A2342]">{agentName}</p>
                        </div>
                      </div>
                    )}
                    {contactInfo && (
                      <div className="flex items-start gap-3">
                        <Phone size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-gray-500">Contact information</p>
                          <p className="font-semibold text-[#0A2342]">{contactInfo}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="min-w-0 space-y-6">
              <div className="bg-white rounded-2xl shadow-luxury p-6 sticky top-24 space-y-6">
                <div>
                  <h2 className="font-poppins font-bold text-[#0A2342] text-lg mb-4">Interested in this property?</h2>
                  <div className="flex items-center gap-2 text-gray-600 text-sm mb-4">
                    <MapPin size={14} className="text-[#D4AF37]" />
                    {property.location}
                  </div>
                  <div className="space-y-3">
                    <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} className="btn-gold w-full justify-center">
                      <Phone size={16} /> Call Us
                    </a>
                    <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline-navy w-full justify-center">
                      <WhatsAppIcon size={16} /> WhatsApp
                    </a>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <PropertyEnquiryForm key={property.id} propertyId={property.id} propertyTitle={property.title} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Find Your Dream Property"
        subtitle="Explore more verified listings across Islamabad."
        primaryLabel="Explore Premium Listings"
        primaryPath={backPath}
        secondaryLabel="Contact Our Team"
        secondaryPath="/contact"
      />
    </main>
  );
}
