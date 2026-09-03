import { SkillCategory } from '../types/portfolio';

export const skillsData: SkillCategory[] = [
  {
    category: 'Programming Languages',
    description: 'Foundational languages spanning systems programming, application backends, and frontend interfaces.',
    skills: [
      { name: 'Python', level: 'Advanced', details: 'Telemetry, log parsing, scripts, Pygame, FastAPI' },
      { name: 'Java', level: 'Proficient', details: 'Enterprise desktop (JavaFX), Android SDK, DAO, MVC' },
      { name: 'TypeScript / JS', level: 'Proficient', details: 'Modern ESNext, React 18/19, component design' },
      { name: 'C#', level: 'Intermediate', details: '.NET applications, OOP, LINQ, strongly-typed domain models' },
      { name: 'C++', level: 'Intermediate', details: 'Memory management, pointers, RAII, data structures' },
      { name: 'SQL', level: 'Intermediate', details: 'Schema design, JDBC persistence, queries, CRUD' }
    ]
  },
  {
    category: 'Architectural Foundations',
    description: 'Design patterns and structural principles applied across diverse codebases.',
    skills: [
      { name: 'DAO Pattern', level: 'Advanced', details: 'Data Access Object layer abstracting persistent data operations' },
      { name: 'MVC / MVVM', level: 'Advanced', details: 'Model-View-Controller decoupling in JavaFX and Android apps' },
      { name: 'Object-Oriented Design', level: 'Advanced', details: 'Polymorphism, encapsulation, inheritance, interfaces' },
      { name: 'Systems & Performance', level: 'Proficient', details: 'Incident triage, stream processing, collision physics' },
      { name: 'Component Architecture', level: 'Proficient', details: 'Reusable, declarative UI component systems' }
    ]
  },
  {
    category: 'Frameworks & Tooling',
    description: 'Modern libraries, SDKs, and build utilities powering end-to-end development.',
    skills: [
      { name: 'Android SDK', level: 'Mobile', details: 'Lifecycle components, Room/SQLite, Material UI' },
      { name: 'JavaFX', level: 'Desktop', details: 'FXML, event dispatching, desktop calendar scheduling' },
      { name: 'React & Vite', level: 'Frontend', details: 'Lightning-fast builds, state hooks, responsive design' },
      { name: 'Tailwind CSS', level: 'Styling', details: 'Responsive layouts, dark/light theme, modern tokens' },
      { name: 'Git & GitHub Actions', level: 'DevOps', details: 'Branching, CI/CD automated deployment to GitHub Pages' }
    ]
  }
];
