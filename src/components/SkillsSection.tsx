import React from 'react';
import { skillsData } from '../data/skills';
import { Code, Server, Wrench } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    if (category.includes('Languages')) return <Code className="w-5 h-5 text-sky-500" />;
    if (category.includes('Architectural')) return <Server className="w-5 h-5 text-emerald-500" />;
    return <Wrench className="w-5 h-5 text-purple-500" />;
  };

  return (
    <section id="foundations" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <span>Engineering Core</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Software Foundations & Capabilities
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Strong computer science fundamentals applied across low-level memory concepts, enterprise design patterns, and modern web architectures.
          </p>
        </div>

        {/* 3-Column Category Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillsData.map((catGroup) => (
            <div
              key={catGroup.category}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                    {getCategoryIcon(catGroup.category)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {catGroup.category}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                  {catGroup.description}
                </p>

                {/* Skills List */}
                <div className="space-y-4">
                  {catGroup.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          {skill.name}
                        </span>
                        {skill.level && (
                          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-700/70 text-slate-700 dark:text-slate-300">
                            {skill.level}
                          </span>
                        )}
                      </div>
                      {skill.details && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {skill.details}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
