import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onContactClick: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Telemetry', href: '#telemetry' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onContactClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Scroll-linked glowing Cyan-to-Violet progress bar */}
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] bg-white/[0.04]"
        aria-hidden="true"
      >
        <div
          id="scroll-progress-bar"
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#00F0FF] via-[#68A0FF] to-[#7000FF] shadow-[0_0_12px_rgba(0,240,255,0.85)]"
        />
      </div>

      <header className="fixed left-0 right-0 top-3 z-40 px-4 sm:px-6 lg:px-8">
        <div
          className={`mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 rounded-2xl px-5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'border border-white/[0.1] bg-[#070A14]/75 shadow-[0_16px_44px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl'
              : 'border border-white/[0.06] bg-[#0A0E1B]/45 backdrop-blur-lg'
          }`}
        >
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-[#F8FAFC] transition-colors hover:text-[#00F0FF]"
          >
            {PORTFOLIO_PROFILE.name}
          </a>

          {/* Zone 2: Clean single-line anchor links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="group relative whitespace-nowrap shrink-0 py-1 text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#00F0FF] to-[#7000FF] transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary glowing action */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticButton
              type="button"
              onClick={onContactClick}
              className="btn-cyan-glow hidden whitespace-nowrap shrink-0 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide sm:inline-flex sm:items-center sm:justify-center"
            >
              Initialize Contact
            </MagneticButton>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-[#F8FAFC] transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <div className="mx-auto mt-2 max-w-[1200px] rounded-2xl border border-white/[0.1] bg-[#070A14]/92 p-4 shadow-[0_24px_50px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-white/[0.06] hover:text-[#00F0FF]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onContactClick();
                }}
                className="btn-cyan-glow mt-2 w-full rounded-xl px-4 py-3 text-sm font-semibold"
              >
                Initialize Contact
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
