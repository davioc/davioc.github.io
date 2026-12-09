import React from 'react';
import { ArrowUp, Github, Linkedin, TerminalSquare } from 'lucide-react';

const footerNav = [
  { name: 'Flagship work', href: '#projects' },
  { name: 'Foundations', href: '#foundations' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Principles', href: '#principles' },
  { name: 'About', href: '#about' },
];

export const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-700/60 flex items-center justify-center">
                <TerminalSquare className="w-5 h-5 text-signal-400" aria-hidden="true" />
              </div>
              <span className="font-mono text-sm font-bold text-zinc-100">
                davioc<span className="text-signal-400">~</span>$
              </span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-sm">
              David O'Camb — triage automation and software engineering. LLM-assisted
              incident pipelines, ticket agents, and knowledge services, built the way
              production software should be.
            </p>
          </div>

          {/* Nav */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="field-label">// navigate</h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {footerNav.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-zinc-400 hover:text-signal-300 transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Profiles */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="field-label">// profiles</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://github.com/davioc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-400 hover:text-signal-300 transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>github.com/davioc</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/david-ocamb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-400 hover:text-signal-300 transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>linkedin.com/in/david-ocamb</span>
                </a>
              </li>
            </ul>
            <p className="font-mono text-[11px] text-zinc-500 pt-1">
              connect via LinkedIn
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-zinc-500">
            &copy; {currentYear} David O'Camb · Vite · React · TypeScript · Tailwind
          </p>
          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 border border-zinc-800 transition-colors font-mono text-[11px]"
          >
            <span>cd ~</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};