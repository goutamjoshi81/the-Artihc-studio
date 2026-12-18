import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';

export default function PageHeroBanner({
  eyebrow,
  title,
  subtitle,
  image,
  alt,
  primaryAction,
  secondaryAction,
  scrollTargetId,
  children
}) {
  const handleScrollDown = () => {
    if (!scrollTargetId) return;
    const el = document.getElementById(scrollTargetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="pt-[68px] sm:pt-[72px] bg-[#0F172B]">
      <div className="hero-fit-screen relative w-full flex flex-col justify-end overflow-hidden bg-[#0F172B] text-white">
        {/* Background Full-Bleed Image + Cinematic Scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src={image}
            alt={alt || title}
            className="w-full h-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172B]/92 via-[#0F172B]/40 to-[#0F172B]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172B]/80 via-[#0F172B]/30 to-transparent" />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:pb-14 flex flex-col justify-end gap-6">
          <div className="max-w-2xl space-y-4 sm:space-y-5 animate-reveal">
            {eyebrow && (
              <span className="inline-block px-3.5 py-1 rounded-full bg-white/18 backdrop-blur-xl border border-white/35 text-xs sm:text-sm font-medium text-white shadow-[0_6px_20px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.45)]">
                {eyebrow}
              </span>
            )}

            <h1 className="font-display text-[clamp(2rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
              {title}
            </h1>

            {subtitle && (
              <p className="text-sm sm:text-lg lg:text-xl text-white/85 font-normal max-w-xl leading-relaxed">
                {subtitle}
              </p>
            )}

            {(primaryAction || secondaryAction) && (
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2 sm:pt-3">
                {primaryAction &&
                  (primaryAction.onClick ? (
                    <button
                      type="button"
                      onClick={primaryAction.onClick}
                      className="btn-kinetic btn-glossy-light inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap"
                    >
                      {primaryAction.icon}
                      <span>{primaryAction.label}</span>
                    </button>
                  ) : (
                    <Link
                      to={primaryAction.to}
                      className="btn-kinetic btn-glossy-light inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap"
                    >
                      {primaryAction.icon}
                      <span>{primaryAction.label}</span>
                    </Link>
                  ))}

                {secondaryAction &&
                  (secondaryAction.href ? (
                    <a
                      href={secondaryAction.href}
                      target={secondaryAction.external ? '_blank' : undefined}
                      rel={secondaryAction.external ? 'noopener noreferrer' : undefined}
                      className="btn-kinetic btn-glossy-glass inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap"
                    >
                      <span>{secondaryAction.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </a>
                  ) : (
                    <Link
                      to={secondaryAction.to}
                      className="btn-kinetic btn-glossy-glass inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap"
                    >
                      <span>{secondaryAction.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </Link>
                  ))}
              </div>
            )}

            {children}
          </div>

          {scrollTargetId && (
            <div className="pt-2">
              <button
                type="button"
                onClick={handleScrollDown}
                className="inline-flex items-center gap-2 text-xs font-medium text-white/75 hover:text-white transition-colors"
              >
                <span className="w-7 h-7 rounded-full border border-white/35 bg-white/10 backdrop-blur-md flex items-center justify-center">
                  <ArrowDown className="w-3.5 h-3.5" />
                </span>
                <span>Scroll to explore</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
