import React from 'react';
import { ExternalLink, Github, Info } from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  size?: 'large' | 'normal' | 'compact';
}

const statusChip: Record<Project['status'], { cls: string; label: string }> = {
  active: { cls: 'chip-active', label: 'active' },
  shipped: { cls: 'chip-shipped', label: 'shipped' },
  developing: { cls: 'chip-signal', label: 'in development' },
  prototype: { cls: 'chip-prototype', label: 'prototype' },
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, size = 'normal' }) => {
  const status = statusChip[project.status];

  if (size === 'compact') {
    return (
      <div className="panel p-5 flex flex-col gap-3 hover:border-zinc-700 transition-colors">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-zinc-400">{project.repoLabel}</span>
          <span className={status.cls}>{status.label}</span>
        </div>
        <h3 className="text-base font-bold text-zinc-100">{project.title}</h3>
        <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">{project.summary}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech} className="px-2 py-0.5 rounded font-mono text-[11px] bg-zinc-800/80 text-zinc-400 border border-zinc-700/50">
              {tech}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 pt-2 mt-auto border-t border-zinc-800">
          <button
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 py-2 -my-2 text-xs font-semibold text-signal-400 hover:text-signal-300 transition-colors"
          >
            <Info className="w-3.5 h-3.5" aria-hidden="true" />
            Details
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="ml-auto p-1.5 rounded-lg text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  const isLarge = size === 'large';

  return (
    <div
      className={`panel p-6 flex flex-col gap-4 hover:border-signal-500/40 transition-colors group ${
        isLarge ? 'lg:col-span-2 lg:row-span-1' : ''
      }`}
    >
      {/* Header row: repo + status */}
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-zinc-400 truncate">{project.repoLabel}</span>
        <span className={status.cls}>{status.label}</span>
      </div>

      {/* Title + tagline */}
      <div className="space-y-1.5">
        <h3 className={`${isLarge ? 'text-2xl' : 'text-lg'} font-bold text-zinc-50 group-hover:text-signal-300 transition-colors`}>
          {project.title}
        </h3>
        <p className="font-mono text-xs text-signal-400/90">{project.tagline}</p>
      </div>

      {/* Summary */}
      <p className={`text-sm text-zinc-400 leading-relaxed ${isLarge ? '' : 'line-clamp-3'}`}>
        {project.summary}
      </p>

      {/* Metrics (flagships only) */}
      {isLarge && project.metrics && (
        <div className="grid grid-cols-3 gap-3 pt-1">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-xl bg-zinc-950/60 border border-zinc-800 px-3 py-2.5">
              <div className="font-mono text-sm font-bold text-zinc-100">{m.value}</div>
              <div className="field-label mt-0.5">{m.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Stack */}
      <div className="flex flex-wrap gap-1.5 pt-1">
        {project.stack.slice(0, isLarge ? 7 : 4).map((tech) => (
          <span key={tech} className="px-2 py-0.5 rounded font-mono text-[11px] bg-zinc-800/80 text-zinc-400 border border-zinc-700/50">
            {tech}
          </span>
        ))}
        {project.stack.length > (isLarge ? 7 : 4) && (
          <span className="px-2 py-0.5 rounded font-mono text-[11px] text-zinc-400">
            +{project.stack.length - (isLarge ? 7 : 4)}
          </span>
        )}
      </div>

      {/* Footer actions */}
      <div className="flex items-center gap-3 pt-3 mt-auto border-t border-zinc-800">
        <button
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 py-2 -my-2 text-xs font-semibold text-signal-400 hover:text-signal-300 transition-colors"
        >
          <Info className="w-3.5 h-3.5" aria-hidden="true" />
          Details & architecture
        </button>
        <div className="ml-auto flex items-center gap-1">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live demo of ${project.title}`}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};