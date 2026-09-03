import { ProcessStep } from '../types/portfolio';

export const processStepsData: ProcessStep[] = [
  {
    number: 1,
    title: 'Identify Requirements',
    subtitle: 'Scope & Audience Analysis',
    details: [
      'Define core audience (engineering managers, recruiters, collaborators)',
      'Establish technical requirements and project showcase highlights',
      'Select foundational languages: Java, Python, C#, C++, TypeScript'
    ],
    color: 'from-emerald-500 to-green-600',
    badgeBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    borderAccent: 'border-emerald-500'
  },
  {
    number: 2,
    title: 'Design & Wireframe',
    subtitle: 'Information Architecture',
    details: [
      'Low-fidelity wireframing of responsive layouts (<768px, 768px–1023px, 1024px+)',
      'Design cohesive visual language: glassmorphic cards and dark/light color tokens',
      'Map user journey from quick project discovery to architectural deep-dive'
    ],
    color: 'from-sky-500 to-blue-600',
    badgeBg: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20',
    borderAccent: 'border-sky-500'
  },
  {
    number: 3,
    title: 'Prototype & Build',
    subtitle: 'Modern Engineering Stack',
    details: [
      'Adopt modern 2026 tech stack: Vite, React 18, TypeScript, Tailwind CSS',
      'Implement component-driven architecture and strongly-typed data schemas',
      'Create interactive category filters and architectural modal inspectors'
    ],
    color: 'from-purple-500 to-indigo-600',
    badgeBg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    borderAccent: 'border-purple-500'
  },
  {
    number: 4,
    title: 'Test & Validate',
    subtitle: 'Quality & Accessibility',
    details: [
      'Validate TypeScript type safety and compile-time correctness',
      'Ensure cross-device responsiveness across mobile, tablet, and widescreen',
      'Verify keyboard navigation, ARIA labels, and color-contrast standards'
    ],
    color: 'from-amber-500 to-orange-600',
    badgeBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    borderAccent: 'border-amber-500'
  },
  {
    number: 5,
    title: 'Deploy & Maintain',
    subtitle: 'CI/CD to GitHub Pages',
    details: [
      'Target root GitHub Pages deployment at https://davioc.github.io',
      'Automate builds via GitHub Actions workflow on push to main',
      'Continuous iteration with newly shipped repositories and telemetry tools'
    ],
    color: 'from-rose-500 to-red-600',
    badgeBg: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    borderAccent: 'border-rose-500'
  }
];
