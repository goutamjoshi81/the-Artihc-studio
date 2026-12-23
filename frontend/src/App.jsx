import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import WhatsAppButton from './components/common/WhatsAppButton';
import CartDrawer from './components/common/CartDrawer';

import HomePage from './pages/public/HomePage';
import ShopPage from './pages/public/ShopPage';
import AboutPage from './pages/public/AboutPage';
import ServicesPage from './pages/public/ServicesPage';
import PortfolioPage from './pages/public/PortfolioPage';
import ProjectDetailPage from './pages/public/ProjectDetailPage';
import ContactPage from './pages/public/ContactPage';

import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminPortfolioPage from './pages/admin/AdminPortfolioPage';
import AdminServicesPage from './pages/admin/AdminServicesPage';
import AdminShopPage from './pages/admin/AdminShopPage';
import AdminHeroPage from './pages/admin/AdminHeroPage';
import AdminEnquiriesPage from './pages/admin/AdminEnquiriesPage';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';

import { studioStore } from './data/store';

function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
    if (!pathname.startsWith('/admin')) {
      studioStore.trackEvent('page_view', {
        path: pathname,
        title: document.title || pathname
      });
    }
  }, [pathname]);

  return null;
}

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [toastItem, setToastItem] = React.useState(null);
  const toastTimerRef = React.useRef(null);

  const showAddedToast = React.useCallback((productName) => {
    setToastItem(productName);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastItem(null), 2600);
  }, []);

  React.useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-pure text-ink">
      <ScrollToTop />

      {!isAdminRoute && (
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
      )}

      {!isAdminRoute && (
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />
      )}

      {!isAdminRoute && <Navbar onOpenCart={() => setCartOpen(true)} />}

      <div id="main-content" className="flex-1 flex flex-col">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenCart={() => setCartOpen(true)}
                onAddedToBag={showAddedToast}
              />
            }
          />
          <Route
            path="/shop"
            element={
              <ShopPage
                onOpenCart={() => setCartOpen(true)}
                onAddedToBag={showAddedToast}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:slug" element={<ProjectDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Studio Admin Routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/hero" element={<AdminHeroPage />} />
          <Route path="/admin/shop" element={<AdminShopPage />} />
          <Route path="/admin/portfolio" element={<AdminPortfolioPage />} />
          <Route path="/admin/services" element={<AdminServicesPage />} />
          <Route path="/admin/enquiries" element={<AdminEnquiriesPage />} />
          <Route path="/admin/analytics" element={<AdminAnalyticsPage />} />

          <Route
            path="*"
            element={
              <HomePage
                onOpenCart={() => setCartOpen(true)}
                onAddedToBag={showAddedToast}
              />
            }
          />
        </Routes>
      </div>

      {!isAdminRoute && toastItem && (
        <div
          role="status"
          aria-live="polite"
          className="glass-dark fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] sm:bottom-8 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] sm:w-auto max-w-md px-4 py-2.5 rounded-full text-white flex items-center justify-between sm:justify-start gap-3 text-xs animate-reveal"
        >
          <CheckCircle2 className="w-4 h-4 text-[#13B75E] shrink-0" />
          <span className="truncate max-w-[200px] sm:max-w-xs">
            Added <strong>{toastItem}</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              setToastItem(null);
              setCartOpen(true);
            }}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-[#111111] font-semibold hover:bg-[#F4F4F4] shrink-0"
          >
            <ShoppingBag className="w-3 h-3" />
            <span>View Cart</span>
          </button>
        </div>
      )}

      {!isAdminRoute && (
        <>
          <Footer />
          <WhatsAppButton />
          <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
        </>
      )}
    </div>
  );
}
