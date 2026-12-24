import { Project } from '../types/portfolio';

export const projectsData: Project[] = [
  // ── Flagship: the 2026 triage-automation services ─────────────────────────
  {
    id: 'incident-triage-engine',
    tier: 'flagship',
    title: 'Incident Triage Engine',
    repoLabel: 'davioc/incident-triage-engine',
    status: 'active',
    tagline: 'Raw cloud logs in. Severity-graded incident reports out.',
    summary:
      'A FastAPI service that parses raw cloud incident logs across five provider formats, grades severity, and attributes root cause through an LLM, with a visible degraded-heuristic fallback so a fabricated alert never passes as model output.',
    detail:
      'The engine runs the first pass of a Tier 3 escalation job: isolate the anomaly window, size the prompt against the answering endpoint\u2019s context window, chunk error lines into summary passes so no line goes unreviewed, and name in metadata exactly how many lines reached the model. When the model is unreachable the run degrades instead of failing: the report is labeled degraded, escalation is suppressed, and the banner leads with an actionable cause. Delivery is an HTMX dashboard with live triage jobs, bounded postmortem retention, and a webhook ledger with signature, size, and duplicate-suppression policies.',
    githubUrl: 'https://github.com/davioc/incident-triage-engine',
    liveDemoUrl: 'https://incident-triage-engine-cb9m.onrender.com',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'HTMX', 'Docker', 'LLM (Ollama / OpenAI)'],
    highlights: [
      'Context budget sized against the live model endpoint; degraded runs labeled, never invented',
      'HMAC-signed GitHub and Linear webhooks verified end to end, deduped by delivery id',
      'Delivery ledger records every decision with signature, size, and suppression policy',
      'CI-gated on every push: lint, format, and the offline suite across Python 3.11–3.14',
      'Cancellable dashboard jobs, a provenance footer naming the backend that answered, and a mock-mode public demo that needs no key'
    ],
    metrics: [
      { label: 'coverage', value: '94%' },
      { label: 'providers', value: '5 log formats' },
      { label: 'model modes', value: 'mock · ollama · openai' }
    ]
  },
  {
    id: 'ticket-triage-agent',
    tier: 'flagship',
    title: 'Ticket Triage Agent',
    repoLabel: 'davioc/ticket-triage-agent',
    status: 'active',
    tagline: 'The loop closer: tickets become proposed fixes.',
    summary:
      'A background agent that consumes issue webhooks from GitHub and Linear, classifies severity and actionability, checks whether the report touches code it owns, and proposes the fix as a draft pull request.',
    detail:
      'The companion service implements the same webhook contract as the engine independently: HMAC signature over exact payload bytes, a shared secret per source, and dedup by delivery id. Unsigned or replayed events are refused and logged, not silently dropped. Each ingested issue goes through classification before anything downstream runs, so noise never reaches a pull request. When the issue maps to owned code, the agent drafts a fix and opens it as a draft PR with a revert path behind POST /api/v1/fix-pr. A human still merges; the agent only ever proposes.',
    githubUrl: 'https://github.com/davioc/ticket-triage-agent',
    stack: ['Python', 'FastAPI', 'GitHub API', 'Linear webhooks', 'Ollama'],
    highlights: [
      'Same webhook contract as the engine, implemented independently',
      'Classification gate: severity, affected component, and actionability before any fix work',
      'Draft fix and revert PRs: proposal-only, human merge is the last step',
      'Health and readiness endpoints; every refusal names its reason in the response body'
    ]
  },
  {
    id: 'after-action-rca',
    tier: 'flagship',
    title: 'After-Action RCA Agent',
    repoLabel: 'davioc/after-action-rca',
    status: 'active',
    tagline: 'A retrieval-augmented memory for past incidents.',
    summary:
      'A C# / .NET 8 minimal-API service that ingests past postmortems, runbooks, and incident notes, embeds them, and answers incident questions with grounded, cited answers from a live deployment over a sample corpus.',
    detail:
      'Root-cause work is only as good as the organization\u2019s memory of past incidents. This agent builds that memory: documents are chunked and embedded into a searchable index, and questions are answered with citations back to the source postmortem or runbook, or with an explicit no-answer when retrieval finds nothing relevant. The grounded ask service is live on Azure Container Apps over a committed sample corpus, powered by Azure OpenAI, with deterministic offline stubs keeping tests and CI hermetic; an eval harness gates CI on recall, citation, faithfulness, and refusal correctness. The service scales to zero when idle, so the first request after a quiet period takes about half a minute to wake.',
    githubUrl: 'https://github.com/davioc/after-action-rca',
    liveDemoUrl: 'https://afteraction.proudmeadow-31eb3141.eastus.azurecontainerapps.io/',
    stack: ['C#', '.NET 8', 'Minimal API', 'RAG', 'Azure OpenAI', 'Azure Container Apps', 'xUnit'],
    highlights: [
      'Ingests postmortems, runbooks, and incident notes into an embedded index',
      'Answers cite their sources; out-of-corpus questions get an explicit no-answer, not a guess',
      'Eval harness gates CI on recall, citation, faithfulness, and refusal thresholds',
      'Provider interfaces swap between deterministic offline stubs and Azure OpenAI by configuration alone'
    ],
    metrics: [
      { label: 'coverage', value: '90%' },
      { label: 'version', value: 'v1.4.0' }
    ]
  },
  {
    id: 'developer-portfolio',
    tier: 'flagship',
    title: 'This Portfolio',
    repoLabel: 'davioc/davioc.github.io',
    status: 'shipped',
    tagline: 'The site you\u2019re reading.',
    summary:
      'A portfolio built with Vite, React, TypeScript, and Tailwind CSS, with a typed data layer, accessible components, and automated GitHub Pages deployment.',
    detail:
      'Every section on the site is driven by typed data files rather than hand-edited markup, the status chips reflect each project\u2019s real state, and the whole site deploys through GitHub Actions on push to main.',
    githubUrl: 'https://github.com/davioc/davioc.github.io',
    liveDemoUrl: 'https://davioc.github.io/',
    stack: ['Vite', 'React 18', 'TypeScript', 'Tailwind CSS', 'GitHub Actions'],
    highlights: [
      'Typed data layer: projects, experience, and skills are data, not markup',
      'Dark-first design with reduced-motion support and keyboard navigation',
      'Automated deploy pipeline to GitHub Pages'
    ]
  },

  // ── Foundations: the earlier engineering range ────────────────────────────
  {
    id: 'birch-platform',
    tier: 'foundation',
    title: 'Birch: Unity & Web Frontend',
    repoLabel: 'Seetree/birch-game',
    status: 'developing',
    tagline: 'A Unity game platform with a web frontend, built in the Seetree org I created.',
    summary:
      'A two-person collaboration pairing a Unity game build with a React/Vite web frontend: I authored the game design spec and the modular frontend components. The org repo carries the spec, QA notes, roadmap, and changelog, with large assets handled through Git LFS.',
    detail:
      'A collaboration platform pairing a Unity game build with a web frontend: DESIGN.md specs and QA docs maintained in the org repo, modular React components for web interactions, and large-asset handling via Git LFS. Built with one other contributor in the Seetree org I created.',
    githubUrl: 'https://github.com/Seetree/birch-game',
    stack: ['React', 'Vite', 'JavaScript', 'C#', 'Git LFS'],
    highlights: [
      'Authored game design specs (DESIGN.md)',
      'QA notes, roadmap, and changelog maintained alongside the build',
      'Modular frontend components for web interactions'
    ]
  },
  {
    id: 'appointment-creator',
    tier: 'foundation',
    title: 'Appointment Scheduler',
    repoLabel: 'davioc/appointment-creator',
    status: 'shipped',
    tagline: 'JavaFX desktop scheduling with DAO + MVC, shipped as a school project.',
    summary:
      'A desktop appointment scheduler, completed and shipped as a coursework project: a DAO layer for persistence and MVC for dynamic calendar views, overlap detection, and timezone handling.',
    detail:
      'JavaFX application with a decoupled DAO persistence layer, MVC component organization for testability, and business-rule enforcement for overlap detection and operational windows.',
    githubUrl: 'https://github.com/davioc/appointment-creator',
    stack: ['Java', 'JavaFX', 'DAO', 'MVC', 'MySQL / JDBC'],
    highlights: ['Decoupled DAO persistence layer', 'Overlap detection and window validation rules']
  },
  {
    id: 'fitness-trainer-app',
    tier: 'foundation',
    title: 'Fitness Trainer App',
    repoLabel: 'davioc/fitness-trainer-app',
    status: 'shipped',
    tagline: 'Native Android app with offline-first persistence, shipped as a school project.',
    summary:
      'A native Android application for tracking workouts and progress, completed and shipped as a coursework project: Java on the Android SDK with DAO persistence and lifecycle-aware View-Model separation.',
    detail:
      'Offline-first CRUD through a DAO abstraction over Room/SQLite, lifecycle-aware UI components, and responsive layouts across screen densities.',
    githubUrl: 'https://github.com/davioc/fitness-trainer-app',
    stack: ['Java', 'Android SDK', 'Room / SQLite', 'MVVM'],
    highlights: ['DAO abstraction for offline-first CRUD', 'Lifecycle-aware UI components']
  },
  {
    id: 'side-scroller-game',
    tier: 'foundation',
    title: '2D Side-Scroller',
    repoLabel: 'davioc/side-scroller-game',
    status: 'prototype',
    tagline: 'A runnable Pygame stub: the unfinished starting point that led into Birch.',
    summary:
      'An early 2D game exercise built with Python and Pygame while learning game-loop fundamentals: a 60 FPS tick loop with variable dt, sprite blitting for background and ground, and WASD movement. Never shipped; the work led into the Birch collaboration.',
    detail:
      'A minimal Pygame window at 60 FPS with variable dt handling and sprite-based rendering of background and ground. No collision, no levels, and no animation state machine yet: kept public as the honest first step toward the triage work, not as a shipped game.',
    githubUrl: 'https://github.com/davioc/side-scroller-game',
    stack: ['Python', 'Pygame'],
    highlights: [
      '60 FPS tick loop with variable dt handling',
      'Sprite blitting for background and ground',
      'WASD movement stub: kept as a starting point, not a shipped game'
    ]
  }
];

export const flagshipProjects = projectsData.filter((p) => p.tier === 'flagship');
export const foundationProjects = projectsData.filter((p) => p.tier === 'foundation');