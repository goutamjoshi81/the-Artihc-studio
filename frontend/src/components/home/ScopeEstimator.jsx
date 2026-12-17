import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageSquare, Clock, Layers, ShieldCheck } from 'lucide-react';

export default function ScopeEstimator() {
  const [typology, setTypology] = useState('Private Villa / Residence');
  const [area, setArea] = useState(4500);
  const [scope, setScope] = useState('Architecture + Interiors');

  // Realistic timeline estimation in months based on area & scope
  const calculateTimeline = () => {
    const baseMonths =
      scope === 'Interior Design' ? 4 : scope === 'Architecture + Interiors' ? 7 : 9;
    const scaleBonus = area > 8000 ? 5 : area > 4500 ? 3 : area > 2500 ? 1 : 0;
    const min = baseMonths + scaleBonus;
    const max = min + 3;
    return `${min} – ${max} Months`;
  };

  const getIncludedPhases = () => {
    if (scope === 'Interior Design') {
      return ['Spatial Layout & Moodboards', 'Custom Millwork Drawings', 'Lighting & Material Schedules', 'Styling & Handover'];
    }
    if (scope === 'Architecture + Interiors') {
      return ['Site & Solar Planning', '3D Massing & Elevations', 'Full Interior Architecture', 'MEP & Structural Coordination'];
    }
    return ['Architecture & Interiors', 'BOQ & Contractor Tendering', 'Dedicated Site Supervision', 'White-Glove Turnkey Delivery'];
  };

  const whatsappSummary = `Hello THE ARTIHC STUDIO, I used your project scope estimator:\n• Typology: ${typology}\n• Approx Area: ${area.toLocaleString()} SQ.FT\n• Scope: ${scope}\n• Estimated Timeline: ${calculateTimeline()}\nI would like to schedule a consultation.`;

  return (
    <section className="bg-obsidian text-limestone py-20 lg:py-28 border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-brass">
                Project Planner
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em]">
                Estimate your project timeline &amp; scope.
              </h2>
              <p className="text-sm sm:text-base text-limestone/65 max-w-xl">
                Configure your space typology, approximate area, and level of studio involvement to preview typical execution milestones before speaking with our architects.
              </p>
            </div>

            {/* 1. Typology Selector */}
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-wider text-limestone/60 block">
                1. Space Typology
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['Private Villa / Residence', 'Duplex / Apartment', 'Commercial / Office'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTypology(item)}
                    className={`px-4 py-3 rounded-lg border text-xs font-medium text-left transition-all ${
                      typology === item
                        ? 'bg-brass text-obsidian border-brass font-semibold'
                        : 'bg-white/[0.03] border-white/12 text-limestone/75 hover:border-white/30'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Area Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="area-slider" className="text-xs font-mono uppercase tracking-wider text-limestone/60">
                  2. Approximate Area
                </label>
                <span className="font-mono text-lg font-medium text-brassLight tabular-nums">
                  {area.toLocaleString()} SQ.FT
                </span>
              </div>
              <input
                id="area-slider"
                type="range"
                min={1200}
                max={15000}
                step={250}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full accent-[#B8905E] cursor-pointer h-2 bg-white/15 rounded-lg"
              />
              <div className="flex justify-between text-[11px] font-mono text-limestone/45 tabular-nums">
                <span>1,200 SQ.FT</span>
                <span>7,500 SQ.FT</span>
                <span>15,000 SQ.FT</span>
              </div>
            </div>

            {/* 3. Engagement Scope */}
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase tracking-wider text-limestone/60 block">
                3. Studio Involvement
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['Interior Design', 'Architecture + Interiors', 'Full Turnkey Execution'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setScope(item)}
                    className={`px-4 py-3 rounded-lg border text-xs font-medium text-left transition-all ${
                      scope === item
                        ? 'bg-white text-obsidian border-white font-semibold'
                        : 'bg-white/[0.03] border-white/12 text-limestone/75 hover:border-white/30'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Estimated Summary Panel */}
          <div className="lg:col-span-5 p-7 sm:p-9 rounded-2xl bg-slateDark border border-white/15 space-y-6">
            <div className="flex items-center justify-between pb-5 border-b border-white/10">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-brassLight">
                  Estimated Schedule
                </div>
                <div className="font-display text-3xl sm:text-4xl font-medium text-limestone mt-1 tabular-nums">
                  {calculateTimeline()}
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-brass/15 border border-brass/40 flex items-center justify-center text-brassLight">
                <Clock className="w-5 h-5" />
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between text-xs">
                <span className="text-limestone/55">Selected Typology</span>
                <span className="font-medium text-limestone">{typology}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-limestone/55">Footprint</span>
                <span className="font-mono text-limestone tabular-nums">{area.toLocaleString()} SQ.FT</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-limestone/55">Execution Scope</span>
                <span className="font-medium text-brassLight">{scope}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-limestone/55 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-brass" />
                <span>Included Deliverables</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-limestone/80">
                {getIncludedPhases().map((phase) => (
                  <li key={phase} className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-brass shrink-0" />
                    <span>{phase}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-col gap-3">
              <Link
                to={`/contact?project=${encodeURIComponent(typology)}&area=${encodeURIComponent(`${area.toLocaleString()} SQ.FT`)}&service=${encodeURIComponent(scope)}`}
                className="btn-kinetic w-full py-3.5 rounded-full bg-brass text-obsidian text-xs font-semibold flex items-center justify-center gap-2 hover:bg-brassLight"
              >
                <span>Send This Brief to Studio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href={`https://wa.me/917799392012?text=${encodeURIComponent(whatsappSummary)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-kinetic w-full py-3 rounded-full border border-white/20 text-limestone text-xs font-medium flex items-center justify-center gap-2 hover:border-brass hover:text-brassLight"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Discuss via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
