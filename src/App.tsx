import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { PrinciplesSection } from './components/PrinciplesSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { flagshipProjects, foundationProjects } from './data/projects';
import { Project } from './types/portfolio';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-200">
      <Navbar />

      <main className="flex-grow">
        <Hero />

        {/* Flagship work — bento: first card spans two columns on large screens */}
        <section id="projects" className="py-16 md:py-24 border-t border-zinc-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12 space-y-3">
              <p className="field-label">// flagship work</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-50 tracking-tight">
                Built in the open
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Two AI services that automate the first pass of incident work are in
                active development, a third is taking shape — plus the site you're
                reading. Every claim below is inspectable in the source.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {flagshipProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                  size={index === 0 || index === flagshipProjects.length - 1 ? 'large' : 'normal'}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Foundations tier */}
        <section id="foundations" className="py-16 md:py-24 border-t border-zinc-900 bg-zinc-900/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 space-y-3">
              <p className="field-label">// foundations</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-50 tracking-tight">
                Where the range comes from
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Earlier engineering work across desktop, mobile, and game systems — the
                foundations the flagship services stand on.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {foundationProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                  size="compact"
                />
              ))}
            </div>
          </div>
        </section>

        <ExperienceSection />
        <SkillsSection />
        <PrinciplesSection />
        <AboutSection />
      </main>

      <Footer />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
};

export default App;