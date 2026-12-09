import React, { useEffect, useRef } from 'react';
import { X, Github, ExternalLink, CornerDownRight } from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      closeRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto bg-zinc-950/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <div
        className="relative w-full max-w-2xl bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-700/60 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-zinc-800 bg-zinc-950/50">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-zinc-400">{project.repoLabel}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-50">
                {project.title}
              </h2>
              <p className="font-mono text-xs text-signal-400">{project.tagline}</p>
            </div>
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close dialog"
              className="p-2 rounded-lg text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[65vh] overflow-y-auto">
          <div>
            <h3 className="field-label mb-2">// overview</h3>
            <p className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed">{project.summary}</p>
            <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed mt-3">{project.detail}</p>
          </div>

          {project.highlights.length > 0 && (
            <div className="rounded-xl bg-zinc-950/60 border border-zinc-800 p-5 space-y-3">
              <h3 className="field-label text-signal-400/80">// architecture highlights</h3>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CornerDownRight className="w-4 h-4 text-signal-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.metrics && (
            <div className="grid grid-cols-3 gap-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="rounded-xl bg-zinc-950/60 border border-zinc-800 px-3 py-2.5 text-center">
                  <div className="font-mono text-base font-bold text-zinc-100">{m.value}</div>
                  <div className="field-label mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          <div>
            <h3 className="field-label mb-2">// stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs font-mono font-medium bg-zinc-800 text-zinc-300 border border-zinc-700/60"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-zinc-950/50 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-signal-500 hover:bg-signal-400 text-zinc-950 transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>Source repository</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 transition-colors"
              >
                <span>Live view</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-500 hover:text-zinc-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};