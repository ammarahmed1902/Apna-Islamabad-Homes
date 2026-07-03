import { COMPANY } from '../data';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

interface Props {
  className?: string;
}

export default function OfficeMap({ className = '' }: Props) {
  const mapsQuery = encodeURIComponent(COMPANY.address);

  return (
    <section className={`section-pad bg-[#F8F9FB] ${className}`}>
      <div className="container-luxury">
        <div className="text-center mb-12">
          <p className="text-[#D4AF37] font-semibold text-sm uppercase tracking-widest mb-2">Find Us</p>
          <h2 className="font-poppins font-bold text-[#0A2342] text-3xl md:text-4xl mb-4">Visit Our Office</h2>
          <div className="gold-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="rounded-2xl overflow-hidden shadow-luxury-lg h-80 md:h-[420px] bg-gray-200">
            <iframe
              title="Apna Islamabad Homes Office Location"
              src={`https://maps.google.com/maps?q=${mapsQuery}&hl=en&z=15&output=embed`}
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              aria-label={`Map showing location of Apna Islamabad Homes at ${COMPANY.address}`}
            />
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-poppins font-bold text-[#0A2342] text-xl mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#0A2342] text-sm mb-0.5">Address</div>
                    <div className="text-gray-600 text-sm">{COMPANY.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#0A2342] text-sm mb-0.5">Phone</div>
                    <a href={`tel:${COMPANY.phone}`} className="text-gray-600 text-sm hover:text-[#D4AF37] transition-colors">{COMPANY.phone}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#0A2342] text-sm mb-0.5">Email</div>
                    <a href={`mailto:${COMPANY.email}`} className="text-gray-600 text-sm hover:text-[#D4AF37] transition-colors">{COMPANY.email}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#0A2342] text-sm mb-0.5">Business Hours</div>
                    <div className="text-gray-600 text-sm">{COMPANY.hours}</div>
                    <div className="text-gray-400 text-xs">Sunday: Closed</div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={`https://maps.google.com/?q=${mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-navy inline-flex"
            >
              <MapPin size={16} />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
