import React from 'react';
import { processStepsData } from '../data/process';
import { Compass } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-16 md:py-24 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
            <Compass className="w-3.5 h-3.5 text-sky-500" />
            <span>Engineering Lifecycle</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            The 5-Step Creation Process
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Every robust software system follows a disciplined roadmap from conception to production deployment.
          </p>
        </div>

        {/* 5-Step Grid / Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {processStepsData.map((step) => (
            <div
              key={step.number}
              className={`relative bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1`}
            >
              {/* Top Step Number Badge */}
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.color} text-white font-extrabold text-lg flex items-center justify-center shadow-md`}
                >
                  {step.number}
                </div>
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${step.badgeBg}`}>
                  Stage 0{step.number}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-2 mb-4">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {step.subtitle}
                </p>
              </div>

              {/* Bullet points */}
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-3">
                {step.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-sky-500 font-bold shrink-0">&bull;</span>
                    <span className="leading-tight">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
