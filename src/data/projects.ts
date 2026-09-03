import { Project } from '../types/portfolio';

export const projectsData: Project[] = [
  {
    id: 'ai-log-analyzer',
    title: 'AI Log Analyzer',
    category: 'python',
    language: 'Python',
    badgeText: 'High Performance Telemetry',
    shortDescription: 'High-performance Python log parsing and telemetry utility optimized for fast incident triage and root-cause analysis.',
    longDescription: 'A specialized Python utility engineered for incident response teams and system observability. It processes high-volume unstructured and structured logs at scale, extracts diagnostic telemetry, identifies anomalous error bursts, and delivers actionable root-cause summaries to drastically reduce MTTR (Mean Time to Resolution).',
    githubUrl: 'https://github.com/davioc/ai-log-analyzer',
    technologies: ['Python 3.11+', 'Regex Streaming', 'Telemetry Parsing', 'Incident Triage', 'Performance Profiling'],
    architectureHighlights: [
      'Streaming log tokenization with sub-millisecond parsing throughput',
      'Anomaly clustering and heuristic failure-path classification',
      'Zero external runtime bloat with modular CLI output'
    ],
    image: './images/python-logo.jpg',
    featured: true
  },
  {
    id: 'appointment-creator',
    title: 'Appointment Creator & Scheduler',
    category: 'java',
    language: 'Java / JavaFX',
    badgeText: 'DAO & MVC Architecture',
    shortDescription: 'Enterprise desktop appointment scheduling application built with JavaFX demonstrating DAO pattern and Model-View-Controller design.',
    longDescription: 'A comprehensive appointment management and scheduling desktop system built with JavaFX. Demonstrates strict separation of concerns utilizing the Data Access Object (DAO) pattern to interface with persistent database records, alongside a robust Model-View-Controller (MVC) architecture handling dynamic calendar views, collision avoidance, and customer appointment workflows.',
    githubUrl: 'https://github.com/davioc/appointment-creator',
    technologies: ['Java', 'JavaFX', 'DAO Pattern', 'MVC Architecture', 'MySQL / JDBC', 'Timezone Synchronization'],
    architectureHighlights: [
      'Decoupled DAO layer isolating persistence mechanisms from business logic',
      'Strict MVC component organization for testability and UI decoupling',
      'Business rule enforcement: overlap detection and operational window validation'
    ],
    image: './images/java-logo.jpg',
    featured: true
  },
  {
    id: 'fitness-trainer-app',
    title: 'Fitness Trainer Mobile App',
    category: 'java',
    language: 'Java / Android',
    badgeText: 'Android Architecture',
    shortDescription: 'Native Android application built with Java implementing DAO data persistence and View-Model-Controller architectural patterns.',
    longDescription: 'Native Android application designed to track fitness progress, workout schedules, and exercises. Built using Java for the Android SDK, emphasizing robust data persistence through the DAO pattern and clean View-Model separation for lifecycle-aware state handling.',
    githubUrl: 'https://github.com/davioc/fitness-trainer-app',
    technologies: ['Java', 'Android SDK', 'DAO Pattern', 'SQLite / Room', 'MVVM / MVC', 'Material UI'],
    architectureHighlights: [
      'Lifecycle-aware UI components paired with persistent local storage',
      'DAO abstraction enabling clean offline-first CRUD operations',
      'Optimized touch interactions and responsive layout across varied screen densities'
    ],
    image: './images/android-logo.svg',
    featured: true
  },
  {
    id: 'side-scroller-game',
    title: '2D Side-Scroller Arcade Game',
    category: 'python',
    language: 'Python / Pygame',
    badgeText: 'Game Physics & Loop',
    shortDescription: '2D Arcade side-scroller game engineered with Python and Pygame featuring custom physics, collision detection, and sprite loops.',
    longDescription: 'An interactive 2D side-scrolling platformer developed using Python and Pygame. Features deterministic game loop architecture, sprite sheet animation management, coordinate-based bounding-box collision detection, and customizable velocity/gravity physics curves.',
    githubUrl: 'https://github.com/davioc/side-scroller-game',
    technologies: ['Python', 'Pygame', 'Game Loop Architecture', '2D Collision Physics', 'Sprite Animations'],
    architectureHighlights: [
      'Deterministic 60 FPS update-render tick loop with variable dt handling',
      'AABB (Axis-Aligned Bounding Box) collision resolution algorithms',
      'State machine pattern governing player animations and level progression'
    ],
    image: './images/game-controller.svg',
    featured: false
  },
  {
    id: 'developer-portfolio',
    title: 'Developer Portfolio Platform',
    category: 'web',
    language: 'TypeScript / React',
    badgeText: 'Modern Web 2026',
    shortDescription: 'Modern, high-performance developer portfolio website built with Vite, React, TypeScript, and Tailwind CSS.',
    longDescription: 'Refactored from legacy static HTML/CSS into a modular, production-grade Single Page Application. Features dark/light theme switching, responsive glassmorphic cards, type-safe project catalogs, interactive filters, and an automated GitHub Actions deployment pipeline targeting GitHub Pages.',
    githubUrl: 'https://github.com/davioc/davioc.github.io',
    liveDemoUrl: 'https://davioc.github.io/',
    technologies: ['Vite', 'React 18', 'TypeScript', 'Tailwind CSS', 'Lucide Icons', 'GitHub Actions'],
    architectureHighlights: [
      'Single-command static export (tsc && vite build) with zero runtime overhead',
      'Fully accessible UI with keyboard navigation and dark/light system sync',
      'Interactive filter engine and animated modal details'
    ],
    image: './images/seattle-hero4.jpg',
    featured: true
  },
  {
    id: 'csharp-cpp-foundations',
    title: 'C# & C++ Systems Foundations',
    category: 'csharp-cpp',
    language: 'C# / C++',
    badgeText: 'Object-Oriented & Systems',
    shortDescription: 'Software engineering foundations covering memory management, pointer arithmetic, OOP design patterns, and CLI tooling in C# and C++.',
    longDescription: 'Core software engineering implementations demonstrating low-level systems programming and object-oriented foundations. Emphasizes memory safety, RAII (Resource Acquisition Is Initialization), algorithmic complexity, pointer mechanics in C++, and modern C# .NET language idioms.',
    githubUrl: 'https://github.com/davioc?tab=repositories',
    technologies: ['C++', 'C#', '.NET', 'Memory Management', 'Pointers & References', 'Data Structures', 'Algorithms'],
    architectureHighlights: [
      'Low-overhead memory allocation and pointer data structure traversal',
      'Inheritance, polymorphism, and interface-driven design patterns',
      'Cross-language foundations bridge between managed and unmanaged runtimes'
    ],
    image: './images/cplusplus-logo.svg',
    featured: false
  }
];
