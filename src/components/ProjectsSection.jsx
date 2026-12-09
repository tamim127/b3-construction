import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Images,
  MapPin,
  Video,
  X,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { FallbackImage } from './FallbackImage';

export function ProjectsSection({ onRequestEstimate }) {
  const { projects, projectCategories } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [mediaFilter, setMediaFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(14);

  const isModalOpen = selectedProject !== null;

  useEffect(() => {
    if (!isModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (selectedProject && e.key === 'ArrowRight') {
        const idx = projects.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(projects[(idx + 1) % projects.length]);
      } else if (selectedProject && e.key === 'ArrowLeft') {
        const idx = projects.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(projects[(idx - 1 + projects.length) % projects.length]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen, selectedProject, projects]);

  const stepProject = (delta) => {
    if (!selectedProject || projects.length === 0) return;
    const idx =
      (projects.findIndex((p) => p.id === selectedProject.id) + delta + projects.length) %
      projects.length;
    setSelectedProject(projects[idx]);
  };

  // Pick 2 large featured builds for the top Portfolio Spotlight
  const spotlight = [];
  const seenSpotlightCats = new Set();
  for (const p of projects) {
    if (!seenSpotlightCats.has(p.category)) {
      spotlight.push(p);
      seenSpotlightCats.add(p.category);
    }
    if (spotlight.length >= 2) break;
  }

  const mediaItems = projects.flatMap((project) => [
    {
      id: `${project.id}-photo`,
      type: 'photo',
      project,
      src: project.image,
      alt: project.alt,
    },
    ...(project.video
      ? [
          {
            id: `${project.id}-video`,
            type: 'video',
            project,
            src: project.video,
            alt: `${project.title} project video walkthrough`,
          },
        ]
      : []),
  ]);

  const filteredMedia = mediaItems.filter(
    (item) =>
      (mediaFilter === 'all' || item.type === mediaFilter) &&
      (categoryFilter === 'All' || item.project.category === categoryFilter),
  );
  const visibleMedia = filteredMedia.slice(0, visibleCount);
  const hasVideos = mediaItems.some((item) => item.type === 'video');

  return (
    <section
      id="projects"
      className="relative w-full bg-[#141414] py-12 sm:py-16 lg:py-24 border-b border-white/[0.16] overflow-hidden"
    >
      <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Large 2-Column Featured Case Study Spotlight */}
        {spotlight.length > 0 && categoryFilter === 'All' && mediaFilter !== 'video' && (
          <div className="mb-14 lg:mb-18">
            <div className="flex items-center justify-between gap-4 mb-6">
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] flex items-center gap-3">
                <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
                FEATURED PORTFOLIO SPOTLIGHT
              </p>
              <span className="text-xs text-[#929292] tabular-nums">
                {projects.length} Completed Builds
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
              {spotlight.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedProject(item)}
                  className="group relative aspect-[16/10] overflow-hidden bg-[#0c0c0c] border border-white/[0.16] hover:border-[#FF6A00] text-left transition-colors cursor-pointer"
                >
                  <FallbackImage
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF6A00]">
                      {item.category} · {item.location}
                    </p>
                    <h2 className="mt-1 font-display font-bold uppercase tracking-tight text-2xl sm:text-3xl text-white">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-[#D5D5D5] line-clamp-2 max-w-[55ch]">
                      {item.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Filter Controls Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/[0.14]">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setCategoryFilter(category);
                  setVisibleCount(14);
                }}
                className={`px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  categoryFilter === category
                    ? 'bg-[#FF6A00] text-white'
                    : 'bg-[#0e0e0e] border border-white/15 text-[#BDBDBD] hover:text-white hover:border-[#FF6A00]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter project media">
            {[
              { id: 'all', label: 'All Media', icon: Images },
              { id: 'photo', label: 'Pictures', icon: ImageIcon },
              { id: 'video', label: 'Videos', icon: Video },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setMediaFilter(id)}
                className={`inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors cursor-pointer ${
                  mediaFilter === id
                    ? 'bg-white text-black'
                    : 'bg-[#0e0e0e] border border-white/15 text-[#BDBDBD] hover:text-white hover:border-white/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Large Editorial Portfolio Grid (varied 2-col wide + standard large frames) */}
        {mediaFilter === 'video' && !hasVideos ? (
          <div className="border border-dashed border-white/20 bg-[#101010] px-6 py-14 text-center">
            <Video className="w-8 h-8 mx-auto text-[#FF6A00]" aria-hidden="true" />
            <h3 className="mt-4 font-display font-bold uppercase tracking-wide text-white text-lg">
              VIDEO WALKTHROUGHS COMING SOON
            </h3>
            <p className="mt-2 max-w-md mx-auto text-sm leading-relaxed text-[#929292]">
              Add a video URL to any project in Wix CMS and it will appear here with playback controls.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
              {visibleMedia.map((item, idx) => {
                // Every 5th item spans 2 columns on desktop for visual variety and larger scale
                const isWideFeature = idx % 5 === 0;
                return (
                  <div
                    key={item.id}
                    className={`group relative overflow-hidden bg-[#0c0c0c] border border-white/[0.14] hover:border-[#FF6A00] transition-colors ${
                      isWideFeature
                        ? 'md:col-span-2 aspect-[16/10] lg:aspect-[16/9]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    {item.type === 'video' ? (
                      <video
                        src={item.src}
                        poster={item.project.image}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={item.alt}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(item.project)}
                        className="w-full h-full text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6A00]"
                        aria-label={`View ${item.project.title} project details`}
                      >
                        <FallbackImage
                          src={item.src}
                          alt={item.alt}
                          loading={idx < 4 ? 'eager' : 'lazy'}
                          fallbackLabel={item.project.title}
                          className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF6A00]">
                            {item.project.category}
                          </p>
                          <h3
                            className={`mt-1 font-display font-bold uppercase tracking-wide text-white leading-snug ${
                              isWideFeature ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
                            }`}
                          >
                            {item.project.title}
                          </h3>
                        </div>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {visibleCount < filteredMedia.length && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 18)}
                  className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#FF6A00] hover:bg-[#FF8126] text-white font-display text-sm font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer"
                >
                  <span>LOAD MORE PROJECTS ({filteredMedia.length - visibleCount} REMAINING)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredMedia.length)}
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-white/25 bg-[#101010] hover:border-[#FF6A00] text-white font-display text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer"
                >
                  SHOW ALL ({filteredMedia.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Project Lightbox / Spec Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              key={selectedProject.id}
              initial={!shouldReduceMotion && { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#171717] border border-white/20 shadow-2xl overflow-hidden my-auto"
            >
              <div className="flex items-center justify-between px-5 sm:px-7 py-4 bg-[#101010] border-b border-white/[0.14]">
                <div className="flex items-center gap-2 text-xs font-medium text-[#D5D5D5]">
                  <span className="text-[#FF6A00] font-semibold uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Completed Project</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex items-center justify-center w-10 h-10 border border-white/20 bg-[#171717] hover:border-[#FF6A00] hover:text-[#FF6A00] text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 relative h-[260px] sm:h-[360px] md:h-auto min-h-[340px] bg-[#101010]">
                  <FallbackImage
                    src={selectedProject.image}
                    alt={selectedProject.alt}
                    loading="eager"
                    fallbackLabel={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <h3
                      id="project-modal-title"
                      className="font-display font-bold uppercase tracking-wide text-2xl sm:text-3xl text-white leading-tight"
                    >
                      {selectedProject.title}
                    </h3>
                    <p className="mt-2 flex items-center gap-2 text-xs text-[#929292]">
                      <MapPin className="w-3.5 h-3.5 text-[#FF6A00]" aria-hidden="true" />
                      <span>{selectedProject.location}</span>
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#D5D5D5]">
                      {selectedProject.description}
                    </p>

                    <dl className="mt-6 pt-5 border-t border-white/[0.14] space-y-3 text-xs">
                      <div>
                        <dt className="uppercase tracking-widest text-[#929292]">Build Scope</dt>
                        <dd className="mt-0.5 font-medium text-white tabular-nums">
                          {selectedProject.dimensions}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-widest text-[#929292]">
                          Structural System
                        </dt>
                        <dd className="mt-0.5 font-medium text-white">{selectedProject.framing}</dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-widest text-[#929292]">
                          Exterior Finish
                        </dt>
                        <dd className="mt-0.5 font-medium text-white">{selectedProject.finish}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-8 pt-4 border-t border-white/[0.14] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => stepProject(-1)}
                        aria-label="Previous project"
                        className="inline-flex items-center justify-center w-10 h-10 border border-white/20 hover:border-[#FF6A00] text-white hover:text-[#FF6A00] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepProject(1)}
                        aria-label="Next project"
                        className="inline-flex items-center justify-center w-10 h-10 border border-white/20 hover:border-[#FF6A00] text-white hover:text-[#FF6A00] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProject(null);
                        onRequestEstimate?.();
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF6A00] hover:bg-[#FF8126] text-white font-display text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <span>Request Similar Build</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
