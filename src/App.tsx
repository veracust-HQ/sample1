import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowRight, FileCode2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BuildInspectorModal } from './components/BuildInspectorModal';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { ContactTerminal } from './components/ContactTerminal';
import { FeaturedProjects } from './components/FeaturedProjects';
import { MagneticButton } from './components/MagneticButton';
import { MetricsStrip } from './components/MetricsStrip';
import { Navbar } from './components/Navbar';
import { NeuralCanvas } from './components/NeuralCanvas';
import { SpotlightOverlay } from './components/SpotlightOverlay';
import { PORTFOLIO_PROFILE, ProjectItem } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showSpecs, setShowSpecs] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Hero Entrance staggered clip-path / fade-up reveal
      gsap.from('.hero-stagger', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.11,
        clearProps: 'transform,opacity',
      });

      // 2. Scroll-linked top Cyan-to-Violet progress bar
      gsap.to('#scroll-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      });

      // 3. Parallax depth on background glow orbs and grid
      gsap.to('.parallax-grid', {
        y: 120,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      gsap.to('.parallax-orb-a', {
        y: -140,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
        },
      });

      gsap.to('.parallax-orb-b', {
        y: 180,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      });

      // 4. Stagger-fade and slide sections upward on scroll
      const revealEls = gsap.utils.toArray<HTMLElement>('.reveal-up');
      revealEls.forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.82,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 87%',
            once: true,
          },
        });
      });

      // 5. Animated telemetry counters on ScrollTrigger
      const counters = gsap.utils.toArray<HTMLElement>('.telemetry-counter');
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.target || '0');
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const state = { val: 0 };

        gsap.to(state, {
          val: target,
          duration: 1.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = decimals > 0 ? state.val.toFixed(decimals) : Math.round(state.val).toString();
          },
          onComplete: () => {
            el.textContent = decimals > 0 ? target.toFixed(decimals) : Math.round(target).toString();
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top" ref={rootRef} className="relative min-h-screen bg-[#05050A] text-[#F8FAFC]">
      {/* Fixed background radial grid, ambient orbs, and interactive cursor spotlight */}
      <SpotlightOverlay />

      {/* Floating glass navbar + scroll progress bar */}
      <Navbar onContactClick={() => scrollToSection('#contact')} />

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-28 sm:px-6 lg:px-8">
          {/* Interactive geometric neural-network particle mesh */}
          <NeuralCanvas />

          {/* Subtle bottom fade into obsidian canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05050A] to-transparent"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-start">
            {/* Neon Emerald Availability Status Pill */}
            <div className="hero-stagger mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#00FF94]/30 bg-[#00FF94]/[0.07] px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#00FF94] shadow-[0_0_10px_#00FF94]" aria-hidden="true" />
              <span className="font-mono-data text-[11px] font-medium tracking-[0.14em] text-[#00FF94]">
                {PORTFOLIO_PROFILE.availability}
              </span>
            </div>

            {/* Kinetic display headline with Cyan-to-Violet sweep */}
            <h1 className="hero-stagger font-display max-w-4xl text-balance text-[clamp(2.65rem,6.1vw,5.15rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#F8FAFC]">
              Creative Developer &amp;{' '}
              <span className="text-gradient-sweep">AI Systems Architect</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {PORTFOLIO_PROFILE.bio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton
                type="button"
                onClick={() => scrollToSection('#work')}
                className="btn-cyan-glow inline-flex items-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-semibold tracking-wide"
              >
                Explore Systems
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                type="button"
                strength={0.16}
                onClick={() => setShowSpecs(true)}
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/[0.14] bg-[#0F1423]/55 px-7 py-3.5 text-sm font-medium text-[#F8FAFC] backdrop-blur-md transition-colors hover:border-[#00F0FF]/55 hover:text-[#00F0FF]"
              >
                <FileCode2 className="h-4 w-4 text-[#00F0FF]" />
                View Specs
              </MagneticButton>
            </div>

            {/* Quiet anchored metadata strip below hero actions */}
            <div className="hero-stagger mt-16 flex w-full flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono-data text-[#CBD5E1]">{PORTFOLIO_PROFILE.name}</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>{PORTFOLIO_PROFILE.location}</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>AI Inference, WebGPU &amp; Edge Fabrics</span>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('#capabilities')}
                className="inline-flex w-fit cursor-pointer items-center gap-1.5 font-mono-data text-xs text-[#00F0FF] transition-opacity hover:opacity-80"
              >
                Scroll to inspect
                <ArrowDownRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* CAPABILITIES BENTO GRID */}
        <CapabilitiesBento />

        {/* FEATURED PROJECTS SHOWCASE */}
        <FeaturedProjects onInspectBuild={(project) => setSelectedProject(project)} />

        {/* HIGH-TECH METRICS STRIP */}
        <MetricsStrip />
      </main>

      {/* CONTACT TERMINAL CTA & FOOTER */}
      <ContactTerminal />

      {/* INTERACTIVE BUILD INSPECTOR / SPECS MODAL */}
      <BuildInspectorModal
        project={selectedProject}
        showSpecs={showSpecs}
        onClose={() => {
          setSelectedProject(null);
          setShowSpecs(false);
        }}
        onOpenContact={() => scrollToSection('#contact')}
      />
    </div>
  );
}
