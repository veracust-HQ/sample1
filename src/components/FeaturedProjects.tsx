import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import {
  FEATURED_PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';

interface FeaturedProjectsProps {
  onInspectBuild: (project: ProjectItem) => void;
}

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Builds' },
  { id: 'ai-systems', label: 'AI Systems' },
  { id: 'graphics', label: 'Graphics' },
  { id: 'infrastructure', label: 'Infrastructure' },
];

export function FeaturedProjects({ onInspectBuild }: FeaturedProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeCategory === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeCategory);

  const accentTextClass = (accent: ProjectItem['accentColor']) => {
    if (accent === 'emerald') return 'text-[#00FF94]';
    if (accent === 'violet') return 'text-[#C49BFF]';
    return 'text-[#00F0FF]';
  };

  return (
    <section
      id="work"
      className="relative z-10 scroll-mt-24 px-5 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="reveal-up mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono-data mb-3 text-xs tracking-[0.18em] text-[#00F0FF]">
              02 · Featured Builds
            </p>
            <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Flagship systems shipped to production
            </h2>
          </div>

          {/* Functional interactive filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0B1020]/70 p-1 backdrop-blur-md"
          >
            {FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`whitespace-nowrap shrink-0 cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#00F0FF]/15 text-[#00F0FF] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.35)]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project cards with traveling conic gradient beams */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article key={project.id} className="reveal-up beam-card-wrapper group">
              <div className="beam-card-inner flex h-full flex-col overflow-hidden">
                {/* Media viewport */}
                <button
                  type="button"
                  onClick={() => onInspectBuild(project)}
                  aria-label={`Inspect build details for ${project.title}`}
                  className="relative aspect-[16/9] w-full cursor-pointer overflow-hidden bg-[#060913] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                >
                  {!brokenImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={`${project.title} visualization`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1224] via-[#05050A] to-[#1A0B2E] p-6 text-center">
                      <span className="font-display text-xl font-semibold text-[#F8FAFC]">
                        {project.title}
                      </span>
                      <span className="mt-1 text-xs text-[#94A3B8]">
                        {project.categoryLabel} · {project.year}
                      </span>
                    </div>
                  )}

                  {/* Measured contrast scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090D18] via-[#090D18]/25 to-transparent" />

                  {/* Hover-reveal Inspect Build action */}
                  <div className="absolute bottom-4 right-4 translate-y-2 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#00F0FF]/50 bg-[#05050A]/85 px-3.5 py-2 text-xs font-semibold text-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.28)] backdrop-blur-md">
                      Inspect Build
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>

                {/* Content area */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    {/* Quiet unboxed metadata row */}
                    <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                      <span>{project.categoryLabel}</span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span>{project.client}</span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span className="font-mono-data">{project.year}</span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-[#00F0FF] sm:text-2xl">
                        {project.title}
                      </h3>
                      <div className="shrink-0 text-right">
                        <div
                          className={`font-mono-data text-lg font-semibold leading-none ${accentTextClass(
                            project.accentColor
                          )} metric-glow`}
                        >
                          {project.impactMetric}
                        </div>
                        <div className="mt-1 text-[11px] text-[#94A3B8]">
                          {project.impactLabel}
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#CBD5E1]">
                      {project.techStack.slice(0, 4).map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          <span className="font-mono-data">{tech}</span>
                          {idx < Math.min(project.techStack.length, 4) - 1 && (
                            <span aria-hidden="true" className="text-white/25">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onInspectBuild(project)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#00F0FF] transition-opacity hover:opacity-80"
                    >
                      Inspect Build
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
