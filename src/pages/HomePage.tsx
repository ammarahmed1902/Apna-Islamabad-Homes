import { useState, useEffect } from 'react';
import { Link, useNavigate } from '../router';
import {
  Search, MapPin, ChevronLeft, ChevronRight, ArrowRight,
  Home, Building2, TrendingUp, Users, Star, Phone,
  Shield, Award, Clock, CheckCircle
} from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import PropertyCard from '../components/PropertyCard';
import TestimonialCard from '../components/TestimonialCard';
import AnimatedCounter from '../components/AnimatedCounter';
import FadeInSection from '../components/FadeInSection';
import CTABand from '../components/CTABand';
import OfficeMap from '../components/OfficeMap';
import PageMeta from '../components/PageMeta';
import { PROPERTIES, TESTIMONIALS, BLOG_POSTS, COMPANY } from '../data';

const HERO_SLIDES = PROPERTIES.length > 0
  ? PROPERTIES.slice(0, 3).map((property, index) => ({
      image: property.image,
      title: index === 0 ? 'Latest Buying Property' : index === 1 ? 'Verified Property Listing' : 'Islamabad Property Updates',
      subtitle: property.location,
      tag: property.price,
    }))
  : [{
      image: '/logo-footer.png',
      title: 'Apna Islamabad Homes',
      subtitle: 'Clean original property images are being verified before public display.',
      tag: 'Source image review in progress',
    }];

const CATEGORIES = [
  { label: 'Buying Property', icon: Home, path: '/buy', color: 'from-blue-700 to-blue-800', count: `${PROPERTIES.filter(p => p.category === 'buy').length} Listings` },
  { label: 'Commercial', icon: Building2, path: '/commercial', color: 'from-amber-700 to-amber-900', count: `${PROPERTIES.filter(p => p.category === 'commercial').length} Listings` },
  { label: 'New Projects', icon: TrendingUp, path: '/new-projects', color: 'from-rose-700 to-rose-800', count: '0 Listings' },
];

const STATS = [
  { value: 2500, suffix: '+', label: 'Properties Sold', icon: Home },
  { value: 98, suffix: '%', label: 'Client Satisfaction', icon: Star },
  { value: 12, suffix: '+', label: 'Years Experience', icon: Award },
  { value: 15, suffix: '+', label: 'Prime Areas', icon: Users },
];

const SERVICES = [
  { icon: Shield, title: 'Verified Listings', desc: 'Every property is verified by our expert team for authenticity and legal clarity.' },
  { icon: Award, title: 'Award-Winning Agency', desc: "Recognized as Islamabad's top real estate agency for 5 consecutive years." },
  { icon: Clock, title: '24/7 Support', desc: 'Our dedicated team is available around the clock to assist you in every step.' },
  { icon: CheckCircle, title: 'Legal Assistance', desc: 'Complete legal documentation, title verification, and transfer support included.' },
];

const AREAS = Array.from(
  new Map(PROPERTIES.map(property => {
    const name = property.location.split(',').slice(-2, -1)[0]?.trim() || property.location.split(',')[0].trim();
    return [name, {
      name,
      image: property.image,
      count: `${PROPERTIES.filter(p => p.location.includes(name)).length} Listings`,
      price: `From ${property.price}`,
    }];
  })).values(),
).slice(0, 6);

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [searchType, setSearchType] = useState<'buy' | 'commercial'>('buy');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (paused || HERO_SLIDES.length < 2) return;
    const timer = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const goSlide = (n: number) => {
    setSlide(n);
    setPaused(true);
  };

  const featuredProps = PROPERTIES.filter(p => p.badge === 'Featured').slice(0, 6);
  const searchPath = searchType === 'buy' ? '/buy' : '/commercial';
  const searchHref = searchQuery.trim()
    ? `${searchPath}?q=${encodeURIComponent(searchQuery.trim())}`
    : searchPath;

  return (
    <main>
      <PageMeta />
      {/* -- Hero -- */}
      <section className="relative flex flex-col justify-center min-h-[32rem] sm:min-h-[600px] py-10 overflow-hidden">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={s.image} alt="" fetchPriority={i === 0 ? 'high' : 'low'} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A2342]/70 via-[#0A2342]/75 to-[#0A2342]/85" />
          </div>
        ))}

        {/* Slide content */}
        <div className="relative z-10 flex flex-col items-center text-center px-5">
          <span className="inline-block bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-white text-xs sm:text-sm font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            {HERO_SLIDES[slide].tag}
          </span>
          <h1 className="font-poppins font-bold text-white text-3xl sm:text-5xl lg:text-6xl leading-tight mb-3 drop-shadow-lg px-2">
            {HERO_SLIDES[slide].title}
          </h1>
          <p className="text-white/80 text-base sm:text-xl md:text-2xl font-light px-2 max-w-2xl">
            {HERO_SLIDES[slide].subtitle}
          </p>
        </div>

        <div className="relative flex items-center justify-center gap-2 my-5 text-white">
          <button
            onClick={() => goSlide((slide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/25 border border-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm transition-all"
            aria-label="Previous slide"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={() => goSlide((slide + 1) % HERO_SLIDES.length)}
            className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/25 border border-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm transition-all"
            aria-label="Next slide"
          >
            <ChevronRight size={22} />
          </button>

          {/* Dots */}
          <div className="flex gap-1">
            {HERO_SLIDES.map((_, i) => (
              <button key={i} onClick={() => goSlide(i)} className={`min-w-6 h-6 border-y-[9px] border-transparent bg-clip-padding rounded-full transition-all ${i === slide ? 'w-8 bg-[#D4AF37]' : 'w-3 bg-white/40'}`} aria-current={i === slide} aria-label={`Slide ${i + 1}`} />
            ))}
          </div>

          <button className="px-3 py-2 rounded-full bg-[#0A2342] text-sm" onClick={() => setPaused(!paused)}>
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mx-auto w-full max-w-3xl px-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 shadow-2xl">
            <div className="flex gap-1 mb-2 px-1 pt-1">
              {(['buy', 'commercial'] as const).map(t => (
                <button
                  key={t}
                  aria-pressed={searchType === t} onClick={() => setSearchType(t)}
                  className={`flex-1 py-1.5 rounded-lg text-xs sm:text-sm font-semibold capitalize transition-all ${searchType === t ? 'bg-[#D4AF37] text-[#0A2342]' : 'text-white hover:bg-white/10'}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <form onSubmit={event => { event.preventDefault(); navigate(searchHref); }} className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-4 py-3 min-w-0">
                <MapPin size={18} className="text-[#D4AF37] shrink-0" />
                <input
                  placeholder="Area or property name"
                  className="flex-1 min-w-0 text-sm text-gray-700 bg-transparent placeholder-gray-600"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  aria-label="Search properties"
                />
              </div>
              <button type="submit" className="btn-gold flex items-center justify-center gap-2 whitespace-nowrap text-sm w-full sm:w-auto shrink-0">
                <Search size={16} /> Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* -- Categories -- */}
      <FadeInSection>
        <section className="section-pad bg-white">
          <div className="container-luxury">
            <div className="text-center mb-12">
              <p className="text-gold-ink font-semibold text-sm tracking-widest uppercase mb-2">Explore</p>
              <h2 className="font-poppins font-bold text-[#0A2342] text-2xl sm:text-3xl md:text-4xl mb-3">Find What You're Looking For</h2>
              <p className="text-gray-500 max-w-xl mx-auto">Browse Islamabad's most comprehensive property portal</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CATEGORIES.map(cat => (
                <Link key={cat.label} to={cat.path} className="group relative overflow-hidden rounded-2xl p-4 sm:p-6 text-white cursor-pointer min-h-36 sm:min-h-44 flex flex-col justify-between shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} group-hover:brightness-90 transition`} />
                  <div className="relative z-10">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-xl flex items-center justify-center mb-2 sm:mb-3">
                      <cat.icon size={22} />
                    </div>
                    <p className="text-xs text-white font-medium">{cat.count}</p>
                  </div>
                  <div className="relative z-10">
                    <h3 className="font-poppins font-bold text-sm sm:text-lg leading-tight">{cat.label}</h3>
                    <div className="flex items-center gap-1 text-white text-xs mt-1 group-hover:text-white transition-colors">
                      Browse All <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* -- Stats -- */}
      <section className="py-16 bg-gradient-to-r from-[#0A2342] to-[#0d2d55] text-white">
        <div className="container-luxury">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map(s => (
              <div key={s.label} className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 bg-[#D4AF37]/15 rounded-2xl flex items-center justify-center mb-1">
                  <s.icon size={26} className="text-[#D4AF37]" />
                </div>
                <div className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl text-white">
                  <AnimatedCounter end={s.value} suffix={s.suffix} />
                </div>
                <p className="text-white/80 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- Featured Properties -- */}
      <FadeInSection>
        <section className="section-pad bg-gray-50">
          <div className="container-luxury">
            <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
              <div>
                <p className="text-gold-ink font-semibold text-sm tracking-widest uppercase mb-1">Hand-Picked</p>
                <h2 className="font-poppins font-bold text-[#0A2342] text-2xl sm:text-3xl md:text-4xl">Featured Properties</h2>
              </div>
              <Link to="/buy" className="btn-outline-navy flex items-center gap-2 text-sm">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            {featuredProps.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProps.map(p => <PropertyCard key={p.id} property={p} />)}
              </div>
            ) : (
              <div className="text-center py-16 text-gray-600 bg-white rounded-2xl border border-gray-100">
                <p className="text-lg font-medium">Property images are under source review</p>
                <p className="text-sm mt-1">Listings will appear after clean original images are available.</p>
              </div>
            )}
          </div>
        </section>
      </FadeInSection>

      {/* -- Popular Areas -- */}
      <FadeInSection>
        <section className="section-pad bg-white">
          <div className="container-luxury">
            <div className="text-center mb-12">
              <p className="text-gold-ink font-semibold text-sm tracking-widest uppercase mb-2">Explore by Location</p>
              <h2 className="font-poppins font-bold text-[#0A2342] text-2xl sm:text-3xl md:text-4xl mb-3">Popular Areas in Islamabad</h2>
              <p className="text-gray-500 max-w-xl mx-auto">Browse prime real estate in Islamabad's most sought-after neighbourhoods</p>
            </div>
            {AREAS.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {AREAS.map(area => (
                  <Link key={area.name} to={`/buy?q=${encodeURIComponent(area.name)}`} className="group relative overflow-hidden rounded-2xl h-56 block shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                    <img loading="lazy" src={area.image} alt={area.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A2342]/90 via-[#0A2342]/70 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-5 text-white">
                      <h3 className="font-poppins font-bold text-xl">{area.name}</h3>
                      <p className="text-white/70 text-sm">{area.count}</p>
                      <p className="text-[#ffe48d] text-sm font-semibold mt-1">{area.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 text-gray-600 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-lg font-medium">Areas will return after image approval</p>
                <p className="text-sm mt-1">Only clean original property photos will be published.</p>
              </div>
            )}
          </div>
        </section>
      </FadeInSection>

      {/* -- Services -- */}
      <FadeInSection>
        <section className="section-pad bg-gradient-to-br from-gray-50 to-blue-50/30">
          <div className="container-luxury">
            <div className="text-center mb-12">
              <p className="text-gold-ink font-semibold text-sm tracking-widest uppercase mb-2">Why Choose Us</p>
              <h2 className="font-poppins font-bold text-[#0A2342] text-2xl sm:text-3xl md:text-4xl mb-3">The Apna Islamabad Homes Advantage</h2>
              <p className="text-gray-500 max-w-xl mx-auto">We go beyond transactions to deliver an exceptional real estate experience</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map(s => (
                <div key={s.title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center group">
                  <div className="w-16 h-16 bg-[#0A2342]/5 group-hover:bg-[#D4AF37]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors">
                    <s.icon size={28} className="text-[#0A2342] group-hover:text-[#795d08] transition-colors" />
                  </div>
                  <h3 className="font-poppins font-bold text-[#0A2342] text-lg mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      <OfficeMap />

      {/* -- Testimonials -- */}
      <FadeInSection>
        <section className="section-pad bg-gradient-to-br from-[#0A2342] to-[#0d2d55]">
          <div className="container-luxury">
            <div className="text-center mb-12">
              <p className="text-[#D4AF37] font-semibold text-sm tracking-widest uppercase mb-2">Client Stories</p>
              <h2 className="font-poppins font-bold text-white text-2xl sm:text-3xl md:text-4xl mb-3">What Our Clients Say</h2>
              <p className="text-white/80 max-w-xl mx-auto">Thousands of happy families and investors trust Apna Islamabad Homes</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TESTIMONIALS.map(t => <TestimonialCard key={t.id} testimonial={t} />)}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* -- Blog -- */}
      <FadeInSection>
        <section className="section-pad bg-white">
          <div className="container-luxury">
            <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
              <div>
                <p className="text-gold-ink font-semibold text-sm tracking-widest uppercase mb-1">Latest News</p>
                <h2 className="font-poppins font-bold text-[#0A2342] text-2xl sm:text-3xl md:text-4xl">From Our Blog</h2>
              </div>
              <Link to="/blog" className="btn-outline-navy flex items-center gap-2 text-sm">
                All Articles <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {BLOG_POSTS.slice(0, 3).map(post => (
                <article key={post.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100 hover:-translate-y-1">
                  <div className="relative overflow-hidden h-48">
                    <img loading="lazy" src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 bg-[#D4AF37] text-[#0A2342] text-xs font-bold px-3 py-1 rounded-full">{post.category}</span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-3 flex-wrap">
                      <span>{post.author}</span>
                      <span>|</span>
                      <span>{post.date}</span>
                      <span>|</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="font-poppins font-bold text-[#0A2342] text-lg leading-snug mb-2 group-hover:text-[#795d08] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{post.excerpt}</p>
                    <Link to={`/blog?post=${post.id}`} className="inline-flex items-center gap-1 text-gold-ink font-semibold text-sm mt-4 hover:gap-2 transition-all">
                      View Summary <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* -- Contact strip -- */}
      <FadeInSection>
        <section className="py-12 bg-gray-50">
          <div className="container-luxury">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 sm:gap-5 w-full md:w-auto">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#D4AF37]/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Phone size={24} className="text-[#D4AF37] sm:hidden" />
                  <Phone size={28} className="text-[#D4AF37] hidden sm:block" />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-500 text-xs sm:text-sm mb-1">Talk to an Expert - We're Available Now</p>
                  <a href={`tel:${COMPANY.phone}`} className="font-poppins font-bold text-[#0A2342] text-lg sm:text-2xl hover:text-[#795d08] transition-colors break-words">
                    {COMPANY.phone}
                  </a>
                  <p className="text-gray-600 text-xs mt-0.5">{COMPANY.hours}</p>
                </div>
              </div>
              <div className="flex gap-3 flex-wrap w-full md:w-auto justify-center md:justify-end">
                <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-gold flex items-center gap-2">
                  <WhatsAppIcon size={15} /> WhatsApp Us
                </a>
                <Link to="/contact" className="btn-outline-navy">Schedule a Visit</Link>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      <CTABand
        title="Talk to an Expert - We're Available Now"
        subtitle="Get personalized guidance for buying, renting, or investing in Islamabad real estate."
        primaryLabel="Contact Us"
        primaryPath="/contact"
        secondaryLabel="Browse Properties"
        secondaryPath="/buy"
      />
    </main>
  );
}
