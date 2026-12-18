import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { studioStore } from '../../data/store';
import Reveal from '../common/Reveal';

export default function FeaturedWorks() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const update = () => {
      const published = studioStore.getProjects('all');
      const featured = published.filter((p) => p.featured);
      setProjects((featured.length > 0 ? featured : published).slice(0, 3));
    };
    update();
    return studioStore.subscribe(update);
  }, []);

  return (
    <section className="bg-studioGrey text-ink py-20 sm:py-24 lg:py-32 border-t border-studioBorder">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="space-y-2.5 max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-inkMuted">
                Our Projects
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
                Homes &amp; spaces we designed
              </h2>
            </div>

            <Link
              to="/portfolio"
              className="btn-kinetic glass-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-ink hover:border-ink self-start sm:self-auto"
            >
              <span>See All Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-9">
          {projects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 70}>
              <Link
                to={`/portfolio/${project.slug}`}
                className="group h-full rounded-3xl overflow-hidden bg-pure border border-studioBorder hover:border-ink/25 transition-all flex flex-col justify-between p-5 sm:p-6"
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-studioGrey">
                    <img
                      src={project.cover_image}
                      alt={project.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = '/images/allay_cover.jpg';
                      }}
                      className="media-zoom w-full h-full object-cover"
                    />
                  </div>

                  <div className="pt-5 px-1 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-inkMuted font-medium">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{project.location}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-inkMuted leading-relaxed line-clamp-2">
                      {project.short_desc}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-2 px-1 flex items-center justify-between text-xs font-semibold text-ink">
                  <span className="text-inkMuted font-normal">{project.area}</span>
                  <span className="inline-flex items-center gap-1">
                    <span>See Photos</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
