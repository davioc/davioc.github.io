import React from 'react';
import { Github, Linkedin, MapPin, Sparkles, ExternalLink } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story & Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
              <Sparkles className="w-3.5 h-3.5 text-sky-500" />
              <span>About Me</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Engineering with Purpose, Precision & Foundations
            </h2>

            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              <p>
                I am a software engineer focused on building well-architected applications and robust tools. My approach is grounded in deep computer science principles—from low-level memory concepts in C++ to enterprise pattern implementation in Java (DAO, MVC), and agile telemetry scripting in Python.
              </p>
              <p>
                Whether building a desktop appointment scheduler with timezone collision validation or an AI log parsing engine to accelerate incident response, I emphasize clean separation of concerns, testability, and measurable performance.
              </p>
            </div>

            {/* Quick Stats / Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                <div className="text-2xl font-bold text-sky-600 dark:text-sky-400">9+</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Repositories</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">5+</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Core Languages</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center col-span-2 sm:col-span-1">
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">Seattle</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Base Location</div>
              </div>
            </div>

            {/* Connect CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="https://github.com/davioc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:hover:bg-white dark:text-slate-900 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Profile</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-sky-600 hover:bg-sky-500 text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </div>

          {/* Right Column: Location & Seattle Accent Card */}
          <div className="lg:col-span-5">
            <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-6">
              <div className="aspect-video rounded-2xl overflow-hidden relative shadow-inner">
                <img
                  src="./images/seattle-hero4.jpg"
                  alt="Seattle Washington Waterfront"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent flex items-end p-4">
                  <div className="flex items-center gap-2 text-white text-xs font-semibold">
                    <MapPin className="w-4 h-4 text-sky-400" />
                    <span>Based in Seattle, WA</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  Looking for collaboration?
                </h3>
                <p className="text-xs sm:text-sm">
                  Whether you're interested in discussing telemetry parsing, software architecture patterns, or exploring new project ideas, feel free to reach out.
                </p>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Target Production URL:</span>
                  <a
                    href="https://davioc.github.io"
                    className="font-mono font-semibold text-sky-600 dark:text-sky-400"
                  >
                    https://davioc.github.io
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
