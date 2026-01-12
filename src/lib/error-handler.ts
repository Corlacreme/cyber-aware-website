// src/lib/error-handler.ts

export interface SecurityError extends Error {
  code: string;
  statusCode: number;
  details?: any;
  timestamp: string;
  requestId?: string;
}

export class SecurityErrorHandler {
  private static instance: SecurityErrorHandler;
  private requestCounter = 0;

  static getInstance(): SecurityErrorHandler {
    if (!SecurityErrorHandler.instance) {
      SecurityErrorHandler.instance = new SecurityErrorHandler();
    }
    return SecurityErrorHandler.instance;
  }

  /**
   * Create a standardized security error
   */
  createError(
    message: string,
    code: string,
    statusCode: number,
    details?: any,
    originalError?: Error
  ): SecurityError {
    const error: SecurityError = {
      name: "SecurityError",
      message,
      code,
      statusCode,
      details,
      timestamp: new Date().toISOString(),
      requestId: this.generateRequestId(),
    };

    if (originalError) {
      error.stack = originalError.stack;
    }

    return error;
  }

  /**
   * Handle and log errors consistently
   */
  handleError(error: Error | SecurityError, context: string): SecurityError {
    const securityError = this.isSecurityError(error) ? error : this.wrapError(error, context);
    
    // Log error details
    this.logError(securityError, context);
    
    // Return sanitized error for client
    return this.sanitizeError(securityError);
  }

  /**
   * Create validation error
   */
  createValidationError(field: string, message: string): SecurityError {
    return this.createError(
      `Validation failed for field: ${field}`,
      "VALIDATION_ERROR",
      400,
      { field, message }
    );
  }

  /**
   * Create API error
   */
  createAPIError(service: string, message: string, details?: any): SecurityError {
    return this.createError(
      `API Error in ${service}: ${message}`,
      "API_ERROR",
      500,
      { service, details }
    );
  }

  /**
   * Create rate limit error
   */
  createRateLimitError(limit: number, windowMs: number): SecurityError {
    return this.createError(
      `Rate limit exceeded. Limit: ${limit} requests per ${windowMs}ms`,
      "RATE_LIMIT_EXCEEDED",
      429,
      { limit, windowMs }
    );
  }

  /**
   * Create timeout error
   */
  createTimeoutError(service: string, timeout: number): SecurityError {
    return this.createError(
      `Request to ${service} timed out after ${timeout}ms`,
      "TIMEOUT_ERROR",
      504,
      { service, timeout }
    );
  }

  /**
   * Create authentication error
   */
  createAuthError(message: string): SecurityError {
    return this.createError(
      `Authentication failed: ${message}`,
      "AUTH_ERROR",
      401,
      { message }
    );
  }

  /**
   * Create authorization error
   */
  createAuthzError(message: string): SecurityError {
    return this.createError(
      `Authorization failed: ${message}`,
      "AUTHZ_ERROR",
      403,
      { message }
    );
  }

  // Private methods

  private isSecurityError(error: Error | SecurityError): error is SecurityError {
    return "code" in error && "statusCode" in error;
  }

  private wrapError(error: Error, context: string): SecurityError {
    return this.createError(
      `Unexpected error in ${context}: ${error.message}`,
      "UNEXPECTED_ERROR",
      500,
      { context },
      error
    );
  }

  private sanitizeError(error: SecurityError): SecurityError {
    // Remove sensitive information from error details
    const sanitizedDetails = error.details ? { ...error.details } : undefined;
    
    if (sanitizedDetails) {
      // Remove potentially sensitive fields
      delete sanitizedDetails.stack;
      delete sanitizedDetails.trace;
      delete sanitizedDetails.password;
      delete sanitizedDetails.token;
      delete sanitizedDetails.apiKey;
    }

    return {
      ...error,
      details: sanitizedDetails,
      stack: undefined, // Don't expose stack traces to clients
    };
  }

  private logError(error: SecurityError, context: string): void {
    const logEntry = {
      timestamp: error.timestamp,
      level: this.getLogLevel(error.statusCode),
      context,
      error: {
        name: error.name,
        message: error.message,
        code: error.code,
        statusCode: error.statusCode,
        requestId: error.requestId,
        details: error.details,
      },
    };

    // Log to console (in production, this could be sent to a logging service)
    console.error(JSON.stringify(logEntry, null, 2));
  }

  private getLogLevel(statusCode: number): string {
    if (statusCode >= 500) return "ERROR";
    if (statusCode >= 400) return "WARN";
    return "INFO";
  }

  private generateRequestId(): string {
    this.requestCounter++;
    const timestamp = Date.now().toString(36);
    const counter = this.requestCounter.toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    return `req_${timestamp}_${counter}_${random}`;
  }
}

// Export singleton instance
export const errorManager = SecurityErrorHandler.getInstance();

/**
 * Async error wrapper for API routes
 */
export function withErrorHandling<T extends (...args: any[]) => Promise<any>>(
  fn: T,
  context: string
): T {
  return (async (...args: any[]) => {
    try {
      return await fn(...args);
    } catch (error) {
      const securityError = errorManager.handleError(error as Error, context);
      throw securityError;
    }
  }) as T;
}

/**
 * Validation middleware for API routes
 */
export function validateRequest<T>(
  data: any,
  validators: Array<(data: any) => { isValid: boolean; error?: string }>
): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const validator of validators) {
    const result = validator(data);
    if (!result.isValid) {
      errors.push(result.error || "Validation failed");
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Rate limiting utility
 */
export class RateLimiter {
  private requests = new Map<string, number[]>();
  private limit: number;
  private windowMs: number;

  constructor(limit: number, windowMs: number) {
    this.limit = limit;
    this.windowMs = windowMs;
  }

  checkRateLimit(identifier: string): { allowed: boolean; resetTime?: number } {
    const now = Date.now();
    const windowStart = now - this.windowMs;
    
    if (!this.requests.has(identifier)) {
      this.requests.set(identifier, []);
    }

    const userRequests = this.requests.get(identifier)!;
    
    // Remove old requests outside the window
    const validRequests = userRequests.filter(timestamp => timestamp > windowStart);
    this.requests.set(identifier, validRequests);

    if (validRequests.length >= this.limit) {
      const oldestRequest = validRequests[0];
      const resetTime = oldestRequest + this.windowMs;
      return { allowed: false, resetTime };
    }

    // Add current request
    validRequests.push(now);
    return { allowed: true };
  }
}

/**
 * Performance monitoring decorator
 */
export function monitorPerformance(operation: string) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: any[]) {
      const startTime = Date.now();
      const requestId = errorManager["generateRequestId"]();
      
      try {
        console.log(`[PERF] ${operation} started (Request: ${requestId})`);
        const result = await originalMethod.apply(this, args);
        const duration = Date.now() - startTime;
        console.log(`[PERF] ${operation} completed in ${duration}ms (Request: ${requestId})`);
        return result;
      } catch (error) {
        const duration = Date.now() - startTime;
        console.error(`[PERF] ${operation} failed after ${duration}ms (Request: ${requestId})`);
        throw error;
      }
    };

    return descriptor;
  };
}