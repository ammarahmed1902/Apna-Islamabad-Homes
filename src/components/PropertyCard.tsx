import { useEffect, useState } from 'react';
import { Link } from '../router';
import { Heart, Share2, MapPin, Bed, Bath, Maximize2, Eye } from 'lucide-react';

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  type: string;
  category: string;
  beds: number | null;
  baths: number | null;
  area: string;
  badge?: string;
  badge2?: string;
  image: string;
  status?: string;
}

interface Props {
  property: Property;
}

const badgeStyle = (badge: string) => {
  const styles: Record<string, string> = {
    'Featured': 'bg-[#D4AF37] text-[#0A2342]',
    'New Listing': 'bg-emerald-700 text-white',
    'Hot Property': 'bg-red-700 text-white',
    'Luxury': 'bg-[#0A2342] text-white',
    'Verified': 'bg-blue-600 text-white',
    'High ROI': 'bg-orange-700 text-white',
    'Furnished': 'bg-purple-600 text-white',
    'Available': 'bg-emerald-700 text-white',
    'Ready to Move': 'bg-teal-700 text-white',
    'Coming Soon': 'bg-amber-700 text-white',
  };
  return styles[badge] || 'bg-gray-500 text-white';
};

export default function PropertyCard({ property }: Props) {
  const [copied, setCopied] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    const url = `${window.location.origin}/property/${property.id}`;
    const shareData = { title: property.title, text: `${property.title} - ${property.price}`, url };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch { /* user cancelled */ }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      } catch {
        window.prompt('Copy this property link', url);
      }
    }
  };

  return (
    <article className="card-luxury group flex flex-col h-full" aria-label={`Property: ${property.title}`}>
      <div className="relative overflow-hidden h-56">
        {copied && <span role="status" className="absolute bottom-14 left-2 z-10 bg-white rounded px-2 text-sm">Link copied</span>}
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 right-24 flex flex-wrap gap-1.5">
          {property.badge && (
            <span className={`badge text-xs ${badgeStyle(property.badge)}`}>{property.badge}</span>
          )}
          {property.badge2 && (
            <span className={`badge text-xs ${badgeStyle(property.badge2)}`}>{property.badge2}</span>
          )}
        </div>
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm ${
              wishlisted ? 'bg-red-700 text-white' : 'bg-white/90 text-gray-600 hover:bg-red-700 hover:text-white'
            }`}
            onClick={(e) => { e.preventDefault(); setWishlisted(!wishlisted); }}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wishlisted}
          >
            <Heart size={14} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className="w-8 h-8 rounded-full bg-white/90 text-gray-600 hover:bg-[#D4AF37] hover:text-[#0A2342] flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
            aria-label="Share property"
            onClick={handleShare}
          >
            <Share2 size={14} />
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="font-poppins font-bold text-white text-base bg-[#0A2342]/80 backdrop-blur-sm px-3 py-1 rounded-lg">
            {property.price}
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-poppins font-semibold text-[#0A2342] text-base mb-1.5 group-hover:text-[#795d08] transition-colors line-clamp-2">
          {property.title}
        </h3>
        <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
          <MapPin size={13} className="text-[#D4AF37] flex-shrink-0" />
          <span className="line-clamp-2">{property.location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-gray-600 text-sm border-t border-gray-100 pt-4 pb-4">
          {property.beds !== null && (
            <span className="flex items-center gap-1.5 shrink-0">
              <Bed size={14} className="text-[#D4AF37]" />
              <span>{property.beds} Bed{property.beds !== 1 ? 's' : ''}</span>
            </span>
          )}
          {property.baths !== null && (
            <span className="flex items-center gap-1.5 shrink-0">
              <Bath size={14} className="text-[#D4AF37]" />
              <span>{property.baths} Bath{property.baths !== 1 ? 's' : ''}</span>
            </span>
          )}
          <span className="flex items-center gap-1.5 min-w-0">
            <Maximize2 size={14} className="text-[#D4AF37] shrink-0" />
            <span className="truncate">{property.area}</span>
          </span>
        </div>

        <Link
          to={`/property/${property.id}`}
          className="flex items-center justify-center gap-1.5 text-sm font-semibold text-gold-ink hover:text-[#0A2342] transition-colors group/link mt-auto w-full py-2.5 border border-[#D4AF37]/30 rounded-xl hover:bg-[#D4AF37]/5"
          aria-label={`View details for ${property.title}`}
        >
          <Eye size={14} />
          <span className="group-hover/link:underline">View Details</span>
        </Link>
      </div>
    </article>
  );
}
