import React from 'react';
import { experienceData, certificationsData } from '../data/experience';
import { BadgeCheck, Briefcase, Clock } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-16 md:py-24 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <p className="field-label">// track record</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-50 tracking-tight">
            Experience & credentials
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            A decade of enterprise escalation work — and the formal training behind it.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Timeline */}
          <div className="lg:col-span-8">
            <ol className="relative border-l border-zinc-800 space-y-10 ml-2">
              {experienceData.map((entry) => (
                <li key={entry.id} className="relative pl-8">
                  {/* Node */}
                  <span
                    className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-zinc-950 border-2 border-signal-500"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                    <h3 className="text-lg font-bold text-zinc-100">{entry.role}</h3>
                    <span className="chip-signal !py-0.5">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {entry.period}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-zinc-400 mb-3">
                    {entry.org}
                    {entry.context && <span className="text-zinc-600"> · {entry.context}</span>}
                    <span className="text-zinc-600"> · {entry.location}</span>
                  </p>
                  <ul className="space-y-2">
                    {entry.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-400 leading-relaxed">
                        <Briefcase className="w-3.5 h-3.5 text-zinc-600 shrink-0 mt-1" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-4">
            <div className="panel p-6 space-y-5 lg:sticky lg:top-24" id="certifications">
              <h3 className="field-label">// education & certs</h3>
              <ul className="space-y-4">
                {certificationsData.map((cert) => (
                  <li key={cert.name} className="flex items-start gap-3">
                    <BadgeCheck
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        cert.status === 'planned' ? 'text-signal-400' : 'text-emerald-400'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-sm font-semibold text-zinc-200">{cert.name}</div>
                      {cert.note && (
                        <div className="font-mono text-[11px] text-zinc-500 mt-0.5">
                          {cert.note}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};