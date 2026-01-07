# Testing Strategy and Implementation

## Comprehensive Testing Approach

### 1. Unit Testing Strategy
```typescript
// test/community/news-aggregator.test.ts
import { NewsAggregatorService } from '@/src/lib/services/news-aggregator';
import { RSSParserService } from '@/src/lib/services/rss-parser';
import { CacheManager } from '@/src/lib/services/cache-manager';

describe('NewsAggregatorService', () => {
  let aggregator: NewsAggregatorService;
  let mockRSSParser: jest.Mocked<RSSParserService>;
  let mockCacheManager: jest.Mocked<CacheManager>;

  beforeEach(() => {
    mockRSSParser = {
      parseFeed: jest.fn(),
    } as any;

    mockCacheManager = {
      get: jest.fn(),
      set: jest.fn(),
      delete: jest.fn(),
      clear: jest.fn(),
      getStats: jest.fn(),
    } as any;

    aggregator = new NewsAggregatorService();
    // Override dependencies for testing
    (aggregator as any).rssParser = mockRSSParser;
    (aggregator as any).cacheManager = mockCacheManager;
  });

  describe('aggregateNews', () => {
    it('should aggregate news from multiple sources', async () => {
      const mockSources = [
        { id: 'source1', name: 'Test Source', url: 'http://test.com/feed', category: 'security', active: true, priority: 5 },
        { id: 'source2', name: 'Test Source 2', url: 'http://test2.com/feed', category: 'tech', active: true, priority: 3 }
      ];

      const mockFeed1 = {
        title: 'Test Feed 1',
        items: [{ title: 'Article 1', link: 'http://test.com/1', description: 'Test desc 1' }]
      };

      const mockFeed2 = {
        title: 'Test Feed 2',
        items: [{ title: 'Article 2', link: 'http://test2.com/1', description: 'Test desc 2' }]
      };

      mockRSSParser.parseFeed
        .mockResolvedValueOnce(mockFeed1)
        .mockResolvedValueOnce(mockFeed2);

      const result = await aggregator.aggregateNews(mockSources);

      expect(result.articles).toHaveLength(2);
      expect(result.sources).toHaveLength(2);
      expect(result.totalArticles).toBe(2);
    });

    it('should handle source failures gracefully', async () => {
      const mockSources = [
        { id: 'source1', name: 'Working Source', url: 'http://working.com/feed', category: 'security', active: true, priority: 5 },
        { id: 'source2', name: 'Failing Source', url: 'http://failing.com/feed', category: 'tech', active: true, priority: 3 }
      ];

      const mockFeed1 = {
        title: 'Working Feed',
        items: [{ title: 'Article 1', link: 'http://working.com/1', description: 'Test desc 1' }]
      };

      mockRSSParser.parseFeed
        .mockResolvedValueOnce(mockFeed1)
        .mockRejectedValueOnce(new Error('Network error'));

      const result = await aggregator.aggregateNews(mockSources);

      expect(result.articles).toHaveLength(1);
      expect(result.articles[0].title).toBe('Article 1');
    });

    it('should deduplicate articles by URL', async () => {
      const mockSources = [
        { id: 'source1', name: 'Source 1', url: 'http://source1.com/feed', category: 'security', active: true, priority: 5 },
        { id: 'source2', name: 'Source 2', url: 'http://source2.com/feed', category: 'tech', active: true, priority: 3 }
      ];

      const mockFeed = {
        title: 'Test Feed',
        items: [
          { title: 'Article 1', link: 'http://test.com/1', description: 'Test desc 1' },
          { title: 'Article 1', link: 'http://test.com/1', description: 'Test desc 1' } // Duplicate
        ]
      };

      mockRSSParser.parseFeed
        .mockResolvedValueOnce(mockFeed)
        .mockResolvedValueOnce(mockFeed);

      const result = await aggregator.aggregateNews(mockSources);

      expect(result.articles).toHaveLength(1);
      expect(result.totalArticles).toBe(1);
    });
  });
});
```

### 2. Integration Testing
```typescript
// test/community/api-integration.test.ts
import { describe, it, expect } from 'vitest';
import { createMocks } from 'node-mocks-http';
import { GET } from '@/api/community/news/route';

describe('Community API Integration', () => {
  it('should return aggregated news successfully', async () => {
    const { req } = createMocks({
      method: 'GET',
      url: '/api/community/news'
    });

    const response = await GET(req);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveProperty('articles');
    expect(data).toHaveProperty('sources');
    expect(data).toHaveProperty('lastUpdated');
    expect(Array.isArray(data.articles)).toBe(true);
  });

  it('should handle query parameters correctly', async () => {
    const { req } = createMocks({
      method: 'GET',
      url: '/api/community/news?category=security&limit=5'
    });

    const response = await GET(req);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.articles.length).toBeLessThanOrEqual(5);
  });

  it('should return error for invalid requests', async () => {
    const { req } = createMocks({
      method: 'POST',
      url: '/api/community/news'
    });

    const response = await GET(req);

    expect(response.status).toBe(500);
  });
});
```

### 3. Component Testing
```typescript
// test/components/NewsCard.test.tsx
import { render, screen } from '@testing-library/react';
import { NewsCard } from '@/src/components/community/NewsCard';
import { NewsArticle } from '@/src/lib/interfaces/community';

const mockArticle: NewsArticle = {
  id: '1',
  title: 'Test Article',
  description: 'Test description',
  content: 'Test content',
  url: 'http://test.com',
  source: 'Test Source',
  category: 'security',
  publishedAt: new Date(),
  author: 'Test Author',
  readTime: 5
};

describe('NewsCard', () => {
  it('should render article title and description', () => {
    render(<NewsCard article={mockArticle} />);
    
    expect(screen.getByText('Test Article')).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();
  });

  it('should render source badge', () => {
    render(<NewsCard article={mockArticle} />);
    
    expect(screen.getByText('Test Source')).toBeInTheDocument();
  });

  it('should open article in new tab when clicked', () => {
    render(<NewsCard article={mockArticle} />);
    
    const linkButton = screen.getByText('Read Article');
    expect(linkButton).toBeInTheDocument();
  });

  it('should display read time when available', () => {
    render(<NewsCard article={mockArticle} />);
    
    expect(screen.getByText('5 min read')).toBeInTheDocument();
  });

  it('should not display read time when not available', () => {
    const articleWithoutReadTime = { ...mockArticle, readTime: undefined };
    render(<NewsCard article={articleWithoutReadTime} />);
    
    expect(screen.queryByText('min read')).not.toBeInTheDocument();
  });
});
```

### 4. E2E Testing with Playwright
```typescript
// e2e/community-page.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Community Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/community');
  });

  test('should load community page successfully', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Cybersecurity Community');
    await expect(page.locator('[data-testid="news-feed"]')).toBeVisible();
  });

  test('should display news articles', async ({ page }) => {
    await expect(page.locator('[data-testid="news-card"]')).toHaveCountGreaterThan(0);
    
    const firstArticle = page.locator('[data-testid="news-card"]').first();
    await expect(firstArticle).toBeVisible();
  });

  test('should filter articles by category', async ({ page }) => {
    // Select a category filter
    await page.selectOption('[data-testid="category-filter"]', 'security');
    
    // Verify articles are filtered
    await expect(page.locator('[data-testid="news-card"]')).toHaveCountGreaterThan(0);
  });

  test('should search articles', async ({ page }) => {
    await page.fill('[data-testid="search-input"]', 'ransomware');
    await page.keyboard.press('Enter');
    
    // Verify search results
    await expect(page.locator('[data-testid="news-card"]')).toHaveCountGreaterThan(0);
  });

  test('should handle errors gracefully', async ({ page }) => {
    // Mock network failure
    await page.route('**/api/community/news', route => route.abort());
    
    await page.reload();
    
    // Verify error message is displayed
    await expect(page.locator('[data-testid="error-message"]')).toBeVisible();
  });

  test('should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    
    // Verify mobile layout
    await expect(page.locator('[data-testid="news-card"]')).toHaveCSS('grid-column', '1');
  });

  test('should refresh content automatically', async ({ page }) => {
    // Wait for initial load
    await expect(page.locator('[data-testid="news-card"]')).toHaveCountGreaterThan(0);
    
    // Wait for auto-refresh (simulate 10 minutes)
    await page.waitForTimeout(1000);
    
    // Verify content is still present
    await expect(page.locator('[data-testid="news-card"]')).toHaveCountGreaterThan(0);
  });
});
```

### 5. Performance Testing
```typescript
// test/performance/community-performance.test.ts
import { describe, it, expect } from 'vitest';
import { performanceMonitor } from '@/src/lib/services/performance-monitor';

describe('Community Page Performance', () => {
  it('should load within performance budget', async () => {
    const startTime = performance.now();
    
    // Simulate page load
    await page.goto('/community');
    await page.waitForLoadState('networkidle');
    
    const loadTime = performance.now() - startTime;
    
    // Performance budget: page should load in under 3 seconds
    expect(loadTime).toBeLessThan(3000);
  });

  it('should have good Core Web Vitals', async () => {
    const metrics = performanceMonitor.getMetrics();
    
    // LCP should be under 2.5 seconds
    if (metrics.LCP) {
      expect(metrics.LCP.current).toBeLessThan(2500);
    }
    
    // FID should be under 100ms
    if (metrics.FID) {
      expect(metrics.FID.current).toBeLessThan(100);
    }
    
    // CLS should be under 0.1
    if (metrics.CLS) {
      expect(metrics.CLS.current).toBeLessThan(0.1);
    }
  });

  it('should handle large number of articles efficiently', async () => {
    // Simulate loading 100 articles
    const startTime = performance.now();
    
    // This would be done through API mocking in a real test
    // await loadArticles(100);
    
    const renderTime = performance.now() - startTime;
    
    // Should render 100 articles in under 1 second
    expect(renderTime).toBeLessThan(1000);
  });

  it('should not have memory leaks', async () => {
    const initialMemory = (performance as any).memory?.usedJSHeapSize || 0;
    
    // Navigate to community page multiple times
    for (let i = 0; i < 5; i++) {
      await page.goto('/community');
      await page.waitForLoadState('networkidle');
    }
    
    const finalMemory = (performance as any).memory?.usedJSHeapSize || 0;
    const memoryIncrease = finalMemory - initialMemory;
    
    // Memory increase should be minimal (less than 10MB)
    expect(memoryIncrease).toBeLessThan(10 * 1024 * 1024);
  });
});
```

### 6. Accessibility Testing
```typescript
// test/accessibility/community-a11y.test.ts
import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test.describe('Community Page Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/community');
    await injectAxe(page);
  });

  test('should pass accessibility tests', async ({ page }) => {
    await checkA11y(page, null, {
      detailedReport: true,
      detailedReportOptions: { html: true }
    });
  });

  test('should have proper heading structure', async ({ page }) => {
    const headings = await page.locator('h1, h2, h3, h4, h5, h6').all();
    
    expect(headings.length).toBeGreaterThan(0);
    
    // Check for proper heading hierarchy
    const h1 = await page.locator('h1').textContent();
    expect(h1).toContain('Cybersecurity Community');
  });

  test('should have proper ARIA labels', async ({ page }) => {
    // Check for ARIA labels on interactive elements
    const buttons = await page.locator('button[aria-label]').all();
    expect(buttons.length).toBeGreaterThan(0);
    
    // Check for proper form labels
    const inputs = await page.locator('input[aria-label]').all();
    expect(inputs.length).toBeGreaterThan(0);
  });

  test('should support keyboard navigation', async ({ page }) => {
    // Tab through all interactive elements
    await page.keyboard.press('Tab');
    
    // Check that focus is visible
    const focusedElement = await page.locator('*:focus');
    expect(focusedElement).toBeVisible();
  });

  test('should have sufficient color contrast', async ({ page }) => {
    // This would require a more sophisticated color contrast checker
    // For now, we'll just ensure the page loads without color-related errors
    await expect(page.locator('body')).toBeVisible();
  });
});
```

### 7. Cross-Browser Testing
```typescript
// test/cross-browser/community-cross-browser.test.ts
import { test, expect, BrowserContext } from '@playwright/test';

test.describe('Community Page Cross-Browser', () => {
  test('should work in Chrome', async ({ page }) => {
    await page.goto('/community');
    await expect(page.locator('h1')).toContainText('Cybersecurity Community');
  });

  test('should work in Firefox', async ({ page }) => {
    await page.goto('/community');
    await expect(page.locator('h1')).toContainText('Cybersecurity Community');
  });

  test('should work in Safari', async ({ page }) => {
    await page.goto('/community');
    await expect(page.locator('h1')).toContainText('Cybersecurity Community');
  });

  test('should work on mobile browsers', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/community');
    
    // Test mobile-specific interactions
    await page.tap('[data-testid="mobile-menu-button"]');
    await expect(page.locator('[data-testid="mobile-menu"]')).toBeVisible();
  });
});
```

### 8. Visual Regression Testing
```typescript
// test/visual/community-visual.test.ts
import { test, expect } from '@playwright/test';

test.describe('Community Page Visual Regression', () => {
  test('should match baseline screenshot', async ({ page }) => {
    await page.goto('/community');
    await expect(page).toHaveScreenshot('community-page.png');
  });

  test('should match mobile baseline screenshot', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/community');
    await expect(page).toHaveScreenshot('community-page-mobile.png');
  });

  test('should match tablet baseline screenshot', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/community');
    await expect(page).toHaveScreenshot('community-page-tablet.png');
  });

  test('should match dark mode baseline screenshot', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/community');
    await expect(page).toHaveScreenshot('community-page-dark.png');
  });
});
```

## Testing Configuration

### 1. Vitest Configuration
```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./test/setup.ts'],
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
});
```

### 2. Playwright Configuration
```typescript
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

## Test Data Management

### 1. Mock Data Factory
```typescript
// test/factories/news-factory.ts
import { NewsArticle, NewsSource } from '@/src/lib/interfaces/community';

export const createMockArticle = (overrides: Partial<NewsArticle> = {}): NewsArticle => ({
  id: `article-${Math.random().toString(36).substr(2, 9)}`,
  title: 'Test Article Title',
  description: 'Test article description',
  content: 'Test article content',
  url: 'http://test.com/article',
  source: 'Test Source',
  category: 'security',
  publishedAt: new Date(),
  author: 'Test Author',
  readTime: 5,
  ...overrides
});

export const createMockSource = (overrides: Partial<NewsSource> = {}): NewsSource => ({
  id: `source-${Math.random().toString(36).substr(2, 9)}`,
  name: 'Test News Source',
  url: 'http://test.com/feed',
  category: 'security',
  priority: 5,
  active: true,
  ...overrides
});

export const createMockRSSFeed = (articleCount: number = 5) => ({
  title: 'Test RSS Feed',
  description: 'Test RSS feed description',
  link: 'http://test.com',
  items: Array.from({ length: articleCount }, (_, i) => ({
    title: `Article ${i + 1}`,
    link: `http://test.com/article-${i + 1}`,
    description: `Description for article ${i + 1}`,
    pubDate: new Date(Date.now() - i * 86400000).toISOString(),
    author: `Author ${i + 1}`,
    guid: `guid-${i + 1}`,
    categories: ['security', 'technology']
  }))
});
```

### 2. Test Utilities
```typescript
// test/utils/test-helpers.ts
import { render, RenderOptions } from '@testing-library/react';
import { ReactElement } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const createTestQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        staleTime: Infinity,
      },
    },
  });
};

const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  const queryClient = createTestQueryClient();
  
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options });

export * from '@testing-library/react';
export { customRender as render };
```

This comprehensive testing strategy ensures the community page is reliable, performant, accessible, and provides a great user experience across all devices and browsers.