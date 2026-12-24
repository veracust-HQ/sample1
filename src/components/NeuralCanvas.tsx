import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: 'cyan' | 'violet' | 'emerald' | 'slate';
  pulseOffset: number;
}

export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, active: false };
    let particles: Particle[] = [];

    const colorMap: Record<Particle['hue'], string> = {
      cyan: '0, 240, 255',
      violet: '112, 0, 255',
      emerald: '0, 255, 148',
      slate: '148, 163, 184',
    };

    const initParticles = () => {
      const area = width * height;
      const count = Math.min(82, Math.max(34, Math.floor(area / 19500)));
      particles = Array.from({ length: count }, (_, idx) => {
        const mod = idx % 10;
        const hue: Particle['hue'] =
          mod === 0 || mod === 3 || mod === 6
            ? 'cyan'
            : mod === 1 || mod === 5
              ? 'violet'
              : mod === 8
                ? 'emerald'
                : 'slate';
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.36,
          radius: Math.random() * 1.4 + 0.9,
          hue,
          pulseOffset: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouse.active =
        mouse.x >= 0 && mouse.x <= rect.width && mouse.y >= 0 && mouse.y <= rect.height;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const maxDist = 152;
    const mouseDist = 190;

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle concentric geometric rings at center-right focal depth
      const ringCx = width * 0.5;
      const ringCy = height * 0.48;
      const maxRingR = Math.min(width, height) * 0.48;
      ctx.save();
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i++) {
        const r = maxRingR * (i * 0.33);
        ctx.beginPath();
        ctx.arc(ringCx, ringCy, r, 0, Math.PI * 2);
        ctx.strokeStyle =
          i === 2 ? 'rgba(0, 240, 255, 0.045)' : 'rgba(255, 255, 255, 0.025)';
        ctx.stroke();
      }
      ctx.restore();

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const d = Math.hypot(dx, dy);
            if (d > 0 && d < mouseDist) {
              const force = (1 - d / mouseDist) * 0.018;
              p.x -= dx * force;
              p.y -= dy * force;
            }
          }
        }

        // Draw links between nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22;
            const isCyanLink = p.hue === 'cyan' || q.hue === 'cyan';
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = isCyanLink
              ? `rgba(0, 240, 255, ${alpha})`
              : `rgba(112, 0, 255, ${alpha * 0.85})`;
            ctx.lineWidth = isCyanLink ? 0.8 : 0.65;
            ctx.stroke();
          }
        }

        // Interactive neural line to pointer
        if (mouse.active) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < mouseDist) {
            const alpha = (1 - mdist / mouseDist) * 0.34;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        const pulse = prefersReducedMotion
          ? 0.72
          : 0.55 + Math.sin(time * 0.002 + p.pulseOffset) * 0.32;
        const rgb = colorMap[p.hue];

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.9, pulse + 0.1)})`;
        ctx.fill();

        if (p.hue === 'cyan' || p.hue === 'emerald') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${pulse * 0.14})`;
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      animationFrameId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
