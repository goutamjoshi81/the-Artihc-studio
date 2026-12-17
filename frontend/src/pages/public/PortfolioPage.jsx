import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, LayoutGrid, List, MapPin } from 'lucide-react';
import { studioStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function PortfolioPage() {
  usePageMeta(
    'Projects & Completed Homes',
    'Explore completed homes, villas, apartments, and offices designed by THE ARTIHC STUDIO across Bengaluru, Hyderabad, and Tirupati.'
  );

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const update = () => {
      setProjects(studioStore.getProjects(selectedCategory));
      setCategories(studioStore.categories || []);
    };
    update();
    return studioStore.subscribe(update);
  }, [selectedCategory]);

  const friendlyCatName = (cat) => {
    if (cat.slug === 'all') return 'All Projects';
    if (cat.slug === 'residential') return 'Homes & Villas';
    if (cat.slug === 'commercial') return 'Offices & Lounges';
    if (cat.slug === 'bespoke') return 'Country Homes';
    return cat.name;
  };

  return (
    <main className="w-full pt-[72px] bg-pure text-ink">
      <section className="bg-studioGrey border-b border-studioBorder py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-pure border border-studioBorder text-xs font-semibold text-ink">
              Our Projects
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.025em]">
              Homes, villas &amp; offices we designed
            </h1>
            <p className="text-base text-inkMuted leading-relaxed">
              Take a look at real homes, apartments, and workplaces we completed across Bengaluru, Hyderabad, and Tirupati.
            </p>
          </div>
          <div className="text-xs font-mono text-inkMuted">
            {projects.length} completed projects
          </div>
        </div>
      </section>

      <section className="sticky top-[68px] sm:top-[72px] z-30 glass-nav border-b border-white/70">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-ink text-white'
                      : 'bg-studioGrey text-inkMuted hover:text-ink border border-studioBorder'
                  }`}
                >
                  {friendlyCatName(cat)}
                </button>
              );
            })}
          </div>

          <div className="inline-flex p-1 rounded-full bg-studioGrey border border-studioBorder self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                viewMode === 'grid' ? 'bg-ink text-white' : 'text-inkMuted hover:text-ink'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Photos</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                viewMode === 'list' ? 'bg-ink text-white' : 'text-inkMuted hover:text-ink'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>List</span>
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {projects.length === 0 ? (
            <div className="p-14 text-center rounded-3xl bg-studioGrey border border-studioBorder space-y-4">
              <h2 className="font-display text-2xl font-semibold">No projects in this category yet</h2>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="btn-kinetic px-6 py-2.5 rounded-full bg-ink text-white text-xs font-semibold"
              >
                Show All Projects
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  to={`/portfolio/${project.slug}`}
                  className="group rounded-3xl overflow-hidden bg-studioGrey border border-studioBorder hover:border-ink/25 transition-all flex flex-col justify-between p-4"
                >
                  <div>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-pure">
                      <img
                        src={project.cover_image}
                        alt={project.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = '/images/allay_cover.jpg';
                        }}
                        className="media-zoom w-full h-full object-cover"
                      />
                      <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-pure/90 text-ink text-[11px] font-mono tabular-nums">
                        {project.area}
                      </span>
                    </div>

                    <div className="pt-4 px-1 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs text-inkMuted font-medium">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{project.location}</span>
                      </div>
                      <h2 className="font-display text-xl font-semibold text-ink">
                        {project.title}
                      </h2>
                      <p className="text-xs text-inkMuted leading-relaxed line-clamp-2">
                        {project.short_desc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 px-1 border-t border-black/8 flex items-center justify-between text-xs font-semibold text-ink">
                    <span className="text-inkMuted font-normal truncate pr-3">{project.type}</span>
                    <span className="inline-flex items-center gap-1 shrink-0">
                      <span>See Photos</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-studioBorder bg-pure">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-studioGrey text-ink text-xs uppercase tracking-wider border-b border-studioBorder">
                    <th className="py-4 px-6">Project Name</th>
                    <th className="py-4 px-6">Type</th>
                    <th className="py-4 px-6">City / Area</th>
                    <th className="py-4 px-6">Size</th>
                    <th className="py-4 px-6 text-right">View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-studioBorder">
                  {projects.map((p) => (
                    <tr key={p.id} className="hover:bg-studioGrey/55 transition-colors">
                      <td className="py-4 px-6 font-display font-semibold text-ink">
                        <Link to={`/portfolio/${p.slug}`} className="hover:underline">
                          {p.title}
                        </Link>
                      </td>
                      <td className="py-4 px-6 text-inkMuted">{p.type}</td>
                      <td className="py-4 px-6 text-inkMuted">{p.location}</td>
                      <td className="py-4 px-6 font-mono text-xs tabular-nums">{p.area}</td>
                      <td className="py-4 px-6 text-right">
                        <Link
                          to={`/portfolio/${p.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:underline"
                        >
                          <span>Open</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
