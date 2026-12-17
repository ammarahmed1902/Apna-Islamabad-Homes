import { lazy, Suspense, useEffect, useState } from 'react';
import { Router, Routes, Route, useLocation } from './router';
import PageMeta from './components/PageMeta';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BuyPage from './pages/BuyPage';
import CommercialPage from './pages/CommercialPage';
import NewProjectsPage from './pages/NewProjectsPage';
import BlogPage from './pages/BlogPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import { ChevronUp } from 'lucide-react';
import WhatsAppIcon from './components/WhatsAppIcon';
import { COMPANY } from './data';
import { ADMIN_ROUTE } from './lib/adminAuth';

const SourceVaultPage = lazy(() => import('./pages/SourceVaultPage'));

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  if (!visible) return null;

  return (
    <button
      className="back-to-top"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Back to top"
    >
      <ChevronUp size={22} />
    </button>
  );
}

function WhatsAppFAB() {
  return (
    <a
      href={COMPANY.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}

function AdminRouteLoader() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#0A2342] text-white flex items-center justify-center px-4">Loading secure area...</main>}>
      <SourceVaultPage />
    </Suspense>
  );
}

function AppLayout() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.focus({ preventScroll: true });
        target.scrollIntoView();
        return;
      }
    }
    if (document.activeElement !== document.body) {
      document.getElementById('content')?.focus({ preventScroll: true });
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, location.hash]);

  const isAdminArea = location.pathname === ADMIN_ROUTE;

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#content" className="skip-link">Skip to content</a>
      {!isAdminArea && <Header />}
      <div id="content" tabIndex={-1} className="flex-1 min-w-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/buy" element={<BuyPage />} />
          <Route path="/commercial" element={<CommercialPage />} />
          <Route path="/new-projects" element={<NewProjectsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/property/:id" element={<PropertyDetailPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path={ADMIN_ROUTE} element={<AdminRouteLoader />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      {!isAdminArea && <Footer />}
      {!isAdminArea && (
        <nav aria-label="Quick actions">
          <WhatsAppFAB />
          <BackToTop />
        </nav>
      )}
    </div>
  );
}

function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <PageMeta title="Page Not Found" />
      <div className="font-poppins font-bold text-gold-ink text-6xl sm:text-8xl mb-4">404</div>
      <h1 className="font-poppins font-bold text-[#0A2342] text-2xl sm:text-3xl mb-3">Page Not Found</h1>
      <p className="text-gray-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
      <a href="/" className="btn-gold">Return Home</a>
    </main>
  );
}

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
