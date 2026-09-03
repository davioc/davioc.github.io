import React from 'react';
import { ArrowUp, Github, Linkedin, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand & Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800 p-1.5 flex items-center justify-center border border-slate-700">
                <img
                  src="./images/game-controller.svg"
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-display text-2xl font-bold text-white tracking-wide">
                David O'Camb
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Software engineering foundations portfolio showcasing application architecture, telemetry utilities, and GitHub open-source repositories.
            </p>
          </div>

          {/* Column 2: Location */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Location
            </h4>
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-sky-400" />
              <span>Seattle, Washington</span>
            </div>
            <p className="text-xs text-slate-400">
              Pacific Northwest tech ecosystem.
            </p>
          </div>

          {/* Column 3: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#projects" className="hover:text-sky-400 transition-colors">
                  My Projects Overview
                </a>
              </li>
              <li>
                <a href="#foundations" className="hover:text-sky-400 transition-colors">
                  Software Foundations & Skills
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-sky-400 transition-colors">
                  5-Step Creation Process
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-sky-400 transition-colors">
                  About & Background
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Social & Repos */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Profiles & Repositories
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://github.com/davioc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-sky-400 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub (@davioc)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-sky-400 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar with Back to Top */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {currentYear} David O'Camb &bull; Built with Vite, React, TypeScript & Tailwind CSS.
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
