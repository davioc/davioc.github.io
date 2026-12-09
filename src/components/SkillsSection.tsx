import React from 'react';
import { skillsData } from '../data/skills';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-16 md:py-24 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <p className="field-label">// capabilities</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-50 tracking-tight">
            The stack behind the services
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Organized by what each group actually ships.
          </p>
        </div>

        {/* 2x2 category grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {skillsData.map((cat) => (
            <div key={cat.id} className="panel p-6 sm:p-7">
              <h3 className="text-base font-bold text-zinc-100 mb-1">{cat.label}</h3>
              <p className="text-xs text-zinc-500 mb-5 leading-relaxed">{cat.description}</p>
              <dl className="space-y-3.5">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <dt className="font-mono text-[13px] font-semibold text-signal-300/90">
                      {skill.name}
                    </dt>
                    <dd className="text-sm text-zinc-400 leading-relaxed mt-0.5">{skill.details}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};