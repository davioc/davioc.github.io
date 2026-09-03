export type ProjectCategory = 'all' | 'python' | 'java' | 'csharp-cpp' | 'web';

export interface Project {
  id: string;
  title: string;
  category: 'python' | 'java' | 'csharp-cpp' | 'web';
  language: string;
  badgeText: string;
  shortDescription: string;
  longDescription: string;
  githubUrl: string;
  liveDemoUrl?: string;
  technologies: string[];
  architectureHighlights: string[];
  image: string;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  level?: string;
  details?: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: SkillItem[];
}

export interface ProcessStep {
  number: number;
  title: string;
  subtitle: string;
  details: string[];
  color: string;
  badgeBg: string;
  borderAccent: string;
}
