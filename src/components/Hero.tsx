import React from 'react';
import { ArrowRight, Linkedin, MapPin } from 'lucide-react';

/** Static mock of a triage run: the console motif that ties the site to the work. */
const consoleLines: { prompt?: boolean; text: string; tone?: 'dim' | 'ok' | 'warn' | 'accent' }[] = [
  { prompt: true, text: 'triage analyze incident-4851.log' },
  { text: 'parsed 1,284 lines · cloudwatch format', tone: 'dim' },
  { text: 'anomaly window 14:02:11 → 14:03:47 UTC', tone: 'dim' },
  { text: 'severity: HIGH · pool exhaustion @ api-gw', tone: 'warn' },
  { text: 'root cause attributed · 94% of lines reviewed', tone: 'ok' },
  { text: 'postmortem drafted → delivery ledger [signed]', tone: 'accent' },
];

export const Hero: React.FC = () => {
  return (
    <section id="top" className="relative overflow-hidden console-grid">
      {/* Soft signal glow: the only decoration, kept faint */}
      <div
        className="absolute -top-40 right-0 w-[36rem] h-[36rem] rounded-full bg-signal-500/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pt-24 md:pb-28 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="chip-signal">
                <span className="w-1.5 h-1.5 rounded-full bg-signal-400 animate-pulse" aria-hidden="true" />
                open to escalation, implementation, and developer-support roles
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Greater Seattle, WA
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-zinc-50 leading-[1.08]">
              Ten years of Tier&nbsp;3 escalation.
              <br />
              Now I build the tools that{' '}
              <span className="text-signal-400">do the first pass.</span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
              I'm <strong className="text-zinc-100 font-semibold">David O'Camb</strong>, a
              software engineer with a B.S. in Software Development and a decade of
              escalated customer support on a global gaming platform. I build LLM-assisted triage pipelines in
              Python and FastAPI: log analysis that grades severity and attributes
              root cause, ticket agents that propose fixes as draft PRs, and RAG
              knowledge services, all containerized, CI-gated, and honest about
              when they degrade.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-signal-500 hover:bg-signal-400 text-zinc-950 transition-colors"
              >
                <span>View the work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/david-ocamb"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/70 transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>Connect on LinkedIn</span>
              </a>
            </div>

            <p className="font-mono text-[11px] text-zinc-400 pt-1">
              currently: after-action-rca live on Azure · AZ-104 planned for 2027
            </p>
          </div>

          {/* Console card */}
          <div className="lg:col-span-6" id="triage-console">
            <div className="panel overflow-hidden shadow-2xl shadow-black/40">
              {/* Console chrome */}
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800 bg-zinc-900/80">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                </div>
                <span className="font-mono text-[11px] text-zinc-400">
                  incident-triage-engine · run #4851
                </span>
                <span className="chip-active !py-0.5">degraded-safe</span>
              </div>

              <div className="p-5 font-mono text-[13px] leading-7 space-y-1" aria-hidden="true">
                {consoleLines.map((line, i) => (
                  <div key={i} className="flex gap-2">
                    {line.prompt && <span className="text-signal-400 select-none">$</span>}
                    <span
                      className={
                        line.tone === 'dim'
                          ? 'text-zinc-400'
                          : line.tone === 'ok'
                            ? 'text-emerald-300'
                            : line.tone === 'warn'
                              ? 'text-signal-300'
                              : line.tone === 'accent'
                                ? 'text-sky-300'
                                : 'text-zinc-200'
                      }
                    >
                      {line.text}
                    </span>
                  </div>
                ))}
                <div className="flex gap-2 pt-1">
                  <span className="text-signal-400 select-none">$</span>
                  <span className="w-2 h-4 bg-zinc-400/80 animate-pulse" />
                </div>
              </div>

              <div className="px-5 py-3 border-t border-zinc-800 bg-zinc-900/60 font-mono text-[11px] text-zinc-400 flex flex-wrap gap-x-4 gap-y-1">
                <span>providers: 5 log formats</span>
                <span>tests: offline suite · CI-gated</span>
                <span>policy: degrade, never fabricate</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};