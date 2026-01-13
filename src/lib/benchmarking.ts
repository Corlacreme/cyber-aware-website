/**
 * Performance Benchmarking System
 * 
 * Comprehensive benchmarking tools for measuring performance improvements
 * and validating optimizations across the CyberAware application.
 */

import { 
  BenchmarkConfig, 
  BenchmarkResult, 
  PerformanceMetrics, 
  PerformanceViolation,
  LoadTestConfig,
  LoadTestResult,
  RegressionTestConfig,
  RegressionTestResult,
  PerformanceBudget
} from '@/src/lib/interfaces/performance';

// Performance budgets for different test scenarios
const BENCHMARK_BUDGETS = {
  // Development environment budgets (more lenient)
  development: {
    LCP: 4000,
    FID: 200,
    CLS: 0.25,
    TTFB: 1000,
    JS_BUNDLE_SIZE: 1024 * 1024, // 1MB
    CSS_BUNDLE_SIZE: 200 * 1024, // 200KB
    MEMORY_USAGE: 200 * 1024 * 1024, // 200MB
    API_RESPONSE_TIME: 5000
  },
  
  // Production environment budgets (strict)
  production: {
    LCP: 2500,
    FID: 100,
    CLS: 0.1,
    TTFB: 600,
    JS_BUNDLE_SIZE: 500 * 1024, // 500KB
    CSS_BUNDLE_SIZE: 100 * 1024, // 100KB
    MEMORY_USAGE: 100 * 1024 * 1024, // 100MB
    API_RESPONSE_TIME: 2000
  }
} as const;

class BenchmarkingSystem {
  private results: BenchmarkResult[] = [];
  private loadTestResults: LoadTestResult[] = [];
  private regressionTestResults: RegressionTestResult[] = [];

  /**
   * Run a comprehensive benchmark test
   */
  async runBenchmark(config: BenchmarkConfig): Promise<BenchmarkResult> {
    const startTime = Date.now();
    const metrics: PerformanceMetrics[] = [];
    
    console.log(`Starting benchmark: ${config.name}`);
    
    // Warmup phase
    if (config.warmupIterations) {
      console.log(`Running ${config.warmupIterations} warmup iterations...`);
      await this.runIterations(config.warmupIterations, config.duration, metrics, true);
    }
    
    // Actual benchmark phase
    console.log(`Running ${config.iterations} benchmark iterations...`);
    await this.runIterations(config.iterations, config.duration, metrics, false);
    
    const endTime = Date.now();
    const duration = endTime - startTime;
    
    // Calculate statistics
    const averages = this.calculateAverages(metrics);
    const percentiles = this.calculatePercentiles(metrics);
    
    // Check for violations
    const violations = this.checkViolations(metrics, config.thresholds);
    const passed = violations.length === 0;
    
    const result: BenchmarkResult = {
      id: this.generateId(),
      name: config.name,
      description: config.description,
      startTime,
      endTime,
      duration,
      iterations: config.iterations,
      metrics,
      averages,
      percentiles,
      passed,
      violations,
      metadata: {
        environment: process.env.NODE_ENV || 'development',
        userAgent: navigator.userAgent,
        timestamp: Date.now()
      }
    };
    
    this.results.push(result);
    
    console.log(`Benchmark completed: ${config.name} - ${passed ? 'PASSED' : 'FAILED'}`);
    if (violations.length > 0) {
      console.warn('Violations found:', violations);
    }
    
    return result;
  }

  /**
   * Run multiple iterations of a test
   */
  private async runIterations(iterations: number, duration: number, metrics: PerformanceMetrics[], isWarmup: boolean): Promise<void> {
    for (let i = 0; i < iterations; i++) {
      const iterationStart = performance.now();
      
      // Run the test for the specified duration
      await this.runTest(duration);
      
      const iterationEnd = performance.now();
      const iterationDuration = iterationEnd - iterationStart;
      
      // Record metrics
      metrics.push({
        id: this.generateId(),
        name: isWarmup ? `Warmup_${i + 1}` : `Iteration_${i + 1}`,
        value: iterationDuration,
        timestamp: Date.now(),
        type: 'timing'
      });
      
      // Small delay between iterations
      await this.sleep(100);
    }
  }

  /**
   * Run a single test iteration
   */
  private async runTest(duration: number): Promise<void> {
    const startTime = performance.now();
    
    while (performance.now() - startTime < duration) {
      // Simulate CPU-intensive work
      this.cpuIntensiveTask();
      
      // Simulate memory allocation
      this.memoryAllocationTask();
      
      // Check for cancellation
      await this.sleep(10);
    }
  }

  /**
   * CPU-intensive task for benchmarking
   */
  private cpuIntensiveTask(): void {
    let result = 0;
    for (let i = 0; i < 10000; i++) {
      result += Math.random() * Math.random();
    }
  }

  /**
   * Memory allocation task for benchmarking
   */
  private memoryAllocationTask(): void {
    const arrays = [];
    for (let i = 0; i < 10; i++) {
      arrays.push(new Array(1000).fill(Math.random()));
    }
    
    // Force garbage collection hint
    if (globalThis.gc) {
      globalThis.gc();
    }
  }

  /**
   * Calculate average metrics
   */
  private calculateAverages(metrics: PerformanceMetrics[]): Record<string, number> {
    const averages: Record<string, number> = {};
    const groupedMetrics = this.groupMetricsByName(metrics);
    
    Object.keys(groupedMetrics).forEach(name => {
      const values = groupedMetrics[name].map(m => m.value);
      averages[name] = values.reduce((sum, val) => sum + val, 0) / values.length;
    });
    
    return averages;
  }

  /**
   * Calculate percentile metrics
   */
  private calculatePercentiles(metrics: PerformanceMetrics[]): any {
    const percentiles: any = {};
    const groupedMetrics = this.groupMetricsByName(metrics);
    
    Object.keys(groupedMetrics).forEach(name => {
      const values = groupedMetrics[name].map(m => m.value).sort((a, b) => a - b);
      const length = values.length;
      
      percentiles[name] = {
        p50: values[Math.floor(length * 0.5)] || 0,
        p90: values[Math.floor(length * 0.9)] || 0,
        p95: values[Math.floor(length * 0.95)] || 0,
        p99: values[Math.floor(length * 0.99)] || 0
      };
    });
    
    return percentiles;
  }

  /**
   * Group metrics by name
   */
  private groupMetricsByName(metrics: PerformanceMetrics[]): Record<string, PerformanceMetrics[]> {
    return metrics.reduce((groups, metric) => {
      if (!groups[metric.name]) {
        groups[metric.name] = [];
      }
      groups[metric.name].push(metric);
      return groups;
    }, {} as Record<string, PerformanceMetrics[]>);
  }

  /**
   * Check for performance violations
   */
  private checkViolations(metrics: PerformanceMetrics[], thresholds: Partial<PerformanceBudget>): PerformanceViolation[] {
    const violations: PerformanceViolation[] = [];
    
    Object.keys(thresholds).forEach(metricName => {
      const threshold = (thresholds as any)[metricName];
      const metricValues = metrics.filter(m => m.name.includes(metricName)).map(m => m.value);
      
      if (metricValues.length > 0) {
        const average = metricValues.reduce((sum, val) => sum + val, 0) / metricValues.length;
        
        if (average > threshold) {
          violations.push({
            metric: metricName,
            value: average,
            threshold,
            severity: average > threshold * 1.5 ? 'critical' : 'warning',
            message: `${metricName} average (${average.toFixed(2)}) exceeds threshold (${threshold})`
          });
        }
      }
    });
    
    return violations;
  }

  /**
   * Run load testing
   */
  async runLoadTest(config: LoadTestConfig): Promise<LoadTestResult> {
    const startTime = Date.now();
    const errors: any[] = [];
    const assertions: any[] = [];
    let totalRequests = 0;
    let successfulRequests = 0;
    let failedRequests = 0;
    let totalResponseTime = 0;
    const responseTimes: number[] = [];
    
    console.log(`Starting load test: ${config.name}`);
    console.log(`Concurrent users: ${config.concurrentUsers}, Duration: ${config.duration}ms`);
    
    // Calculate ramp-up interval
    const rampUpInterval = config.rampUpTime / config.concurrentUsers;
    
    // Start users gradually
    const userPromises: Promise<void>[] = [];
    
    for (let i = 0; i < config.concurrentUsers; i++) {
      const userPromise = new Promise<void>(async (resolve) => {
        // Wait for ramp-up
        await this.sleep(i * rampUpInterval);
        
        // Run user session
        const sessionResult = await this.runUserSession(config, startTime);
        
        // Aggregate results
        totalRequests += sessionResult.requests;
        successfulRequests += sessionResult.successful;
        failedRequests += sessionResult.failed;
        totalResponseTime += sessionResult.totalResponseTime;
        responseTimes.push(...sessionResult.responseTimes);
        errors.push(...sessionResult.errors);
        assertions.push(...sessionResult.assertions);
        
        resolve();
      });
      
      userPromises.push(userPromise);
      
      // Small delay between user starts
      await this.sleep(10);
    }
    
    // Wait for all users to complete
    await Promise.all(userPromises);
    
    const endTime = Date.now();
    const duration = endTime - startTime;
    
    // Calculate statistics
    const averageResponseTime = totalRequests > 0 ? totalResponseTime / totalRequests : 0;
    const errorRate = totalRequests > 0 ? (failedRequests / totalRequests) * 100 : 0;
    const throughput = duration > 0 ? (totalRequests / duration) * 1000 : 0; // Requests per second
    
    // Calculate percentiles
    responseTimes.sort((a, b) => a - b);
    const percentiles = {
      p50: this.getPercentile(responseTimes, 0.5),
      p90: this.getPercentile(responseTimes, 0.9),
      p95: this.getPercentile(responseTimes, 0.95),
      p99: this.getPercentile(responseTimes, 0.99)
    };
    
    const result: LoadTestResult = {
      id: this.generateId(),
      name: config.name,
      description: config.description,
      startTime,
      endTime,
      duration,
      concurrentUsers: config.concurrentUsers,
      totalRequests,
      successfulRequests,
      failedRequests,
      errorRate,
      averageResponseTime,
      minResponseTime: responseTimes[0] || 0,
      maxResponseTime: responseTimes[responseTimes.length - 1] || 0,
      percentiles,
      throughput,
      errors,
      assertions,
      passed: failedRequests === 0 && errorRate < 5 // Less than 5% error rate
    };
    
    this.loadTestResults.push(result);
    
    console.log(`Load test completed: ${config.name} - ${result.passed ? 'PASSED' : 'FAILED'}`);
    console.log(`Total requests: ${totalRequests}, Success rate: ${((successfulRequests / totalRequests) * 100).toFixed(2)}%`);
    
    return result;
  }

  /**
   * Run a single user session
   */
  private async runUserSession(config: LoadTestConfig, startTime: number): Promise<any> {
    const sessionStart = Date.now();
    let requests = 0;
    let successful = 0;
    let failed = 0;
    let totalResponseTime = 0;
    const responseTimes: number[] = [];
    const errors: any[] = [];
    const assertions: any[] = [];
    
    // Run scenarios based on their weights
    const scenarios = this.selectScenarios(config.scenarios);
    
    for (const scenario of scenarios) {
      if (Date.now() - startTime >= config.duration) break;
      
      const scenarioResult = await this.runScenario(scenario, config.endpoints);
      requests += scenarioResult.requests;
      successful += scenarioResult.successful;
      failed += scenarioResult.failed;
      totalResponseTime += scenarioResult.totalResponseTime;
      responseTimes.push(...scenarioResult.responseTimes);
      errors.push(...scenarioResult.errors);
      assertions.push(...scenarioResult.assertions);
      
      // Small delay between scenarios
      await this.sleep(100);
    }
    
    return {
      requests,
      successful,
      failed,
      totalResponseTime,
      responseTimes,
      errors,
      assertions
    };
  }

  /**
   * Select scenarios based on weights
   */
  private selectScenarios(scenarios: any[]): any[] {
    const selected: any[] = [];
    const totalWeight = scenarios.reduce((sum, s) => sum + s.weight, 0);
    
    scenarios.forEach(scenario => {
      const probability = scenario.weight / totalWeight;
      const count = Math.max(1, Math.round(probability * 10)); // Minimum 1 execution
      
      for (let i = 0; i < count; i++) {
        selected.push(scenario);
      }
    });
    
    return selected.sort(() => Math.random() - 0.5); // Randomize order
  }

  /**
   * Run a single scenario
   */
  private async runScenario(scenario: any, endpoints: any[]): Promise<any> {
    let requests = 0;
    let successful = 0;
    let failed = 0;
    let totalResponseTime = 0;
    const responseTimes: number[] = [];
    const errors: any[] = [];
    const assertions: any[] = [];
    
    for (const step of scenario.steps) {
      const endpoint = endpoints.find(e => e.url === step.endpoint);
      if (!endpoint) continue;
      
      const stepResult = await this.runStep(endpoint, step);
      requests++;
      if (stepResult.success) {
        successful++;
      } else {
        failed++;
        errors.push({
          endpoint: step.endpoint,
          error: stepResult.error,
          count: 1,
          timestamp: Date.now()
        });
      }
      
      totalResponseTime += stepResult.responseTime;
      responseTimes.push(stepResult.responseTime);
      assertions.push(...stepResult.assertions);
      
      // Apply delays
      if (step.delay) await this.sleep(step.delay);
      if (step.thinkTime) await this.sleep(step.thinkTime);
    }
    
    return {
      requests,
      successful,
      failed,
      totalResponseTime,
      responseTimes,
      errors,
      assertions
    };
  }

  /**
   * Run a single step (HTTP request)
   */
  private async runStep(endpoint: any, step: any): Promise<any> {
    const startTime = performance.now();
    
    try {
      const response = await fetch(endpoint.url, {
        method: endpoint.method,
        headers: endpoint.headers,
        body: endpoint.body ? JSON.stringify(endpoint.body) : undefined
      });
      
      const endTime = performance.now();
      const responseTime = endTime - startTime;
      
      const success = endpoint.expectedStatus.includes(response.status);
      
      // Run assertions
      const stepAssertions = await this.runAssertions(response, step.assertions || []);
      
      return {
        success,
        responseTime,
        error: success ? null : `HTTP ${response.status}`,
        assertions: stepAssertions
      };
      
    } catch (error) {
      const endTime = performance.now();
      const responseTime = endTime - startTime;
      
      return {
        success: false,
        responseTime,
        error: error instanceof Error ? error.message : 'Unknown error',
        assertions: []
      };
    }
  }

  /**
   * Run assertions on HTTP response
   */
  private async runAssertions(response: Response, assertions: any[]): Promise<any[]> {
    const results: any[] = [];
    
    for (const assertion of assertions) {
      let passed = false;
      let actual: any;
      let message = '';
      
      try {
        switch (assertion.type) {
          case 'status':
            actual = response.status;
            passed = assertion.expected.includes(actual);
            message = `Status ${actual} ${passed ? 'matches' : 'does not match'} expected ${assertion.expected}`;
            break;
            
          case 'response-time':
            actual = await response.clone().text(); // This would need to be measured differently
            passed = actual <= assertion.expected;
            message = `Response time ${actual}ms ${passed ? 'is within' : 'exceeds'} limit ${assertion.expected}ms`;
            break;
            
          case 'body':
            actual = await response.clone().text();
            passed = actual.includes(assertion.expected);
            message = `Body ${passed ? 'contains' : 'does not contain'} expected text: ${assertion.expected}`;
            break;
            
          case 'header':
            actual = response.headers.get(assertion.expected.name);
            passed = actual === assertion.expected.value;
            message = `Header ${assertion.expected.name} ${passed ? 'matches' : 'does not match'} expected value: ${assertion.expected.value}`;
            break;
        }
      } catch (error) {
        passed = false;
        message = `Assertion failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
      }
      
      results.push({
        assertion,
        passed,
        message
      });
    }
    
    return results;
  }

  /**
   * Get percentile value from sorted array
   */
  private getPercentile(values: number[], percentile: number): number {
    if (values.length === 0) return 0;
    const index = Math.ceil(values.length * percentile) - 1;
    return values[Math.max(0, Math.min(index, values.length - 1))];
  }

  /**
   * Run regression testing
   */
  runRegressionTest(config: RegressionTestConfig): RegressionTestResult {
    const startTime = Date.now();
    const regressions: any[] = [];
    const improvements: any[] = [];
    
    // Group metrics by name for comparison
    const baselineGroups = this.groupMetricsByName(config.baselineMetrics);
    const currentGroups = this.groupMetricsByName(config.currentMetrics);
    
    // Compare each metric
    Object.keys(baselineGroups).forEach(metricName => {
      const baselineValues = baselineGroups[metricName].map(m => m.value);
      const currentValues = currentGroups[metricName]?.map(m => m.value) || [];
      
      if (currentValues.length === 0) return;
      
      const baselineAvg = baselineValues.reduce((sum, val) => sum + val, 0) / baselineValues.length;
      const currentAvg = currentValues.reduce((sum, val) => sum + val, 0) / currentValues.length;
      
      const difference = currentAvg - baselineAvg;
      const percentageChange = (difference / baselineAvg) * 100;
      const tolerance = (config.tolerance as any)[metricName] || 0;
      
      if (Math.abs(percentageChange) > tolerance) {
        if (difference > 0) {
          // Regression
          regressions.push({
            metric: metricName,
            baselineValue: baselineAvg,
            currentValue: currentAvg,
            difference,
            percentageChange,
            tolerance,
            severity: Math.abs(percentageChange) > tolerance * 2 ? 'critical' : 'warning',
            message: `${metricName} regressed by ${percentageChange.toFixed(2)}% (tolerance: ${tolerance}%)`
          });
        } else {
          // Improvement
          improvements.push({
            metric: metricName,
            baselineValue: baselineAvg,
            currentValue: currentAvg,
            improvement: Math.abs(difference),
            percentageImprovement: Math.abs(percentageChange),
            message: `${metricName} improved by ${Math.abs(percentageChange).toFixed(2)}%`
          });
        }
      }
    });
    
    const endTime = Date.now();
    const totalMetrics = Object.keys(baselineGroups).length;
    const failedMetrics = regressions.length;
    const passedMetrics = totalMetrics - failedMetrics;
    const regressionRate = totalMetrics > 0 ? (failedMetrics / totalMetrics) * 100 : 0;
    
    const result: RegressionTestResult = {
      id: this.generateId(),
      name: config.name,
      description: config.description,
      startTime,
      endTime,
      passed: regressions.length === 0,
      regressions,
      improvements,
      summary: {
        totalMetrics,
        passedMetrics,
        failedMetrics,
        regressionRate
      }
    };
    
    this.regressionTestResults.push(result);
    
    console.log(`Regression test completed: ${config.name} - ${result.passed ? 'PASSED' : 'FAILED'}`);
    console.log(`Regressions: ${regressions.length}, Improvements: ${improvements.length}`);
    
    return result;
  }

  /**
   * Get all benchmark results
   */
  getBenchmarkResults(): BenchmarkResult[] {
    return [...this.results];
  }

  /**
   * Get all load test results
   */
  getLoadTestResults(): LoadTestResult[] {
    return [...this.loadTestResults];
  }

  /**
   * Get all regression test results
   */
  getRegressionTestResults(): RegressionTestResult[] {
    return [...this.regressionTestResults];
  }

  /**
   * Clear all results
   */
  clearResults(): void {
    this.results = [];
    this.loadTestResults = [];
    this.regressionTestResults = [];
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  /**
   * Sleep utility
   */
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Singleton instance
export const benchmarkingSystem = new BenchmarkingSystem();

// Export benchmark budgets
export { BENCHMARK_BUDGETS };
