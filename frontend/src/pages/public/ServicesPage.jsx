import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, CheckCircle2 } from 'lucide-react';
import { studioStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function ServicesPage() {
  usePageMeta(
    'Our Services',
    'Home architecture, interior design, custom wardrobes, office interiors, and complete building supervision by THE ARTIHC STUDIO.'
  );

  const [services, setServices] = useState([]);
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    const update = () => setServices(studioStore.getServices());
    update();
    return studioStore.subscribe(update);
  }, []);

  const steps = [
    {
      step: 'Step 1',
      title: 'Site Visit & Ideas',
      desc: 'We visit your home or plot, measure everything, and listen to how your family uses each room.'
    },
    {
      step: 'Step 2',
      title: '3D Design & Layout',
      desc: 'You get clear floor plans and realistic 3D pictures so you see how every room will look.'
    },
    {
      step: 'Step 3',
      title: 'Materials & Costing',
      desc: 'We help you pick wood, stone, lights, and appliances with a clear itemized budget.'
    },
    {
      step: 'Step 4',
      title: 'Build & Handover',
      desc: 'Our team supervises carpenters, electricians, and painters until your space is ready.'
    }
  ];

  return (
    <main className="w-full pt-[72px] bg-pure text-ink">
      <section className="bg-studioGrey border-b border-studioBorder py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-pure border border-studioBorder text-xs font-semibold text-ink">
              Our Services
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.025em]">
              From your first plan to moving in
            </h1>
            <p className="text-base text-inkMuted leading-relaxed">
              We handle home architecture, interior design, custom wardrobes, office setups, and complete site execution under one roof.
            </p>
          </div>

          <Link
            to="/contact"
            className="btn-kinetic inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-ink text-white text-xs font-semibold hover:bg-midnight self-start lg:self-auto"
          >
            <span>Book a Free Call</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-4">
          {services.map((service, idx) => {
            const isOpen = openIndex === idx;
            return (
              <article
                key={service.id}
                className={`rounded-3xl border transition-colors ${
                  isOpen ? 'bg-studioGrey border-ink/20' : 'bg-pure border-studioBorder hover:bg-studioGrey/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                    <span className="font-mono text-sm font-semibold text-inkMuted">
                      {service.number || `0${idx + 1}`}
                    </span>
                    <div>
                      <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                        {service.title}
                      </h2>
                      <p className="text-sm text-inkMuted mt-1 max-w-2xl">
                        {service.short_desc}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`w-10 h-10 rounded-full border border-studioBorder flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-ink text-white' : 'bg-pure text-ink'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <div className={`accordion-grid ${isOpen ? 'open' : ''}`}>
                  <div className="accordion-inner">
                    <div className="px-6 sm:px-7 pb-7 pt-4 border-t border-black/8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      <div className="lg:col-span-5 relative aspect-[16/10] rounded-2xl overflow-hidden bg-pure border border-studioBorder">
                        <img
                          src={service.image || '/images/service_planning.jpg'}
                          alt={service.title}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src = '/images/service_planning.jpg';
                          }}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="lg:col-span-7 space-y-5">
                        <p className="text-sm sm:text-base text-inkMuted leading-relaxed">
                          {service.full_desc}
                        </p>

                        {service.deliverables && service.deliverables.length > 0 && (
                          <div className="space-y-3">
                            <div className="text-xs font-semibold uppercase tracking-wider text-ink">
                              What You Get
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {service.deliverables.map((del, dIdx) => (
                                <div key={dIdx} className="flex items-start gap-2.5 text-xs text-inkMuted leading-relaxed">
                                  <CheckCircle2 className="w-4 h-4 text-[#0D8A44] shrink-0 mt-0.5" />
                                  <span>{del}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <Link
                          to={`/contact?service=${encodeURIComponent(service.title)}`}
                          className="btn-kinetic inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-white text-xs font-semibold hover:bg-midnight"
                        >
                          <span>Ask About This Service</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-midnight text-white py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl space-y-2 mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
              How It Works
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              4 easy steps from start to finish
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s) => (
              <div
                key={s.step}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-3"
              >
                <span className="text-xs font-mono text-emeraldAccent">{s.step}</span>
                <h3 className="font-display text-xl font-semibold text-white">{s.title}</h3>
                <p className="text-xs text-white/70 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
