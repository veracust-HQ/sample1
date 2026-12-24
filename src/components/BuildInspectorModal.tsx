import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { useEffect } from 'react';
import { ProjectItem, SYSTEM_SPECS, PORTFOLIO_PROFILE } from '../data/portfolioData';

interface BuildInspectorModalProps {
  project: ProjectItem | null;
  showSpecs: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export function BuildInspectorModal({
  project,
  showSpecs,
  onClose,
  onOpenContact,
}: BuildInspectorModalProps) {
  const isOpen = Boolean(project) || showSpecs;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project ? `${project.title} build inspection` : 'Technical specifications'}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#03040A]/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal shell */}
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#080C17]/95 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.95),0_0_50px_-20px_rgba(0,240,255,0.22)]">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
          <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
            <span className="font-mono-data text-[#00F0FF]">
              {project ? 'BUILD INSPECTOR' : 'SYSTEM SPECIFICATIONS'}
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>{project ? `${project.client} · ${project.year}` : PORTFOLIO_PROFILE.name}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-[#CBD5E1] transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          {project ? (
            <div className="space-y-8">
              {/* High-res image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#05050A]">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C17]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="font-mono-data text-xs text-[#00F0FF]">
                      {project.categoryLabel}
                    </div>
                    <h3 className="font-display mt-1 text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                      {project.title}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="font-mono-data metric-glow text-2xl font-bold text-[#00FF94]">
                      {project.impactMetric}
                    </div>
                    <div className="text-xs text-[#CBD5E1]">{project.impactLabel}</div>
                  </div>
                </div>
              </div>

              {/* Spec metrics row */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {project.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-white/[0.07] bg-[#05050A]/60 p-4"
                  >
                    <div className="font-mono-data text-lg font-semibold text-[#F8FAFC]">
                      {spec.value}
                    </div>
                    <div className="mt-1 text-xs text-[#94A3B8]">{spec.label}</div>
                  </div>
                ))}
              </div>

              {/* Overview & Architecture */}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                    System Overview
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                    {project.description}
                  </p>

                  <h4 className="font-display mt-6 text-base font-semibold text-[#F8FAFC]">
                    Architecture Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.architectureHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00FF94]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5">
                  <div className="rounded-xl border border-white/[0.07] bg-[#05050A]/55 p-5">
                    <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">
                      Production Stack
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-x-2.5 gap-y-2 text-xs text-[#CBD5E1]">
                      {project.techStack.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2.5">
                          <span className="font-mono-data">{tech}</span>
                          {idx < project.techStack.length - 1 && (
                            <span aria-hidden="true" className="text-white/25">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenContact();
                        }}
                        className="btn-cyan-glow inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
                      >
                        Request Architecture Brief
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#00F0FF]/40 hover:text-[#F8FAFC]"
                      >
                        Close Inspector
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                  Technical Specifications &amp; Architecture Stack
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
                  {PORTFOLIO_PROFILE.bio}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {SYSTEM_SPECS.map((spec) => (
                  <div
                    key={spec.group}
                    className="rounded-xl border border-white/[0.08] bg-[#05050A]/60 p-5"
                  >
                    <h4 className="font-mono-data text-xs font-semibold tracking-[0.14em] text-[#00F0FF]">
                      {spec.group}
                    </h4>
                    <ul className="mt-3.5 space-y-2">
                      {spec.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center justify-between border-b border-white/[0.05] pb-2 text-sm text-[#CBD5E1] last:border-b-0 last:pb-0"
                        >
                          <span>{item}</span>
                          <span className="font-mono-data text-[11px] text-[#00FF94]">
                            READY
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                <div className="text-xs text-[#94A3B8]">
                  {PORTFOLIO_PROFILE.location} · Accepting select Q1–Q4 2027 engagements
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenContact();
                  }}
                  className="btn-cyan-glow inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
                >
                  Initialize Contact
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
