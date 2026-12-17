import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Shield, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { studioStore } from '../../data/store';

export default function Navbar({ onOpenCart }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const update = () => setCartCount(studioStore.getCartCount());
    update();
    return studioStore.subscribe(update);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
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
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 glass-nav border-b ${isScrolled ? 'border-[#E6E6E6] shadow-[0_6px_28px_rgba(15,23,43,0.06)]' : 'border-[#E6E6E6]/80'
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
                    `relative py-1.5 text-[14px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                      isActive ? 'text-ink font-semibold' : 'text-inkMuted hover:text-ink'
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
                        className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-ink transition-transform duration-200 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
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
