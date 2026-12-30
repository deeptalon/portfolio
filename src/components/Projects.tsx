import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { PROFILE } from '../data/profile';
import { SectionHeading, SectionReveal, EASE_OUT_EXPO } from './MotionPrimitives';

function BespokeProjectArtwork({ variant }: { variant: 'mobile-analysis' | 'imdb-sentiment' }) {
  if (variant === 'mobile-analysis') {
    const bars = [34, 52, 68, 45, 78, 92, 61, 84, 56, 73, 48, 65];
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0C12] p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(71,123,255,0.16),transparent_60%)]"
        />
        <svg viewBox="0 0 360 180" className="relative h-full w-full max-w-sm" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
            <line x1="20" y1="30" x2="340" y2="30" />
            <line x1="20" y1="75" x2="340" y2="75" />
            <line x1="20" y1="120" x2="340" y2="120" />
            <line x1="20" y1="158" x2="340" y2="158" />
          </g>
          {bars.map((h, i) => {
            const x = 32 + i * 25;
            const y = 158 - h * 1.2;
            const highlight = i === 5 || i === 7;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="14"
                height={h * 1.2}
                rx="3"
                fill={highlight ? '#477BFF' : 'rgba(255,255,255,0.14)'}
              />
            );
          })}
          <path
            d="M39 118 Q 105 60, 164 48 T 289 72 T 314 82"
            fill="none"
            stroke="rgba(139,92,246,0.75)"
            strokeWidth="1.75"
          />
        </svg>
      </div>
    );
  }

  // IMDb Sentiment Analysis: minimalist polarity vector field
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0C12] p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(139,92,246,0.16),transparent_55%),radial-gradient(circle_at_75%_65%,rgba(71,123,255,0.16),transparent_55%)]"
      />
      <svg viewBox="0 0 360 180" className="relative h-full w-full max-w-sm" aria-hidden="true">
        <line
          x1="180"
          y1="20"
          x2="180"
          y2="160"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <line
          x1="30"
          y1="90"
          x2="330"
          y2="90"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        {[
          [82, 54, 4, '#8B5CF6'],
          [106, 118, 5.5, '#8B5CF6'],
          [66, 98, 3.5, '#8B5CF6'],
          [130, 72, 4.5, '#8B5CF6'],
          [94, 84, 3, '#8B5CF6'],
          [148, 128, 3.5, '#8B5CF6'],
          [120, 108, 4, '#8B5CF6'],
          [224, 62, 5, '#477BFF'],
          [258, 78, 4, '#477BFF'],
          [286, 52, 6, '#477BFF'],
          [242, 114, 4.5, '#477BFF'],
          [274, 124, 3.5, '#477BFF'],
          [214, 96, 3.5, '#477BFF'],
          [302, 92, 4, '#477BFF'],
        ].map(([cx, cy, r, fill], idx) => (
          <circle
            key={idx}
            cx={cx as number}
            cy={cy as number}
            r={r as number}
            fill={fill as string}
            fillOpacity={0.85}
          />
        ))}
        <circle
          cx="104"
          cy="94"
          r="46"
          fill="none"
          stroke="rgba(139,92,246,0.28)"
          strokeWidth="1"
        />
        <circle
          cx="256"
          cy="86"
          r="48"
          fill="none"
          stroke="rgba(71,123,255,0.32)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

function ProjectVisual({ project, className = '' }: { project: ProjectItem; className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${className}`}
      />
    );
  }

  return (
    <BespokeProjectArtwork
      variant={project.visualVariant === 'imdb-sentiment' ? 'imdb-sentiment' : 'mobile-analysis'}
    />
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section
      id="projects"
      className="border-t border-white/[0.06] bg-[#101116]/60 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Featured Work"
              title="Things I've Built."
              description="Selected projects across voice intelligence, large-scale data analytics, supervised machine learning, forecasting, and NLP."
            />

            {/* Interactive Segmented Category Filter */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#08090D] p-1 self-start lg:self-auto"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`relative rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'text-[#F5F5F7]'
                        : 'text-[#9295A1] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-active"
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        className="absolute inset-0 rounded-lg bg-[#15171F] border border-white/[0.1]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        {/* Project Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, delay: idx * 0.03, ease: EASE_OUT_EXPO }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#15171F] transition-colors duration-200 hover:border-white/[0.18]"
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`Inspect project details for ${project.title}`}
                  className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-[#08090D] text-left"
                >
                  <ProjectVisual project={project} />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15171F]/65 via-transparent to-transparent opacity-80"
                  />
                </button>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs text-[#9295A1]">
                    <span className="font-mono tabular-nums text-[#477BFF]">
                      {project.index}
                    </span>
                    <span aria-hidden="true" className="text-white/20">·</span>
                    <span>{project.category}</span>
                    {project.datasetNote && (
                      <>
                        <span aria-hidden="true" className="text-white/20">·</span>
                        <span>~1M records</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-[#F5F5F7]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#9295A1]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3.5 text-sm leading-relaxed text-[#9295A1]">
                    {project.shortDescription}
                  </p>

                  <p className="mt-4 text-xs text-[#9295A1]/85">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-5 mt-6">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F5F7] transition-colors hover:text-[#477BFF]"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href={project.githubRepoUrl ?? PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9295A1] transition-colors hover:text-[#F5F5F7]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.githubRepoUrl ? 'Repository' : 'GitHub Profile'}</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-8 text-xs text-[#9295A1]/80">
          Note: Individual repository and live deployment links are omitted until published; GitHub links currently open{' '}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F5F5F7] underline decoration-white/25 underline-offset-4 hover:decoration-[#477BFF]"
          >
            github.com/deeptalon
          </a>
          .
        </p>
      </div>

      {/* Fullscreen Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#08090D]/82 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#101116]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-[#08090D]/80 text-[#F5F5F7] backdrop-blur-md transition-colors hover:bg-[#15171F]"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#08090D]">
                <ProjectVisual project={selected} />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9295A1]">
                  <span className="font-mono tabular-nums text-[#477BFF]">
                    Project {selected.index}
                  </span>
                  <span aria-hidden="true" className="text-white/20">·</span>
                  <span>{selected.category}</span>
                  {selected.datasetNote && (
                    <>
                      <span aria-hidden="true" className="text-white/20">·</span>
                      <span>{selected.datasetNote}</span>
                    </>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-semibold text-[#F5F5F7] sm:text-3xl"
                >
                  {selected.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#477BFF]">
                  {selected.subtitle}
                </p>

                <div className="mt-6 space-y-6">
                  <div>
                    <h4 className="font-mono text-xs text-[#9295A1]">Overview</h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#F5F5F7]/90 sm:text-[15px]">
                      {selected.shortDescription}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs text-[#9295A1]">
                      Problem Statement
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#9295A1] sm:text-[15px]">
                      {selected.problemStatement}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs text-[#9295A1]">
                      Key Features &amp; Scope
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#F5F5F7]/90">
                      {selected.keyFeatures.map((feat, i) => (
                        <li key={i} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#477BFF]"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs text-[#9295A1]">
                      Technologies &amp; Methods
                    </h4>
                    <p className="mt-2 text-sm text-[#F5F5F7]/90">
                      {selected.technologies.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                  <a
                    href={selected.githubRepoUrl ?? PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#477BFF] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#3A6DF0]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {selected.githubRepoUrl
                        ? 'View Repository'
                        : 'Browse GitHub Profile'}
                    </span>
                  </a>

                  <p className="text-xs text-[#9295A1]">
                    Direct repository &amp; live demo links will be attached once published.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

