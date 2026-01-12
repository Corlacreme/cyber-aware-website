/**
 * Performance Monitoring Interfaces
 * 
 * TypeScript interfaces for performance monitoring, benchmarking, and validation.
 */

/**
 * Performance metric types
 */
export type MetricType = 'timing' | 'layout-shift' | 'resource' | 'memory' | 'api' | 'custom';

/**
 * Performance metric interface
 */
export interface PerformanceMetrics {
  id: string;
  name: string;
  value: number;
  timestamp: number;
  type: MetricType;
  metadata?: Record<string, any>;
}

/**
 * Performance budget configuration
 */
export interface PerformanceBudget {
  LCP: number;      // Largest Contentful Paint (ms)
  FID: number;      // First Input Delay (ms)
  CLS: number;      // Cumulative Layout Shift
  TTFB: number;     // Time to First Byte (ms)
  JS_BUNDLE_SIZE: number;    // JavaScript bundle size (bytes)
  CSS_BUNDLE_SIZE: number;   // CSS bundle size (bytes)
  TOTAL_BUNDLE_SIZE: number; // Total bundle size (bytes)
  MEMORY_USAGE: number;      // Memory usage (bytes)
  CPU_USAGE: number;         // CPU usage percentage
  API_RESPONSE_TIME: number; // API response time (ms)
  API_ERROR_RATE: number;    // API error rate percentage
}

/**
 * Benchmark configuration
 */
export interface BenchmarkConfig {
  name: string;
  description: string;
  duration: number; // Test duration in milliseconds
  iterations: number; // Number of test iterations
  warmupIterations?: number; // Warmup iterations
  thresholds: Partial<PerformanceBudget>;
}

/**
 * Benchmark result interface
 */
export interface BenchmarkResult {
  id: string;
  name: string;
  description: string;
  startTime: number;
  endTime: number;
  duration: number;
  iterations: number;
  metrics: PerformanceMetrics[];
  averages: Record<string, number>;
  percentiles: {
    p50: number;
    p90: number;
    p95: number;
    p99: number;
  };
  passed: boolean;
  violations: PerformanceViolation[];
  metadata?: Record<string, any>;
}

/**
 * Performance violation interface
 */
export interface PerformanceViolation {
  metric: string;
  value: number;
  threshold: number;
  severity: 'warning' | 'error' | 'critical';
  message: string;
}

/**
 * Performance alert interface
 */
export interface PerformanceAlert {
  id: string;
  type: 'threshold-exceeded' | 'bundle-size' | 'memory-leak' | 'api-error' | 'custom';
  severity: 'info' | 'warning' | 'error' | 'critical';
  message: string;
  value: number;
  threshold?: number;
  timestamp: number;
  metadata?: Record<string, any>;
}

/**
 * Load test configuration
 */
export interface LoadTestConfig {
  name: string;
  description: string;
  duration: number; // Test duration in milliseconds
  concurrentUsers: number;
  rampUpTime: number; // Time to reach max concurrent users
  endpoints: LoadTestEndpoint[];
  scenarios: LoadTestScenario[];
}

/**
 * Load test endpoint configuration
 */
export interface LoadTestEndpoint {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: any;
  expectedStatus: number[];
  timeout: number; // Request timeout in milliseconds
}

/**
 * Load test scenario configuration
 */
export interface LoadTestScenario {
  name: string;
  weight: number; // Relative weight of this scenario
  steps: LoadTestStep[];
}

/**
 * Load test step configuration
 */
export interface LoadTestStep {
  endpoint: string;
  delay?: number; // Delay before next step in milliseconds
  thinkTime?: number; // Think time between requests in milliseconds
  assertions?: LoadTestAssertion[];
}

/**
 * Load test assertion configuration
 */
export interface LoadTestAssertion {
  type: 'status' | 'response-time' | 'body' | 'header';
  expected: any;
  actual?: any;
  passed?: boolean;
}

/**
 * Load test result interface
 */
export interface LoadTestResult {
  id: string;
  name: string;
  description: string;
  startTime: number;
  endTime: number;
  duration: number;
  concurrentUsers: number;
  totalRequests: number;
  successfulRequests: number;
  failedRequests: number;
  errorRate: number;
  averageResponseTime: number;
  minResponseTime: number;
  maxResponseTime: number;
  percentiles: {
    p50: number;
    p90: number;
    p95: number;
    p99: number;
  };
  throughput: number; // Requests per second
  errors: LoadTestError[];
  assertions: LoadTestAssertionResult[];
  passed: boolean;
}

/**
 * Load test error interface
 */
export interface LoadTestError {
  endpoint: string;
  error: string;
  count: number;
  timestamp: number;
}

/**
 * Load test assertion result interface
 */
export interface LoadTestAssertionResult {
  endpoint: string;
  assertion: LoadTestAssertion;
  passed: boolean;
  message: string;
}

/**
 * Regression test configuration
 */
export interface RegressionTestConfig {
  name: string;
  description: string;
  baselineMetrics: PerformanceMetrics[];
  currentMetrics: PerformanceMetrics[];
  tolerance: {
    LCP: number;  // Percentage tolerance
    FID: number;
    CLS: number;
    TTFB: number;
    memory: number;
    bundleSize: number;
  };
}

/**
 * Regression test result interface
 */
export interface RegressionTestResult {
  id: string;
  name: string;
  description: string;
  startTime: number;
  endTime: number;
  passed: boolean;
  regressions: RegressionViolation[];
  improvements: PerformanceImprovement[];
  summary: {
    totalMetrics: number;
    passedMetrics: number;
    failedMetrics: number;
    regressionRate: number;
  };
}

/**
 * Regression violation interface
 */
export interface RegressionViolation {
  metric: string;
  baselineValue: number;
  currentValue: number;
  difference: number;
  percentageChange: number;
  tolerance: number;
  severity: 'warning' | 'error' | 'critical';
  message: string;
}

/**
 * Performance improvement interface
 */
export interface PerformanceImprovement {
  metric: string;
  baselineValue: number;
  currentValue: number;
  improvement: number;
  percentageImprovement: number;
  message: string;
}

/**
 * Performance dashboard configuration
 */
export interface DashboardConfig {
  name: string;
  widgets: DashboardWidget[];
  refreshInterval: number; // Refresh interval in milliseconds
  timeRange: {
    start: number;
    end: number;
  };
}

/**
 * Dashboard widget configuration
 */
export interface DashboardWidget {
  id: string;
  type: 'chart' | 'metric' | 'table' | 'alert' | 'summary';
  title: string;
  metrics: string[];
  config: Record<string, any>;
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

/**
 * Performance monitoring session
 */
export interface MonitoringSession {
  id: string;
  startTime: number;
  endTime?: number;
  active: boolean;
  metrics: PerformanceMetrics[];
  alerts: PerformanceAlert[];
  config: {
    enabledMetrics: MetricType[];
    thresholds: Partial<PerformanceBudget>;
    alertCallbacks: string[]; // Function names or identifiers
  };
}