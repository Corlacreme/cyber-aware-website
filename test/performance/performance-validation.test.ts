/**
 * Performance Validation Test Suite
 * 
 * Comprehensive test suite for validating performance improvements,
 * regression testing, and ensuring all optimizations maintain functionality.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { performanceMonitor, PERFORMANCE_BUDGETS } from '@/lib/performance-monitor';
import { benchmarkingSystem, BENCHMARK_BUDGETS } from '@/lib/benchmarking';
import { 
  BenchmarkConfig, 
  LoadTestConfig, 
  RegressionTestConfig,
  PerformanceMetrics,
  PerformanceAlert
} from '@/lib/interfaces/performance';

// Mock performance APIs
const mockPerformance = {
  now: vi.fn(() => Date.now()),
  mark: vi.fn(),
  measure: vi.fn(),
  getEntries: vi.fn(() => []),
  getEntriesByType: vi.fn(() => []),
  getEntriesByName: vi.fn(() => []),
  clearMarks: vi.fn(),
  clearMeasures: vi.fn()
};

// Mock memory API
const mockMemory = {
  usedJSHeapSize: 50 * 1024 * 1024, // 50MB
  totalJSHeapSize: 100 * 1024 * 1024, // 100MB
  jsHeapSizeLimit: 200 * 1024 * 1024 // 200MB
};

describe('Performance Validation Suite', () => {
  beforeEach(() => {
    // Setup mocks
    Object.defineProperty(window, 'performance', {
      value: mockPerformance,
      writable: true
    });
    
    Object.defineProperty(performance, 'memory', {
      value: mockMemory,
      writable: true
    });

    // Clear any existing metrics
    performanceMonitor.clearMetrics();
    benchmarkingSystem.clearResults();
  });

  afterEach(() => {
    // Cleanup
    performanceMonitor.stopMonitoring();
    vi.clearAllMocks();
  });

  describe('Performance Monitoring', () => {
    it('should record performance metrics correctly', () => {
      const metric: Omit<PerformanceMetrics, 'id'> = {
        name: 'Test_Metric',
        value: 100,
        timestamp: Date.now(),
        type: 'timing'
      };

      performanceMonitor.recordMetric(metric);
      const metrics = performanceMonitor.getMetrics();

      expect(metrics).toHaveLength(1);
      expect(metrics[0].name).toBe('Test_Metric');
      expect(metrics[0].value).toBe(100);
      expect(metrics[0].type).toBe('timing');
    });

    it('should detect performance threshold violations', () => {
      const alertSpy = vi.fn();
      performanceMonitor.onAlert(alertSpy);

      // Record a metric that exceeds threshold
      const metric: Omit<PerformanceMetrics, 'id'> = {
        name: 'LCP',
        value: PERFORMANCE_BUDGETS.LCP + 1000, // Exceed threshold
        timestamp: Date.now(),
        type: 'timing'
      };

      performanceMonitor.recordMetric(metric);

      expect(alertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'threshold-exceeded',
          severity: 'warning',
          message: expect.stringContaining('LCP exceeded threshold')
        })
      );
    });

    it('should calculate performance summary correctly', () => {
      // Add test metrics
      const testMetrics: Omit<PerformanceMetrics, 'id'>[] = [
        { name: 'LCP', value: 2000, timestamp: Date.now(), type: 'timing' },
        { name: 'FID', value: 50, timestamp: Date.now(), type: 'timing' },
        { name: 'CLS', value: 0.05, timestamp: Date.now(), type: 'layout-shift' },
        { name: 'Memory_Used', value: 60 * 1024 * 1024, timestamp: Date.now(), type: 'memory' }
      ];

      testMetrics.forEach(metric => performanceMonitor.recordMetric(metric));
      
      const summary = performanceMonitor.getSummary();

      expect(summary.averageLCP).toBe(2000);
      expect(summary.averageFID).toBe(50);
      expect(summary.averageCLS).toBe(0.05);
      expect(summary.memoryUsage).toBe(60 * 1024 * 1024);
    });
  });

  describe('Benchmarking System', () => {
    it('should run benchmark tests correctly', async () => {
      const config: BenchmarkConfig = {
        name: 'Test Benchmark',
        description: 'Test benchmark configuration',
        duration: 1000,
        iterations: 2,
        warmupIterations: 1,
        thresholds: {
          LCP: 3000,
          FID: 150
        }
      };

      const result = await benchmarkingSystem.runBenchmark(config);

      expect(result.name).toBe('Test Benchmark');
      expect(result.description).toBe('Test benchmark configuration');
      expect(result.iterations).toBe(2);
      expect(result.metrics).toHaveLength(3); // 1 warmup + 2 iterations
      expect(result.passed).toBe(true);
    });

    it('should detect benchmark violations', async () => {
      const config: BenchmarkConfig = {
        name: 'Violation Test',
        description: 'Test benchmark with violations',
        duration: 1000,
        iterations: 1,
        thresholds: {
          LCP: 100, // Very low threshold to trigger violation
          FID: 50
        }
      };

      const result = await benchmarkingSystem.runBenchmark(config);

      expect(result.violations).toHaveLength(1);
      expect(result.violations[0].metric).toBe('LCP');
      expect(result.violations[0].severity).toBe('warning');
      expect(result.passed).toBe(false);
    });

    it('should run load tests correctly', async () => {
      const config: LoadTestConfig = {
        name: 'Test Load Test',
        description: 'Test load configuration',
        duration: 2000,
        concurrentUsers: 2,
        rampUpTime: 1000,
        endpoints: [
          {
            url: 'https://api.example.com/test',
            method: 'GET',
            expectedStatus: [200],
            timeout: 5000
          }
        ],
        scenarios: [
          {
            name: 'Basic Scenario',
            weight: 1,
            steps: [
              {
                endpoint: 'https://api.example.com/test',
                delay: 100,
                thinkTime: 50
              }
            ]
          }
        ]
      };

      // Mock fetch for load testing
      global.fetch = vi.fn(() =>
        Promise.resolve({
          status: 200,
          headers: new Headers(),
          text: () => Promise.resolve('OK')
        })
      ) as any;

      const result = await benchmarkingSystem.runLoadTest(config);

      expect(result.name).toBe('Test Load Test');
      expect(result.concurrentUsers).toBe(2);
      expect(result.totalRequests).toBeGreaterThan(0);
      expect(result.errorRate).toBe(0);
      expect(result.passed).toBe(true);
    });

    it('should run regression tests correctly', () => {
      const baselineMetrics: PerformanceMetrics[] = [
        {
          id: '1',
          name: 'LCP',
          value: 2000,
          timestamp: Date.now(),
          type: 'timing'
        },
        {
          id: '2',
          name: 'FID',
          value: 50,
          timestamp: Date.now(),
          type: 'timing'
        }
      ];

      const currentMetrics: PerformanceMetrics[] = [
        {
          id: '3',
          name: 'LCP',
          value: 2100, // 5% increase
          timestamp: Date.now(),
          type: 'timing'
        },
        {
          id: '4',
          name: 'FID',
          value: 45, // 10% improvement
          timestamp: Date.now(),
          type: 'timing'
        }
      ];

      const config: RegressionTestConfig = {
        name: 'Regression Test',
        description: 'Test regression detection',
        baselineMetrics,
        currentMetrics,
        tolerance: {
          LCP: 10, // 10% tolerance
          FID: 5,
          CLS: 10,
          TTFB: 10,
          memory: 10,
          bundleSize: 10
        }
      };

      const result = benchmarkingSystem.runRegressionTest(config);

      expect(result.name).toBe('Regression Test');
      expect(result.regressions).toHaveLength(0); // Within tolerance
      expect(result.improvements).toHaveLength(1); // FID improved
      expect(result.passed).toBe(true);
    });

    it('should detect performance regressions', () => {
      const baselineMetrics: PerformanceMetrics[] = [
        {
          id: '1',
          name: 'LCP',
          value: 2000,
          timestamp: Date.now(),
          type: 'timing'
        }
      ];

      const currentMetrics: PerformanceMetrics[] = [
        {
          id: '2',
          name: 'LCP',
          value: 2500, // 25% increase, exceeds 10% tolerance
          timestamp: Date.now(),
          type: 'timing'
        }
      ];

      const config: RegressionTestConfig = {
        name: 'Regression Detection Test',
        description: 'Test regression detection',
        baselineMetrics,
        currentMetrics,
        tolerance: {
          LCP: 10, // 10% tolerance
          FID: 5,
          CLS: 10,
          TTFB: 10,
          memory: 10,
          bundleSize: 10
        }
      };

      const result = benchmarkingSystem.runRegressionTest(config);

      expect(result.regressions).toHaveLength(1);
      expect(result.regressions[0].metric).toBe('LCP');
      expect(result.regressions[0].percentageChange).toBeGreaterThan(10);
      expect(result.passed).toBe(false);
    });
  });

  describe('Performance Budgets', () => {
    it('should have valid performance budgets', () => {
      expect(PERFORMANCE_BUDGETS.LCP).toBe(2500);
      expect(PERFORMANCE_BUDGETS.FID).toBe(100);
      expect(PERFORMANCE_BUDGETS.CLS).toBe(0.1);
      expect(PERFORMANCE_BUDGETS.TTFB).toBe(600);
      expect(PERFORMANCE_BUDGETS.JS_BUNDLE_SIZE).toBe(500 * 1024);
      expect(PERFORMANCE_BUDGETS.MEMORY_USAGE).toBe(100 * 1024 * 1024);
    });

    it('should have different budgets for different environments', () => {
      expect(BENCHMARK_BUDGETS.development.LCP).toBe(4000);
      expect(BENCHMARK_BUDGETS.production.LCP).toBe(2500);
      expect(BENCHMARK_BUDGETS.development.FID).toBe(200);
      expect(BENCHMARK_BUDGETS.production.FID).toBe(100);
    });
  });

  describe('Backward Compatibility', () => {
    it('should maintain API compatibility', () => {
      // Test that all expected methods exist
      expect(typeof performanceMonitor.startMonitoring).toBe('function');
      expect(typeof performanceMonitor.stopMonitoring).toBe('function');
      expect(typeof performanceMonitor.recordMetric).toBe('function');
      expect(typeof performanceMonitor.getMetrics).toBe('function');
      expect(typeof performanceMonitor.getSummary).toBe('function');

      expect(typeof benchmarkingSystem.runBenchmark).toBe('function');
      expect(typeof benchmarkingSystem.runLoadTest).toBe('function');
      expect(typeof benchmarkingSystem.runRegressionTest).toBe('function');
      expect(typeof benchmarkingSystem.getBenchmarkResults).toBe('function');
      expect(typeof benchmarkingSystem.getLoadTestResults).toBe('function');
      expect(typeof benchmarkingSystem.getRegressionTestResults).toBe('function');
    });

    it('should handle missing performance APIs gracefully', () => {
      // Mock missing PerformanceObserver
      Object.defineProperty(window, 'PerformanceObserver', {
        value: undefined,
        writable: true
      });

      // Should not throw errors
      expect(() => {
        performanceMonitor.startMonitoring();
      }).not.toThrow();

      performanceMonitor.stopMonitoring();
    });
  });

  describe('Memory Management', () => {
    it('should limit metrics storage to prevent memory leaks', () => {
      // Add more than 1000 metrics
      for (let i = 0; i < 1100; i++) {
        performanceMonitor.recordMetric({
          name: `Metric_${i}`,
          value: i,
          timestamp: Date.now(),
          type: 'timing'
        });
      }

      const metrics = performanceMonitor.getMetrics();
      expect(metrics.length).toBe(1000); // Should be limited to 1000
    });

    it('should clean up observers on stop', () => {
      performanceMonitor.startMonitoring();
      performanceMonitor.stopMonitoring();

      // Should not throw errors when stopping again
      expect(() => {
        performanceMonitor.stopMonitoring();
      }).not.toThrow();
    });
  });

  describe('Error Handling', () => {
    it('should handle invalid benchmark configurations', async () => {
      const invalidConfig = {
        name: '',
        description: '',
        duration: -1,
        iterations: 0,
        thresholds: {}
      } as BenchmarkConfig;

      // Should handle gracefully without crashing
      const result = await benchmarkingSystem.runBenchmark(invalidConfig);
      expect(result).toBeDefined();
    });

    it('should handle network errors in load testing', async () => {
      const config: LoadTestConfig = {
        name: 'Network Error Test',
        description: 'Test network error handling',
        duration: 1000,
        concurrentUsers: 1,
        rampUpTime: 0,
        endpoints: [
          {
            url: 'https://api.example.com/test',
            method: 'GET',
            expectedStatus: [200],
            timeout: 100
          }
        ],
        scenarios: [
          {
            name: 'Error Scenario',
            weight: 1,
            steps: [
              {
                endpoint: 'https://api.example.com/test'
              }
            ]
          }
        ]
      };

      // Mock fetch to throw error
      global.fetch = vi.fn(() => Promise.reject(new Error('Network error'))) as any;

      const result = await benchmarkingSystem.runLoadTest(config);

      expect(result.failedRequests).toBeGreaterThan(0);
      expect(result.errorRate).toBeGreaterThan(0);
      expect(result.passed).toBe(false);
    });
  });

  describe('Performance Validation Report', () => {
    it('should generate comprehensive performance reports', () => {
      // Add some test data
      const metrics: Omit<PerformanceMetrics, 'id'>[] = [
        { name: 'LCP', value: 2000, timestamp: Date.now(), type: 'timing' },
        { name: 'FID', value: 50, timestamp: Date.now(), type: 'timing' },
        { name: 'CLS', value: 0.05, timestamp: Date.now(), type: 'layout-shift' }
      ];

      metrics.forEach(metric => performanceMonitor.recordMetric(metric));

      const summary = performanceMonitor.getSummary();
      
      expect(summary).toHaveProperty('totalMetrics');
      expect(summary).toHaveProperty('averageLCP');
      expect(summary).toHaveProperty('averageFID');
      expect(summary).toHaveProperty('averageCLS');
      expect(summary).toHaveProperty('memoryUsage');
      expect(summary).toHaveProperty('alertsCount');
    });

    it('should export metrics to JSON format', () => {
      const metrics: Omit<PerformanceMetrics, 'id'>[] = [
        { name: 'LCP', value: 2000, timestamp: Date.now(), type: 'timing' }
      ];

      metrics.forEach(metric => performanceMonitor.recordMetric(metric));

      const exportData = performanceMonitor.exportMetrics();
      const parsed = JSON.parse(exportData);

      expect(parsed).toHaveProperty('timestamp');
      expect(parsed).toHaveProperty('summary');
      expect(parsed).toHaveProperty('metrics');
      expect(parsed.metrics).toHaveLength(1);
    });
  });
});