import { useState, useEffect } from 'react';
import { Link, useLocation } from '../router';
import {
  MapPin, Phone, Mail, Clock, Facebook, Instagram,
  Menu, X
} from 'lucide-react';
import { COMPANY } from '../data';
import { stripPhone } from '../lib/validation';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Buying Property', path: '/buy' },
  { label: 'Commercial', path: '/commercial' },
  { label: 'New Projects', path: '/new-projects' },
  { label: 'Blog', path: '/blog' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => {
      requestAnimationFrame(() => setScrolled(window.scrollY > 60));
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia('(min-width: 1280px)');
    const close = () => setMobileOpen(false);
    desktop.addEventListener('change', close);
    return () => {
      desktop.removeEventListener('change', close);
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-[#0A2342] text-white text-sm py-2 hidden xl:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-[#D4AF37]" />
              <span>{COMPANY.address}</span>
            </span>
            <a href={`tel:${stripPhone(COMPANY.phone)}`} className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors">
              <Phone size={13} className="text-[#D4AF37]" />
              {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors">
              <Mail size={13} className="text-[#D4AF37]" />
              {COMPANY.email}
            </a>
            <span className="flex items-center gap-1.5">
              <Clock size={13} className="text-[#D4AF37]" />
              <span className="font-medium tracking-[0.01em]">{COMPANY.hours}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href={COMPANY.facebook} aria-label="Facebook" className="hover:text-[#D4AF37] transition-colors">
              <Facebook size={15} />
            </a>
            <a href={COMPANY.instagram} aria-label="Instagram" className="hover:text-[#D4AF37] transition-colors">
              <Instagram size={15} />
            </a>
            <a href={COMPANY.whatsapp} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">
              <WhatsAppIcon size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <header
        className={`sticky top-0 z-50 transition-shadow duration-300 bg-white ${
          scrolled ? 'shadow-luxury py-4' : 'shadow-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 min-w-0">
            <Link to="/" className="inline-flex items-center shrink-0 min-w-0">
              <Logo src="/logo-header.png" className="h-10 sm:h-12 md:h-14 w-auto max-w-[160px] sm:max-w-[220px]" />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  to={link.path}
                  className={`nav-link-underline px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'text-[#795d08] active'
                      : 'text-[#0A2342] hover:text-[#795d08]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA + Mobile Menu */}
            <div className="flex items-center gap-3">
              <a href={COMPANY.whatsapp} aria-label="Chat on WhatsApp" target="_blank" rel="noopener noreferrer"
                className="xl:hidden bg-green-700 text-white p-2.5 rounded-full">
                <WhatsAppIcon size={22} />
              </a>
              <button
                className="xl:hidden p-2 rounded-xl text-[#0A2342] hover:bg-gray-100 transition-colors"
                id="menu-trigger" onClick={() => setMobileOpen(true)}
                aria-label="Open menu" aria-expanded={mobileOpen} aria-haspopup="dialog"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <dialog
          ref={node => { if (node && !node.open) node.showModal(); }}
          onClose={() => setMobileOpen(false)}
          className="m-0 w-full h-full max-h-none max-w-none bg-[#0A2342] text-white flex flex-col overflow-y-auto"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between p-6">
            <Link to="/" className="inline-flex items-center shrink-0">
              <Logo src="/logo-header.png" className="h-12 w-auto max-w-[200px]" />
            </Link>
            <button
              className="p-2 rounded-xl text-white hover:bg-white/10 transition-colors"
              onClick={event => event.currentTarget.closest('dialog')?.close()}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-col px-6 pb-6 gap-1 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                aria-current={isActive(link.path) ? 'page' : undefined}
                to={link.path}
                className={`py-4 px-4 rounded-xl text-lg font-medium transition-colors border-b border-white/10 ${
                  isActive(link.path)
                    ? 'text-[#D4AF37] bg-white/5'
                    : 'text-white hover:text-[#D4AF37] hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-6 space-y-3 text-white/70 text-sm">
              {COMPANY.phones.map(p => (
                <div key={p} className="flex items-center gap-2">
                  <Phone size={14} className="text-[#D4AF37]" />
                  <a href={`tel:${stripPhone(p)}`} className="hover:text-white">{p}</a>
                </div>
              ))}
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-[#D4AF37]" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white">{COMPANY.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-[#D4AF37]" />
                <span>{COMPANY.address}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-4">
              <a href={COMPANY.facebook} aria-label="Facebook" className="text-white/70 hover:text-[#D4AF37] transition-colors">
                <Facebook size={20} />
              </a>
              <a href={COMPANY.instagram} aria-label="Instagram" className="text-white/70 hover:text-[#D4AF37] transition-colors">
                <Instagram size={20} />
              </a>
              <a href={COMPANY.whatsapp} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#D4AF37] transition-colors">
                <WhatsAppIcon size={20} />
              </a>
            </div>
          </nav>
        </dialog>
      )}
    </>
  );
}
