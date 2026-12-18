import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-studioGrey text-ink border-t border-studioBorder">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-studioBorder">
          {/* Brand */}
          <div className="md:col-span-4 space-y-4">
            <BrandLogo variant="dark" size="default" />
            <p className="text-sm text-inkMuted leading-relaxed max-w-sm">
              We design simple, modern homes and offices across Bengaluru, Hyderabad, and Tirupati—and build custom wardrobes and designer home appliances.
            </p>
            <div className="pt-1">
              <div className="p-4 rounded-2xl bg-pure border border-studioBorder flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-ink">Visit Our Shop</div>
                  <div className="text-xs text-inkMuted mt-0.5">Wardrobes, chimneys &amp; more</div>
                </div>
                <Link
                  to="/shop"
                  className="btn-kinetic btn-glossy-dark px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1 shrink-0"
                >
                  <span>Open</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Pages */}
          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-ink">Explore</div>
            <ul className="space-y-2.5 text-sm text-inkMuted">
              <li><Link to="/" className="hover:text-ink transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-ink transition-colors">Shop</Link></li>
              <li><Link to="/portfolio" className="hover:text-ink transition-colors">Projects</Link></li>
              <li><Link to="/services" className="hover:text-ink transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-ink transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-ink transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Offices */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-ink">Locations</div>
            <ul className="space-y-2.5 text-sm text-inkMuted">
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-ink shrink-0" /> Bengaluru (HSR Layout)</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-ink shrink-0" /> Hyderabad (Jubilee Hills)</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-ink shrink-0" /> Tirupati</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-ink">Talk to Us</div>
            <div className="space-y-2.5 text-sm text-inkMuted">
              <a href="mailto:theartihcstudio@gmail.com" className="flex items-center gap-2.5 hover:text-ink transition-colors">
                <Mail className="w-4 h-4 text-ink shrink-0" />
                <span>theartihcstudio@gmail.com</span>
              </a>
              <a href="tel:+917799392012" className="flex items-center gap-2.5 hover:text-ink transition-colors tabular-nums">
                <Phone className="w-4 h-4 text-ink shrink-0" />
                <span>+91 77993 92012</span>
              </a>
              <a href="tel:+919705107683" className="flex items-center gap-2.5 hover:text-ink transition-colors tabular-nums">
                <Phone className="w-4 h-4 text-ink shrink-0" />
                <span>+91 97051 07683</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#666666]">
          <p>&copy; {new Date().getFullYear()} THE ARTIHC STUDIO. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              to="/admin"
              className="px-4 py-1.5 rounded-full bg-white border border-[#DCDCDC] text-[#111111] font-semibold hover:border-[#111111] transition-colors"
            >
              Admin Panel
            </Link>
            <Link to="/admin/login" className="hover:text-[#111111] transition-colors">
              Staff Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
