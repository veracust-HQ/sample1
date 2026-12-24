import { useEffect, useRef } from 'react';

export function SpotlightOverlay() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.11;
      currentY += (targetY - currentY) * 0.11;
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(620px circle at ${currentX}px ${currentY}px, rgba(0, 240, 255, 0.08), rgba(112, 0, 255, 0.035) 38%, transparent 72%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle radial animated grid overlay with scroll parallax class */}
      <div className="parallax-grid radial-grid-bg absolute -inset-24 opacity-85" />

      {/* Faint floating ambient glow orbs with parallax hooks */}
      <div className="parallax-orb-a absolute -left-32 top-[10%] h-[520px] w-[520px]">
        <div className="animate-orb-a h-full w-full rounded-full bg-[#00F0FF]/[0.075] blur-[120px]" />
      </div>
      <div className="parallax-orb-b absolute -right-36 top-[32%] h-[580px] w-[580px]">
        <div className="animate-orb-b h-full w-full rounded-full bg-[#7000FF]/[0.095] blur-[130px]" />
      </div>
      <div className="parallax-orb-a absolute left-[28%] bottom-[-160px] h-[460px] w-[460px]">
        <div className="animate-orb-a h-full w-full rounded-full bg-[#00FF94]/[0.045] blur-[130px]" />
      </div>

      {/* Smooth interactive cursor spotlight (#00F0FF at 8% opacity) */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(620px circle at 50% 35%, rgba(0, 240, 255, 0.08), rgba(112, 0, 255, 0.03) 40%, transparent 72%)',
        }}
      />
    </div>
  );
}
