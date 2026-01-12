#!/usr/bin/env ts-node

/**
 * Performance Testing Script
 * 
 * Command-line script for running comprehensive performance tests
 * and generating performance reports for the CyberAware application.
 */

import { performanceMonitor, PERFORMANCE_BUDGETS } from '../src/lib/performance-monitor';
import { benchmarkingSystem, BENCHMARK_BUDGETS } from '../src/lib/benchmarking';
import { loadTestingUtility, LOAD_TEST_CONFIGS } from '../src/lib/load-testing';
import { performanceReportGenerator } from '../src/lib/performance-report';
import { BenchmarkConfig, LoadTestConfig } from '../src/lib/interfaces/performance';

interface TestOptions {
  type: 'all' | 'monitoring' | 'benchmarking' | 'load' | 'report';
  duration?: number;
  iterations?: number;
  concurrentUsers?: number;
  output?: 'console' | 'json' | 'html';
  save?: boolean;
}

class PerformanceTestRunner {
  private options: TestOptions;

  constructor(options: TestOptions) {
    this.options = options;
  }

  /**
   * Run performance tests based on configuration
   */
  async run(): Promise<void> {
    console.log('🚀 Starting CyberAware Performance Tests');
    console.log(`Test Type: ${this.options.type}`);
    console.log(`Output Format: ${this.options.output || 'console'}`);
    console.log('='.repeat(50));

    try {
      switch (this.options.type) {
        case 'monitoring':
          await this.runMonitoringTests();
          break;
        case 'benchmarking':
          await this.runBenchmarkingTests();
          break;
        case 'load':
          await this.runLoadTests();
          break;
        case 'report':
          await this.generateReport();
          break;
        case 'all':
        default:
          await this.runAllTests();
          break;
      }

      console.log('✅ Performance tests completed successfully');
    } catch (error) {
      console.error('❌ Performance tests failed:', error);
      process.exit(1);
    }
  }

  /**
   * Run monitoring tests
   */
  private async runMonitoringTests(): Promise<void> {
    console.log('📊 Running Performance Monitoring Tests...');

    // Start monitoring
    performanceMonitor.startMonitoring();

    // Generate some test metrics
    this.generateTestMetrics();

    // Wait for monitoring period
    const duration = this.options.duration || 30000; // 30 seconds
    console.log(`Monitoring for ${duration / 1000} seconds...`);
    await this.sleep(duration);

    // Get metrics and validate
    const metrics = performanceMonitor.getMetrics();
    const summary = performanceMonitor.getSummary();

    console.log('📈 Performance Summary:');
    console.log(`  - Total Metrics: ${summary.totalMetrics}`);
    console.log(`  - Average LCP: ${summary.averageLCP.toFixed(0)}ms`);
    console.log(`  - Average FID: ${summary.averageFID.toFixed(0)}ms`);
    console.log(`  - Average CLS: ${summary.averageCLS.toFixed(3)}`);
    console.log(`  - Memory Usage: ${(summary.memoryUsage / 1024 / 1024).toFixed(2)}MB`);

    // Validate against budgets
    this.validatePerformanceBudgets(summary);

    // Stop monitoring
    performanceMonitor.stopMonitoring();
  }

  /**
   * Run benchmarking tests
   */
  private async runBenchmarkingTests(): Promise<void> {
    console.log('⚡ Running Benchmark Tests...');

    const iterations = this.options.iterations || 5;
    const duration = this.options.duration || 2000; // 2 seconds per iteration

    // CPU benchmark
    console.log('Testing CPU performance...');
    const cpuConfig: BenchmarkConfig = {
      name: 'CPU Benchmark',
      description: 'CPU intensive operations benchmark',
      duration,
      iterations,
      thresholds: {
        LCP: 3000,
        FID: 200
      }
    };

    const cpuResult = await benchmarkingSystem.runBenchmark(cpuConfig);
    console.log(`CPU Benchmark: ${cpuResult.passed ? '✅ PASSED' : '❌ FAILED'}`);
    console.log(`  - Duration: ${cpuResult.duration}ms`);
    console.log(`  - Iterations: ${cpuResult.iterations}`);
    console.log(`  - Violations: ${cpuResult.violations.length}`);

    // Memory benchmark
    console.log('Testing memory performance...');
    const memoryConfig: BenchmarkConfig = {
      name: 'Memory Benchmark',
      description: 'Memory allocation and garbage collection benchmark',
      duration,
      iterations,
      thresholds: {
        MEMORY_USAGE: 150 * 1024 * 1024 // 150MB
      }
    };

    const memoryResult = await benchmarkingSystem.runBenchmark(memoryConfig);
    console.log(`Memory Benchmark: ${memoryResult.passed ? '✅ PASSED' : '❌ FAILED'}`);
    console.log(`  - Duration: ${memoryResult.duration}ms`);
    console.log(`  - Memory violations: ${memoryResult.violations.length}`);
  }

  /**
   * Run load tests
   */
  private async runLoadTests(): Promise<void> {
    console.log('🔥 Running Load Tests...');

    const concurrentUsers = this.options.concurrentUsers || 10;
    const duration = this.options.duration || 60000; // 1 minute

    // Create load test configuration
    const loadConfig: LoadTestConfig = {
      name: 'Performance Load Test',
      description: 'Load test with configurable concurrent users',
      duration,
      concurrentUsers,
      rampUpTime: 30000, // 30 seconds ramp-up
      endpoints: [
        {
          url: 'https://api.example.com/health',
          method: 'GET',
          expectedStatus: [200],
          timeout: 5000
        }
      ],
      scenarios: [
        {
          name: 'Basic Load Scenario',
          weight: 1,
          steps: [
            {
              endpoint: 'https://api.example.com/health',
              delay: 1000,
              thinkTime: 500
            }
          ]
        }
      ]
    };

    console.log(`Testing with ${concurrentUsers} concurrent users for ${duration / 1000}s...`);

    try {
      const result = await loadTestingUtility.executeLoadTest(loadConfig);
      console.log(`Load Test: ${result.passed ? '✅ PASSED' : '❌ FAILED'}`);
      console.log(`  - Total Requests: ${result.totalRequests}`);
      console.log(`  - Success Rate: ${((result.successfulRequests / result.totalRequests) * 100).toFixed(2)}%`);
      console.log(`  - Error Rate: ${result.errorRate.toFixed(2)}%`);
      console.log(`  - Average Response Time: ${result.averageResponseTime.toFixed(2)}ms`);
      console.log(`  - Throughput: ${result.throughput.toFixed(2)} req/s`);
    } catch (error) {
      console.error('Load test failed:', error);
    }
  }

  /**
   * Generate performance report
   */
  private async generateReport(): Promise<void> {
    console.log('📋 Generating Performance Report...');

    const report = await performanceReportGenerator.generateReport();

    console.log('📊 Performance Report Summary:');
    console.log(`  - Overall Score: ${report.summary.overallScore}/100`);
    console.log(`  - Status: ${report.summary.status.toUpperCase()}`);
    console.log(`  - Critical Issues: ${report.summary.criticalIssues}`);
    console.log(`  - Warnings: ${report.summary.warnings}`);
    console.log(`  - Improvements: ${report.summary.improvements}`);

    // Output report
    const outputFormat = this.options.output || 'console';

    switch (outputFormat) {
      case 'json':
        const jsonReport = performanceReportGenerator.exportJSON(report);
        if (this.options.save) {
          await this.saveToFile('performance-report.json', jsonReport);
        } else {
          console.log(jsonReport);
        }
        break;

      case 'html':
        const htmlReport = performanceReportGenerator.generateHTMLReport(report);
        if (this.options.save) {
          await this.saveToFile('performance-report.html', htmlReport);
        } else {
          console.log(htmlReport);
        }
        break;

      case 'console':
      default:
        this.printConsoleReport(report);
        break;
    }
  }

  /**
   * Run all performance tests
   */
  private async runAllTests(): Promise<void> {
    console.log('🎯 Running Complete Performance Test Suite...');

    await this.runMonitoringTests();
    console.log('\n' + '='.repeat(50) + '\n');

    await this.runBenchmarkingTests();
    console.log('\n' + '='.repeat(50) + '\n');

    await this.runLoadTests();
    console.log('\n' + '='.repeat(50) + '\n');

    await this.generateReport();
  }

  /**
   * Generate test metrics for monitoring
   */
  private generateTestMetrics(): void {
    const now = Date.now();

    // Generate LCP metrics
    for (let i = 0; i < 10; i++) {
      performanceMonitor.recordMetric({
        name: 'LCP',
        value: 2000 + Math.random() * 1000, // 2-3 seconds
        timestamp: now + i * 1000,
        type: 'timing'
      });
    }

    // Generate FID metrics
    for (let i = 0; i < 10; i++) {
      performanceMonitor.recordMetric({
        name: 'FID',
        value: 50 + Math.random() * 100, // 50-150ms
        timestamp: now + i * 1000,
        type: 'timing'
      });
    }

    // Generate CLS metrics
    for (let i = 0; i < 10; i++) {
      performanceMonitor.recordMetric({
        name: 'CLS',
        value: 0.05 + Math.random() * 0.1, // 0.05-0.15
        timestamp: now + i * 1000,
        type: 'layout-shift'
      });
    }

    // Generate memory metrics
    for (let i = 0; i < 10; i++) {
      performanceMonitor.recordMetric({
        name: 'Memory_Used',
        value: 50 * 1024 * 1024 + Math.random() * 50 * 1024 * 1024, // 50-100MB
        timestamp: now + i * 1000,
        type: 'memory'
      });
    }
  }

  /**
   * Validate performance against budgets
   */
  private validatePerformanceBudgets(summary: any): void {
    console.log('\n🔍 Validating Performance Budgets:');

    const budgets = [
      { name: 'LCP', value: summary.averageLCP, budget: PERFORMANCE_BUDGETS.LCP, unit: 'ms' },
      { name: 'FID', value: summary.averageFID, budget: PERFORMANCE_BUDGETS.FID, unit: 'ms' },
      { name: 'CLS', value: summary.averageCLS, budget: PERFORMANCE_BUDGETS.CLS, unit: '' },
      { name: 'Memory', value: summary.memoryUsage, budget: PERFORMANCE_BUDGETS.MEMORY_USAGE, unit: 'bytes' }
    ];

    budgets.forEach(budget => {
      const status = budget.value <= budget.budget ? '✅' : '❌';
      const unit = budget.unit === 'bytes' ? ` (${(budget.value / 1024 / 1024).toFixed(2)}MB)` : ` ${budget.unit}`;
      console.log(`  ${status} ${budget.name}: ${budget.value.toFixed(2)}${unit} (budget: ${budget.budget}${budget.unit === 'bytes' ? ` (${budget.budget / 1024 / 1024}MB)` : ''})`);
    });
  }

  /**
   * Print console report
   */
  private printConsoleReport(report: any): void {
    console.log('\n📋 Performance Report Details:');
    console.log('\n📊 Core Web Vitals:');
    Object.entries(report.coreWebVitals).forEach(([metric, data]: [string, any]) => {
      const status = data.status === 'passed' ? '✅' : data.status === 'warning' ? '⚠️' : '❌';
      console.log(`  ${status} ${metric}: ${data.value}${data.target === PERFORMANCE_BUDGETS.LCP || data.target === PERFORMANCE_BUDGETS.FID ? 'ms' : ''} (target: ${data.target}${data.target === PERFORMANCE_BUDGETS.LCP || data.target === PERFORMANCE_BUDGETS.FID ? 'ms' : ''})`);
    });

    console.log('\n💡 Top Recommendations:');
    report.recommendations.slice(0, 3).forEach((rec: any, index: number) => {
      console.log(`  ${index + 1}. ${rec.title} (${rec.priority.toUpperCase()})`);
      console.log(`     ${rec.description}`);
    });

    console.log('\n✅ Validation Results:');
    report.validationResults.forEach((result: any) => {
      const status = result.passed ? '✅' : '❌';
      console.log(`  ${status} ${result.test}: ${result.details}`);
    });
  }

  /**
   * Save content to file
   */
  private async saveToFile(filename: string, content: string): Promise<void> {
    const fs = await import('fs/promises');
    await fs.writeFile(filename, content);
    console.log(`📄 Report saved to ${filename}`);
  }

  /**
   * Sleep utility
   */
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// CLI Interface
if (require.main === module) {
  const args = process.argv.slice(2);
  const options: TestOptions = {
    type: 'all',
    duration: undefined,
    iterations: undefined,
    concurrentUsers: undefined,
    output: 'console',
    save: false
  };

  // Parse command line arguments
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    switch (arg) {
      case '--type':
        options.type = args[++i] as TestOptions['type'];
        break;
      case '--duration':
        options.duration = parseInt(args[++i]);
        break;
      case '--iterations':
        options.iterations = parseInt(args[++i]);
        break;
      case '--users':
        options.concurrentUsers = parseInt(args[++i]);
        break;
      case '--output':
        options.output = args[++i] as TestOptions['output'];
        break;
      case '--save':
        options.save = true;
        break;
      case '--help':
      case '-h':
        console.log(`
CyberAware Performance Testing Tool

Usage: ts-node scripts/performance-test.ts [options]

Options:
  --type <type>        Test type: all|monitoring|benchmarking|load|report (default: all)
  --duration <ms>      Test duration in milliseconds
  --iterations <num>   Number of benchmark iterations
  --users <num>        Number of concurrent users for load testing
  --output <format>    Output format: console|json|html (default: console)
  --save               Save output to file
  --help, -h           Show this help message

Examples:
  ts-node scripts/performance-test.ts --type monitoring --duration 60000
  ts-node scripts/performance-test.ts --type benchmarking --iterations 10
  ts-node scripts/performance-test.ts --type load --users 50 --output html
  ts-node scripts/performance-test.ts --type report --output json --save
        `);
        process.exit(0);
        break;
    }
  }

  // Run tests
  const runner = new PerformanceTestRunner(options);
  runner.run().catch(console.error);
}

export { PerformanceTestRunner };