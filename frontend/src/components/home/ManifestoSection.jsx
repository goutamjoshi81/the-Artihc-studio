import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ManifestoSection() {
  return (
    <section className="bg-travertine text-obsidian py-20 lg:py-28 border-b border-black/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Visual Diptych */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 rounded-xl overflow-hidden border border-black/10 bg-white aspect-[4/5]">
              <img
                src="/images/about_atelier.jpg"
                alt="THE ARTIHC STUDIO interior design detailing"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="col-span-5 space-y-4">
              <div className="rounded-xl overflow-hidden border border-black/10 bg-white aspect-[3/4]">
                <img
                  src="/images/allay_gal4.jpg"
                  alt="Warm wood and stone materiality"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-5 rounded-xl bg-obsidian text-limestone">
                <div className="font-mono text-2xl font-medium text-brassLight tabular-nums">Est. 2018</div>
                <p className="text-xs text-limestone/65 mt-1">
                  Started with a single plan on the wall; built into a multi-city studio.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Story & Philosophy */}
          <div className="lg:col-span-6 space-y-7 lg:pl-6">
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-brassDark font-medium">
                Studio Ethos
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] text-obsidian">
                Every brief is personal. Every detail is tactile.
              </h2>
            </div>

            <blockquote className="font-serif italic text-xl sm:text-2xl text-obsidian/85 leading-relaxed pl-5 border-l-2 border-brass">
              “It all started with a plan on the wall. From that first drawing, our mission has been simple: listen deeply to each client’s brief and craft spaces that feel uniquely theirs.”
            </blockquote>

            <p className="text-base text-obsidian/70 leading-relaxed">
              Founded in 2018, THE ARTIHC STUDIO blends structural clarity with hands-on material honesty—pairing rich mahogany, fluted oak, natural travertine, and custom lighting into environments that age gracefully and invite calm living.
            </p>

            {/* Clean Studio Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-black/10">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-medium text-obsidian tabular-nums">3</div>
                <div className="text-xs text-obsidian/60 mt-0.5">South India Cities</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-medium text-obsidian tabular-nums">360°</div>
                <div className="text-xs text-obsidian/60 mt-0.5">Concept to Turnkey</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-medium text-obsidian tabular-nums">100%</div>
                <div className="text-xs text-obsidian/60 mt-0.5">Bespoke Joinery</div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="btn-kinetic inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-obsidian text-limestone text-xs font-semibold hover:bg-brass hover:text-obsidian"
              >
                <span>Read Our Story</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
