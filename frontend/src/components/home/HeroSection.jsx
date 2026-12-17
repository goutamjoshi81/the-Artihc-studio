import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { studioStore } from '../../data/store';

export default function HeroSection() {
  const [slides, setSlides] = useState(() => studioStore.getHeroSlides());
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const nextSlides = studioStore.getHeroSlides();
      setSlides(nextSlides);
      setActive((prev) => (prev >= nextSlides.length ? 0 : prev));
    };
    return studioStore.subscribe(update);
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[active] || slides[0];

  return (
    <section className="pt-[68px] sm:pt-[72px] bg-pure">
      <div className="hero-fit-screen relative w-full flex flex-col justify-between overflow-hidden bg-midnight text-white">
        {/* Background Slides */}
        <div className="absolute inset-0 z-0">
          {slides.map((slide, idx) => (
            <img
              key={slide.id || slide.title}
              src={slide.image}
              alt={slide.alt || slide.title}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
                idx === active ? 'opacity-80' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/35 to-midnight/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-midnight/80 via-midnight/30 to-transparent" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-20 pb-[calc(4.75rem+env(safe-area-inset-bottom))] sm:pb-12 flex-1 flex flex-col justify-end">
          <div key={current.id || current.title} className="max-w-2xl space-y-3 sm:space-y-4 animate-reveal">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/18 backdrop-blur-xl border border-white/35 text-xs sm:text-sm font-medium text-white shadow-[0_6px_20px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.45)]">
              {current.eyebrow}
            </span>

            <h1 className="font-display text-[clamp(2rem,5.2vw,4.5rem)] font-semibold leading-[1.06] sm:leading-[1.03] tracking-[-0.03em] text-white">
              {current.title}
            </h1>

            <p className="text-sm sm:text-xl text-white/85 font-normal max-w-lg leading-relaxed">
              {current.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-3 sm:pt-4">
              <Link
                to={current.primaryLink}
                className="btn-kinetic btn-glossy-light inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap"
              >
                {current.primaryLink === '/shop' && <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                <span>{current.primaryText}</span>
              </Link>

              <Link
                to={current.secondaryLink}
                className="btn-kinetic btn-glossy-glass inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap"
              >
                <span>{current.secondaryText}</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </Link>
            </div>
          </div>

          {/* 4-Bar Progress Switcher */}
          <div
            className="mt-8 sm:mt-12 grid gap-2.5 sm:gap-3 max-w-2xl"
            style={{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }}
            role="tablist"
            aria-label="Banner slides"
          >
            {slides.map((slide, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={slide.id || slide.title}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={slide.title}
                  onClick={() => setActive(idx)}
                  className="group py-2 text-left"
                >
                  <div className="h-1 w-full rounded-full bg-white/25 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-pure transition-all duration-500 ${
                        isSelected ? 'w-full' : 'w-0 group-hover:w-1/2'
                      }`}
                    />
                  </div>
                  <div
                    className={`mt-2 text-[11px] font-medium truncate transition-colors hidden sm:block ${
                      isSelected ? 'text-white' : 'text-white/55 group-hover:text-white/85'
                    }`}
                  >
                    {slide.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
