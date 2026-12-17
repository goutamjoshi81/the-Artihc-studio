import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { studioStore } from '../../data/store';

export default function DisciplinesPreview() {
  const [services, setServices] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const update = () => {
      setServices(studioStore.getServices());
    };
    update();
    return studioStore.subscribe(update);
  }, []);

  const activeService = services[activeIndex] || services[0];

  if (!activeService) return null;

  return (
    <section className="bg-obsidian text-limestone py-20 lg:py-28 border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-brass">
              Integrated Capabilities
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] text-limestone">
              Purposeful craft, from structural plan to custom joinery.
            </h2>
          </div>

          <Link
            to="/services"
            className="btn-kinetic inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-xs font-medium text-limestone hover:border-brass hover:text-brassLight self-start lg:self-auto"
          >
            <span>Explore Full Scope</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Interactive Split Anatomy Explorer (Inspired by Simple Energy Engineering Section) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Interactive Discipline Selector */}
          <div className="lg:col-span-5 space-y-3">
            {services.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-5 rounded-xl border transition-all duration-200 ${
                    isActive
                      ? 'bg-slateDark border-brass text-limestone'
                      : 'bg-white/[0.02] border-white/10 text-limestone/65 hover:bg-white/[0.05] hover:text-limestone'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <span className={`font-mono text-xs ${isActive ? 'text-brassLight' : 'text-limestone/40'}`}>
                        {service.number || `0${idx + 1}`}
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-medium">
                        {service.title}
                      </h3>
                      <p className={`text-xs leading-relaxed ${isActive ? 'text-limestone/75' : 'text-limestone/45 line-clamp-2'}`}>
                        {service.short_desc}
                      </p>
                    </div>
                    <span
                      className={`mt-1 w-2 h-2 rounded-full shrink-0 transition-colors ${
                        isActive ? 'bg-brass' : 'bg-white/15'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Visual Showcase & Engineering Deliverables */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-slateDark border border-white/12">
            <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
              <img
                key={activeService.image}
                src={activeService.image || '/images/service_planning.jpg'}
                alt={activeService.title}
                onError={(e) => {
                  e.currentTarget.src = '/images/service_planning.jpg';
                }}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slateDark via-transparent to-transparent" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-obsidian/80 backdrop-blur-md border border-white/15 text-[11px] font-mono text-brassLight">
                <Layers className="w-3.5 h-3.5" />
                <span>Discipline {activeService.number || `0${activeIndex + 1}`}</span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-limestone">
                  {activeService.title}
                </h3>
                <p className="text-sm text-limestone/70 leading-relaxed">
                  {activeService.full_desc}
                </p>
              </div>

              {activeService.deliverables && activeService.deliverables.length > 0 && (
                <div className="pt-5 border-t border-white/10">
                  <div className="text-xs font-mono uppercase tracking-widest text-brass mb-3.5">
                    Key Deliverables
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeService.deliverables.slice(0, 4).map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-limestone/80 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-brass shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to={`/contact?service=${encodeURIComponent(activeService.title)}`}
                  className="btn-kinetic inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brass text-obsidian text-xs font-semibold hover:bg-brassLight"
                >
                  <span>Enquire About This Scope</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/services"
                  className="text-xs font-medium text-limestone/70 hover:text-brassLight transition-colors"
                >
                  View all {services.length} disciplines &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
