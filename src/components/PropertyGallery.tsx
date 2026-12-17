import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  images: readonly string[];
  title: string;
}

export default function PropertyGallery({ images, title }: Props) {
  const [active, setActive] = useState(0);
  const safeImages = images.length ? images : [];

  if (!safeImages.length) return null;

  const go = (dir: -1 | 1) => {
    setActive(i => (i + dir + safeImages.length) % safeImages.length);
  };

  return (
    <div className="space-y-3">
      <div className="relative rounded-2xl overflow-hidden shadow-luxury group">
        <img
          src={safeImages[active]}
          alt={`${title} - photo ${active + 1} of ${safeImages.length}`}
          className="w-full aspect-[4/3] md:h-[420px] object-contain bg-slate-100"
        />
        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-[#0A2342] shadow-md hover:bg-white focus-visible:bg-white"
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-[#0A2342] shadow-md hover:bg-white focus-visible:bg-white"
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>
            <span className="absolute bottom-3 right-3 bg-[#0A2342]/80 text-white text-xs px-3 py-1 rounded-full">
              {active + 1} / {safeImages.length}
            </span>
          </>
        )}
      </div>
      {safeImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {safeImages.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                i === active ? 'border-[#D4AF37]' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
              aria-label={`View image ${i + 1}`}
              aria-current={i === active}
            >
              <img loading="lazy" src={src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
