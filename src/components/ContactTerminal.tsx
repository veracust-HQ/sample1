import { Check, Copy, Github, Linkedin, Terminal, ArrowUpRight } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface TerminalLine {
  id: number;
  type: 'cmd' | 'output' | 'accent';
  text: string;
}

const INITIAL_LINES: TerminalLine[] = [
  { id: 1, type: 'accent', text: 'Direct uplink ready · encrypted channel active.' },
  { id: 2, type: 'output', text: 'Type "help" to list commands or copy email directly below.' },
];

export function ContactTerminal() {
  const [copied, setCopied] = useState(false);
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const idCounter = useRef(3);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const appendLines = (entries: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => {
      const next = [
        ...prev,
        ...entries.map((entry) => ({
          ...entry,
          id: idCounter.current++,
        })),
      ];
      return next.slice(-14);
    });
    window.requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      appendLines([
        { type: 'cmd', text: 'copy --email' },
        { type: 'accent', text: `Copied ${PORTFOLIO_PROFILE.email} to clipboard.` },
      ]);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      appendLines([
        { type: 'cmd', text: 'copy --email' },
        { type: 'output', text: `Email address: ${PORTFOLIO_PROFILE.email}` },
      ]);
    }
  };

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLines(INITIAL_LINES);
      return;
    }

    if (cmd === 'help') {
      appendLines([
        { type: 'cmd', text: cmd },
        { type: 'output', text: 'Commands: whoami · email · availability · work · social · clear' },
      ]);
      return;
    }

    if (cmd === 'whoami') {
      appendLines([
        { type: 'cmd', text: cmd },
        { type: 'output', text: `${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.role}` },
        { type: 'output', text: `Based in ${PORTFOLIO_PROFILE.location}.` },
      ]);
      return;
    }

    if (cmd === 'email') {
      void handleCopyEmail();
      return;
    }

    if (cmd === 'availability') {
      appendLines([
        { type: 'cmd', text: cmd },
        { type: 'accent', text: 'Open for select architecture & creative dev commissions in 2027.' },
      ]);
      return;
    }

    if (cmd === 'work') {
      appendLines([
        { type: 'cmd', text: cmd },
        { type: 'output', text: 'Scrolling to Featured Builds...' },
      ]);
      document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (cmd === 'social') {
      appendLines([
        { type: 'cmd', text: cmd },
        { type: 'output', text: `GitHub: ${PORTFOLIO_PROFILE.socials.github}` },
        { type: 'output', text: `LinkedIn: ${PORTFOLIO_PROFILE.socials.linkedin}` },
      ]);
      return;
    }

    appendLines([
      { type: 'cmd', text: cmd },
      { type: 'output', text: `Unknown command "${cmd}". Type "help" for available commands.` },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-24 px-5 pb-16 pt-20 sm:px-6 lg:px-8 lg:pt-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="reveal-up beam-card-wrapper">
          <div className="beam-card-inner overflow-hidden p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left callout */}
              <div className="lg:col-span-5">
                <p className="font-mono-data mb-3 text-xs tracking-[0.18em] text-[#00FF94]">
                  04 · Initialize Contact
                </p>
                <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                  Ready to engineer your next flagship system?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                  Available for technical architecture advisory, high-craft product launches,
                  and custom AI + WebGL builds starting Q1 2027.
                </p>

                {/* Primary one-click copy email button */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex cursor-pointer items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                      copied
                        ? 'border border-[#00FF94]/60 bg-[#00FF94]/15 text-[#00FF94] shadow-[0_0_24px_-4px_rgba(0,255,148,0.45)]'
                        : 'btn-cyan-glow'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        Email Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        {PORTFOLIO_PROFILE.email}
                      </>
                    )}
                  </button>
                </div>

                {/* Social links */}
                <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-[#94A3B8]">
                  <a
                    href={PORTFOLIO_PROFILE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00F0FF]"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00F0FF]"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.socials.x}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00F0FF]"
                  >
                    X / Twitter
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </div>
              </div>

              {/* Right minimalist interactive terminal */}
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#04060D]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  {/* Terminal top chrome */}
                  <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
                    <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                      <Terminal className="h-3.5 w-3.5 text-[#00F0FF]" />
                      <span className="font-mono-data">voss@terminal ~ uplink</span>
                    </div>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#00FF94]/60" />
                    </div>
                  </div>

                  {/* Quick-command chips */}
                  <div className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.06] px-4 py-2.5">
                    {['help', 'whoami', 'availability', 'email', 'work'].map((quick) => (
                      <button
                        key={quick}
                        type="button"
                        onClick={() => executeCommand(quick)}
                        className="font-mono-data cursor-pointer rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#CBD5E1] transition-colors hover:border-[#00F0FF]/45 hover:text-[#00F0FF]"
                      >
                        {quick}
                      </button>
                    ))}
                  </div>

                  {/* Output stream */}
                  <div
                    ref={scrollRef}
                    className="font-mono-data h-48 space-y-2 overflow-y-auto px-4 py-4 text-xs leading-relaxed"
                  >
                    {lines.map((line) => (
                      <div key={line.id} className="break-words">
                        {line.type === 'cmd' && (
                          <span>
                            <span className="text-[#00F0FF]">$ </span>
                            <span className="text-[#F8FAFC]">{line.text}</span>
                          </span>
                        )}
                        {line.type === 'accent' && (
                          <span className="text-[#00FF94]">{line.text}</span>
                        )}
                        {line.type === 'output' && (
                          <span className="text-[#94A3B8]">{line.text}</span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Input prompt */}
                  <form
                    onSubmit={handleSubmit}
                    className="flex items-center gap-2 border-t border-white/[0.08] bg-white/[0.015] px-4 py-3"
                  >
                    <span className="font-mono-data text-xs font-semibold text-[#00F0FF]">
                      $
                    </span>
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Enter command (e.g. help, email, work)..."
                      aria-label="Terminal command input"
                      className="font-mono-data w-full bg-transparent text-xs text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="font-mono-data cursor-pointer rounded-md border border-[#00F0FF]/35 bg-[#00F0FF]/10 px-2.5 py-1 text-[11px] font-medium text-[#00F0FF] transition-colors hover:bg-[#00F0FF]/20"
                    >
                      Run
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet footer line */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#64748B] sm:flex-row">
          <span>
            © 2026 {PORTFOLIO_PROFILE.name}. All rights reserved.
          </span>
          <span>
            {PORTFOLIO_PROFILE.location}
          </span>
        </div>
      </div>
    </footer>
  );
}
