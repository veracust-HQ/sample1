import React from 'react';
import { CAPABILITIES, CapabilityItem } from '../data/portfolioData';

function CapabilitySchematic({ type }: { type: CapabilityItem['visualType'] }) {
  if (type === 'neural') {
    return (
      <svg
        viewBox="0 0 360 120"
        fill="none"
        className="h-24 w-full opacity-75 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      >
        <path
          d="M24 60 C90 20, 110 100, 180 60 C250 20, 270 100, 336 60"
          stroke="url(#neuralGrad)"
          strokeWidth="1.4"
          strokeOpacity="0.8"
        />
        <path
          d="M24 30 C95 60, 120 20, 180 60 C240 100, 265 40, 336 90"
          stroke="#7000FF"
          strokeWidth="1"
          strokeOpacity="0.45"
          strokeDasharray="4 4"
        />
        <path
          d="M24 90 C95 60, 120 100, 180 60 C240 20, 265 80, 336 30"
          stroke="#00F0FF"
          strokeWidth="1"
          strokeOpacity="0.38"
        />
        {[
          [24, 30], [24, 60], [24, 90],
          [110, 44], [110, 76],
          [180, 60],
          [250, 44], [250, 76],
          [336, 30], [336, 60], [336, 90],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r={idx === 5 ? 6 : 3.5} fill="#05050A" stroke={idx % 3 === 0 ? '#00F0FF' : '#7000FF'} strokeWidth="1.4" />
            {idx === 5 && <circle cx={cx} cy={cy} r="13" stroke="#00F0FF" strokeOpacity="0.28" strokeWidth="1" />}
          </g>
        ))}
        <defs>
          <linearGradient id="neuralGrad" x1="24" y1="60" x2="336" y2="60" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00F0FF" />
            <stop offset="0.5" stopColor="#7000FF" />
            <stop offset="1" stopColor="#00FF94" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (type === 'shader') {
    return (
      <svg
        viewBox="0 0 220 120"
        fill="none"
        className="h-24 w-full opacity-75 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4].map((ring) => (
          <ellipse
            key={ring}
            cx="110"
            cy="60"
            rx={22 + ring * 18}
            ry={12 + ring * 9}
            stroke={ring % 2 === 0 ? '#00F0FF' : '#7000FF'}
            strokeOpacity={0.65 - ring * 0.1}
            strokeWidth="1.2"
            transform={`rotate(${ring * 18 - 20} 110 60)`}
          />
        ))}
        <circle cx="110" cy="60" r="4" fill="#00F0FF" />
      </svg>
    );
  }

  if (type === 'edge') {
    return (
      <svg
        viewBox="0 0 220 120"
        fill="none"
        className="h-24 w-full opacity-75 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      >
        <circle cx="110" cy="60" r="42" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <ellipse cx="110" cy="60" rx="42" ry="18" stroke="#00F0FF" strokeOpacity="0.4" strokeWidth="1" />
        <ellipse cx="110" cy="60" rx="18" ry="42" stroke="#7000FF" strokeOpacity="0.45" strokeWidth="1" />
        {[
          [82, 36], [142, 42], [110, 60], [88, 82], [134, 78],
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i === 2 ? 4 : 2.8}
            fill={i % 2 === 0 ? '#00FF94' : '#00F0FF'}
          />
        ))}
        <line x1="82" y1="36" x2="110" y2="60" stroke="#00FF94" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="142" y1="42" x2="110" y2="60" stroke="#00F0FF" strokeOpacity="0.5" strokeWidth="1" />
        <line x1="110" y1="60" x2="134" y2="78" stroke="#00FF94" strokeOpacity="0.4" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 120"
      fill="none"
      className="h-24 w-full opacity-75 transition-opacity duration-300 group-hover:opacity-100"
      aria-hidden="true"
    >
      <rect x="20" y="18" width="320" height="84" rx="10" stroke="rgba(255,255,255,0.12)" strokeWidth="1" fill="rgba(5,5,10,0.45)" />
      <rect x="36" y="34" width="110" height="10" rx="5" fill="#00F0FF" fillOpacity="0.35" />
      <rect x="36" y="54" width="160" height="6" rx="3" fill="rgba(148,163,184,0.28)" />
      <rect x="36" y="68" width="124" height="6" rx="3" fill="rgba(148,163,184,0.2)" />
      <path d="M214 78 L236 62 L256 68 L280 42 L302 52 L324 32" stroke="#00F0FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="324" cy="32" r="3.5" fill="#00FF94" />
      <rect x="214" y="84" width="110" height="2" rx="1" fill="rgba(255,255,255,0.08)" />
    </svg>
  );
}

export function CapabilitiesBento() {
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="capabilities"
      className="relative z-10 scroll-mt-24 px-5 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="reveal-up mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-mono-data mb-3 text-xs tracking-[0.18em] text-[#00F0FF]">
              01 · Capabilities &amp; Stack
            </p>
            <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Engineered from silicon kernels to spatial glass
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#94A3B8] sm:text-[15px]">
            A focused discipline spanning distributed AI inference, real-time shaders,
            fault-tolerant cloud fabrics, and high-frequency interface design.
          </p>
        </div>

        {/* Asymmetric bento grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <article
              key={cap.id}
              onMouseMove={handleMouseMove}
              className={`reveal-up spotlight-card group flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8 ${
                cap.span === 'wide' ? 'lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              <div>
                <div className="mb-6 flex items-start justify-between gap-4">
                  <span className="font-mono-data text-xs font-medium tracking-[0.16em] text-[#00F0FF]">
                    {cap.index}
                  </span>
                  <span className="text-right text-xs text-[#94A3B8]">
                    {cap.metrics}
                  </span>
                </div>

                <div className="mb-6 overflow-hidden rounded-xl border border-white/[0.06] bg-[#05050A]/55 p-3">
                  <CapabilitySchematic type={cap.visualType} />
                </div>

                <h3 className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC] sm:text-2xl">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#CBD5E1]/90">
                  {cap.subtitle}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
                  {cap.description}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/[0.07] pt-5 text-xs text-[#94A3B8]">
                {cap.stack.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2.5">
                    <span className="font-mono-data text-[#CBD5E1]">{tech}</span>
                    {idx < cap.stack.length - 1 && (
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
