import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Ruler, ShieldCheck, MapPin } from 'lucide-react';
import Reveal from '../common/Reveal';

export default function InquiryCTA() {
  return (
    <section className="bg-pure text-ink py-20 sm:py-24 lg:py-32 border-t border-studioBorder">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="max-w-2xl space-y-2.5 mb-12 sm:mb-14">
            <span className="text-xs font-semibold uppercase tracking-wider text-inkMuted">
              How We Help
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
              Simple from start to finish
            </h2>
            <p className="text-sm sm:text-base text-inkMuted leading-relaxed">
              Whether you need a complete home interior, a custom wardrobe, or built-in appliances, our team takes care of everything.
            </p>
          </div>
        </Reveal>

        {/* Simple Energy Support-Style 3-Card Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-9">
          <div className="p-7 sm:p-8 lg:p-9 rounded-3xl bg-studioGrey border border-studioBorder flex flex-col justify-between gap-7">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-pure border border-studioBorder flex items-center justify-center">
                <Ruler className="w-4 h-4 text-ink" />
              </div>
              <h3 className="font-display text-xl font-semibold">Free Home Visit</h3>
              <p className="text-sm text-inkMuted leading-relaxed">
                Our team visits your home, measures every room, and helps plan layouts before you decide.
              </p>
            </div>
            <Link
              to="/contact"
              className="btn-kinetic btn-glossy-dark inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full text-xs font-semibold self-start"
            >
              <span>Book a Free Call</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-7 sm:p-8 lg:p-9 rounded-3xl bg-studioGrey border border-studioBorder flex flex-col justify-between gap-7">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-pure border border-studioBorder flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-ink" />
              </div>
              <h3 className="font-display text-xl font-semibold">Clean Setup &amp; Support</h3>
              <p className="text-sm text-inkMuted leading-relaxed">
                Direct WhatsApp support, clean delivery, and warranty care on all wardrobes and appliances.
              </p>
            </div>
            <a
              href={`https://wa.me/917799392012?text=${encodeURIComponent(
                'Hello THE ARTIHC STUDIO, I would like to ask about home design or shop products.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-kinetic glass-pill inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full text-ink text-xs font-semibold self-start hover:border-ink"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="p-7 sm:p-8 lg:p-9 rounded-3xl bg-midnight text-white flex flex-col justify-between gap-7">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <h3 className="font-display text-xl font-semibold">3 Cities in South India</h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Serving homes and businesses across Bengaluru, Hyderabad, and Tirupati since 2018.
              </p>
            </div>
            <Link
              to="/services"
              className="btn-kinetic btn-glossy-light inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full text-xs font-semibold self-start"
            >
              <span>See All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
