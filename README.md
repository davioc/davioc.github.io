# Developer Portfolio & Foundations

> Modern developer portfolio platform built with **Vite**, **React 18**, **TypeScript**, and **Tailwind CSS**. Designed to showcase software engineering foundations, architectural design patterns (DAO, MVC), and open-source GitHub repositories.

---

## 🚀 Key Features

- **2026 Tech Stack**: Fast HMR, type-safe development, modular component architecture, and zero-bloat static production builds via Vite.
- **Curated Project Showcase**: Interactive repository catalog featuring my GitHub projects ([github.com/davioc](https://github.com/davioc?tab=repositories)):
  - **`ai-log-analyzer`**: High-performance Python log parsing & telemetry utility optimized for incident triage and root-cause analysis.
  - **`appointment-creator`**: JavaFX desktop enterprise scheduling system demonstrating Data Access Object (DAO) pattern and Model-View-Controller (MVC) decoupling.
  - **`fitness-trainer-app`**: Native Android application leveraging DAO persistence and lifecycle-aware architecture.
  - **`side-scroller-game`**: 2D Arcade platformer with custom velocity/collision physics and deterministic game loop in Python / Pygame.
  - **`davioc.github.io`**: The modernized portfolio itself featuring responsive layouts and automated CI/CD.
  - **`csharp-cpp-foundations`**: Systems and object-oriented foundations (memory management, pointers, RAII, OOP patterns).
- **Interactive Filtering & Modal Deep-Dives**: Dynamic language/domain filtering (Python & AI, Java & Android, C# & C++, Web & Tools) and accessible architectural inspection dialogs.
- **5-Step Creation Process**: Interactive visualization of the engineering lifecycle:
  1. *Identify Requirements* &rarr; 2. *Design & Wireframe* &rarr; 3. *Prototype & Build* &rarr; 4. *Test & Validate* &rarr; 5. *Deploy & Maintain*.
- **Dark / Light Theme System**: Built-in toggle with `localStorage` persistence and system color preference detection.
- **100% Mobile Responsive**: Fluid grid and flexbox layouts optimized for mobile (<768px), tablet (768–1023px), and desktop (1024px+).
- **CI/CD Ready**: Integrated GitHub Actions workflow for zero-touch deployments to GitHub Pages.

---

## 🛠️ Tech Stack

- **Build Engine & Framework**: [Vite](https://vitejs.dev/) + [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + PostCSS + Autoprefixer
- **Icons**: [Lucide React](https://lucide.dev/)
- **Hosting & CI/CD**: GitHub Pages via GitHub Actions

---

## 📂 Project Structure

```
davioc.github.io/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated GitHub Pages CI/CD workflow
├── docs/
│   ├── Portfolio site diagram.png
│   └── Portfolio_development_map.drawio.png
├── public/
│   ├── images/                 # Optimized brand logos, icons, and hero images
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Sticky navigation with theme toggle & mobile drawer
│   │   ├── Hero.tsx            # Hero section with Seattle backdrop & bio
│   │   ├── ProjectFilter.tsx   # Category filter tabs with live counters
│   │   ├── ProjectCard.tsx     # Responsive cards with badge & modal triggers
│   │   ├── ProjectModal.tsx    # Accessible architectural deep-dive dialog
│   │   ├── ProcessSection.tsx  # 5-step engineering process visualization
│   │   ├── SkillsSection.tsx   # Categorized software foundations & tools
│   │   ├── AboutSection.tsx    # Bio, philosophy, and Seattle presence
│   │   └── Footer.tsx          # Social links, location, and back-to-top button
│   ├── data/
│   │   ├── projects.ts         # Strongly-typed catalog of GitHub repositories
│   │   ├── skills.ts           # Technical foundations & skill items
│   │   └── process.ts          # 5-step engineering lifecycle stages
│   ├── types/
│   │   └── portfolio.ts        # TypeScript data interfaces
│   ├── App.tsx                 # Root application state & layout orchestrator
│   ├── main.tsx                # React DOM entry point
│   └── index.css               # Tailwind directives and custom utility styles
├── index.html                  # HTML entry point with metadata and fonts
├── package.json                # Project dependencies and npm scripts
├── tsconfig.json               # TypeScript compiler configuration
├── tsconfig.node.json          # Vite node typing configuration
├── vite.config.ts              # Vite configuration
├── tailwind.config.js          # Tailwind theme & color tokens
└── postcss.config.js           # PostCSS configuration
```
