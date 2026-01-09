// src/lib/chatbot/error-handler.ts
// Comprehensive error handling and monitoring for the chatbot system

import type { ChatbotError, ChatbotMetrics } from "@/lib/interfaces/chatbot";

/**
 * Error handler for chatbot system with comprehensive logging and monitoring
 */
export class ChatbotErrorHandler {
  private static readonly ERROR_CATEGORIES = {
    SYSTEM: 'system',
    NETWORK: 'network',
    VALIDATION: 'validation',
    RATE_LIMIT: 'rate_limit',
    AUTHENTICATION: 'authentication',
    CONTENT_FILTER: 'content_filter',
    FALLBACK: 'fallback'
  };

  private static readonly SEVERITY_LEVELS = {
    INFO: 'info',
    WARNING: 'warning',
    ERROR: 'error',
    CRITICAL: 'critical'
  };

  private errorLog: ChatbotError[] = [];
  private metrics: ChatbotMetrics;

  constructor(metrics: ChatbotMetrics) {
    this.metrics = metrics;
  }

  /**
   * Handle and categorize errors
   */
  handleError(error: any, context: string, severity: string = 'error'): ChatbotError {
    const chatbotError = this.createError(error, context, severity);
    
    // Log error
    this.logError(chatbotError);
    
    // Update metrics
    this.updateMetrics(chatbotError);
    
    // Determine response based on error type
    return this.handleErrorResponse(chatbotError);
  }

  /**
   * Create standardized error object
   */
  private createError(error: any, context: string, severity: string): ChatbotError {
    const errorId = this.generateErrorId();
    const timestamp = Date.now();
    
    let code = 'UNKNOWN_ERROR';
    let message = 'An unexpected error occurred';
    let suggestedAction = 'Please try again or contact support if the problem persists';

    // Categorize error
    if (error.code) {
      code = error.code;
    } else if (error.message) {
      code = this.categorizeError(error.message);
    }

    // Extract meaningful message
    if (error.message) {
      message = error.message;
    } else if (typeof error === 'string') {
      message = error;
    }

    // Determine suggested action
    suggestedAction = this.getSuggestedAction(code, severity);

    return {
      code,
      message,
      severity: severity as 'info' | 'warning' | 'error' | 'critical',
      timestamp,
      requestId: error.requestId || errorId,
      context: {
        ...error.context,
        component: context,
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString()
      },
      suggestedAction
    };
  }

  /**
   * Categorize error based on message content
   */
  private categorizeError(message: string): string {
    const msg = message.toLowerCase();
    
    if (msg.includes('network') || msg.includes('timeout') || msg.includes('connection')) {
      return 'NETWORK_ERROR';
    } else if (msg.includes('rate limit') || msg.includes('too many requests')) {
      return 'RATE_LIMIT_EXCEEDED';
    } else if (msg.includes('unauthorized') || msg.includes('authentication')) {
      return 'AUTHENTICATION_FAILED';
    } else if (msg.includes('validation') || msg.includes('invalid')) {
      return 'VALIDATION_ERROR';
    } else if (msg.includes('content filter') || msg.includes('blocked')) {
      return 'CONTENT_FILTER_BLOCKED';
    } else if (msg.includes('not found') || msg.includes('404')) {
      return 'RESOURCE_NOT_FOUND';
    } else if (msg.includes('server') || msg.includes('500')) {
      return 'SERVER_ERROR';
    } else {
      return 'UNKNOWN_ERROR';
    }
  }

  /**
   * Get suggested action based on error type and severity
   */
  private getSuggestedAction(errorCode: string, severity: string): string {
    switch (errorCode) {
      case 'NETWORK_ERROR':
        return 'Check your internet connection and try again. If the problem persists, there may be a temporary service outage.';
      
      case 'RATE_LIMIT_EXCEEDED':
        return 'You have exceeded the request limit. Please wait a few minutes before trying again.';
      
      case 'AUTHENTICATION_FAILED':
        return 'Please check your API credentials and ensure they are valid and up to date.';
      
      case 'VALIDATION_ERROR':
        return 'Please check your input and ensure it meets the required format.';
      
      case 'CONTENT_FILTER_BLOCKED':
        return 'The content was blocked by our safety filters. Please rephrase your request to focus on educational cybersecurity topics.';
      
      case 'RESOURCE_NOT_FOUND':
        return 'The requested resource was not found. Please check the URL or try a different query.';
      
      case 'SERVER_ERROR':
        return 'There is a temporary server issue. Please try again in a few minutes.';
      
      default:
        if (severity === 'critical') {
          return 'This is a critical error. Please contact technical support immediately.';
        } else {
          return 'An unexpected error occurred. Please try again or contact support if the problem persists.';
        }
    }
  }

  /**
   * Log error to console and storage
   */
  private logError(error: ChatbotError): void {
    // Add to error log
    this.errorLog.push(error);
    
    // Limit error log size
    if (this.errorLog.length > 1000) {
      this.errorLog = this.errorLog.slice(-500);
    }

    // Log to console with appropriate level
    const logMessage = `[${error.severity.toUpperCase()}] ${error.code}: ${error.message}`;
    
    switch (error.severity) {
      case 'critical':
        console.error(logMessage, error);
        break;
      case 'error':
        console.error(logMessage, error);
        break;
      case 'warning':
        console.warn(logMessage, error);
        break;
      case 'info':
        console.info(logMessage, error);
        break;
    }

    // Store in localStorage for debugging
    try {
      const storedErrors = JSON.parse(localStorage.getItem('chatbot_errors') || '[]');
      storedErrors.push(error);
      
      // Keep only last 100 errors
      if (storedErrors.length > 100) {
        storedErrors.splice(0, storedErrors.length - 100);
      }
      
      localStorage.setItem('chatbot_errors', JSON.stringify(storedErrors));
    } catch (e) {
      console.warn('Failed to store error log:', e);
    }
  }

  /**
   * Update metrics based on error
   */
  private updateMetrics(error: ChatbotError): void {
    this.metrics.errorRate = this.calculateErrorRate();
    
    // Update specific error counters
    switch (error.code) {
      case 'NETWORK_ERROR':
        this.metrics.llmUsage.failedCalls++;
        break;
      case 'RATE_LIMIT_EXCEEDED':
        // Could track rate limit specific metrics
        break;
      case 'AUTHENTICATION_FAILED':
        // Could track auth specific metrics
        break;
    }
  }

  /**
   * Calculate error rate
   */
  private calculateErrorRate(): number {
    const totalRequests = this.metrics.totalRequests;
    const errorCount = this.errorLog.length;
    
    return totalRequests > 0 ? (errorCount / totalRequests) * 100 : 0;
  }

  /**
   * Handle error response generation
   */
  private handleErrorResponse(error: ChatbotError): ChatbotError {
    // For critical errors, return the error as-is
    if (error.severity === 'critical') {
      return error;
    }

    // For less severe errors, provide user-friendly message
    const userMessage = this.generateUserMessage(error);
    
    return {
      ...error,
      message: userMessage
    };
  }

  /**
   * Generate user-friendly error message
   */
  private generateUserMessage(error: ChatbotError): string {
    switch (error.code) {
      case 'NETWORK_ERROR':
        return "I'm having trouble connecting to our servers. Please check your internet connection and try again.";
      
      case 'RATE_LIMIT_EXCEEDED':
        return "I'm currently experiencing high demand. Please wait a moment and try again.";
      
      case 'AUTHENTICATION_FAILED':
        return "I'm unable to access some services at the moment. Let me provide you with general cybersecurity guidance instead.";
      
      case 'VALIDATION_ERROR':
        return "I didn't understand your request. Could you please rephrase it or try a different question?";
      
      case 'CONTENT_FILTER_BLOCKED':
        return "I can only provide educational content related to cybersecurity. Let me help you with a cybersecurity-related topic instead.";
      
      case 'RESOURCE_NOT_FOUND':
        return "I don't have information on that specific topic. Let me suggest some related cybersecurity topics you might find helpful.";
      
      case 'SERVER_ERROR':
        return "There's a temporary issue with our services. Let me provide you with some general cybersecurity information while we resolve this.";
      
      default:
        return "I'm experiencing some technical difficulties. Let me provide you with some general cybersecurity guidance.";
    }
  }

  /**
   * Generate error report
   */
  generateErrorReport(timeRange?: { start: number; end: number }): {
    summary: {
      totalErrors: number;
      errorRate: number;
      topErrors: Array<{ code: string; count: number; percentage: number }>;
      severityBreakdown: Record<string, number>;
    };
    details: ChatbotError[];
    recommendations: string[];
  } {
    const errors = timeRange 
      ? this.errorLog.filter(e => e.timestamp >= timeRange.start && e.timestamp <= timeRange.end)
      : this.errorLog;

    // Calculate summary statistics
    const totalErrors = errors.length;
    const errorRate = this.calculateErrorRate();
    
    // Count errors by code
    const errorCounts = new Map<string, number>();
    for (const error of errors) {
      errorCounts.set(error.code, (errorCounts.get(error.code) || 0) + 1);
    }
    
    // Get top errors
    const topErrors = Array.from(errorCounts.entries())
      .map(([code, count]) => ({
        code,
        count,
        percentage: Math.round((count / totalErrors) * 100)
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Severity breakdown
    const severityBreakdown = {
      info: errors.filter(e => e.severity === 'info').length,
      warning: errors.filter(e => e.severity === 'warning').length,
      error: errors.filter(e => e.severity === 'error').length,
      critical: errors.filter(e => e.severity === 'critical').length
    };

    // Generate recommendations
    const recommendations = this.generateRecommendations(errors, errorCounts);

    return {
      summary: {
        totalErrors,
        errorRate,
        topErrors,
        severityBreakdown
      },
      details: errors,
      recommendations
    };
  }

  /**
   * Generate recommendations based on error patterns
   */
  private generateRecommendations(errors: ChatbotError[], errorCounts: Map<string, number>): string[] {
    const recommendations: string[] = [];

    // Check for network errors
    const networkErrors = errorCounts.get('NETWORK_ERROR') || 0;
    if (networkErrors > 10) {
      recommendations.push("Consider implementing better network error handling and retry mechanisms.");
    }

    // Check for rate limit errors
    const rateLimitErrors = errorCounts.get('RATE_LIMIT_EXCEEDED') || 0;
    if (rateLimitErrors > 5) {
      recommendations.push("Review and optimize rate limiting configuration to handle higher traffic.");
    }

    // Check for authentication errors
    const authErrors = errorCounts.get('AUTHENTICATION_FAILED') || 0;
    if (authErrors > 0) {
      recommendations.push("Verify API credentials and authentication mechanisms are working correctly.");
    }

    // Check for content filter errors
    const contentErrors = errorCounts.get('CONTENT_FILTER_BLOCKED') || 0;
    if (contentErrors > 10) {
      recommendations.push("Review content filtering rules to ensure they're not too restrictive for legitimate educational content.");
    }

    // Check for critical errors
    const criticalErrors = errors.filter(e => e.severity === 'critical').length;
    if (criticalErrors > 0) {
      recommendations.push("Address critical errors immediately as they may indicate serious system issues.");
    }

    if (recommendations.length === 0) {
      recommendations.push("Error rates are within acceptable limits. Continue monitoring for any changes.");
    }

    return recommendations;
  }

  /**
   * Clear error log
   */
  clearErrorLog(): void {
    this.errorLog = [];
    localStorage.removeItem('chatbot_errors');
  }

  /**
   * Get error statistics
   */
  getErrorStats(): {
    totalErrors: number;
    recentErrors: number;
    errorRate: number;
    lastErrorTime: number | null;
  } {
    const totalErrors = this.errorLog.length;
    const recentErrors = this.errorLog.filter(e => e.timestamp > Date.now() - 600000).length; // Last 10 minutes
    const lastErrorTime = totalErrors > 0 ? Math.max(...this.errorLog.map(e => e.timestamp)) : null;

    return {
      totalErrors,
      recentErrors,
      errorRate: this.calculateErrorRate(),
      lastErrorTime
    };
  }

  /**
   * Generate unique error ID
   */
  private generateErrorId(): string {
    return 'err_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Export error log for debugging
   */
  exportErrorLog(): string {
    return JSON.stringify({
      exportTime: new Date().toISOString(),
      totalErrors: this.errorLog.length,
      errors: this.errorLog
    }, null, 2);
  }

  /**
   * Import error log for analysis
   */
  importErrorLog(data: string): void {
    try {
      const parsed = JSON.parse(data);
      if (parsed.errors && Array.isArray(parsed.errors)) {
        this.errorLog = parsed.errors;
      }
    } catch (error) {
      console.error('Failed to import error log:', error);
    }
  }
}

/**
 * Global error handler instance
 */
export const chatbotErrorHandler = new ChatbotErrorHandler({
  totalRequests: 0,
  cacheHitRate: 0,
  averageResponseTime: 0,
  errorRate: 0,
  llmUsage: {
    totalCalls: 0,
    successfulCalls: 0,
    failedCalls: 0,
    averageTokens: 0,
    totalCost: 0
  },
  userEngagement: {
    activeSessions: 0,
    averageSessionDuration: 0,
    userSatisfaction: 0,
    topicsDistribution: {}
  }
});