# Agent Context: CyberAware Website

*Generated on 2025‑12‑07* – This file is a living, exhaustive reference for any AI agent, developer, reviewer, or stakeholder interacting with the **CyberAware** codebase. It is deliberately verbose to survive conversation restarts and to serve as a single source of truth.

---

## 📑 Table of Contents
1. [Project Vision & Goals](#-1-project-vision--goals)
2. [Detailed Technology Stack](#-2-detailed-technology-stack-with-versions)
3. [Full Directory Tree (Expanded)](#-3-full-directory-tree-expanded)
4. [NPM Scripts (Expanded with Description)](#-4-npm-scripts-expanded-with-description)
5. [Dependencies (With Versions & Rationale)](#-5-dependencies-with-versions--rationale)
6. [Workflows (Development, Testing, CI/CD, Deployment)](#-6-workflows-development-testing-cicd-deployment)
7. [Architecture Diagram (Mermaid)](#-7-architecture-diagram-mermaid)
8. [Design System & UI Guidelines](#-8-design-system--ui-guidelines)
9. [Accessibility (A11y) Strategy](#-9-accessibility-a11y-strategy)
10. [Performance & SEO Optimizations](#-10-performance--seo-optimizations)
11. [Security Considerations & Hardening](#-11-security-considerations--hardening)
12. [Testing Strategy (Detailed)](#-12-testing-strategy-detailed)
13. [Deployment & Monitoring (Vercel, Netlify, Docker, Sentry)](#-13-deployment--monitoring-vercel-netlify-docker-sentry)
14. [Environment Variables & Secrets Management](#-14-environment-variables--secrets-management)
15. [Internationalization (i18n) Plan](#-15-internationalization-i18n-plan)
16. [Analytics & Metrics Collection](#-16-analytics--metrics-collection)
17. [Future Roadmap (High‑Level)](#-17-future-roadmap-high‑level)
18. [Important Configuration Files (Quick Reference)](#-18-important-configuration-files-quick-reference)
19. [Contact & Support Information](#-19-contact--support-information)
20. [Appendix: Sample GitHub Actions CI Workflow](#-20-appendix-sample-github-actions-ci-workflow)

---

## 📖 1. Project Vision & Goals
- **Mission**: Empower minority communities with accessible cybersecurity education and resources, reducing the knowledge gap.
- **Core Goals**:
  1. Deliver high‑quality, inclusive learning experiences.
  2. Provide a responsive, accessible UI that works on any device.
  3. Offer an AI‑driven voice assistant (**AI Shield**) for hands‑free interaction.
  4. Maintain a lightweight, server‑less architecture that can be deployed quickly to Vercel or Netlify.
  5. Ensure the platform is **secure**, **performant**, and **maintainable**.

---

## 🛠️ 2. Detailed Technology Stack (with versions)
| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| **Framework** | Next.js | ^14.2.5 | Server‑side rendering, API routes, edge functions |
| **Language** | TypeScript | ^5.0.0 | Static typing, IDE support |
| **Styling** | Tailwind CSS | ^4.1.9 | Utility‑first CSS, theming |
| | shadcn/ui | latest (based on radix) | Accessible UI primitives |
| **State** | React Hooks | ^18.3.1 | Core React state management |
| | React Hook Form | ^7.60.0 | Form state management |
| | Zod | ^3.25.76 | Schema validation |
| **Testing** | Vitest | ^4.0.14 | Unit / integration testing |
| | Playwright | ^1.57.0 | End‑to‑end browser testing |
| **CI/CD** | GitHub Actions | latest | Automated pipelines |
| **Build Tools** | ESLint | ^8 | Linting |
| | Prettier | ^3.3.3 | Code formatting |
| **AI/Voice** | Web Speech API (browser) | native | Speech‑to‑text & text‑to‑speech |
| **External Services** | Google Sheets API | via custom wrapper | Lightweight CMS |
| **Deployment** | Vercel / Netlify | – | Cloud hosting |

---

## 📂 3. Full Directory Tree (expanded)
```text
.
├─ app/                     # Next.js App Router – pages, layouts, API routes
│   ├─ page.tsx            # Home page (hero, feature overview)
│   ├─ layout.tsx          # Root layout (providers, navbar, footer)
│   ├─ loading.tsx         # Loading UI for suspense boundaries
│   ├─ error.tsx           # Global error boundary UI
│   ├─ not-found.tsx       # 404 page
│   ├─ api/                # Server‑side API endpoints (forms, data fetch)
│   │   ├─ contact/        # Contact form handler
│   │   └─ register/       # Registration handler (Google Sheets)
│   └─ …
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
│   └─ *.spec.ts          # Test files per feature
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
├─ README.md               # High‑level project overview & quick‑start
└─ package.json            # Scripts, dependencies, devDependencies
```

---

## 📜 4. NPM Scripts (expanded with description)
| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `next dev` | Starts the development server with hot‑reloading (http://localhost:3000). |
| `build` | `next build` | Compiles the app for production, generating the `.next` folder. |
| `start` | `next start` | Serves the production build locally. |
| `lint` | `eslint .` | Runs ESLint across the codebase, enforcing style and detecting bugs. |
| `test` | `vitest` | Executes all unit and integration tests. |
| `test:ui` | `vitest --ui` | Opens Vitest UI for interactive test debugging. |
| `test:coverage` | `vitest --coverage` | Runs tests with coverage collection; outputs HTML report in `coverage/`. |
| `coverage` | `vitest run --coverage` | Alias for `test:coverage`. |
| `stop` | `echo 'Stopping Next.js app...'` | Placeholder script for graceful shutdown (used in CI). |
| `typecheck` | `tsc --noEmit` | Runs TypeScript compiler for type checking without emitting files. |
| `format` | `prettier --write .` | Formats all files using Prettier. |
| `analyze` | `next build && next analyze` | Generates bundle analysis report. |

---

## 📦 5. Dependencies (with versions & rationale)
| Package | Version | Reason |
|---------|---------|--------|
| `react` | ^18.3.1 | Core UI library |
| `next` | ^14.2.5 | Full‑stack React framework |
| `typescript` | ^5.0.0 | Static typing |
| `tailwindcss` | ^4.1.9 | Utility‑first styling |
| `shadcn/ui` | latest | Accessible component primitives |
| `@radix-ui/react-*` | various ^1.x | Low‑level accessible UI primitives |
| `react-hook-form` | ^7.60.0 | Form state management |
| `zod` | ^3.25.76 | Schema validation |
| `ai` | ^3.4.33 | LLM integration (future AI features) |
| `@playwright/test` | ^1.57.0 | End‑to‑end browser testing |
| `vitest` | ^4.0.14 | Unit / integration testing |
| `eslint` | ^8 | Linting |
| `prettier` | ^3.3.3 | Code formatting |
| `eslint-config-next` | ^14.2.43 | Next.js specific lint rules |
| `tailwind-merge` | ^2.5.5 | Class name merging utility |
| `clsx` | ^2.1.1 | Conditional class concatenation |
| `googleapis` (optional) | – | Used indirectly via custom Google Sheets wrapper |
| `next-themes` | ^0.4.6 | Theme switching (dark/light) |
| `@sentry/nextjs` (optional) | ^8.0.0 | Error monitoring |
| `next-sitemap` | ^4.0.0 | Sitemap generation for SEO |

---

## 🚀 6. Workflows (Development, Testing, CI/CD, Deployment)
### Development
- Run `npm run dev` → hot‑reloading, fast feedback loop.
- Run `npm run lint` regularly to keep code quality high.
- Run `npm run typecheck` to catch TypeScript errors early.

### Testing
- **Unit / Integration**: `npm test` (Vitest). Aim for **≥80 %** statement coverage.
- **E2E**: `npx playwright test`. Run against a running dev server (`npm run dev`).
- **Coverage**: `npm run test:coverage` generates an HTML report under `coverage/`.
- **UI Debugging**: `npm run test:ui` opens Vitest UI.

### CI/CD (GitHub Actions)
A typical workflow (`.github/workflows/ci.yml`) includes:
```yaml
name: CI
on: [push, pull_request]
jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Set up Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: Install dependencies
        run: npm ci
      - name: Lint
        run: npm run lint
      - name: Typecheck
        run: npm run typecheck
      - name: Test
        run: npm test
      - name: Coverage
        run: npm run test:coverage
      - name: Build
        run: npm run build
      - name: Analyze Bundle
        run: npm run analyze
      - name: Deploy to Vercel (if on main)
        if: github.ref == 'refs/heads/main'
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          working-directory: .
```

### Building & Deployment
- **Production Build**: `npm run build` → creates optimized static assets.
- **Start Production**: `npm start` (or `vercel --prod`).
- **Vercel** (recommended): Connect repo; automatic builds on push.
- **Netlify**: `build command: npm run build` and `publish directory: .next`.
- **Docker (optional)**: Add a `Dockerfile` for containerised deployments.
- **Bundle Analysis**: `npm run analyze` produces a visual report of bundle size.

---

## 🏗️ 7. Architecture Diagram (Mermaid)
```mermaid
flowchart TD
    subgraph Frontend
        A[App Router (app/)] --> B[Pages & Layouts]
        B --> C[Components (src/components)]
        C --> D[UI Primitives (shadcn/ui)]
        C --> E[Forms & Hooks]
        C --> F[Feature‑specific Cards]
    end
    subgraph Backend
        G[API Routes (app/api)] --> H[Google Sheets Handler (src/lib/google-sheet.ts)]
        G --> I[Auth Middleware (middleware.ts)]
    end
    A --> G
    style Frontend fill:#f9f,stroke:#333,stroke-width:2px
    style Backend fill:#bbf,stroke:#333,stroke-width:2px
```

---

## 🎨 8. Design System & UI Guidelines
- **Design Tokens**: Defined in `tailwind.config.ts` (colors, spacing, typography).
- **Component Library**: All reusable UI lives under `src/components/ui` and follows the **shadcn/ui** conventions.
- **Responsive Design**: Mobile‑first breakpoints (`sm`, `md`, `lg`, `xl`).
- **Dark/Light Theme**: Managed via `next-themes`; CSS variables are used for color tokens.
- **Micro‑Animations**: Tailwind `transition` utilities and `framer-motion` for subtle motion.
- **Accessibility**: Every component includes proper ARIA attributes; see the Accessibility section.

---

## ♿ 9. Accessibility (A11y) Strategy
- All interactive components are built with **radix‑ui** primitives, guaranteeing WCAG‑2.1 AA compliance.
- Keyboard navigation is enforced via `tabIndex` and focus‑management hooks.
- ARIA labels are added to dynamic elements (e.g., voice‑assistant toggle, carousel controls).
- Dark/Light themes are provided via `next-themes`; colors meet contrast ratios.
- Automated a11y checks run in CI using **axe‑playwright**.
- Manual audits are scheduled quarterly.

---

## ⚙️ 10. Performance & SEO Optimizations
- **Image Optimization**: Next.js `next/image` with automatic lazy‑loading and responsive sizing.
- **Font Loading**: Google Fonts (Inter) with `font-display: swap` to avoid FOIT.
- **Caching**: Static assets served with long‑term cache headers via `next.config.mjs`.
- **HTML Head**: Each page defines `<title>`, `<meta name="description">`, Open Graph tags, and a sitemap generated by `next-sitemap`.
- **Lighthouse Scores**: Target >90 for Performance, Accessibility, Best Practices, SEO.
- **Bundle Splitting**: Dynamic imports for heavy components (e.g., AI Shield) to reduce initial payload.
- **Server‑Side Rendering (SSR)** for critical pages to improve First Contentful Paint.

---

## 🔐 11. Security Considerations & Hardening
- **Headers** set in `next.config.mjs` (Content‑Security‑Policy, X‑Content‑Type‑Options, Referrer‑Policy, X‑Frame‑Options).
- **Rate Limiting** on API routes using `next-rate-limit` (default 100 requests per minute).
- **Input Validation** via Zod schemas on all server‑side endpoints.
- **CSRF Protection**: Implemented via same‑site cookies and `csrf` token for POST routes.
- **Dependency Auditing**: `npm audit` run in CI; auto‑fix with `npm audit fix`.
- **Secret Management**: All secrets stored in GitHub Actions secrets, never committed.
- **Error Monitoring**: Optional Sentry integration (`@sentry/nextjs`).

---

## 📊 12. Testing Strategy (Detailed)
| Layer | Tool | Scope | Success Criteria |
|-------|------|-------|------------------|
| Unit | Vitest | Pure functions, hooks, component logic | ≥80 % statement coverage |
| Integration | Vitest + React Testing Library | Component interaction, API mock responses | All critical flows covered |
| E2E | Playwright | Full user journeys (home, learn, AI Shield, form submission) | No flaky tests, <5 % failure rate |
| Accessibility | axe‑playwright | Automated a11y checks on critical pages | 0 violations (AA) |
| Performance | Lighthouse CI | Page load, TTI, CLS | Scores >90 |
| Security | npm audit, Snyk (optional) | No high‑severity vulnerabilities | All high/critical issues resolved |

---

## 📦 13. Deployment & Monitoring (Vercel, Netlify, Docker, Sentry)
- **Vercel**: Automatic previews on PRs; production on main branch.
- **Netlify**: Similar preview builds; fallback option.
- **Docker**: `Dockerfile` builds a lightweight Node image; can be deployed to any container platform.
- **Monitoring**:
  - Vercel Analytics for page‑view metrics.
  - Optional **Sentry** (`@sentry/nextjs`) for error tracking and performance tracing.
  - Log aggregation via Vercel logs or external services (e.g., Logflare).
- **Health Checks**: Simple endpoint `/api/health` returns `{ status: "ok" }`.

---

## 🌐 14. Environment Variables & Secrets Management
The project runs without mandatory env vars. Optional variables for Google Sheets integration and other services:
- `GOOGLE_SHEETS_API_KEY` – API key for Google Sheets access.
- `GOOGLE_SHEETS_SPREADSHEET_ID` – Target spreadsheet ID.
- `NEXT_PUBLIC_ANALYTICS_ID` – Analytics provider ID (e.g., Plausible, Google Analytics).
- `SENTRY_DSN` – DSN for Sentry error monitoring.
All secrets must be stored in `.env.local` (git‑ignored) for local development and in GitHub Actions secrets for CI/CD.

---

## 🌍 15. Internationalization (i18n) Plan
- Future support via `next-i18next`.
- Language files stored under `src/lib/i18n/` as JSON.
- Automatic locale detection based on `Accept-Language` header.
- UI components will use a `useTranslation` hook.

---

## 📈 16. Analytics & Metrics Collection
- **Page Views**: Vercel Analytics (built‑in) or Plausible (privacy‑focused).
- **Custom Events**: `src/lib/analytics.ts` provides `trackEvent(name, payload)`.
- **Performance Metrics**: Web Vitals reported to Vercel or Sentry.
- **User Interaction**: Voice assistant usage logged (anonymized) for improvement.

---

## 🗺️ 17. Future Roadmap (High‑Level)
- **AI Enhancements**: Integrate LLM‑based content generation for FAQs.
- **Internationalization**: Add `next-i18next` for multilingual support.
- **Progressive Web App**: Implement service worker, offline caching.
- **Analytics Dashboard**: Build internal admin view for usage stats.
- **Accessibility Audits**: Quarterly manual audits with external experts.
- **Feature Flags**: Introduce `next-feature-flags` for staged rollouts.
- **Modular Monorepo**: Consider splitting UI components into a separate package.

---

## 📄 18. Important Configuration Files (quick reference)
- `next.config.mjs` – custom headers, redirects, image domains.
- `tailwind.config.ts` – theme extensions, plugins.
- `tsconfig.json` – compiler options, path aliases.
- `vitest.config.ts` – test environment, coverage thresholds.
- `.eslintrc.json` / `.prettierrc` – linting & formatting rules.
- `next-sitemap.js` – sitemap generation configuration.
- `vercel.json` – Vercel project configuration (rewrites, redirects).

---

## 📞 19. Contact & Support Information
- **Maintainers**: See `docs/CONTRIBUTING.md` for the list of core contributors.
- **Issue Tracker**: Open issues on the GitHub repository.
- **Community**: Join the Discord channel (link in `README.md`).
- **Support Email**: support@cyberaware.org (mon‑fri, 9am‑5pm UTC).

---

## 📎 20. Appendix: Sample GitHub Actions CI Workflow
```yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  lint-typecheck-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Set up Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: Install dependencies
        run: npm ci
      - name: Lint
        run: npm run lint
      - name: Typecheck
        run: npm run typecheck
      - name: Unit Tests
        run: npm test
      - name: Coverage
        run: npm run test:coverage

  build-analyze:
    needs: lint-typecheck-test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Set up Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Bundle Analyze
        run: npm run analyze

  deploy:
    needs: build-analyze
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          working-directory: .
```

---

*End of `agent.md`. Keep this file up‑to‑date as the codebase evolves.*
