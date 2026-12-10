import React from 'react';
import { Github, Linkedin, MapPin, ExternalLink } from 'lucide-react';

const stats = [
  { value: '10 yrs', label: 'Tier 3 escalations' },
  { value: '3', label: 'AI services built' },
  { value: '94%', label: 'engine test coverage' },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Story */}
          <div className="lg:col-span-7 space-y-6">
            <p className="field-label">// about</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-50 tracking-tight">
              From reading the logs to writing the tools
            </h2>

            <div className="space-y-4 text-zinc-400 text-base leading-relaxed">
              <p>
                For ten years I've worked Tier 3 escalations on a global PC gaming
                platform, reading customer logs and production traces under SLA pressure,
                isolating runtime defects, and writing the bug packages and postmortems
                that engineering acts on. It's work that teaches you where software
                actually fails, and what the first pass of diagnosis really costs.
              </p>
              <p>
                Now I build software that does part of that first pass. My triage
                services take the inputs I've handled for a decade, from raw logs and
                issue webhooks to institutional memory, and turn them into severity-graded
                reports, proposed fixes, and cited answers. The same discipline
                carries over: offline test suites, CI gates on every push, conventional
                commits, and the rule that degraded runs are labeled, never fabricated.
              </p>
              <p>
                Right now I'm developing an after-action RAG agent that gives incident
                teams a grounded memory of past postmortems and runbooks, and I'm
                planning to sit the Azure Administrator Associate (AZ-104) exam in 2027.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-2 max-w-md">
              {stats.map((stat) => (
                <div key={stat.label} className="panel p-4 text-center">
                  <div className="text-xl font-bold font-mono text-signal-400">{stat.value}</div>
                  <div className="field-label mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTAs: LinkedIn only, by design */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="https://www.linkedin.com/in/david-ocamb"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-signal-500 hover:bg-signal-400 text-zinc-950 transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>Reach me on LinkedIn</span>
              </a>
              <a
                href="https://github.com/davioc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/70 transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Seattle card */}
          <div className="lg:col-span-5">
            <div className="panel overflow-hidden">
              <div className="aspect-video relative">
                <img
                  src="./images/seattle-hero4.jpg"
                  alt="Seattle waterfront at dusk"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent flex items-end p-4">
                  <div className="flex items-center gap-2 text-zinc-200 text-xs font-mono">
                    <MapPin className="w-4 h-4 text-signal-400" aria-hidden="true" />
                    <span>Bellevue / Seattle, WA</span>
                  </div>
                </div>
              </div>
              <div className="p-5 space-y-2">
                <h3 className="font-bold text-zinc-100 text-sm">Open to the right work</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Looking for roles where a decade of production triage plus the
                  automation I've built is the point of the hire. The best way to reach
                  me is LinkedIn.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};