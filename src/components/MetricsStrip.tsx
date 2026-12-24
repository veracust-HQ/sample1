import { TELEMETRY_METRICS } from '../data/portfolioData';

export function MetricsStrip() {
  return (
    <section
      id="telemetry"
      className="relative z-10 scroll-mt-24 px-5 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="reveal-up glass-panel rounded-2xl p-6 sm:p-10">
          <div className="mb-8 flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-data text-xs tracking-[0.18em] text-[#00F0FF]">
                03 · Performance Telemetry
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                Verified engineering impact across production deployments
              </h2>
            </div>
            <p className="font-mono-data text-xs text-[#94A3B8]">
              Audited 2019–2026
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {TELEMETRY_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="flex flex-col gap-2 border-white/[0.07] lg:border-r lg:pr-6 lg:last:border-r-0 lg:last:pr-0"
              >
                <div className="font-mono-data metric-glow text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-[2.75rem]">
                  {metric.prefix ?? ''}
                  <span
                    className="telemetry-counter"
                    data-target={metric.target}
                    data-decimals={metric.decimals ?? 0}
                  >
                    {metric.decimals ? metric.target.toFixed(metric.decimals) : metric.target}
                  </span>
                  <span className="text-[#00F0FF]">{metric.suffix}</span>
                </div>
                <div className="text-sm font-semibold text-[#F8FAFC]">
                  {metric.label}
                </div>
                <p className="text-xs leading-relaxed text-[#94A3B8]">
                  {metric.sublabel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
