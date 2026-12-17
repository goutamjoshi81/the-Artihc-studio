import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { studioStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(() => studioStore.getProjectBySlug(slug) || null);
  usePageMeta(project ? project.title : 'Project Details', project?.short_desc);
  const [nextProject, setNextProject] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const update = () => {
      const proj = studioStore.getProjectBySlug(slug);
      setProject(proj || null);
      if (proj) {
        const all = studioStore.getProjects('all');
        const idx = all.findIndex((p) => p.slug === slug);
        if (idx !== -1 && all.length > 1) {
          setNextProject(all[(idx + 1) % all.length]);
        }
      }
    };
    update();
    return studioStore.subscribe(update);
  }, [slug]);

  const galleryImages = project
    ? [
        { title: `${project.title} — Main View`, caption: project.short_desc, image: project.cover_image },
        ...(project.gallery || [])
      ]
    : [];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % galleryImages.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + galleryImages.length) % galleryImages.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, galleryImages.length]);

  if (!project) {
    return (
      <main className="w-full pt-36 pb-24 bg-pure min-h-screen">
        <div className="max-w-xl mx-auto px-6 text-center space-y-5">
          <h1 className="font-display text-3xl font-semibold text-ink">Project not found</h1>
          <Link
            to="/portfolio"
            className="btn-kinetic inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-white text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full pt-[68px] sm:pt-[72px] bg-pure text-ink">
      {/* Dynamic Full-Screen Architectural Project Hero */}
      <section className="hero-fit-screen relative flex flex-col justify-between overflow-hidden bg-midnight text-white border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <img
            src={project.cover_image}
            alt={project.title}
            onError={(e) => {
              e.currentTarget.src = '/images/allay_cover.jpg';
            }}
            className="w-full h-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172B]/95 via-[#0F172B]/45 to-[#0F172B]/55" />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-[calc(4.75rem+env(safe-area-inset-bottom))] sm:py-12 flex-1 flex flex-col justify-between gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            <Link
              to="/portfolio"
              className="glass-dark inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-white/90 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Projects</span>
            </Link>

            {nextProject && (
              <Link
                to={`/portfolio/${nextProject.slug}`}
                className="glass-dark inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-white/90 hover:text-white transition-colors"
              >
                <span>Next: {nextProject.title}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs text-white/95">
                <MapPin className="w-3.5 h-3.5" />
                <span>{project.location} &middot; {project.type}</span>
              </div>
              <h1 className="font-display text-[clamp(2rem,5vw,4rem)] font-semibold tracking-[-0.025em] leading-[1.06]">
                {project.title}
              </h1>
              <p className="text-sm sm:text-lg text-white/85 max-w-2xl leading-relaxed">
                {project.short_desc}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => setLightboxIdx(0)}
                className="btn-kinetic btn-glossy-glass inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-xs font-semibold"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Zoom Photo</span>
              </button>
              <Link
                to={`/contact?project=${encodeURIComponent(project.title)}`}
                className="btn-kinetic btn-glossy-light inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold"
              >
                <span>Ask About Similar Design</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Details & Room Photos */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 p-6 rounded-3xl bg-studioGrey border border-studioBorder space-y-5">
            <h2 className="font-display text-xl font-semibold text-ink">Project Details</h2>

            <dl className="divide-y divide-black/8 text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-inkMuted">Location</dt>
                <dd className="font-semibold text-ink text-right">{project.location}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-inkMuted">Size</dt>
                <dd className="font-mono font-semibold text-ink tabular-nums">{project.area}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-inkMuted">Type</dt>
                <dd className="font-semibold text-ink text-right">{project.type}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-inkMuted">Year</dt>
                <dd className="font-mono text-ink tabular-nums">{project.year}</dd>
              </div>
              <div className="py-3 space-y-1">
                <dt className="text-inkMuted">What We Did</dt>
                <dd className="font-semibold text-ink">{project.scope}</dd>
              </div>
            </dl>

            {project.materials && project.materials.length > 0 && (
              <div className="pt-2 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-inkMuted">
                  Materials Used
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.materials.map((mat, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-pure text-xs text-ink border border-studioBorder"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <Link
              to={`/contact?project=${encodeURIComponent(project.title)}`}
              className="btn-kinetic w-full py-3.5 rounded-full bg-ink text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-midnight"
            >
              <span>Book a Free Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </aside>

          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-ink">About This Project</h2>
              <p className="text-base text-inkMuted leading-relaxed">
                {project.full_desc || project.short_desc}
              </p>
            </div>

            {project.gallery && project.gallery.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-ink">
                  Room Photos (Click to zoom)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {project.gallery.map((item, idx) => (
                    <button
                      key={item.id || idx}
                      type="button"
                      onClick={() => setLightboxIdx(idx + 1)}
                      className={`group text-left rounded-3xl overflow-hidden bg-studioGrey border border-studioBorder hover:border-ink/25 transition-all p-3 ${
                        idx === 0 ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-pure">
                        <img
                          src={item.image}
                          alt={item.title || project.title}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src = project.cover_image;
                          }}
                          className="media-zoom w-full h-full object-cover"
                        />
                        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-midnight/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      <div className="p-3 space-y-1">
                        <div className="font-display text-base font-semibold text-ink">
                          {item.title}
                        </div>
                        {item.caption && (
                          <div className="text-xs text-inkMuted">{item.caption}</div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {lightboxIdx !== null && galleryImages[lightboxIdx] && (
        <div
          className="monograph-lightbox-backdrop"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo Zoom"
        >
          <div
            className="relative max-w-6xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo"
              className="self-end w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white hover:text-ink flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full aspect-[16/10] max-h-[75vh] rounded-2xl overflow-hidden bg-midnight border border-white/15">
              <img
                src={galleryImages[lightboxIdx].image}
                alt={galleryImages[lightboxIdx].title}
                className="w-full h-full object-contain"
              />

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIdx((i) => (i - 1 + galleryImages.length) % galleryImages.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-midnight/85 text-white hover:bg-white hover:text-ink flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setLightboxIdx((i) => (i + 1) % galleryImages.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-midnight/85 text-white hover:bg-white hover:text-ink flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="text-center text-white space-y-1">
              <div className="font-display text-lg font-semibold">
                {galleryImages[lightboxIdx].title}
              </div>
              {galleryImages[lightboxIdx].caption && (
                <div className="text-xs text-white/70">
                  {galleryImages[lightboxIdx].caption}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
