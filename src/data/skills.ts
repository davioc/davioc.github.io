import { SkillCategory } from '../types/portfolio';

export const skillsData: SkillCategory[] = [
  {
    id: 'ai-backend',
    label: 'AI & Backend Engineering',
    description: 'The stack behind the triage services: APIs, LLM pipelines, and honest degradation.',
    skills: [
      { name: 'Python · FastAPI', details: 'Primary language; async services, Pydantic validation, dependency-injected pipelines' },
      { name: 'LLM Integration', details: 'Ollama and OpenAI endpoints, context-window budgeting, prompt chunking, mock modes for offline tests' },
      { name: 'RAG & Embeddings', details: 'Runbook indexing and grounded, cited retrieval (after-action-rca)' },
      { name: 'Degradation Policy Design', details: 'Labeled heuristic fallbacks so a fabricated alert never passes as model output' },
      { name: 'Webhook & API Contract Design', details: 'HMAC signatures, dedup by delivery id, delivery ledgers, replay refusal' }
    ]
  },
  {
    id: 'cloud-devops',
    label: 'Cloud & DevOps',
    description: 'Containerized, migration-gated, CI-gated: quality enforced by machines, not adjectives.',
    skills: [
      { name: 'Microsoft Azure', details: 'Entra ID, VNets, Storage, RBAC, studied via Microsoft Learn toward AZ-104 in 2027' },
      { name: 'Docker & Compose', details: 'Multi-service stacks (API + PostgreSQL), migration-gated container startup' },
      { name: 'GitHub Actions', details: 'Lint/format/test gates on every push; automated Pages deploys' },
      { name: 'PostgreSQL & SQLAlchemy', details: 'Schema design, Alembic migrations, bounded retention policies' },
      { name: 'Git & Conventional Commits', details: 'Branch discipline, release windows, versioned notes from merged commits' }
    ]
  },
  {
    id: 'languages',
    label: 'Languages',
    description: 'From managed services to low-level foundations, all in active repos.',
    skills: [
      { name: 'Python', details: 'Primary: FastAPI, SQLAlchemy, Alembic, HTMX, pytest, log telemetry tooling' },
      { name: 'C# / .NET', details: 'Minimal APIs, RAG knowledge agent on .NET 8' },
      { name: 'TypeScript / JavaScript', details: 'React, Vite, typed data layers, component design' },
      { name: 'SQL', details: 'Queries, schema design, JDBC persistence' },
      { name: 'Java · C++', details: 'JavaFX and Android apps; OOP, memory management, data structures' }
    ]
  },
  {
    id: 'methodologies',
    label: 'Triage Methodologies',
    description: 'A decade of production escalation practice, encoded into repeatable engineering.',
    skills: [
      { name: 'Log Telemetry Analysis', details: 'The triage engine parses five provider shapes (CloudWatch, CloudTrail, GCP, nginx, Kubernetes), a format library built for the service' },
      { name: 'Root-Cause Analysis', details: 'Defect isolation, developer bug packages, postmortem authoring' },
      { name: 'QA & Black-Box Testing', details: 'Offline test suites, regression verification, release readiness' },
      { name: 'SLA-Driven Escalation', details: 'Ten years of Tier 3 escalations under strict response windows' },
      { name: 'Incident Command Craft', details: 'Severity grading, escalation suppression, KB workflow authoring (ITIL 4)' }
    ]
  }
];