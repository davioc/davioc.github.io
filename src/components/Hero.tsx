import React from 'react';
import { ArrowDown, Code2, Layers, MapPin, Sparkles, Terminal } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24">
      {/* Background Graphic Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none opacity-30 dark:opacity-20 blur-3xl">
        <div className="w-full h-full bg-gradient-to-tr from-sky-400 via-indigo-400 to-emerald-400 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy (Left Column) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Location & Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-sky-500" />
              <span>Seattle, Washington</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-500 dark:text-slate-400">Open to opportunities</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Software Foundations &{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 dark:from-sky-400 dark:via-blue-400 dark:to-indigo-300">
                System Engineering
              </span>
            </h1>

            {/* Bio Paragraph */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Hi, I'm <strong className="text-slate-900 dark:text-white font-semibold">David O'Camb</strong>. I build clean, high-performance software utilities, data-driven application architectures, and robust desktop/mobile systems. Grounded in core engineering patterns including <strong>DAO</strong>, <strong>MVC</strong>, and deterministic game loops.
            </p>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                <Terminal className="w-3.5 h-3.5 text-sky-500" /> Python & Telemetry
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                <Layers className="w-3.5 h-3.5 text-amber-500" /> Java & JavaFX
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                <Code2 className="w-3.5 h-3.5 text-emerald-500" /> C# / C++ Foundations
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                <Sparkles className="w-3.5 h-3.5 text-purple-500" /> Modern Web
              </span>
            </div>

            {/* Call To Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#process"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:-translate-y-0.5"
              >
                <span>5-Step Creation Process</span>
              </a>
            </div>
          </div>

          {/* Hero Visual Card with Seattle Backdrop (Right Column) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80 dark:border-slate-800/80 group">
              {/* Seattle Cityscape Image */}
              <div className="h-64 sm:h-72 overflow-hidden bg-slate-900 relative">
                <img
                  src="./images/seattle-hero1.jpg"
                  alt="Seattle Skyline"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 dark:brightness-90"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                
                {/* Floating Architectural Badge */}
                <div className="absolute top-4 right-4 backdrop-blur-md bg-white/90 dark:bg-slate-900/90 border border-white/20 dark:border-slate-700/50 px-3 py-1.5 rounded-lg shadow-lg">
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400">
                    <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                    <span>System Architecture</span>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold">Pacific Northwest Engineering</h3>
                  <p className="text-xs text-slate-300 mt-0.5">Software foundations rooted in design principles and real-world utility.</p>
                </div>
              </div>

              {/* Bottom Quick Card Overview */}
              <div className="p-5 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <span>Architecture Focus</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">DAO & MVC Patterns</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-sky-500 to-emerald-500 h-full w-4/5 rounded-full"></div>
                </div>
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-600 dark:text-slate-400">Verified Repositories:</span>
                  <a
                    href="https://github.com/davioc?tab=repositories"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-sky-600 hover:text-sky-500 dark:text-sky-400"
                  >
                    github.com/davioc &rarr;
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
