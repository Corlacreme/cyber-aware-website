# Performance Monitoring Documentation

## Overview

CyberAware includes comprehensive performance monitoring capabilities to ensure optimal user experience, identify bottlenecks, and maintain high performance standards across all features.

## Performance Monitoring Features

### 1. Real-time Performance Metrics
- **Page Load Times**: Monitor initial page load and subsequent navigation
- **Core Web Vitals**: Track LCP, FID, CLS, and other critical metrics
- **API Response Times**: Monitor backend endpoint performance
- **Bundle Size**: Track JavaScript and CSS bundle sizes
- **Memory Usage**: Monitor client-side memory consumption

### 2. Benchmarking Tools
- **Automated Benchmarks**: Regular performance testing
- **Load Testing**: Simulate concurrent user scenarios
- **Performance Regression Detection**: Identify performance degradations
- **Cross-browser Performance**: Test across different browsers

### 3. Monitoring Dashboard
- **Real-time Metrics**: Live performance data visualization
- **Historical Trends**: Performance over time analysis
- **Alert System**: Notifications for performance issues
- **Performance Reports**: Automated performance reports

## Performance Scripts

### Benchmarking Script
**File**: `scripts/performance-test.ts`

```typescript
import { performance } from 'perf_hooks'
import { chromium, type Browser, type Page } from 'playwright'

export interface PerformanceMetrics {
  pageLoadTime: number
  firstContentfulPaint: number
  largestContentfulPaint: number
  cumulativeLayoutShift: number
  firstInputDelay: number
  domContentLoaded: number
  timeToInteractive: number
  totalBlockingTime: number
}

export class PerformanceMonitor {
  private browser: Browser | null = null
  private baseUrl: string

  constructor(baseUrl: string = 'http://localhost:3000') {
    this.baseUrl = baseUrl
  }

  async initialize(): Promise<void> {
    this.browser = await chromium.launch()
  }

  async measurePageLoad(url: string): Promise<PerformanceMetrics> {
    if (!this.browser) {
      throw new Error('Browser not initialized')
    }

    const page = await this.browser.newPage()
    
    // Enable performance monitoring
    await page.addInitScript(() => {
      window.performanceMetrics = {}
      
      // Measure Core Web Vitals
      new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          if (entry.entryType === 'largest-contentful-paint') {
            window.performanceMetrics.lcp = entry.startTime
          }
          if (entry.entryType === 'first-input') {
            window.performanceMetrics.fid = entry.processingStart - entry.startTime
          }
          if (entry.entryType === 'layout-shift') {
            if (!window.performanceMetrics.cls) window.performanceMetrics.cls = 0
            window.performanceMetrics.cls += entry.value
          }
        }
      }).observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] })
    })

    const startTime = performance.now()
    
    await page.goto(url, { waitUntil: 'networkidle' })
    
    const endTime = performance.now()
    const navigationTiming = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming

    // Extract metrics from page
    const metrics = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
      
      return {
        pageLoadTime: performance.now(),
        firstContentfulPaint: performance.getEntriesByType('paint')
          .find(entry => entry.name === 'first-contentful-paint')?.startTime || 0,
        largestContentfulPaint: (window as any).performanceMetrics?.lcp || 0,
        cumulativeLayoutShift: (window as any).performanceMetrics?.cls || 0,
        firstInputDelay: (window as any).performanceMetrics?.fid || 0,
        domContentLoaded: nav.domContentLoadedEventEnd - nav.domContentLoadedEventStart,
        timeToInteractive: nav.loadEventEnd - nav.loadEventStart,
        totalBlockingTime: 0 // Would need additional measurement
      }
    })

    await page.close()
    
    return {
      ...metrics,
      pageLoadTime: endTime - startTime
    }
  }

  async runBenchmark(urls: string[], iterations: number = 10): Promise<PerformanceReport> {
    const results: PerformanceMetrics[] = []
    
    for (const url of urls) {
      console.log(`Benchmarking: ${url}`)
      
      for (let i = 0; i < iterations; i++) {
        try {
          const metrics = await this.measurePageLoad(url)
          results.push(metrics)
          console.log(`  Iteration ${i + 1}: ${metrics.pageLoadTime.toFixed(2)}ms`)
        } catch (error) {
          console.error(`  Error in iteration ${i + 1}:`, error)
        }
      }
    }

    return this.generateReport(results)
  }

  private generateReport(metrics: PerformanceMetrics[]): PerformanceReport {
    const calculateStats = (values: number[]) => {
      const sorted = values.sort((a, b) => a - b)
      const avg = values.reduce((sum, val) => sum + val, 0) / values.length
      const min = Math.min(...values)
      const max = Math.max(...values)
      const median = sorted[Math.floor(sorted.length / 2)]
      const p95 = sorted[Math.floor(sorted.length * 0.95)]
      const p99 = sorted[Math.floor(sorted.length * 0.99)]

      return { avg, min, max, median, p95, p99 }
    }

    return {
      summary: {
        totalMeasurements: metrics.length,
        averageLoadTime: calculateStats(metrics.map(m => m.pageLoadTime)),
        averageFCP: calculateStats(metrics.map(m => m.firstContentfulPaint)),
        averageLCP: calculateStats(metrics.map(m => m.largestContentfulPaint)),
        averageCLS: calculateStats(metrics.map(m => m.cumulativeLayoutShift)),
        averageFID: calculateStats(metrics.map(m => m.firstInputDelay))
      },
      recommendations: this.generateRecommendations(metrics),
      timestamp: new Date().toISOString()
    }
  }

  private generateRecommendations(metrics: PerformanceMetrics[]): string[] {
    const recommendations: string[] = []
    
    const avgLCP = metrics.reduce((sum, m) => sum + m.largestContentfulPaint, 0) / metrics.length
    const avgFID = metrics.reduce((sum, m) => sum + m.firstInputDelay, 0) / metrics.length
    const avgCLS = metrics.reduce((sum, m) => sum + m.cumulativeLayoutShift, 0) / metrics.length

    if (avgLCP > 2500) {
      recommendations.push('LCP is above 2.5s. Consider optimizing images, reducing server response times, and minimizing render-blocking resources.')
    }

    if (avgFID > 100) {
      recommendations.push('FID is above 100ms. Consider reducing JavaScript execution time and optimizing third-party scripts.')
    }

    if (avgCLS > 0.1) {
      recommendations.push('CLS is above 0.1. Consider reserving space for dynamic content and avoiding inserting content above existing content.')
    }

    return recommendations
  }

  async cleanup(): Promise<void> {
    if (this.browser) {
      await this.browser.close()
      this.browser = null
    }
  }
}

export interface PerformanceReport {
  summary: {
    totalMeasurements: number
    averageLoadTime: {
      avg: number
      min: number
      max: number
      median: number
      p95: number
      p99: number
    }
    averageFCP: {
      avg: number
      min: number
      max: number
      median: number
      p95: number
      p99: number
    }
    averageLCP: {
      avg: number
      min: number
      max: number
      median: number
      p95: number
      p99: number
    }
    averageCLS: {
      avg: number
      min: number
      max: number
      median: number
      p95: number
      p99: number
    }
    averageFID: {
      avg: number
      min: number
      max: number
      median: number
      p95: number
      p99: number
    }
  }
  recommendations: string[]
  timestamp: string
}
```

### Load Testing Script
**File**: `scripts/load-test.ts`

```typescript
import { performance } from 'perf_hooks'
import { createClient } from 'redis'

export class LoadTester {
  private redisClient: any
  private concurrentUsers: number
  private duration: number

  constructor(concurrentUsers: number = 50, duration: number = 30000) {
    this.concurrentUsers = concurrentUsers
    this.duration = duration
    this.redisClient = createClient()
  }

  async runLoadTest(urls: string[]): Promise<LoadTestResults> {
    const startTime = Date.now()
    const endTime = startTime + this.duration
    const results: LoadTestResult[] = []

    console.log(`Starting load test with ${this.concurrentUsers} users for ${this.duration}ms`)

    // Create concurrent user sessions
    const userPromises = Array.from({ length: this.concurrentUsers }, async (_, userId) => {
      while (Date.now() < endTime) {
        for (const url of urls) {
          const result = await this.testEndpoint(url, userId)
          results.push(result)
          
          // Random delay between requests (100ms to 1000ms)
          await this.delay(Math.random() * 900 + 100)
        }
      }
    })

    await Promise.all(userPromises)

    return this.analyzeResults(results)
  }

  private async testEndpoint(url: string, userId: number): Promise<LoadTestResult> {
    const startTime = performance.now()
    
    try {
      const response = await fetch(url)
      const endTime = performance.now()
      
      return {
        url,
        userId,
        responseTime: endTime - startTime,
        statusCode: response.status,
        success: response.ok,
        timestamp: Date.now()
      }
    } catch (error) {
      const endTime = performance.now()
      
      return {
        url,
        userId,
        responseTime: endTime - startTime,
        statusCode: 0,
        success: false,
        timestamp: Date.now(),
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  private analyzeResults(results: LoadTestResult[]): LoadTestResults {
    const totalRequests = results.length
    const successfulRequests = results.filter(r => r.success).length
    const failureRate = ((totalRequests - successfulRequests) / totalRequests) * 100
    
    const responseTimes = results.map(r => r.responseTime).sort((a, b) => a - b)
    const avgResponseTime = responseTimes.reduce((sum, time) => sum + time, 0) / responseTimes.length
    const minResponseTime = Math.min(...responseTimes)
    const maxResponseTime = Math.max(...responseTimes)
    const medianResponseTime = responseTimes[Math.floor(responseTimes.length / 2)]
    const p95ResponseTime = responseTimes[Math.floor(responseTimes.length * 0.95)]
    const p99ResponseTime = responseTimes[Math.floor(responseTimes.length * 0.99)]

    return {
      summary: {
        totalRequests,
        successfulRequests,
        failedRequests: totalRequests - successfulRequests,
        failureRate,
        avgResponseTime,
        minResponseTime,
        maxResponseTime,
        medianResponseTime,
        p95ResponseTime,
        p99ResponseTime
      },
      recommendations: this.generateLoadTestRecommendations(results),
      timestamp: new Date().toISOString()
    }
  }

  private generateLoadTestRecommendations(results: LoadTestResult[]): string[] {
    const recommendations: string[] = []
    const failureRate = ((results.length - results.filter(r => r.success).length) / results.length) * 100
    const avgResponseTime = results.reduce((sum, r) => sum + r.responseTime, 0) / results.length

    if (failureRate > 5) {
      recommendations.push(`High failure rate (${failureRate.toFixed(2)}%). Consider scaling server resources or optimizing database queries.`)
    }

    if (avgResponseTime > 2000) {
      recommendations.push(`High average response time (${avgResponseTime.toFixed(2)}ms). Consider implementing caching or optimizing API endpoints.`)
    }

    return recommendations
  }
}

export interface LoadTestResult {
  url: string
  userId: number
  responseTime: number
  statusCode: number
  success: boolean
  timestamp: number
  error?: string
}

export interface LoadTestResults {
  summary: {
    totalRequests: number
    successfulRequests: number
    failedRequests: number
    failureRate: number
    avgResponseTime: number
    minResponseTime: number
    maxResponseTime: number
    medianResponseTime: number
    p95ResponseTime: number
    p99ResponseTime: number
  }
  recommendations: string[]
  timestamp: string
}
```

## Performance Monitoring Commands

### Benchmarking
```bash
# Run performance benchmarks
npm run perf:benchmark

# Run with custom iterations
npm run perf:benchmark -- --iterations 20

# Run with custom duration
npm run perf:benchmark -- --duration 60000
```

### Load Testing
```bash
# Run load test with 50 concurrent users for 5 minutes
npm run perf:load

# Run with custom user count
npm run perf:load -- --users 100

# Run with custom duration
npm run perf:load -- --duration 120000
```

### Performance Monitoring
```bash
# Start performance monitoring for 5 minutes
npm run perf:monitor

# Start with custom duration
npm run perf:monitor -- --duration 300000
```

### Performance Reports
```bash
# Generate performance report
npm run perf:report

# Generate HTML report
npm run perf:report -- --format html

# Save report to file
npm run perf:report -- --save
```

## Performance Monitoring Dashboard

### Dashboard Components
**File**: `app/ai-shield/dashboard/page.tsx`

```typescript
'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface PerformanceData {
  timestamp: string
  pageLoadTime: number
  fcp: number
  lcp: number
  cls: number
  fid: number
}

export default function PerformanceDashboard() {
  const [metrics, setMetrics] = useState<PerformanceData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch('/api/performance/metrics')
        const data = await response.json()
        setMetrics(data.metrics)
      } catch (error) {
        console.error('Failed to fetch performance metrics:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchMetrics()
    
    // Refresh every 30 seconds
    const interval = setInterval(fetchMetrics, 30000)
    return () => clearInterval(interval)
  }, [])

  if (isLoading) {
    return <div>Loading performance data...</div>
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Average Load Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.length > 0 ? Math.round(metrics[metrics.length - 1].pageLoadTime) : 0}ms
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>First Contentful Paint</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.length > 0 ? Math.round(metrics[metrics.length - 1].fcp) : 0}ms
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Largest Contentful Paint</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.length > 0 ? Math.round(metrics[metrics.length - 1].lcp) : 0}ms
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Cumulative Layout Shift</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.length > 0 ? metrics[metrics.length - 1].cls.toFixed(3) : 0}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>First Input Delay</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.length > 0 ? Math.round(metrics[metrics.length - 1].fid) : 0}ms
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={metrics}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="timestamp" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="pageLoadTime" stroke="#8884d8" strokeWidth={2} />
              <Line type="monotone" dataKey="lcp" stroke="#82ca9d" strokeWidth={2} />
              <Line type="monotone" dataKey="fcp" stroke="#ffc658" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
```

## Performance Optimization Guidelines

### 1. Image Optimization
```tsx
// Use Next.js Image component with proper sizing
import Image from 'next/image'

export function OptimizedImage({ src, alt, width, height, priority = false }: {
  src: string
  alt: string
  width: number
  height: number
  priority?: boolean
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      loading={priority ? 'eager' : 'lazy'}
      className="rounded-lg"
    />
  )
}
```

### 2. Code Splitting
```tsx
// Lazy load heavy components
import dynamic from 'next/dynamic'

const HeavyChart = dynamic(() => import('@/src/components/charts/heavy-chart'), {
  loading: () => <div className="h-64 bg-gray-200 animate-pulse rounded-lg" />,
  ssr: false
})

// Lazy load routes
const Dashboard = dynamic(() => import('@/src/pages/dashboard'), {
  loading: () => <div>Loading dashboard...</div>
})
```

### 3. Bundle Size Optimization
```typescript
// Use tree-shaking friendly imports
import { format } from 'date-fns' // ✅ Good
// import dateFns from 'date-fns' // ❌ Avoid

// Use dynamic imports for heavy libraries
const loadLodash = () => import('lodash')
```

### 4. Caching Strategy
```typescript
// Implement service worker caching
// public/sw.js
const CACHE_NAME = 'cyberaware-v1'
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css'
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  )
})

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response
        }
        return fetch(event.request)
      }
    )
  )
})
```

### 5. Database Optimization
```typescript
// Use efficient queries
export async function getNewsWithPagination(limit: number, offset: number) {
  return await db.news.findMany({
    take: limit,
    skip: offset,
    orderBy: { publishedAt: 'desc' },
    include: {
      source: true
    }
  })
}

// Implement caching for expensive queries
const cache = new Map()

export async function getCachedNews(category?: string) {
  const cacheKey = category || 'all'
  
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey)
  }
  
  const news = await getNewsByCategory(category)
  cache.set(cacheKey, news)
  
  // Cache for 10 minutes
  setTimeout(() => cache.delete(cacheKey), 10 * 60 * 1000)
  
  return news
}
```

## Performance Monitoring Best Practices

### 1. Set Performance Budgets
```json
{
  "budgets": {
    "bundle": {
      "maxSize": "500kb"
    },
    "images": {
      "maxSize": "1mb"
    },
    "fonts": {
      "maxSize": "100kb"
    }
  }
}
```

### 2. Monitor Core Web Vitals
```typescript
// Track Core Web Vitals in real-time
export function trackWebVitals() {
  // LCP
  new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      if (entry.entryType === 'largest-contentful-paint') {
        console.log('LCP:', entry.startTime)
      }
    }
  }).observe({ entryTypes: ['largest-contentful-paint'] })

  // FID
  new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      if (entry.entryType === 'first-input') {
        console.log('FID:', entry.processingStart - entry.startTime)
      }
    }
  }).observe({ entryTypes: ['first-input'] })

  // CLS
  let clsValue = 0
  new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      if (entry.entryType === 'layout-shift' && !entry.hadRecentInput) {
        clsValue += entry.value
      }
    }
    console.log('CLS:', clsValue)
  }).observe({ entryTypes: ['layout-shift'] })
}
```

### 3. Performance Alerts
```typescript
// Set up performance alerts
export function setupPerformanceAlerts() {
  const thresholds = {
    lcp: 2500,
    fid: 100,
    cls: 0.1
  }

  // Monitor LCP
  new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      if (entry.startTime > thresholds.lcp) {
        console.warn(`LCP threshold exceeded: ${entry.startTime}ms`)
        // Send alert to monitoring service
      }
    }
  }).observe({ entryTypes: ['largest-contentful-paint'] })
}
```

## Performance Testing in CI/CD

### GitHub Actions Performance Testing
```yaml
name: Performance Testing
on: [push, pull_request]

jobs:
  performance:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'
      
      - run: npm install
      - run: npm run build
      
      - name: Run Performance Tests
        run: |
          npm run perf:benchmark
          npm run perf:load -- --users 10 --duration 30000
      
      - name: Upload Performance Results
        uses: actions/upload-artifact@v3
        with:
          name: performance-results
          path: performance-results/
```

### Lighthouse CI Integration
```javascript
// lighthouserc.js
module.exports = {
  ci: {
    collect: {
      url: ['http://localhost:3000', 'http://localhost:3000/ai-shield'],
      startServerCommand: 'npm run dev',
      startServerReadyPattern: 'ready',
      startServerReadyTimeout: 20000
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['error', { minScore: 0.9 }],
        'categories:seo': ['error', { minScore: 0.9 }]
      }
    },
    upload: {
      target: 'temporary-public-storage'
    }
  }
}
```

## Performance Monitoring Tools

### 1. Lighthouse
```bash
# Run Lighthouse audit
npm install -g lighthouse
lighthouse http://localhost:3000 --output html --output-path ./lighthouse-report.html
```

### 2. WebPageTest
```bash
# Test with WebPageTest API
curl -X POST "https://www.webpagetest.org/runtest.php" \
  -F "url=http://localhost:3000" \
  -F "f=json" \
  -F "k=YOUR_API_KEY"
```

### 3. Chrome DevTools Performance
```javascript
// Record performance in browser
performance.mark('start-render')
// ... render components
performance.mark('end-render')
performance.measure('render-time', 'start-render', 'end-render')
```

This comprehensive performance monitoring system ensures CyberAware maintains optimal performance standards and provides actionable insights for continuous improvement.