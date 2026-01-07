# Performance Optimizations and Caching

## Performance Strategy Overview

### 1. Multi-Level Caching Architecture
```typescript
// src/lib/services/performance-cache.ts
export class PerformanceCache {
  private memoryCache: Map<string, any> = new Map();
  private persistentCache: Map<string, any> = new Map();
  private cacheStats = {
    memoryHits: 0,
    memoryMisses: 0,
    persistentHits: 0,
    persistentMisses: 0,
    evictions: 0
  };

  constructor() {
    this.initializePersistentCache();
  }

  private async initializePersistentCache() {
    try {
      const cachedData = localStorage.getItem('community_cache');
      if (cachedData) {
        const parsed = JSON.parse(cachedData);
        Object.entries(parsed).forEach(([key, value]) => {
          this.persistentCache.set(key, value);
        });
      }
    } catch (error) {
      console.warn('Failed to initialize persistent cache:', error);
    }
  }

  async get<T>(key: string): Promise<T | null> {
    // Check memory cache first
    if (this.memoryCache.has(key)) {
      this.cacheStats.memoryHits++;
      return this.memoryCache.get(key);
    }

    // Check persistent cache
    const persistentData = this.persistentCache.get(key);
    if (persistentData) {
      const { data, timestamp, ttl } = persistentData;
      
      if (Date.now() - timestamp < ttl) {
        this.cacheStats.persistentHits++;
        // Promote to memory cache
        this.memoryCache.set(key, data);
        return data;
      } else {
        // Expired, remove from persistent cache
        this.persistentCache.delete(key);
      }
    }

    this.cacheStats.memoryMisses++;
    this.cacheStats.persistentMisses++;
    return null;
  }

  async set<T>(key: string, data: T, ttl: number = 3600000): Promise<void> {
    // Set in memory cache
    this.memoryCache.set(key, data);

    // Set in persistent cache
    const persistentData = {
      data,
      timestamp: Date.now(),
      ttl
    };
    this.persistentCache.set(key, persistentData);

    // Persist to localStorage
    try {
      localStorage.setItem('community_cache', JSON.stringify(Object.fromEntries(this.persistentCache)));
    } catch (error) {
      console.warn('Failed to persist cache:', error);
    }

    // Memory cache eviction policy
    this.evictMemoryCache();
  }

  private evictMemoryCache() {
    const maxSize = 100; // Maximum items in memory
    if (this.memoryCache.size > maxSize) {
      const oldestKey = this.memoryCache.keys().next().value;
      this.memoryCache.delete(oldestKey);
      this.cacheStats.evictions++;
    }
  }

  getStats() {
    return {
      ...this.cacheStats,
      memorySize: this.memoryCache.size,
      persistentSize: this.persistentCache.size,
      totalRequests: this.cacheStats.memoryHits + this.cacheStats.memoryMisses,
      hitRate: this.calculateHitRate()
    };
  }

  private calculateHitRate(): number {
    const totalRequests = this.cacheStats.memoryHits + this.cacheStats.memoryMisses;
    return totalRequests > 0 ? this.cacheStats.memoryHits / totalRequests : 0;
  }

  clear() {
    this.memoryCache.clear();
    this.persistentCache.clear();
    localStorage.removeItem('community_cache');
  }
}

export const performanceCache = new PerformanceCache();
```

### 2. Image Optimization
```typescript
// src/lib/services/image-optimizer.ts
export class ImageOptimizer {
  static optimizeImageUrl(url: string, width?: number, height?: number): string {
    if (!url) return '';
    
    // Handle different image optimization services
    const isCloudinary = url.includes('cloudinary.com');
    const isImgix = url.includes('imgix.net');
    
    if (isCloudinary) {
      return this.optimizeCloudinaryImage(url, width, height);
    } else if (isImgix) {
      return this.optimizeImgixImage(url, width, height);
    }
    
    // Generic optimization
    return this.addImageParams(url, width, height);
  }

  private static optimizeCloudinaryImage(url: string, width?: number, height?: number): string {
    const params = ['f_auto', 'q_auto'];
    
    if (width) params.push(`w_${width}`);
    if (height) params.push(`h_${height}`);
    
    return url.replace('/upload/', `/upload/${params.join(',')}/`);
  }

  private static optimizeImgixImage(url: string, width?: number, height?: number): string {
    const separator = url.includes('?') ? '&' : '?';
    const params = ['auto=format', 'fit=crop'];
    
    if (width) params.push(`w=${width}`);
    if (height) params.push(`h=${height}`);
    
    return `${url}${separator}${params.join('&')}`;
  }

  private static addImageParams(url: string, width?: number, height?: number): string {
    const urlObj = new URL(url);
    
    // Add optimization parameters
    urlObj.searchParams.set('auto', 'format');
    urlObj.searchParams.set('q', '85');
    
    if (width) urlObj.searchParams.set('w', width.toString());
    if (height) urlObj.searchParams.set('h', height.toString());
    
    return urlObj.toString();
  }

  static getOptimalImageSize(isMobile: boolean, isFeatured: boolean): { width: number; height: number } {
    if (isFeatured) {
      return isMobile 
        ? { width: 400, height: 250 }
        : { width: 800, height: 400 };
    }
    
    return isMobile
      ? { width: 300, height: 180 }
      : { width: 400, height: 240 };
  }
}
```

### 3. Lazy Loading and Virtualization
```typescript
// src/components/community/VirtualizedNewsList.tsx
import { FixedSizeList as List } from 'react-window';
import { memo } from 'react';
import { NewsCard } from './NewsCard';

interface VirtualizedNewsListProps {
  articles: NewsArticle[];
  itemHeight: number;
  height: number;
  onArticleClick?: (article: NewsArticle) => void;
}

export const VirtualizedNewsList = memo<VirtualizedNewsListProps>(function VirtualizedNewsList({
  articles,
  itemHeight,
  height,
  onArticleClick
}) {
  const Row = ({ index, style }: { index: number; style: any }) => (
    <div style={style} className="p-2">
      <NewsCard 
        article={articles[index]} 
        variant="standard"
        onClick={() => onArticleClick?.(articles[index])}
      />
    </div>
  );

  return (
    <List
      height={height}
      itemCount={articles.length}
      itemSize={itemHeight}
      width="100%"
      overscan={5} // Render 5 items beyond viewport
    >
      {Row}
    </List>
  );
});
```

### 4. Debounced Search and Filtering
```typescript
// src/lib/utils/debounced-search.ts
export function createDebouncedSearch<T>(
  searchFunction: (query: string) => Promise<T[]>,
  delay: number = 300
): (query: string) => Promise<T[]> {
  let timeoutId: NodeJS.Timeout;
  let lastQuery: string = '';
  let lastResult: T[] = [];

  return async function debouncedSearch(query: string): Promise<T[]> {
    // Return cached result for same query
    if (query === lastQuery) {
      return lastResult;
    }

    // Clear existing timeout
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    // If query is empty, return empty result immediately
    if (!query.trim()) {
      lastQuery = '';
      lastResult = [];
      return [];
    }

    // Set new timeout
    return new Promise((resolve) => {
      timeoutId = setTimeout(async () => {
        try {
          const result = await searchFunction(query);
          lastQuery = query;
          lastResult = result;
          resolve(result);
        } catch (error) {
          console.error('Search failed:', error);
          resolve([]);
        }
      }, delay);
    });
  };
}
```

### 5. Resource Preloading
```typescript
// src/lib/services/resource-preloader.ts
export class ResourcePreloader {
  private preloadedImages: Set<string> = new Set();
  private preloadedScripts: Set<string> = new Set();

  async preloadImage(url: string): Promise<void> {
    if (this.preloadedImages.has(url)) return;

    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.preloadedImages.add(url);
        resolve();
      };
      img.onerror = reject;
      img.src = url;
    });
  }

  async preloadScript(url: string): Promise<void> {
    if (this.preloadedScripts.has(url)) return;

    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.onload = () => {
        this.preloadedScripts.add(url);
        resolve();
      };
      script.onerror = reject;
      script.src = url;
      document.head.appendChild(script);
    });
  }

  async preloadCriticalResources(): Promise<void> {
    const criticalImages = [
      '/images/hero-community.png',
      '/images/network-icon.png',
      '/images/logo-banner.png'
    ];

    const criticalScripts = [
      '/scripts/performance-test.ts'
    ];

    await Promise.all([
      ...criticalImages.map(url => this.preloadImage(url)),
      ...criticalScripts.map(url => this.preloadScript(url))
    ]);
  }

  preloadNewsImages(articles: NewsArticle[]): void {
    // Preload images for visible articles and next few articles
    const articlesToPreload = articles.slice(0, 10);
    
    articlesToPreload.forEach(article => {
      if (article.imageUrl) {
        this.preloadImage(article.imageUrl).catch(console.warn);
      }
    });
  }
}

export const resourcePreloader = new ResourcePreloader();
```

### 6. Memory Management
```typescript
// src/lib/services/memory-manager.ts
export class MemoryManager {
  private cleanupInterval: NodeJS.Timeout;
  private maxMemoryUsage: number = 100 * 1024 * 1024; // 100MB

  constructor() {
    this.startMonitoring();
  }

  private startMonitoring() {
    this.cleanupInterval = setInterval(() => {
      this.checkMemoryUsage();
    }, 30000); // Check every 30 seconds
  }

  private checkMemoryUsage() {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      const used = memory.usedJSHeapSize;
      
      if (used > this.maxMemoryUsage) {
        this.performCleanup();
      }
    }
  }

  private performCleanup() {
    // Clear memory cache
    performanceCache.clear();
    
    // Clear image cache
    this.clearImageCache();
    
    // Force garbage collection if available
    if ('gc' in window) {
      try {
        (window as any).gc();
      } catch (error) {
        console.warn('Garbage collection failed:', error);
      }
    }
  }

  private clearImageCache() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      if (img.src && img.src.includes('data:')) {
        img.src = '';
      }
    });
  }

  cleanup() {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
    }
  }
}

export const memoryManager = new MemoryManager();
```

### 7. Performance Monitoring
```typescript
// src/lib/services/performance-monitor.ts
export class PerformanceMonitor {
  private metrics: Map<string, number[]> = new Map();
  private observers: PerformanceObserver[] = [];

  constructor() {
    this.initializeObservers();
  }

  private initializeObservers() {
    // Monitor Core Web Vitals
    if ('PerformanceObserver' in window) {
      // LCP Observer
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        this.recordMetric('LCP', lastEntry.startTime);
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      this.observers.push(lcpObserver);

      // FID Observer
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          this.recordMetric('FID', entry.processingStart - entry.startTime);
        });
      });
      fidObserver.observe({ entryTypes: ['first-input'] });
      this.observers.push(fidObserver);

      // CLS Observer
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            this.recordMetric('CLS', clsValue);
          }
        });
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
      this.observers.push(clsObserver);
    }
  }

  recordMetric(name: string, value: number) {
    if (!this.metrics.has(name)) {
      this.metrics.set(name, []);
    }
    
    const values = this.metrics.get(name)!;
    values.push(value);
    
    // Keep only last 10 values
    if (values.length > 10) {
      values.shift();
    }
  }

  getMetrics(): Record<string, { current: number; average: number; min: number; max: number }> {
    const result: Record<string, any> = {};
    
    this.metrics.forEach((values, name) => {
      const current = values[values.length - 1] || 0;
      const average = values.reduce((a, b) => a + b, 0) / values.length;
      const min = Math.min(...values);
      const max = Math.max(...values);
      
      result[name] = { current, average, min, max };
    });
    
    return result;
  }

  logMetrics() {
    const metrics = this.getMetrics();
    console.group('Performance Metrics');
    Object.entries(metrics).forEach(([name, data]) => {
      console.log(`${name}:`, data);
    });
    console.groupEnd();
  }

  cleanup() {
    this.observers.forEach(observer => observer.disconnect());
  }
}

export const performanceMonitor = new PerformanceMonitor();
```

### 8. Bundle Optimization
```typescript
// src/lib/utils/lazy-loading.ts
export function lazyLoadComponent<T extends React.ComponentType<any>>(
  importFn: () => Promise<{ default: T }>,
  fallback?: React.ComponentType
): React.LazyExoticComponent<T> {
  return React.lazy(async () => {
    try {
      const module = await importFn();
      return { default: module.default };
    } catch (error) {
      console.error('Failed to load component:', error);
      if (fallback) {
        return { default: fallback };
      }
      throw error;
    }
  });
}

// Usage example:
// const LazyNewsFeed = lazyLoadComponent(
//   () => import('./NewsFeed'),
//   () => <div>Loading...</div>
// );
```

### 9. Request Optimization
```typescript
// src/lib/services/request-optimizer.ts
export class RequestOptimizer {
  private requestQueue: Map<string, Promise<any>> = new Map();
  private activeRequests: Set<string> = new Set();

  async optimizedRequest<T>(
    key: string,
    requestFn: () => Promise<T>,
    ttl: number = 5000
  ): Promise<T> {
    // Check if request is already in progress
    if (this.activeRequests.has(key)) {
      return this.requestQueue.get(key);
    }

    // Create new request
    const requestPromise = this.executeRequest(key, requestFn, ttl);
    this.requestQueue.set(key, requestPromise);
    this.activeRequests.add(key);

    try {
      const result = await requestPromise;
      return result;
    } finally {
      this.activeRequests.delete(key);
      // Clean up after TTL
      setTimeout(() => {
        this.requestQueue.delete(key);
      }, ttl);
    }
  }

  private async executeRequest<T>(key: string, requestFn: () => Promise<T>, ttl: number): Promise<T> {
    const cached = await performanceCache.get<T>(key);
    if (cached) {
      return cached;
    }

    const result = await requestFn();
    await performanceCache.set(key, result, ttl);
    return result;
  }

  // Request deduplication
  async deduplicateRequest<T>(
    key: string,
    requestFn: () => Promise<T>
  ): Promise<T> {
    // Use a unique key based on request parameters
    const dedupeKey = `${key}_${Date.now()}`;
    
    if (this.requestQueue.has(dedupeKey)) {
      return this.requestQueue.get(dedupeKey);
    }

    const promise = requestFn();
    this.requestQueue.set(dedupeKey, promise);

    try {
      const result = await promise;
      return result;
    } finally {
      this.requestQueue.delete(dedupeKey);
    }
  }
}

export const requestOptimizer = new RequestOptimizer();
```

## Performance Best Practices

### 1. Component Optimization
- Use `memo` for expensive calculations
- Implement virtualization for long lists
- Optimize image loading with lazy loading
- Minimize re-renders with proper state management

### 2. Network Optimization
- Implement request deduplication
- Use efficient caching strategies
- Optimize image sizes and formats
- Preload critical resources

### 3. Memory Management
- Monitor memory usage
- Implement cleanup strategies
- Use weak references where appropriate
- Avoid memory leaks in event listeners

### 4. Bundle Optimization
- Use code splitting
- Implement lazy loading
- Optimize third-party dependencies
- Minimize bundle size

This comprehensive performance optimization strategy ensures the community page loads quickly, responds smoothly, and provides an excellent user experience even with large amounts of content.