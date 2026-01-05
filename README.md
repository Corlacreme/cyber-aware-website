# CyberAware Website

[![Next.js](https://img.shields.io/badge/Next.js-14-blueviolet?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-blue?style=for-the-badge&logo=tailwind)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-latest-blue?style=for-the-badge&logo=shadcn)](https://ui.shadcn.com/)
[![Vitest](https://img.shields.io/badge/Vitest-1-green?style=for-the-badge&logo=vitest)](https://vitest.dev/)
[![Playwright](https://img.shields.io/badge/Playwright-green?style=for-the-badge&logo=playwright)](https://playwright.dev/)

---

## 📖 Overview

CyberAware is a **community‑driven cybersecurity empowerment platform** aimed at minority communities. It delivers:
- **Accessible education** through interactive modules, games, and a curated resource library.
- **AI‑powered voice assistant** (AI Shield) for hands‑free navigation and Q&A.
- **Event & program listings**, registration forms, and a social‑media‑style feed.
- **Inclusive design** with WCAG 2.1 AA compliance, dark/light themes, and mobile‑first responsiveness.

The goal is to bridge the cybersecurity knowledge gap while providing a modern, performant, and secure web experience.

---

## 🛠️ Technology Stack (with versions)

| Layer | Technology | Version | Why? |
|-------|------------|---------|------|
| **Framework** | Next.js | ^14.2.5 | Server‑side rendering, API routes, edge functions |
| **Language** | TypeScript | ^5.0.0 | Static typing, developer ergonomics |
| **Styling** | Tailwind CSS | ^4.1.9 | Utility‑first, theming, fast builds |
| | shadcn/ui | latest (based on Radix) | Accessible UI primitives |
| **State** | React Hooks | ^18.3.1 | Core React state management |
| | React Hook Form | ^7.60.0 | Declarative form handling |
| | Zod | ^3.25.76 | Schema validation |
| **Testing** | Vitest | ^4.0.14 | Unit / integration testing |
| | Playwright | ^1.57.0 | End‑to‑end browser testing |
| **CI/CD** | GitHub Actions | latest | Automated pipelines |
| **Build Tools** | ESLint | ^8 | Linting |
| | Prettier | ^3.3.3 | Code formatting |
| **AI/Voice** | Web Speech API (browser) | native | Speech‑to‑text & text‑to‑speech |
| **External Services** | Google Sheets API | via custom wrapper | Lightweight CMS for form submissions |
| **Deployment** | Vercel / Netlify | – | Serverless hosting |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** ≥ 18 (LTS)
- **npm**, **yarn**, or **pnpm** (your choice)

### Installation
```bash
git clone <repo-url>
cd cyber-aware-website
npm install   # or yarn / pnpm install
```

### Environment Variables
The project runs out‑of‑the‑box. Optional variables for Google Sheets integration:
```
GOOGLE_SHEETS_API_KEY=your‑api‑key
GOOGLE_SHEETS_SPREADSHEET_ID=your‑sheet‑id
```
Place them in a `.env.local` file (git‑ignored).

### Development Server
```bash
npm run dev   # http://localhost:3000 (hot‑reloading)
```

### Production Build & Serve
```bash
npm run build   # Generates .next folder
npm start       # Serves the production build
```

---

## 🧪 Testing

| Command | Purpose |
|---------|---------|
| `npm test` | Run all Vitest unit & integration tests |
| `npm run test:ui` | Open Vitest UI for interactive debugging |
| `npm run test:coverage` | Generate HTML coverage report (`coverage/` folder) |
| `npx playwright test` | Execute full E2E suite (ensure dev server is running) |

See the dedicated [Testing Guide](docs/TESTING.md) for test architecture, fixtures, and CI integration.

---

## 📦 CI/CD & Deployment

A ready‑to‑use GitHub Actions workflow (`.github/workflows/ci.yml`) performs:
1. **Checkout** & **Node setup**
2. **Dependency install** (`npm ci`)
3. **Lint** (`npm run lint`)
4. **Type‑checking** (`npm run typecheck`)
5. **Unit tests** (`npm test`)
6. **Coverage** (`npm run test:coverage`)
7. **Build** (`npm run build`)
8. **Bundle analysis** (`npm run analyze`)
9. **Deploy** to Vercel on `main` branch (via `amondnet/vercel-action`).

### Deploy to Vercel (recommended)
1. Push to GitHub.
2. Import the repo in Vercel dashboard.
3. Vercel auto‑detects Next.js and creates preview & production deployments.

### Deploy to Netlify (alternative)
```bash
npm run build   # creates .next output
netlify deploy --dir=.next --functions=netlify/functions
```

---

## 🏗️ Architecture Overview

```mermaid
flowchart TD
    subgraph Frontend
        A[App Router (app/)] --> B[Pages & Layouts]
        B --> C[Components (src/components)]
        C --> D[UI Primitives (shadcn/ui)]
        C --> E[Forms & Hooks]
        C --> F[Feature Cards]
    end
    subgraph Backend
        G[API Routes (app/api)] --> H[Google Sheets Handler (src/lib/google-sheet.ts)]
        G --> I[Auth Middleware (middleware.ts)]
    end
    A --> G
    style Frontend fill:#f9f,stroke:#333,stroke-width:2px
    style Backend fill:#bbf,stroke:#333,stroke-width:2px
```

- **Frontend**: Server‑rendered pages, client components, and UI primitives.
- **Backend**: Lightweight API routes handling form submissions, Google Sheets persistence, and optional auth.
- **Data**: Mostly static JSON/TS files; dynamic data via Google Sheets.

---

## 📁 Project Structure

```text
.
├─ app/                     # Next.js App Router – pages, layouts, API routes
│   ├─ page.tsx            # Home page (hero, feature overview)
│   ├─ layout.tsx          # Root layout (providers, navbar, footer)
│   ├─ loading.tsx         # Loading UI for suspense boundaries
│   ├─ error.tsx           # Global error boundary UI
│   ├─ not-found.tsx       # 404 page
│   └─ api/                # Server‑side API endpoints (forms, data fetch)
├─ src/                     # Application logic & UI components
│   ├─ components/          # Reusable UI components
│   │   ├─ ui/            # Primitive components (Button, Input, Dialog, …)
│   │   ├─ cards/         # Feature‑specific card components
│   │   ├─ forms/         # Registration, contact, feedback forms
│   │   └─ navigation/    # Navbar, sidebar, mobile drawer
│   ├─ hooks/               # Custom React hooks (voice, toast, analytics)
│   ├─ lib/                 # Utilities, data constants, Google Sheets wrapper
│   │   ├─ data/           # Static JSON/TS data (events, resources)
│   │   └─ google-sheet.ts # Google Sheets API wrapper
│   ├─ types/               # TypeScript type definitions (API, UI props)
│   └─ utils/               # Helper functions (formatting, validators)
├─ public/                  # Static assets (images, icons, favicons)
│   ├─ images/            # UI imagery, screenshots
│   └─ fonts/             # Custom web fonts (if any)
├─ e2e/                     # Playwright end‑to‑end test specs
├─ docs/                    # Project documentation
│   ├─ ARCHITECTURE.md    # Deep dive into architecture decisions
│   ├─ CONTRIBUTING.md    # Contribution guidelines
│   ├─ STYLES.md          # Tailwind & shadcn UI guidelines
│   ├─ TESTING.md         # Testing strategy and coverage goals
│   └─ CHANGELOG.md       # Release notes
├─ .eslintrc.json          # ESLint configuration
├─ .prettierrc             # Prettier configuration
├─ next.config.mjs         # Next.js custom config (headers, redirects)
├─ tailwind.config.ts      # Tailwind theme extensions
├─ tsconfig.json           # TypeScript compiler options
├─ vitest.config.ts        # Vitest configuration (coverage, globals)
├─ README.md               # You are reading it now!
└─ package.json            # Scripts, dependencies, devDependencies
```

---

## 📸 Screenshots (add your own images in `public/images/`)

### Homepage Hero
![Hero](public/images/hero-woman.png)

### Features Section
![Features](public/images/cybersecurity-network.jpeg)

### AI Shield Demo
![AI Shield](public/images/network-icon.png)

*Add additional screenshots for mobile view, dark mode, and key interactions.*

---

## 📚 Documentation
- **[Architecture Details](docs/ARCHITECTURE.md)** – deeper dive into design decisions.
- **[Styling Guide](docs/STYLES.md)** – Tailwind configuration, design tokens, and component conventions.
- **[Testing Guide](docs/TESTING.md)** – How to write and run unit, integration, and E2E tests.
- **[Contribution Guide](docs/CONTRIBUTING.md)** – How to get involved, code standards, and PR process.
- **[Changelog](docs/CHANGELOG.md)** – Release history.
- **[Dependencies Overview](docs/DEPENDENCIES.md)** – Full list with rationale.

---

## 🤝 Contributing
We welcome contributions! Please read the [Contributing Guide](docs/CONTRIBUTING.md) for:
- Setting up a development environment
- Code style & linting expectations
- Submitting pull requests
- Issue triage and labeling

---

## 📅 Roadmap (high‑level)
- **AI Enhancements** – LLM‑generated FAQs, personalized learning paths.
- **Internationalization** – `next-i18next` support for multilingual UI.
- **Progressive Web App** – Offline caching, installable experience.
- **Analytics Dashboard** – Admin view for usage metrics and voice‑assistant stats.
- **Accessibility Audits** – Quarterly manual audits with external experts.
- **Feature Flags** – Gradual rollout of experimental features.

---

## 📜 License
MIT © 2025 CyberAware contributors. See `LICENSE` for full text.

---

*Built for cybersecurity empowerment.* 🚀
