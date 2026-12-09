export interface Project {
  id: string;
  tier: 'flagship' | 'foundation';
  title: string;
  repoLabel: string;
  status: 'active' | 'shipped' | 'developing' | 'prototype';
  tagline: string;
  summary: string;
  detail: string;
  githubUrl: string;
  liveDemoUrl?: string;
  stack: string[];
  highlights: string[];
  metrics?: { label: string; value: string }[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  org: string;
  context: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface Certification {
  name: string;
  status: 'earned' | 'planned';
  note?: string;
}

export interface SkillItem {
  name: string;
  details: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: SkillItem[];
}

export interface Principle {
  index: string;
  title: string;
  body: string;
}