import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Shield, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { studioStore } from '../../data/store';

export default function Navbar({ onOpenCart }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();

  const lastScrollYRef = useRef(0);
  const lastDirRef = useRef('up');
  const dirAnchorYRef = useRef(0);
  const rafLockedRef = useRef(false);
  const hiddenRef = useRef(false);

  useEffect(() => {
    const syncHeaderHiddenClass = (hidden) => {
      hiddenRef.current = hidden;
      setIsHeaderHidden(hidden);
      document.documentElement.classList.toggle('mobile-header-hidden', hidden);
    };

    const updateOnScroll = () => {
      rafLockedRef.current = false;
      const currentY = Math.max(0, window.scrollY || window.pageYOffset || 0);
      const nextScrolled = currentY > 12;
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      // Desktop & tablet viewports always keep header visible
      if (window.innerWidth >= 768 || mobileMenuOpen) {
        if (hiddenRef.current) syncHeaderHiddenClass(false);
        lastScrollYRef.current = currentY;
        dirAnchorYRef.current = currentY;
        return;
      }

      // Reveal cleanly near page top
      if (currentY <= 24) {
        if (hiddenRef.current) syncHeaderHiddenClass(false);
        lastScrollYRef.current = currentY;
        dirAnchorYRef.current = currentY;
        lastDirRef.current = 'up';
        return;
      }

      // Ignore elastic rubberband bounce at very bottom on iOS/Android
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (maxScroll > 0 && currentY >= maxScroll - 16) {
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) < 1) return;

      const direction = delta > 0 ? 'down' : 'up';
      if (direction !== lastDirRef.current) {
        lastDirRef.current = direction;
        dirAnchorYRef.current = lastScrollYRef.current;
      }

      const distanceInDir = Math.abs(currentY - dirAnchorYRef.current);

      // Deadband prevents micro-jitter: hide after 14px downward past 84px; reveal after 8px upward
      if (direction === 'down' && currentY > 84 && distanceInDir >= 14) {
        if (!hiddenRef.current) syncHeaderHiddenClass(true);
      } else if (direction === 'up' && distanceInDir >= 8) {
        if (hiddenRef.current) syncHeaderHiddenClass(false);
      }

      lastScrollYRef.current = currentY;
    };

    const handleScroll = () => {
      if (rafLockedRef.current) return;
      rafLockedRef.current = true;
      window.requestAnimationFrame(updateOnScroll);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768 && hiddenRef.current) {
        syncHeaderHiddenClass(false);
      }
    };

    lastScrollYRef.current = Math.max(0, window.scrollY || 0);
    dirAnchorYRef.current = lastScrollYRef.current;
    updateOnScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const update = () => setCartCount(studioStore.getCartCount());
    update();
    return studioStore.subscribe(update);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    hiddenRef.current = false;
    setIsHeaderHidden(false);
    document.documentElement.classList.remove('mobile-header-hidden');
    lastScrollYRef.current = 0;
    dirAnchorYRef.current = 0;
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/shop', badge: 'New' },
    { label: 'Projects', path: '/portfolio' },
    { label: 'Services', path: '/services' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 mobile-header-motion glass-nav border-b ${
          isHeaderHidden && !mobileMenuOpen ? 'is-hidden-mobile' : ''
        } ${isScrolled ? 'border-[#E6E6E6] shadow-[0_6px_28px_rgba(15,23,43,0.06)]' : 'border-[#E6E6E6]/80'
          }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-[68px] sm:h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-7 lg:gap-10 min-w-0">
            <BrandLogo variant="dark" size="default" />

            <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `relative py-1.5 text-[14px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${isActive ? 'text-ink font-semibold' : 'text-inkMuted hover:text-ink'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      {link.badge && (
                        <span className="px-2 py-0.5 rounded-full bg-emeraldAccent/15 text-[#0D8A44] text-[10px] font-bold leading-none">
                          {link.badge}
                        </span>
                      )}
                      <span
                        className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-ink transition-transform duration-200 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0'
                          }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/admin"
              title="Open Admin Panel"
              className="btn-kinetic glass-pill hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[#333333] text-xs font-semibold hover:text-[#111111] hover:border-[#111111]/40"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Panel</span>
            </Link>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping cart"
              className="btn-kinetic glass-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-[#111111] text-xs font-semibold hover:border-[#111111]/40"
            >
              <ShoppingBag className="w-4 h-4 text-[#111111]" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#0F172B] text-white text-[10px] font-bold leading-none tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <Link
              to="/contact"
              className="btn-kinetic btn-glossy-dark hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold"
            >
              Book a Call
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden w-11 h-11 flex items-center justify-center rounded-full glass-pill text-[#111111]"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-x-0 top-[68px] bottom-0 z-40 glass-menu-backdrop p-3 pb-[calc(1rem+env(safe-area-inset-bottom))] overflow-y-auto"
          onClick={() => setMobileMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="glass-glossy rounded-3xl p-4 overflow-hidden animate-reveal"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white/45 to-transparent"
            />

            <nav className="relative flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `py-3 px-3.5 rounded-2xl text-[15px] font-display flex items-center justify-between transition-all ${isActive
                      ? 'bg-[#111111] text-white font-semibold shadow-md'
                      : 'text-[#111111] font-medium hover:bg-white/50'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="inline-flex items-center gap-2.5">
                        <span>{link.label}</span>
                        {link.badge && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive
                              ? 'bg-[#13B75E] text-white'
                              : 'bg-[#13B75E]/20 text-[#0A6E36]'
                              }`}
                          >
                            {link.badge}
                          </span>
                        )}
                      </span>
                      <ArrowUpRight
                        className={`w-4 h-4 ${isActive ? 'text-white/85' : 'text-[#333333]'}`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="relative mt-3 pt-3 border-t border-white/60 space-y-2.5">
              <Link
                to="/contact"
                className="btn-kinetic btn-glossy-dark w-full py-3.5 rounded-full text-xs font-semibold flex items-center justify-center gap-2"
              >
                <span>Book a Free Call</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                to="/admin"
                className="glass-pill w-full py-3 px-4 rounded-2xl text-[#111111] text-xs font-semibold flex items-center justify-between hover:border-[#111111]/40"
              >
                <span className="inline-flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#222222]" />
                  <span>Open Admin Panel</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#333333]" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
