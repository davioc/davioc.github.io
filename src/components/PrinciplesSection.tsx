import React from 'react';
import { principlesData } from '../data/principles';

export const PrinciplesSection: React.FC = () => {
  return (
    <section id="principles" className="py-16 md:py-24 border-t border-zinc-900 bg-zinc-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <p className="field-label">// operating principles</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-50 tracking-tight">
            How the work stays honest
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Five rules carried over from a decade of escalation work — each one maps to a
            mechanism in the repositories above, so you can check the claim yourself.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {principlesData.map((principle) => (
            <div key={principle.index} className="panel p-6 flex flex-col gap-3">
              <span className="font-mono text-2xl font-bold text-zinc-700" aria-hidden="true">
                {principle.index}
              </span>
              <h3 className="text-base font-bold text-zinc-100">{principle.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{principle.body}</p>
            </div>
          ))}

          {/* Colophon card fills the grid */}
          <div className="panel p-6 flex flex-col justify-between gap-4 border-signal-500/25 bg-signal-500/5">
            <div className="space-y-2">
              <h3 className="text-base font-bold text-zinc-100">Want the long version?</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Each principle maps to a mechanism in the repos above — the ledger, the
                degraded-run labels, the draft-PR gates are all inspectable in the source.
              </p>
            </div>
            <a
              href="https://github.com/davioc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-signal-400 hover:text-signal-300 transition-colors"
            >
              <span>Read the code</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};