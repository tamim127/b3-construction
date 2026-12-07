import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Images,
  MapPin,
  Pause,
  Play,
  Video,
  X,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { FallbackImage } from './FallbackImage';

function MarqueeRow({ items, trackClass, onSelectProject }) {
  const repeated = items.length >= 6 ? [...items, ...items] : [...items, ...items, ...items, ...items];

  return (
    <div className="w-full overflow-x-auto sm:overflow-hidden no-scrollbar">
      <div className={`${trackClass} gap-4 sm:gap-5 px-2`}>
        {repeated.map((project, idx) => (
          <button
            key={`${project.id}-${idx}`}
            type="button"
            onClick={() => onSelectProject(project)}
            className="group relative w-[280px] sm:w-[340px] lg:w-[400px] h-[200px] sm:h-[230px] lg:h-[250px] shrink-0 overflow-hidden bg-[#101010] border border-white/[0.14] hover:border-[#FF6A00] text-left transition-colors duration-300 cursor-pointer focus-visible:outline-[#FF6A00]"
          >
            <FallbackImage
              src={project.image}
              alt={project.alt}
              loading="lazy"
              fallbackLabel={project.title}
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent group-hover:via-black/20 transition-opacity duration-300"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 transition-transform duration-300 group-hover:-translate-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF6A00]">
                {project.category}
              </p>
              <h3 className="font-display font-bold uppercase tracking-[0.04em] text-base sm:text-lg text-white mt-0.5 leading-snug">
                {project.title}
              </h3>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ProjectMediaGallery({ projects, projectCategories, settings, onSelectProject }) {
  const [mediaFilter, setMediaFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [showAllPhotos, setShowAllPhotos] = useState(false);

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
  const visibleMedia =
    showAllPhotos || categoryFilter !== 'All' ? filteredMedia : filteredMedia.slice(0, 12);
  const hasVideos = mediaItems.some((item) => item.type === 'video');

  return (
    <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6 mt-16 lg:mt-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
        <div>
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3">
            <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
            {settings.mediaEyebrow}
          </p>
          <h3 className="font-display font-bold uppercase tracking-tight leading-none text-3xl sm:text-4xl text-white">
            {settings.mediaTitle}
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#BDBDBD]">
            {settings.mediaSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter project media">
          {[
            { id: 'all', label: 'All', icon: Images },
            { id: 'photo', label: 'Pictures', icon: ImageIcon },
            { id: 'video', label: 'Videos', icon: Video },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setMediaFilter(id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                mediaFilter === id
                  ? 'bg-[#FF6A00] text-white'
                  : 'bg-[#101010] border border-white/15 text-[#BDBDBD] hover:text-white hover:border-[#FF6A00]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {mediaFilter === 'video' && !hasVideos ? (
        <div className="border border-dashed border-white/20 bg-[#101010] px-6 py-12 text-center">
          <Video className="w-8 h-8 mx-auto text-[#FF6A00]" aria-hidden="true" />
          <h4 className="mt-4 font-display font-bold uppercase tracking-wide text-white text-lg">
            VIDEO WALKTHROUGHS COMING SOON
          </h4>
          <p className="mt-2 max-w-md mx-auto text-sm leading-relaxed text-[#929292]">
            Add a video URL to any project in Wix CMS and it will appear here with a poster image and playback controls.
          </p>
        </div>
      ) : (
        <>
          <div className="mb-5 flex items-center gap-2 overflow-x-auto pb-1">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setCategoryFilter(category);
                  setShowAllPhotos(false);
                }}
                className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  categoryFilter === category
                    ? 'bg-[#FF6A00] text-white'
                    : 'bg-[#101010] border border-white/15 text-[#BDBDBD] hover:text-white hover:border-[#FF6A00]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleMedia.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-[4/3] overflow-hidden bg-[#101010] border border-white/[0.14] hover:border-[#FF6A00] transition-colors"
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
                  onClick={() => onSelectProject(item.project)}
                  className="w-full h-full text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6A00]"
                  aria-label={`View ${item.project.title} project details`}
                >
                  <FallbackImage
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    fallbackLabel={item.project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF6A00]">
                      {item.project.category}
                    </p>
                    <h4 className="mt-1 font-display font-bold uppercase tracking-wide text-sm text-white leading-snug">
                      {item.project.title}
                    </h4>
                  </div>
                </button>
              )}
            </div>
            ))}
          </div>

          {categoryFilter === 'All' && filteredMedia.length > 12 && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllPhotos((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/25 bg-[#101010] hover:border-[#FF6A00] hover:text-[#FF6A00] text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors cursor-pointer"
              >
                {showAllPhotos
                  ? 'Show Featured Highlights (12)'
                  : `View All ${filteredMedia.length} Project Photos`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function ProjectsSection({ onRequestEstimate, hideHeader = false }) {
  const { settings, projects, projectCategories } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isPaused, setIsPaused] = useState(false);

  const row1Projects = projects.filter((p) => p.row === 1);
  const row2Projects = projects.filter((p) => p.row === 2);
  const row3Projects = projects.filter((p) => p.row === 3);

  const isModalOpen = selectedProject !== null || isArchiveOpen;

  useEffect(() => {
    if (!isModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (selectedProject) {
          setSelectedProject(null);
        } else if (isArchiveOpen) {
          setIsArchiveOpen(false);
        }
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
  }, [isModalOpen, selectedProject, isArchiveOpen, projects]);

  const stepProject = (delta) => {
    if (!selectedProject || projects.length === 0) return;
    const idx =
      (projects.findIndex((p) => p.id === selectedProject.id) + delta + projects.length) %
      projects.length;
    setSelectedProject(projects[idx]);
  };

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative w-full bg-[#171717] py-12 sm:py-16 lg:py-20 border-b border-white/[0.16] overflow-hidden"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6 mb-8 sm:mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
        {!hideHeader && (
          <motion.div
            initial={!shouldReduceMotion && { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
              {settings.projectsEyebrow}
            </p>
            <h2 className="font-display font-bold uppercase tracking-tight leading-[1.0] text-[34px] sm:text-[48px] md:text-[54px] lg:text-[62px] text-white text-balance">
              {settings.projectsTitle}
            </h2>
          </motion.div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <p className="text-xs sm:text-sm text-[#D5D5D5]">
            {settings.projectsSubtitle}
          </p>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-white/20 bg-[#101010] hover:border-[#FF6A00] text-xs font-semibold tracking-[0.12em] uppercase text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 text-[#FF6A00]" aria-hidden="true" />
                <span>Resume Rows</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 text-[#FF6A00]" aria-hidden="true" />
                <span>Pause Rows</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div
        className={`projects-marquee-zone w-full space-y-4 sm:space-y-5 touch-pan-y ${
          isPaused || isModalOpen ? 'is-paused' : ''
        }`}
      >
        <MarqueeRow
          items={row1Projects.length > 0 ? row1Projects : projects}
          trackClass="marquee-track-ltr"
          onSelectProject={setSelectedProject}
        />
        <MarqueeRow
          items={row2Projects.length > 0 ? row2Projects : projects}
          trackClass="marquee-track-rtl"
          onSelectProject={setSelectedProject}
        />
        <MarqueeRow
          items={row3Projects.length > 0 ? row3Projects : projects}
          trackClass="marquee-track-ltr-slow"
          onSelectProject={setSelectedProject}
        />
      </div>

      <ProjectMediaGallery
        projects={projects}
        projectCategories={projectCategories}
        settings={settings}
        onSelectProject={setSelectedProject}
      />

      <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6 mt-12 lg:mt-14 flex justify-center">
        <button
          type="button"
          onClick={() => setIsArchiveOpen(true)}
          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#FF6A00] hover:bg-[#FF8126] text-white font-display text-sm sm:text-[15px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <span>{settings.projectsCtaLabel}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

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
              className="relative w-full max-w-4xl bg-[#171717] border border-white/20 shadow-2xl overflow-hidden my-auto"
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
                <div className="md:col-span-7 relative h-[240px] sm:h-[320px] md:h-auto min-h-[300px] bg-[#101010]">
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
                        <dt className="uppercase tracking-widest text-[#929292]">
                          Build Scope
                        </dt>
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

      <AnimatePresence>
        {isArchiveOpen && !selectedProject && (
          <motion.div
            key="archive-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsArchiveOpen(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="archive-modal-title"
          >
            <motion.div
              initial={!shouldReduceMotion && { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl max-h-[88vh] flex flex-col bg-[#171717] border border-white/20 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-5 bg-[#101010] border-b border-white/[0.14]">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF6A00]">
                    PROJECT PORTFOLIO
                  </p>
                  <h3
                    id="archive-modal-title"
                    className="font-display font-bold uppercase text-2xl text-white mt-0.5"
                  >
                    ALL COMPLETED PROJECTS
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsArchiveOpen(false)}
                  aria-label="Close project archive"
                  className="inline-flex items-center justify-center w-10 h-10 border border-white/20 bg-[#171717] hover:border-[#FF6A00] hover:text-[#FF6A00] text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 py-3.5 bg-[#141414] border-b border-white/[0.1] flex items-center gap-2 overflow-x-auto">
                {projectCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      activeCategory === category
                        ? 'bg-[#FF6A00] text-white'
                        : 'bg-[#242424] text-[#D5D5D5] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group relative h-[220px] overflow-hidden bg-[#101010] border border-white/[0.14] hover:border-[#FF6A00] text-left transition-colors cursor-pointer"
                  >
                    <FallbackImage
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      fallbackLabel={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF6A00]">
                        {project.category}
                      </p>
                      <h4 className="font-display font-bold uppercase text-base text-white mt-0.5">
                        {project.title}
                      </h4>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
