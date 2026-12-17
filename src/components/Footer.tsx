import { Link } from '../router';
import { useState, FormEvent } from 'react';
import {
  Phone, Mail, MapPin, Clock,
  Facebook, Instagram, Linkedin,
  ChevronRight
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { COMPANY } from '../data';
import { submitForm } from '../lib/submissions';
import { isValidEmail } from '../lib/validation';
import Logo from './Logo';

export default function Footer() {
  const [pending, setPending] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState('');

  const handleNewsletter = async (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !isValidEmail(newsletterEmail)) {
      setNewsletterMsg('Please enter a valid email address.');
      return;
    }
    if (pending) return;
    setPending(true);
    try {
      const delivery = await submitForm('newsletter', { email: newsletterEmail.trim() });
      setNewsletterMsg(delivery === 'local' ? 'Saved on this device only. Subscription is unavailable.' : 'Thank you for subscribing!');
      setNewsletterEmail('');
    } catch {
      setNewsletterMsg('Unable to subscribe. Please try again.');
    } finally {
      setPending(false);
    }
  };

  return (
    <footer className="bg-[#FFFFFF] text-[#475569] border-t border-gray-100">
      {/* Newsletter Band */}
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-poppins font-bold text-xl text-[#0F172A] mb-1">
                Stay Updated with Islamabad Real Estate
              </h2>
              <p className="text-[#475569] text-sm">
                Get the latest listings, market trends, and investment insights.
              </p>
            </div>
            <form className="flex flex-col gap-2 w-full md:w-auto" onSubmit={handleNewsletter}>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-[#FFFFFF] border border-slate-500 text-[#0F172A] placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#1E40AF] w-full md:w-72 text-sm min-w-0"
                  aria-label="Email address for newsletter"
                />
                <button disabled={pending} type="submit" className="btn-gold whitespace-nowrap text-sm py-3 px-5 w-full sm:w-auto justify-center">
                  {pending ? 'Subscribing…' : 'Subscribe'}
                </button>
              </div>
              {newsletterMsg && <p role="status" className="text-sm text-[#475569]">{newsletterMsg}</p>}
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center mb-5"><Logo src="/logo-header.png" className="h-14 w-auto max-w-[140px]" alt="Apna Islamabad Homes" /></Link>
            <p className="font-poppins text-[#0A2342] font-bold text-lg leading-tight mb-1">{COMPANY.tagline}</p>
            <p className="text-[#475569] text-sm font-medium mb-4">Apna Islamabad Homes</p>
            <p className="text-[#475569] text-sm leading-relaxed mb-6">
              Your trusted partner for buying, selling, renting, and investing in premium real estate across Islamabad. Serving clients with integrity, expertise, and unmatched commitment since 2012.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-[#475569] text-sm">
                <MapPin size={15} className="text-[#1E40AF] mt-0.5 flex-shrink-0" />
                {COMPANY.address}
              </div>
              <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-3 text-[#475569] text-sm hover:text-[#1E40AF] transition-colors">
                <Phone size={15} className="text-[#1E40AF] flex-shrink-0" />
                {COMPANY.phone}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 text-[#475569] text-sm hover:text-[#1E40AF] transition-colors">
                <Mail size={15} className="text-[#1E40AF] flex-shrink-0" />
                {COMPANY.email}
              </a>
              <div className="flex items-center gap-3 text-[#475569] text-sm">
                <Clock size={15} className="text-[#1E40AF] flex-shrink-0" />
                {COMPANY.hours}
              </div>
            </div>
            <div className="flex items-center gap-4 mt-6">
              <a href={COMPANY.facebook} aria-label="Facebook" className="w-9 h-9 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#1E40AF] hover:text-white hover:border-[#1E40AF] transition-all">
                <Facebook size={16} />
              </a>
              <a href={COMPANY.instagram} aria-label="Instagram" className="w-9 h-9 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#1E40AF] hover:text-white hover:border-[#1E40AF] transition-all">
                <Instagram size={16} />
              </a>
              <a href={COMPANY.linkedin} aria-label="LinkedIn" className="w-9 h-9 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#1E40AF] hover:text-white hover:border-[#1E40AF] transition-all">
                <Linkedin size={16} />
              </a>
              <a href={COMPANY.whatsapp} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#1E40AF] hover:text-white hover:border-[#1E40AF] transition-all">
                <WhatsAppIcon size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-poppins font-semibold text-[#0F172A] text-base mb-5 pb-3 border-b border-gray-200">Quick Links</h2>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'Buy Properties', path: '/buy' },
                { label: 'Commercial', path: '/commercial' },
                { label: 'New Projects', path: '/new-projects' },
                { label: 'Blog', path: '/blog' },
              ].map(l => (
                <li key={l.path}>
                  <Link to={l.path} className="flex items-center gap-2 text-[#475569] text-sm hover:text-[#1E40AF] transition-colors group">
                    <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform text-[#94A3B8]" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-poppins font-semibold text-[#0F172A] text-base mb-5 pb-3 border-b border-gray-200">Our Services</h2>
            <ul className="space-y-3">
              {[
                'Buying Property',
                'Selling Property',
                'Investment Consultancy',
                'Property Valuation',
                'Legal Documentation',
                'Property Management',
                'Construction Consultancy',
              ].map(s => (
                <li key={s}>
                  <span className="flex items-center gap-2 text-[#475569] text-sm">
                    <ChevronRight size={12} className="text-[#94A3B8]" />
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h2 className="font-poppins font-semibold text-[#0F172A] text-base mb-5 pb-3 border-b border-gray-200">Support</h2>
            <ul className="space-y-3">
              {[
                { label: 'About Us', path: '/about' },
                { label: 'Contact Us', path: '/contact' },
                { label: 'Privacy Policy', path: '/privacy' },
                { label: 'Terms & Conditions', path: '/terms' },
                { label: 'FAQs', path: '/contact#faq' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.path} className="flex items-center gap-2 text-[#475569] text-sm hover:text-[#1E40AF] transition-colors group">
                    <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform text-[#94A3B8]" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-600 text-sm text-center">
            Copyright 2026 Apna Islamabad Homes. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
