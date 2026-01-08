# CyberAware Website

[![Next.js](https://img.shields.io/badge/Next.js-16-blueviolet?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-blue?style=for-the-badge&logo=tailwind)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-latest-blue?style=for-the-badge&logo=shadcn)](https://ui.shadcn.com/)
[![Vitest](https://img.shields.io/badge/Vitest-4-green?style=for-the-badge&logo=vitest)](https://vitest.dev/)
[![Playwright](https://img.shields.io/badge/Playwright-1.45-green?style=for-the-badge&logo=playwright)](https://playwright.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-22-green?style=for-the-badge&logo=node.js)](https://nodejs.org/)

---

## 📖 Overview

CyberAware is a **comprehensive cybersecurity education and community platform** designed to empower users with accessible security knowledge, AI-driven assistance, and real-time threat intelligence. The platform features:

### 🎯 Core Features
- **AI Shield**: Advanced AI-powered security assistant with voice interaction capabilities
- **Community Hub**: Real-time news aggregation, social media integration, and community engagement
- **Performance Monitoring**: Built-in benchmarking, load testing, and performance validation
- **Interactive Learning**: Gamified security modules and educational content
- **Event Management**: Program registration, event listings, and community calendar
- **Security Tools**: Comprehensive breach checking, fraud detection, and threat analysis

### 🏗️ Architecture Highlights
- **Modern Tech Stack**: Next.js 16 with React 19, TypeScript, and Tailwind CSS
- **AI Integration**: OpenRouter AI SDK with configurable LLM providers
- **Performance First**: Built-in performance monitoring, caching strategies, and optimization tools
- **Accessibility**: WCAG 2.1 AA compliance with comprehensive testing
- **Security**: Secure form handling, data validation, and privacy-focused design
- **Scalable**: Microservice-inspired API architecture with caching and rate limiting

The platform serves as both an educational resource and a practical security tool for individuals and organizations.

---

## 🛠️ Technology Stack (with versions)

| Layer | Technology | Version | Why? |
|-------|------------|---------|------|
| **Framework** | Next.js | ^16.0.10 | Latest React framework with App Router, server components, and edge runtime |
| **Language** | TypeScript | ^5 | Type safety, better developer experience, and maintainability |
| **Styling** | Tailwind CSS | ^4.0.0 | Modern utility-first CSS with design tokens and theming |
| | shadcn/ui | latest | Accessible, customizable UI components built on Radix UI |
| **State Management** | React Hooks | ^19.2.0 | Modern React state patterns with server/client components |
| | React Hook Form | ^7.60.0 | Performant, uncontrolled forms with validation |
| | Zod | ^3.25.76 | Runtime type checking and validation |
| **Testing** | Vitest | ^4.0.15 | Fast, modern testing framework with coverage |
| | Playwright | ^1.45.3 | End-to-end browser testing and automation |
| **AI/ML** | OpenRouter AI SDK | ^1.2.5 | Multi-provider LLM integration with cost optimization |
| **Performance** | Framer Motion | ^11.5.1 | Smooth animations and transitions |
| | Embla Carousel | ^8.6.0 | Touch-friendly carousel components |
| **Build Tools** | ESLint | ^9 | Modern linting with TypeScript support |
| | Prettier | ^3.3.3 | Code formatting and consistency |
| | Vite | ^5.1.2 | Fast build tooling and development server |
| **Deployment** | Vercel | - | Serverless deployment with edge functions |
| | cPanel | - | Traditional hosting with Node.js support |
| **External Services** | Google Sheets API | - | Form data collection and lightweight CMS |
| **Voice/AI** | Web Speech API | native | Browser-based speech recognition and synthesis |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** ≥ 22 (LTS recommended)
- **npm** ≥ 9, **yarn** ≥ 1.22, or **pnpm** ≥ 9 (your choice)
- **Git** for version control

### Installation
```bash
# Clone the repository
git clone <repo-url>
cd cyber-aware-website

# Install dependencies
npm install   # or yarn / pnpm install

# Verify installation
npm run lint    # Check code quality
npm run typecheck  # Verify TypeScript
```

### Environment Configuration
Create a `.env.local` file in the project root with the following optional variables:

```bash
# Google Sheets Integration (for form submissions)
GOOGLE_SHEETS_API_KEY=your-api-key
GOOGLE_SHEETS_SPREADSHEET_ID=your-spreadsheet-id

# AI Configuration (for AI Shield features)
OPENROUTER_API_KEY=your-openrouter-api-key
OPENROUTER_MODEL=gpt-4  # or other supported models

# Performance Monitoring
PERFORMANCE_MONITORING_ENABLED=true
PERFORMANCE_BENCHMARK_DURATION=30000  # 30 seconds

# Development Settings
NEXT_PUBLIC_DEBUG_MODE=true
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

### Development Server
```bash
# Start development server with hot reloading
npm run dev   # http://localhost:3000

# Alternative: Start with performance monitoring
npm run dev:monitor

# Start with specific port
PORT=3001 npm run dev
```

### Production Build & Deployment
```bash
# Build for production
npm run build   # Generates .next folder with optimized assets

# Start production server
npm start       # Serves the production build

# Build and start in one command
npm run build && npm start
```

### Performance Testing
```bash
# Run performance benchmarking
npm run perf:benchmark

# Start performance monitoring (300 seconds)
npm run perf:monitor

# Run load testing with 50 concurrent users
npm run perf:load

# Generate performance report
npm run perf:report
```

---

## 🧪 Testing

### Unit & Integration Testing
```bash
# Run all tests with coverage
npm test                    # Watch mode with coverage
npm run test:ui             # Interactive test UI
npm run test:coverage       # Generate coverage report
npm run coverage            # Run + coverage generation

# Run specific test files
npm test -- test/api/      # Test API routes
npm test -- test/app/      # Test app components
npm test -- test/lib/      # Test utility functions
```

### End-to-End Testing
```bash
# Install browsers (one-time setup)
npx playwright install

# Run E2E tests
npx playwright test        # Headless mode
npx playwright test --headed  # With browser UI
npx playwright test --ui   # Interactive mode

# Run specific test suites
npx playwright test nav.spec.ts
npx playwright test --grep "AI Shield"
```

### Performance Testing
```bash
# Benchmark application performance
npm run perf:benchmark

# Monitor performance over time
npm run perf:monitor

# Load testing with concurrent users
npm run perf:load

# Generate performance reports
npm run perf:report
```

### Test Coverage Requirements
- **Minimum Coverage**: 80% overall, 85% for critical security components
- **Coverage Reports**: Generated in `coverage/` directory
- **CI Integration**: Tests run automatically on pull requests

See the dedicated [Testing Guide](docs/TESTING.md) for detailed testing strategies, test architecture, and CI integration.

---

## 📦 CI/CD & Deployment

### GitHub Actions Workflow
Our production deployment workflow (`.github/workflows/deploy.yml`) includes:
1. **Checkout** & **Node.js 22 setup**
2. **Dependency installation** with caching
3. **Build process** with environment variables
4. **FTP deployment** to cPanel hosting
5. **Application restart** via SSH commands

### Environment Variables for Deployment
```bash
# Required for cPanel deployment
CPANEL_HOST=your-cpanel-host.com
CPANEL_USER=your-username
CPANEL_PASSWORD=your-password
DEPLOY_PATH=/public_html/cyber-aware-website/

# SSH access for application restart
SSH_HOST=your-ssh-host.com
SSH_USER=your-ssh-user
SSH_KEY=your-ssh-private-key
SSH_PORT=22

# Application configuration
APPS_SCRIPT_URL=https://script.google.com/...
```

### Deploy to Vercel (recommended)
1. Push to GitHub.
2. Import the repo in Vercel dashboard.
3. Configure environment variables in Vercel settings.
4. Vercel auto‑detects Next.js and creates preview & production deployments.

### Deploy to Netlify (alternative)
```bash
npm run build   # creates .next output
netlify deploy --dir=.next --functions=netlify/functions
```

### Manual Deployment
```bash
# Build for production
npm run build

# Deploy to server (example with rsync)
rsync -avz --delete .next/ user@server:/path/to/website/.next/

# Restart application (if using PM2)
pm2 restart cyber-aware-website
```

## 🔌 API Documentation

### Community News API
Real-time news aggregation and management endpoints:

#### GET /api/community/news
Retrieve aggregated cybersecurity news with filtering and pagination.

**Query Parameters:**
- `category` - Filter by news category (security, tech, industry, academic)
- `source` - Filter by specific news source ID
- `limit` - Number of articles to return (default: 50)
- `offset` - Pagination offset (default: 0)
- `searchQuery` - Full-text search across title, description, content, and source

**Response:**
```json
{
  "articles": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "content": "string",
      "url": "string",
      "imageUrl": "string",
      "source": "string",
      "category": "string",
      "publishedAt": "2024-01-01T00:00:00.000Z",
      "author": "string",
      "readTime": 5
    }
  ],
  "sources": [...],
  "lastUpdated": "2024-01-01T00:00:00.000Z",
  "totalSources": 10,
  "totalArticles": 100,
  "pagination": {
    "total": 100,
    "limit": 50,
    "offset": 0,
    "hasMore": true
  },
  "filters": {
    "category": "security",
    "source": null,
    "searchQuery": null
  }
}
```

#### POST /api/community/news
Manually refresh news from a specific source.

**Request Body:**
```json
{
  "sourceId": "source-identifier"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully refreshed source-identifier",
  "articlesCount": 25,
  "articles": [...]
}
```

### Community Sources API
Manage news source configurations:

#### GET /api/community/sources
Retrieve all configured news sources.

**Response:**
```json
{
  "sources": [
    {
      "id": "string",
      "name": "string",
      "url": "string",
      "category": "security|tech|industry|academic",
      "priority": 1-10,
      "active": true,
      "lastUpdated": "2024-01-01T00:00:00.000Z"
    }
  ],
  "activeSources": [...],
  "total": 10,
  "activeCount": 8
}
```

#### POST /api/community/sources
Enable or disable a news source.

**Request Body:**
```json
{
  "sourceId": "source-identifier",
  "active": true|false
}
```

**Response:**
```json
{
  "success": true,
  "message": "Source source-name enabled/disabled successfully",
  "source": { ... }
}
```

### Cache Management API
Monitor and manage application caching:

#### POST /api/community/refresh
Clear cached data for specific sources or all sources.

**Request Body:**
```json
{
  "sourceId": "source-identifier"  // Optional: clear specific source cache
}
```

**Response:**
```json
{
  "success": true,
  "message": "Cache cleared for source: source-identifier",
  "clearedCount": 1
}
```

#### GET /api/community/refresh
Get cache statistics and status.

**Response:**
```json
{
  "success": true,
  "cacheStats": {
    "size": 150,
    "maxSize": 1000,
    "keys": ["rss_source1", "rss_source2", ...]
  },
  "message": "Cache statistics retrieved successfully"
}
```

### AI Shield Registration API
Handle AI Shield program registrations:

#### POST /api/register/ai-shield
Submit AI Shield program registration.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "organization": "Example Org",
  "role": "Security Manager",
  "experience": "beginner|intermediate|advanced|expert",
  "interests": ["AI Security", "Threat Detection"],
  "consent": true,
  "newsletter": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful"
}
```

### Performance Monitoring API
Access performance metrics and benchmarks:

#### GET /api/performance/metrics
Retrieve current performance metrics.

**Response:**
```json
{
  "metrics": {
    "pageLoadTime": 1250,
    "firstContentfulPaint": 800,
    "largestContentfulPaint": 1100,
    "cumulativeLayoutShift": 0.1,
    "firstInputDelay": 15,
    "domContentLoaded": 900
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Rate Limiting & Security
All API endpoints include:
- **Rate limiting**: 100 requests per 15 minutes per IP
- **CORS**: Configured for allowed origins
- **Input validation**: Comprehensive validation using Zod schemas
- **Error handling**: Structured error responses with appropriate HTTP status codes

### Authentication
Currently, most endpoints are public for community access. Future versions will include:
- API key authentication for administrative endpoints
- JWT-based authentication for user-specific data
- OAuth integration for third-party services

---

## 🛠️ Troubleshooting

### Common Issues

#### Development Server Won't Start
```bash
# Check Node.js version
node --version  # Should be >= 22

# Clear cache and reinstall
rm -rf node_modules .next
npm cache clean --force
npm install

# Check for port conflicts
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows
```

#### Build Failures
```bash
# Check TypeScript errors
npm run typecheck

# Check linting issues
npm run lint

# Clean build cache
rm -rf .next
npm run build
```

#### Performance Issues
```bash
# Run performance benchmark
npm run perf:benchmark

# Check bundle size
npm run build -- --analyze

# Monitor memory usage
node --max-old-space-size=4096 npm run build
```

#### API Endpoints Not Working
```bash
# Check environment variables
echo $GOOGLE_SHEETS_API_KEY  # Should not be empty

# Test API locally
curl http://localhost:3000/api/community/news

# Check CORS issues in browser console
```

#### Voice/AI Features Not Working
```bash
# Check browser support
# Web Speech API requires HTTPS or localhost

# Verify microphone permissions
# Check browser settings for microphone access

# Test AI configuration
echo $OPENROUTER_API_KEY  # Should not be empty
```

#### CI/CD Deployment Issues
```bash
# Check GitHub Actions logs
# Verify environment variables in repository settings

# Test deployment locally
npm run build
npm start

# Check cPanel credentials
# Verify SSH key format and permissions
```

### Getting Help

1. **Check the Logs**: Look at browser console and server logs for error details
2. **Environment Variables**: Ensure all required environment variables are set
3. **Dependencies**: Verify all dependencies are installed correctly
4. **Browser Compatibility**: Check browser support for Web Speech API and other features
5. **Network Issues**: Verify internet connectivity for external API calls

### Reporting Issues
When reporting issues, please include:
- Operating system and Node.js version
- Browser version (for frontend issues)
- Error messages and stack traces
- Steps to reproduce the issue
- Relevant environment variables (without sensitive data)

---

## 🏗️ Architecture Overview

### Modern Next.js Architecture
```mermaid
graph TB
    subgraph "Frontend Layer"
        A[App Router] --> B[Server Components]
        A --> C[Client Components]
        B --> D[Static Pages]
        C --> E[Interactive Features]
        E --> F[AI Shield]
        E --> G[Voice Controls]
        E --> H[Performance Monitoring]
    end
    
    subgraph "API Layer"
        I[API Routes] --> J[Community News]
        I --> K[Registration Forms]
        I --> L[Performance Metrics]
        I --> M[Cache Management]
    end
    
    subgraph "Services Layer"
        N[News Aggregator] --> O[RSS Parser]
        N --> P[Cache Manager]
        Q[AI Service] --> R[OpenRouter SDK]
        S[Performance Monitor] --> T[Benchmarking]
        S --> U[Load Testing]
    end
    
    subgraph "Data Layer"
        V[Static Data] --> W[JSON/TS Files]
        X[External APIs] --> Y[Google Sheets]
        X --> Z[News Sources]
    end
    
    B --> I
    C --> I
    J --> N
    K --> Q
    L --> S
    M --> P
    
    style "Frontend Layer" fill:#e1f5fe
    style "API Layer" fill:#f3e5f5
    style "Services Layer" fill:#e8f5e8
    style "Data Layer" fill:#fff3e0
```

### Key Architectural Patterns
- **Server Components**: Optimized rendering with minimal client-side JavaScript
- **API Routes**: Modular endpoints with comprehensive error handling and validation
- **Service Layer**: Separated business logic with dependency injection
- **Caching Strategy**: Multi-level caching with TTL management and cache invalidation
- **Performance First**: Built-in monitoring, benchmarking, and optimization tools
- **Accessibility**: WCAG 2.1 AA compliance with comprehensive testing

### Data Flow
1. **Static Data**: Pre-built JSON/TS files for fast initial load
2. **Dynamic Data**: Real-time aggregation from RSS feeds and external APIs
3. **User Data**: Secure form handling with Google Sheets integration
4. **Performance Data**: Real-time monitoring and benchmarking results

### Security Considerations
- Input validation using Zod schemas
- Rate limiting on all API endpoints
- Secure environment variable handling
- CORS configuration for cross-origin requests
- Privacy-focused data collection practices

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
