/**
 * Performance Monitoring and Benchmarking System
 * 
 * Comprehensive performance monitoring for the CyberAware website including
 * metrics collection, benchmarking, and performance validation.
 */

import { PerformanceMetrics, PerformanceAlert } from '@/src/lib/interfaces/performance';

// Performance thresholds and budgets
export const PERFORMANCE_BUDGETS = {
  // Core Web Vitals
  LCP: 2500, // Largest Contentful Paint (ms)
  FID: 100,  // First Input Delay (ms)
  CLS: 0.1,  // Cumulative Layout Shift
  TTFB: 600, // Time to First Byte (ms)
  
  // Bundle sizes
  JS_BUNDLE_SIZE: 500 * 1024, // 500KB
  CSS_BUNDLE_SIZE: 100 * 1024, // 100KB
  TOTAL_BUNDLE_SIZE: 1024 * 1024, // 1MB
  
  // Runtime performance
  MEMORY_USAGE: 100 * 1024 * 1024, // 100MB
  CPU_USAGE: 50, // 50%
  
  // API performance
  API_RESPONSE_TIME: 2000, // 2 seconds
  API_ERROR_RATE: 0.05, // 5%
} as const;

class PerformanceMonitor {
  private metrics: PerformanceMetrics[] = [];
  private observers: Map<string, PerformanceObserver> = new Map();
  private isMonitoring = false;
  private alertCallbacks: ((alert: PerformanceAlert) => void)[] = [];

  /**
   * Start performance monitoring
   */
  startMonitoring(): void {
    if (this.isMonitoring) return;
    
    this.isMonitoring = true;
    this.setupObservers();
    this.startResourceMonitoring();
    this.startMemoryMonitoring();
    
    console.log('Performance monitoring started');
  }

  /**
   * Stop performance monitoring
   */
  stopMonitoring(): void {
    this.isMonitoring = false;
    
    // Disconnect all observers
    this.observers.forEach(observer => observer.disconnect());
    this.observers.clear();
    
    console.log('Performance monitoring stopped');
  }

  /**
   * Setup performance observers for Core Web Vitals
   */
  private setupObservers(): void {
    // LCP Observer
    if ('PerformanceObserver' in window) {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        
        this.recordMetric({
          name: 'LCP',
          value: lastEntry.startTime,
          timestamp: Date.now(),
          type: 'timing'
        });
        
        this.checkThreshold('LCP', lastEntry.startTime);
      });
      
      try {
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        this.observers.set('lcp', lcpObserver);
      } catch (e) {
        console.warn('LCP observer not supported');
      }

      // FID Observer
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          this.recordMetric({
            name: 'FID',
            value: entry.processingStart - entry.startTime,
            timestamp: Date.now(),
            type: 'timing'
          });
          
          this.checkThreshold('FID', entry.processingStart - entry.startTime);
        });
      });
      
      try {
        fidObserver.observe({ entryTypes: ['first-input'] });
        this.observers.set('fid', fidObserver);
      } catch (e) {
        console.warn('FID observer not supported');
      }

      // CLS Observer
      const clsObserver = new PerformanceObserver((list) => {
        let clsValue = 0;
        const entries = list.getEntries();
        
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        });
        
        this.recordMetric({
          name: 'CLS',
          value: clsValue,
          timestamp: Date.now(),
          type: 'layout-shift'
        });
        
        this.checkThreshold('CLS', clsValue);
      });
      
      try {
        clsObserver.observe({ entryTypes: ['layout-shift'] });
        this.observers.set('cls', clsObserver);
      } catch (e) {
        console.warn('CLS observer not supported');
      }
    }
  }

  /**
   * Start resource monitoring
   */
  private startResourceMonitoring(): void {
    if ('PerformanceObserver' in window) {
      const resourceObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        
        entries.forEach((entry: any) => {
          // Record resource timing
          this.recordMetric({
            name: `Resource_${entry.name}`,
            value: entry.duration,
            timestamp: Date.now(),
            type: 'resource',
            metadata: {
              resourceType: entry.initiatorType,
              transferSize: entry.transferSize,
              encodedBodySize: entry.encodedBodySize,
              decodedBodySize: entry.decodedBodySize
            }
          });
          
          // Check bundle sizes
          if (entry.initiatorType === 'script' && entry.transferSize > PERFORMANCE_BUDGETS.JS_BUNDLE_SIZE) {
            this.triggerAlert({
              type: 'bundle-size',
              severity: 'warning',
              message: `Large JavaScript bundle detected: ${entry.name} (${Math.round(entry.transferSize / 1024)}KB)`,
              value: entry.transferSize,
              threshold: PERFORMANCE_BUDGETS.JS_BUNDLE_SIZE
            });
          }
        });
      });
      
      try {
        resourceObserver.observe({ entryTypes: ['resource'] });
        this.observers.set('resource', resourceObserver);
      } catch (e) {
        console.warn('Resource observer not supported');
      }
    }
  }

  /**
   * Start memory monitoring
   */
  private startMemoryMonitoring(): void {
    if ('memory' in performance) {
      const checkMemory = () => {
        const memory = (performance as any).memory;
        
        this.recordMetric({
          name: 'Memory_Used',
          value: memory.usedJSHeapSize,
          timestamp: Date.now(),
          type: 'memory',
          metadata: {
            totalJSHeapSize: memory.totalJSHeapSize,
            jsHeapSizeLimit: memory.jsHeapSizeLimit
          }
        });
        
        this.checkThreshold('MEMORY_USAGE', memory.usedJSHeapSize);
        
        if (this.isMonitoring) {
          setTimeout(checkMemory, 5000); // Check every 5 seconds
        }
      };
      
      checkMemory();
    }
  }

  /**
   * Record a performance metric
   */
  recordMetric(metric: Omit<PerformanceMetrics, 'id'>): void {
    const fullMetric: PerformanceMetrics = {
      ...metric,
      id: this.generateId()
    };
    
    this.metrics.push(fullMetric);
    
    // Keep only last 1000 metrics to prevent memory issues
    if (this.metrics.length > 1000) {
      this.metrics.shift();
    }
  }

  /**
   * Check if a metric exceeds its threshold
   */
  private checkThreshold(metricName: string, value: number): void {
    const threshold = (PERFORMANCE_BUDGETS as any)[metricName];
    
    if (threshold && value > threshold) {
      this.triggerAlert({
        type: 'threshold-exceeded',
        severity: value > threshold * 1.5 ? 'critical' : 'warning',
        message: `${metricName} exceeded threshold: ${value} > ${threshold}`,
        value,
        threshold
      });
    }
  }

  /**
   * Trigger performance alert
   */
  private triggerAlert(alert: Omit<PerformanceAlert, 'id' | 'timestamp'>): void {
    const fullAlert: PerformanceAlert = {
      ...alert,
      id: this.generateId(),
      timestamp: Date.now()
    };
    
    this.alertCallbacks.forEach(callback => callback(fullAlert));
    
    // Log critical alerts
    if (alert.severity === 'critical') {
      console.error('Performance Alert:', fullAlert);
    } else {
      console.warn('Performance Alert:', fullAlert);
    }
  }

  /**
   * Add alert callback
   */
  onAlert(callback: (alert: PerformanceAlert) => void): void {
    this.alertCallbacks.push(callback);
  }

  /**
   * Remove alert callback
   */
  offAlert(callback: (alert: PerformanceAlert) => void): void {
    this.alertCallbacks = this.alertCallbacks.filter(cb => cb !== callback);
  }

  /**
   * Get current performance metrics
   */
  getMetrics(): PerformanceMetrics[] {
    return [...this.metrics];
  }

  /**
   * Get metrics by type
   */
  getMetricsByType(type: string): PerformanceMetrics[] {
    return this.metrics.filter(metric => metric.type === type);
  }

  /**
   * Get metrics by name
   */
  getMetricsByName(name: string): PerformanceMetrics[] {
    return this.metrics.filter(metric => metric.name === name);
  }

  /**
   * Clear all metrics
   */
  clearMetrics(): void {
    this.metrics = [];
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  /**
   * Get performance summary
   */
  getSummary(): {
    totalMetrics: number;
    averageLCP: number;
    averageFID: number;
    averageCLS: number;
    memoryUsage: number;
    alertsCount: number;
  } {
    const lcpMetrics = this.getMetricsByName('LCP');
    const fidMetrics = this.getMetricsByName('FID');
    const clsMetrics = this.getMetricsByName('CLS');
    const memoryMetrics = this.getMetricsByName('Memory_Used');

    return {
      totalMetrics: this.metrics.length,
      averageLCP: this.calculateAverage(lcpMetrics),
      averageFID: this.calculateAverage(fidMetrics),
      averageCLS: this.calculateAverage(clsMetrics),
      memoryUsage: memoryMetrics.length > 0 ? memoryMetrics[memoryMetrics.length - 1].value : 0,
      alertsCount: this.alertCallbacks.length
    };
  }

  /**
   * Calculate average value from metrics
   */
  private calculateAverage(metrics: PerformanceMetrics[]): number {
    if (metrics.length === 0) return 0;
    
    const sum = metrics.reduce((acc, metric) => acc + metric.value, 0);
    return sum / metrics.length;
  }

  /**
   * Export metrics to JSON
   */
  exportMetrics(): string {
    return JSON.stringify({
      timestamp: Date.now(),
      summary: this.getSummary(),
      metrics: this.metrics
    }, null, 2);
  }
}

// Singleton instance
export const performanceMonitor = new PerformanceMonitor();

// Auto-start monitoring when module is imported
if (typeof window !== 'undefined') {
  // Start monitoring after DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      performanceMonitor.startMonitoring();
    });
  } else {
    performanceMonitor.startMonitoring();
  }
}

// Export performance budgets for external use
export { PERFORMANCE_BUDGETS };
