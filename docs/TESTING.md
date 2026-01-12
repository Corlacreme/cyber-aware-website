# Testing Guide

## 🧪 Comprehensive Testing Strategy

CyberAware employs a multi-layered testing approach to ensure code quality, security, and performance across all features.

### Testing Pyramid
```
    E2E Tests (User Flows)
   /                     \
Integration Tests (APIs)  Performance Tests
   \                     /
    Unit Tests (Components)
```

## 📋 Test Types & Coverage

### Unit Tests (Vitest)
**Purpose**: Test individual functions, components, and utilities in isolation.

**Location**: `test/lib/`, `test/app/`, `test/api/`

**Coverage Requirements**:
- **Overall**: 80% minimum
- **Security Components**: 85% minimum
- **Critical Security Features**: 90% minimum

### Integration Tests
**Purpose**: Test API endpoints, data flows, and component interactions.

**Location**: `test/api/`

**Coverage Areas**:
- API route handlers
- Database interactions
- External service integrations
- Authentication flows

### End-to-End Tests (Playwright)
**Purpose**: Test complete user workflows and cross-browser compatibility.

**Location**: `e2e/`

**Coverage Areas**:
- User registration flows
- AI Shield interactions
- Community news browsing
- Performance monitoring workflows

### Performance Tests
**Purpose**: Benchmark and monitor application performance.

**Location**: `scripts/performance-test.ts`

**Coverage Areas**:
- Page load times
- API response times
- Memory usage
- Bundle size monitoring

## 🛠️ Testing Commands

### Unit & Integration Testing
```bash
# Run all tests with coverage
npm test                    # Watch mode with coverage
npm run test:ui             # Interactive test UI
npm run test:coverage       # Generate coverage report
npm run coverage            # Run + coverage generation

# Run specific test suites
npm test -- test/api/      # Test API routes
npm test -- test/app/      # Test app components
npm test -- test/lib/      # Test utility functions

# Run tests for specific features
npm test -- --grep "AI Shield"
npm test -- --grep "Community News"
npm test -- --grep "Performance"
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
npx playwright test --grep "Community"

# Generate reports
npx playwright show-report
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

### Security Testing
```bash
# Run security-focused tests
npm test -- --grep "security"
npm test -- --grep "validation"
npm test -- --grep "authentication"

# Check for security vulnerabilities
npm audit
npm run lint:security
```

## ⚙️ Configuration Files

### Vitest Configuration
**File**: `vitest.config.ts`
```typescript
export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['test/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'test/',
        'e2e/',
        '**/*.d.ts',
        '**/*.config.*'
      ]
    }
  }
})
```

### Playwright Configuration
**File**: `playwright.config.ts`
```typescript
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  timeout: 30 * 1000,
  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] }
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] }
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] }
    }
  ],
  reporter: 'html'
})
```

## 🧩 Test Utilities & Helpers

### Test Setup
**File**: `src/test/setup.ts`
```typescript
import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock external dependencies
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    reload: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn()
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams()
}))

// Mock Web Speech API
Object.defineProperty(window, 'SpeechRecognition', {
  value: class SpeechRecognition {
    onstart = null
    onresult = null
    onend = null
    start = vi.fn()
    stop = vi.fn()
  }
})

Object.defineProperty(window, 'SpeechSynthesisUtterance', {
  value: class SpeechSynthesisUtterance {
    constructor(text) {
      this.text = text
    }
  }
})
```

### Test Utilities
**File**: `src/test/test-utils.tsx`
```typescript
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from '@/src/components/theme-provider'

const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false }
  }
})

export const renderWithProviders = (ui: React.ReactElement, options = {}) => {
  const queryClient = createTestQueryClient()
  
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  )

  return {
    ...render(ui, { wrapper: Wrapper, ...options }),
    queryClient
  }
}

export { describe, it, expect, vi, beforeEach }
```

## 🎯 Test Examples

### Unit Test Example
**File**: `test/lib/services/news-aggregator.test.ts`
```typescript
import { describe, it, expect, vi } from 'vitest'
import { NewsAggregatorService } from '@/src/lib/services/news-aggregator'

describe('NewsAggregatorService', () => {
  let service: NewsAggregatorService

  beforeEach(() => {
    service = new NewsAggregatorService()
  })

  it('should aggregate news from multiple sources', async () => {
    const mockSources = [
      {
        id: 'test-source-1',
        name: 'Test Source',
        url: 'https://example.com/rss',
        category: 'security' as const,
        priority: 5,
        active: true
      }
    ]

    vi.spyOn(service as any, 'fetchSourceNews').mockResolvedValue([
      {
        id: 'test-article-1',
        title: 'Test Article',
        description: 'Test Description',
        content: 'Test Content',
        url: 'https://example.com/article',
        imageUrl: 'https://example.com/image.jpg',
        source: 'Test Source',
        category: 'security',
        publishedAt: new Date(),
        author: 'Test Author',
        readTime: 5
      }
    ])

    const result = await service.aggregateNews(mockSources)

    expect(result.articles).toHaveLength(1)
    expect(result.articles[0].title).toBe('Test Article')
    expect(result.totalSources).toBe(1)
  })
})
```

### E2E Test Example
**File**: `e2e/ai-shield.spec.ts`
```typescript
import { test, expect } from '@playwright/test'

test.describe('AI Shield Feature', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ai-shield')
  })

  test('should display AI Shield dashboard', async ({ page }) => {
    await expect(page.locator('[data-testid="ai-shield-dashboard"]')).toBeVisible()
    await expect(page.locator('h1')).toContainText('AI Shield')
  })

  test('should handle voice commands', async ({ page }) => {
    // Mock Web Speech API
    await page.addInitScript(() => {
      window.SpeechRecognition = class {
        onstart = null
        onresult = null
        onend = null
        start = () => {
          setTimeout(() => {
            this.onresult({
              results: [
                [{}]
              ]
            })
          }, 100)
        }
        stop = () => {}
      }
    })

    await page.click('[data-testid="voice-button"]')
    await expect(page.locator('[data-testid="voice-status"]')).toContainText('Listening')
  })
})
```

### Performance Test Example
**File**: `scripts/performance-test.ts`
```typescript
import { performance } from 'perf_hooks'

export async function benchmarkPageLoad(url: string): Promise<number> {
  const start = performance.now()
  
  // Simulate page load
  await fetch(url)
  
  const end = performance.now()
  return end - start
}

export async function runPerformanceTests() {
  const urls = [
    '/',
    '/ai-shield',
    '/community',
    '/ai-shield/dashboard'
  ]

  const results = await Promise.all(
    urls.map(async (url) => {
      const loadTime = await benchmarkPageLoad(`http://localhost:3000${url}`)
      return { url, loadTime }
    })
  )

  console.log('Performance Test Results:')
  results.forEach(result => {
    console.log(`${result.url}: ${result.loadTime.toFixed(2)}ms`)
  })
}
```

## 🔒 Security Testing

### Input Validation Tests
```typescript
describe('Input Validation', () => {
  it('should reject malicious input', async () => {
    const maliciousInput = '<script>alert("xss")</script>'
    
    const result = await submitForm({ name: maliciousInput })
    
    expect(result.success).toBe(false)
    expect(result.errors).toContain('Invalid input')
  })

  it('should sanitize HTML content', () => {
    const htmlInput = '<p>Safe content</p><script>alert("xss")</script>'
    const sanitized = sanitizeHtml(htmlInput)
    
    expect(sanitized).toBe('<p>Safe content</p>')
    expect(sanitized).not.toContain('<script>')
  })
})
```

### Authentication Tests
```typescript
describe('Authentication', () => {
  it('should require authentication for protected routes', async () => {
    const response = await fetch('/api/protected')
    
    expect(response.status).toBe(401)
    expect(response.json()).toEqual({ error: 'Unauthorized' })
  })

  it('should validate JWT tokens', async () => {
    const token = generateValidToken()
    const response = await fetch('/api/protected', {
      headers: { Authorization: `Bearer ${token}` }
    })
    
    expect(response.status).toBe(200)
  })
})
```

## 📊 Coverage Reporting

### Coverage Configuration
```typescript
// vitest.config.ts
export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      reportsDirectory: './coverage',
      include: [
        'src/**/*.ts',
        'src/**/*.tsx'
      ],
      exclude: [
        'src/**/*.d.ts',
        'src/test/**',
        'src/**/*.test.*',
        'src/**/*.spec.*'
      ],
      thresholds: {
        global: {
          branches: 80,
          functions: 80,
          lines: 80,
          statements: 80
        },
        'src/lib/services/': {
          branches: 85,
          functions: 85,
          lines: 85,
          statements: 85
        }
      }
    }
  }
})
```

### Coverage Analysis
```bash
# Generate coverage report
npm run test:coverage

# View HTML report
open coverage/index.html

# Check coverage thresholds
npm run test:coverage -- --coverageThreshold
```

## 🚀 CI/CD Integration

### GitHub Actions Workflow
```yaml
name: Test Suite
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'
      
      - run: npm install
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test
      - run: npm run test:coverage
      - run: npm run build
      
      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v3
        with:
          file: ./coverage/lcov.info
```

## 🎯 Best Practices

### Test Organization
- **Unit Tests**: `test/lib/` for utilities, `test/app/` for components
- **Integration Tests**: `test/api/` for API endpoints
- **E2E Tests**: `e2e/` for user workflows
- **Performance Tests**: `scripts/` for benchmarking

### Test Naming
- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)
- Group related tests with `describe` blocks

### Mocking Strategy
- Mock external APIs and services
- Use real implementations for pure functions
- Mock browser APIs (Web Speech, Geolocation)
- Use test doubles for complex dependencies

### Performance Testing
- Benchmark critical user journeys
- Monitor bundle size changes
- Test with realistic data volumes
- Include accessibility performance tests

### Security Testing
- Test input validation thoroughly
- Verify authentication flows
- Test authorization rules
- Include OWASP security checks

## 📈 Continuous Improvement

### Test Metrics
- **Coverage**: Track over time with Codecov
- **Performance**: Monitor with Lighthouse CI
- **Security**: Regular OWASP scans
- **Reliability**: Flaky test detection

### Test Maintenance
- Review and update tests regularly
- Remove obsolete tests
- Update mocks for API changes
- Optimize slow tests

### Team Guidelines
- All new features require tests
- Security features require additional testing
- Performance-critical code requires benchmarking
- Accessibility features require screen reader testing

Run before PR: `npm run lint && npm run typecheck && npm test && npm run test:coverage && npm run build && npm run perf:benchmark`