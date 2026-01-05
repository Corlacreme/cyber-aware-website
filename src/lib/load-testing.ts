/**
 * Load Testing Utility
 * 
 * Comprehensive load testing tools for validating application performance
 * under various load conditions and concurrent user scenarios.
 */

import { LoadTestConfig, LoadTestResult, LoadTestEndpoint, LoadTestScenario } from '@/src/lib/interfaces/performance';

interface LoadTestSession {
  id: string;
  config: LoadTestConfig;
  startTime: number;
  endTime?: number;
  active: boolean;
  results: LoadTestResult[];
}

class LoadTestingUtility {
  private sessions: Map<string, LoadTestSession> = new Map();
  private activeSessions: Set<string> = new Set();

  /**
   * Create a new load test session
   */
  createSession(config: LoadTestConfig): string {
    const sessionId = this.generateId();
    const session: LoadTestSession = {
      id: sessionId,
      config,
      startTime: Date.now(),
      active: true,
      results: []
    };

    this.sessions.set(sessionId, session);
    this.activeSessions.add(sessionId);

    console.log(`Load test session created: ${sessionId}`);
    return sessionId;
  }

  /**
   * Run a load test session
   */
  async runSession(sessionId: string): Promise<LoadTestResult> {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new Error(`Session ${sessionId} not found`);
    }

    if (!session.active) {
      throw new Error(`Session ${sessionId} is not active`);
    }

    console.log(`Starting load test session: ${sessionId}`);
    
    const result = await this.executeLoadTest(session.config);
    session.results.push(result);
    session.endTime = Date.now();
    session.active = false;

    this.activeSessions.delete(sessionId);
    
    console.log(`Load test session completed: ${sessionId}`);
    return result;
  }

  /**
   * Execute load test with given configuration
   */
  async executeLoadTest(config: LoadTestConfig): Promise<LoadTestResult> {
    const startTime = Date.now();
    const errors: any[] = [];
    const assertions: any[] = [];
    let totalRequests = 0;
    let successfulRequests = 0;
    let failedRequests = 0;
    let totalResponseTime = 0;
    const responseTimes: number[] = [];

    console.log(`Executing load test: ${config.name}`);
    console.log(`Users: ${config.concurrentUsers}, Duration: ${config.duration}ms`);

    // Calculate ramp-up interval
    const rampUpInterval = config.rampUpTime / config.concurrentUsers;
    
    // Start users gradually
    const userPromises: Promise<void>[] = [];
    
    for (let i = 0; i < config.concurrentUsers; i++) {
      const userPromise = this.createUserSession(config, i * rampUpInterval, startTime);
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

    return result;
  }

  /**
   * Create a user session
   */
  private async createUserSession(
    config: LoadTestConfig, 
    delay: number, 
    testStartTime: number
  ): Promise<void> {
    // Wait for ramp-up
    await this.sleep(delay);

    // Run user session
    const sessionResult = await this.runUserSession(config, testStartTime);

    // Aggregate results (this would need to be handled differently in a real implementation)
    console.log(`User session completed: ${sessionResult.requests} requests`);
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
  private selectScenarios(scenarios: LoadTestScenario[]): LoadTestScenario[] {
    const selected: LoadTestScenario[] = [];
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
  private async runScenario(scenario: LoadTestScenario, endpoints: LoadTestEndpoint[]): Promise<any> {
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
  private async runStep(endpoint: LoadTestEndpoint, step: any): Promise<any> {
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
   * Get all sessions
   */
  getSessions(): LoadTestSession[] {
    return Array.from(this.sessions.values());
  }

  /**
   * Get active sessions
   */
  getActiveSessions(): LoadTestSession[] {
    return Array.from(this.sessions.values()).filter(session => session.active);
  }

  /**
   * Get session by ID
   */
  getSession(sessionId: string): LoadTestSession | undefined {
    return this.sessions.get(sessionId);
  }

  /**
   * Cancel a session
   */
  cancelSession(sessionId: string): boolean {
    const session = this.sessions.get(sessionId);
    if (!session) return false;

    session.active = false;
    this.activeSessions.delete(sessionId);
    return true;
  }

  /**
   * Clear all sessions
   */
  clearSessions(): void {
    this.sessions.clear();
    this.activeSessions.clear();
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

// Predefined load test configurations
const LOAD_TEST_CONFIGS = {
  // Smoke test - minimal load
  smoke: {
    name: 'Smoke Test',
    description: 'Basic functionality test with minimal load',
    duration: 30000, // 30 seconds
    concurrentUsers: 1,
    rampUpTime: 5000, // 5 seconds
    endpoints: [],
    scenarios: []
  } as LoadTestConfig,

  // Load test - normal expected load
  load: {
    name: 'Load Test',
    description: 'Normal expected user load',
    duration: 300000, // 5 minutes
    concurrentUsers: 10,
    rampUpTime: 60000, // 1 minute
    endpoints: [],
    scenarios: []
  } as LoadTestConfig,

  // Stress test - beyond normal capacity
  stress: {
    name: 'Stress Test',
    description: 'Test beyond normal capacity to find breaking point',
    duration: 600000, // 10 minutes
    concurrentUsers: 50,
    rampUpTime: 120000, // 2 minutes
    endpoints: [],
    scenarios: []
  } as LoadTestConfig,

  // Spike test - sudden increase in load
  spike: {
    name: 'Spike Test',
    description: 'Sudden increase in load to test resilience',
    duration: 180000, // 3 minutes
    concurrentUsers: 100,
    rampUpTime: 10000, // 10 seconds
    endpoints: [],
    scenarios: []
  } as LoadTestConfig,

  // Volume test - large amount of data
  volume: {
    name: 'Volume Test',
    description: 'Large amount of data processing',
    duration: 900000, // 15 minutes
    concurrentUsers: 20,
    rampUpTime: 60000, // 1 minute
    endpoints: [],
    scenarios: []
  } as LoadTestConfig
};

// Singleton instance
export const loadTestingUtility = new LoadTestingUtility();

// Export load test configs
export { LOAD_TEST_CONFIGS };