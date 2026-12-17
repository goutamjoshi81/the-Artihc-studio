import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function AboutPage() {
  usePageMeta(
    'About Us',
    'Learn about THE ARTIHC STUDIO — founded in 2018 with offices in Bengaluru, Hyderabad, and Tirupati.'
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const promises = [
    {
      num: '01',
      title: 'We Listen First',
      desc: 'Every home is different. We start by understanding your daily routine, family needs, and budget before drawing anything.'
    },
    {
      num: '02',
      title: 'Strong, Honest Materials',
      desc: 'We use real wood, stone, and durable hardware that look good every day and stay strong for years.'
    },
    {
      num: '03',
      title: 'End-to-End Care',
      desc: 'From the first sketch to custom wardrobes, appliances, and final painting, our team handles the whole process.'
    }
  ];

  const milestones = [
    {
      year: '2018',
      title: 'Started With a Plan on the Wall',
      desc: 'Two designers began in Tirupati with a simple goal: design warm, useful spaces tailored to each family.'
    },
    {
      year: '2020 – 2022',
      title: 'Growing Across South India',
      desc: 'Opened projects in Bengaluru and Hyderabad—building apartments, duplexes, villas, and modern offices.'
    },
    {
      year: '2024 – 2026',
      title: 'Design Studio + Home Shop',
      desc: 'Now offering full home design alongside our own shop for designer wardrobes and smart home appliances.'
    }
  ];

  return (
    <main className="w-full pt-[72px] bg-pure text-ink">
      <section className="bg-studioGrey border-b border-studioBorder py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-pure border border-studioBorder text-xs font-semibold">
              About Us
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.025em]">
              It all started with a plan on the wall.
            </h1>
            <p className="text-base sm:text-lg text-inkMuted leading-relaxed max-w-2xl">
              Founded in 2018, THE ARTIHC STUDIO began with two founders and a love for thoughtful spaces. Today we design homes, offices, custom wardrobes, and modern living products across Bengaluru, Hyderabad, and Tirupati.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-studioBorder aspect-[4/3] bg-pure">
              <img
                src="/images/about_atelier.jpg"
                alt="THE ARTIHC STUDIO interior design"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 border-b border-studioBorder">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-inkMuted">
              How We Think
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Made uniquely for your home.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 text-base text-inkMuted leading-relaxed">
            <p>
              To us, every family and business has different needs. Instead of forcing one fixed style on everyone, we build around your rooms, your light, and what makes you comfortable every day.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              {promises.map((p) => (
                <div key={p.num} className="p-6 rounded-3xl bg-studioGrey border border-studioBorder space-y-2">
                  <span className="font-mono text-xs font-semibold text-inkMuted">{p.num}</span>
                  <h3 className="font-display text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="text-xs text-inkMuted leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-studioGrey py-16 lg:py-20 border-b border-studioBorder">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl space-y-2 mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-inkMuted">
              Our Journey
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
              Growing since 2018
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {milestones.map((m) => (
              <div key={m.year} className="p-6 rounded-3xl bg-pure border border-studioBorder space-y-2.5">
                <div className="font-mono text-sm font-semibold text-[#0D8A44]">{m.year}</div>
                <h3 className="font-display text-xl font-semibold text-ink">{m.title}</h3>
                <p className="text-sm text-inkMuted leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-midnight text-white py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Where We Work
            </div>
            <h2 className="font-display text-3xl font-semibold">
              Bengaluru &middot; Hyderabad &middot; Tirupati
            </h2>
            <div className="flex flex-wrap gap-5 text-sm text-white/75">
              <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4 text-emeraldAccent" /> HSR Layout, Bengaluru</span>
              <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4 text-emeraldAccent" /> Jubilee Hills, Hyderabad</span>
              <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4 text-emeraldAccent" /> Tirupati, Andhra Pradesh</span>
            </div>
          </div>

          <Link
            to="/contact"
            className="btn-kinetic inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-pure text-ink text-xs font-semibold hover:bg-studioGrey shrink-0 self-start lg:self-auto"
          >
            <span>Book a Free Call</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
