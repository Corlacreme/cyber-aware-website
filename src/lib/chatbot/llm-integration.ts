// src/lib/chatbot/llm-integration.ts
// OpenRouter LLM integration with adaptive rate limiting and cost optimization

import { llmService } from "./llm-config";
import type { ResponseResult, ResponseMechanism, ChatbotError } from "@/lib/interfaces/chatbot";

/**
 * LLM integration service with adaptive rate limiting and cost optimization
 */
export class LLMIntegrationService {
  private rateLimiter: RateLimiter;
  private costTracker: CostTracker;
  private retryAttempts = 3;
  private retryDelay = 1000;

  constructor() {
    this.rateLimiter = new RateLimiter(60, 60000); // 60 requests per minute
    this.costTracker = new CostTracker();
  }

  /**
   * Generate response using LLM with intelligent fallbacks
   */
  async generateResponse(
    query: string, 
    userContext?: any,
    options?: {
      maxTokens?: number;
      temperature?: number;
      model?: string;
      customTTL?: number;
    }
  ): Promise<ResponseResult> {
    const startTime = Date.now();
    
    try {
      // Check rate limits
      if (!this.rateLimiter.isAllowed(this.getUserId(userContext))) {
        throw new Error('Rate limit exceeded');
      }

      // Generate response with context injection
      const response = await this.generateWithContext(query, userContext, options);
      
      const responseTime = Date.now() - startTime;
      
      // Track successful request
      this.costTracker.recordSuccess(response.usage?.total_tokens || 0);
      this.rateLimiter.recordRequest(this.getUserId(userContext));

      const mechanism: ResponseMechanism = {
        type: 'llm',
        priority: 4,
        confidence: 0.9,
        responseTime,
        cost: this.calculateCost(response.usage?.total_tokens || 0),
        metadata: {
          model: options?.model || 'default',
          tokensUsed: response.usage?.total_tokens || 0,
          contextInjected: !!userContext
        }
      };

      const result: ResponseResult = {
        content: response.content,
        mechanism,
        metadata: {
          timestamp: Date.now(),
          qualityScore: 90,
          educationalValue: 95,
          topicRelevance: 90,
          userSatisfaction: 85
        },
        followUp: this.generateFollowUpSuggestions(query, response.content),
        resources: this.generateResourceSuggestions(query)
      };

      return result;

    } catch (error) {
      // Handle different types of errors
      const errorResult = this.handleLLMError(error, query, startTime);
      
      // Record failure
      this.costTracker.recordFailure();
      this.rateLimiter.recordFailure(this.getUserId(userContext));

      return errorResult;
    }
  }

  /**
   * Generate response with context injection
   */
  private async generateWithContext(
    query: string,
    userContext: any,
    options?: {
      maxTokens?: number;
      temperature?: number;
      model?: string;
      customTTL?: number;
    }
  ): Promise<{ content: string; usage?: any }> {
    // Build context prompt
    const contextPrompt = this.buildContextPrompt(userContext, query);
    
    // Build system prompt with educational focus
    const systemPrompt = this.buildSystemPrompt(userContext);
    
    // Generate response with retries
    for (let attempt = 0; attempt < this.retryAttempts; attempt++) {
      try {
        const response = await llmService.generateText(contextPrompt, {
          systemPrompt,
          maxTokens: options?.maxTokens || 1000,
          temperature: options?.temperature || 0.7,
          model: options?.model
        });

        return { content: response };

      } catch (error) {
        if (attempt === this.retryAttempts - 1) {
          throw error;
        }
        
        // Wait before retry
        await this.delay(this.retryDelay * (attempt + 1));
      }
    }

    throw new Error('LLM service unavailable');
  }

  /**
   * Build context prompt with user information
   */
  private buildContextPrompt(userContext: any, query: string): string {
    let context = "You are a cybersecurity education expert. ";

    if (userContext) {
      const { preferences, progress, interactionHistory } = userContext;
      
      context += `The user is at ${preferences.learningLevel} level and is interested in ${preferences.topicsOfInterest.join(', ')}. `;
      
      if (progress.masteredTopics.length > 0) {
        context += `They have mastered: ${progress.masteredTopics.join(', ')}. `;
      }
      
      if (progress.improvementAreas.length > 0) {
        context += `They are working on: ${progress.improvementAreas.join(', ')}. `;
      }
      
      if (interactionHistory.topics.length > 0) {
        context += `Previous topics discussed: ${interactionHistory.topics.slice(-3).join(', ')}. `;
      }
    }

    context += `\n\nUser question: ${query}`;
    context += `\n\nProvide a helpful, educational response focused on cybersecurity best practices.`;
    
    return context;
  }

  /**
   * Build system prompt with educational constraints
   */
  private buildSystemPrompt(userContext: any): string {
    let prompt = `You are an AI cybersecurity education assistant. Your primary goal is to educate users about cybersecurity best practices.

IMPORTANT RULES:
1. Only provide educational content related to cybersecurity
2. Do not generate or assist with any malicious activities
3. Focus on defensive security practices
4. Adapt your response to the user's learning level
5. Provide practical, actionable advice
6. Cite reliable sources when possible
7. Encourage good security habits

`;

    if (userContext?.preferences?.learningLevel === 'beginner') {
      prompt += `The user is a beginner, so use simple language and explain concepts clearly.
`;
    } else if (userContext?.preferences?.learningLevel === 'advanced') {
      prompt += `The user is advanced, so you can use technical terms and provide in-depth analysis.
`;
    }

    prompt += `ALWAYS prioritize user education and safety over providing quick answers.`;

    return prompt;
  }

  /**
   * Handle LLM errors with appropriate fallbacks
   */
  private handleLLMError(error: any, query: string, startTime: number): ResponseResult {
    const responseTime = Date.now() - startTime;
    const errorCode = this.classifyError(error);

    let fallbackMessage = "I'm having trouble accessing the latest information. Let me provide you with some general guidance based on established cybersecurity principles.";

    switch (errorCode) {
      case 'rate_limit':
        fallbackMessage = "I'm currently experiencing high demand. Let me share some fundamental cybersecurity principles while I reconnect.";
        break;
      case 'timeout':
        fallbackMessage = "The response is taking longer than expected. In the meantime, here are some basic security practices you can implement immediately.";
        break;
      case 'authentication':
        fallbackMessage = "I'm unable to access the AI service at the moment. Let me provide you with reliable cybersecurity information from established best practices.";
        break;
      case 'content_filter':
        fallbackMessage = "I need to ensure all responses are educational and appropriate. Let me provide you with fundamental cybersecurity knowledge that's always relevant.";
        break;
    }

    const mechanism: ResponseMechanism = {
      type: 'fallback',
      priority: 4,
      confidence: 0.6,
      responseTime,
      cost: 0,
      metadata: {
        errorType: errorCode,
        fallbackUsed: true
      }
    };

    return {
      content: fallbackMessage + " " + this.generateFallbackContent(query),
      mechanism,
      metadata: {
        timestamp: Date.now(),
        qualityScore: 70,
        educationalValue: 80,
        topicRelevance: 75,
        userSatisfaction: 60
      },
      followUp: this.generateFallbackFollowUp(query),
      resources: this.generateFallbackResources(query)
    };
  }

  /**
   * Classify LLM error type
   */
  private classifyError(error: any): string {
    if (error.message?.includes('rate limit')) return 'rate_limit';
    if (error.message?.includes('timeout')) return 'timeout';
    if (error.message?.includes('unauthorized') || error.message?.includes('authentication')) return 'authentication';
    if (error.message?.includes('content filter')) return 'content_filter';
    return 'unknown';
  }

  /**
   * Generate fallback content when LLM is unavailable
   */
  private generateFallbackContent(query: string): string {
    const queryLower = query.toLowerCase();
    
    if (queryLower.includes('password')) {
      return "Strong passwords should be at least 12 characters long with a mix of letters, numbers, and symbols. Use unique passwords for each account and consider using a password manager.";
    } else if (queryLower.includes('phishing')) {
      return "To avoid phishing, be suspicious of unsolicited emails asking for personal information. Verify sender addresses and never click suspicious links. When in doubt, contact the organization directly.";
    } else if (queryLower.includes('malware')) {
      return "Protect against malware by keeping software updated, using antivirus software, and being careful about downloads. Only install software from trusted sources.";
    } else {
      return "For reliable cybersecurity information, I recommend checking resources from CISA (cyber.gov), NIST, or your local cybersecurity agency. They provide up-to-date guidance on protecting yourself online.";
    }
  }

  /**
   * Generate follow-up suggestions
   */
  private generateFollowUpSuggestions(query: string, response: string): any[] {
    const suggestions = [];
    
    // Add topic-specific follow-up
    if (query.toLowerCase().includes('password')) {
      suggestions.push({
        text: "Learn about two-factor authentication",
        nextTopic: "two-factor authentication",
        type: "topic",
        confidence: 0.8
      });
    } else if (query.toLowerCase().includes('phishing')) {
      suggestions.push({
        text: "Discover email security best practices",
        nextTopic: "email security",
        type: "topic", 
        confidence: 0.8
      });
    }

    // Add general educational suggestion
    suggestions.push({
      text: "Take our interactive security quiz",
      type: "action",
      confidence: 0.6
    });

    return suggestions.slice(0, 2);
  }

  /**
   * Generate resource suggestions
   */
  private generateResourceSuggestions(query: string): any[] {
    const resources = [];
    
    if (query.toLowerCase().includes('password')) {
      resources.push({
        title: "Password Security Guide",
        url: "/learn/password-security",
        type: "article",
        description: "Comprehensive guide to creating and managing strong passwords",
        relevance: 90
      });
    }

    // Add general resources
    resources.push({
      title: "Cybersecurity Basics",
      url: "/learn/fundamentals",
      type: "course",
      description: "Complete beginner's course on cybersecurity fundamentals",
      relevance: 80
    });

    return resources;
  }

  /**
   * Generate fallback follow-up suggestions
   */
  private generateFallbackFollowUp(query: string): any[] {
    return [{
      text: "Explore our knowledgebase for more information",
      type: "resource",
      confidence: 0.7
    }, {
      text: "Try rephrasing your question",
      type: "action",
      confidence: 0.6
    }];
  }

  /**
   * Generate fallback resources
   */
  private generateFallbackResources(query: string): any[] {
    return [{
      title: "Cybersecurity Best Practices",
      url: "/resources/best-practices",
      type: "guide",
      description: "Essential security practices everyone should follow",
      relevance: 85
    }];
  }

  /**
   * Calculate cost based on tokens used
   */
  private calculateCost(tokens: number): number {
    // Approximate cost: $0.0001 per 1000 tokens
    return (tokens / 1000) * 0.0001;
  }

  /**
   * Get user ID for rate limiting
   */
  private getUserId(userContext: any): string {
    return userContext?.userId || 'anonymous';
  }

  /**
   * Delay utility function
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Get service statistics
   */
  getStats(): {
    rateLimitStats: any;
    costStats: any;
    retryStats: { attempts: number; failures: number };
  } {
    return {
      rateLimitStats: this.rateLimiter.getStats(),
      costStats: this.costTracker.getStats(),
      retryStats: {
        attempts: this.retryAttempts,
        failures: 0 // Would need to track this separately
      }
    };
  }

  /**
   * Update rate limiting configuration
   */
  updateRateLimit(maxRequests: number, windowMs: number): void {
    this.rateLimiter.updateConfig(maxRequests, windowMs);
  }
}

/**
 * Rate limiter for LLM API calls
 */
class RateLimiter {
  private requests = new Map<string, number[]>();
  private maxRequests: number;
  private windowMs: number;

  constructor(maxRequests: number, windowMs: number) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  isAllowed(identifier: string): boolean {
    const now = Date.now();
    const userRequests = this.requests.get(identifier) || [];
    
    // Remove old requests outside the window
    const validRequests = userRequests.filter(time => now - time < this.windowMs);
    
    if (validRequests.length >= this.maxRequests) {
      return false;
    }
    
    validRequests.push(now);
    this.requests.set(identifier, validRequests);
    return true;
  }

  recordRequest(identifier: string): void {
    // Request already recorded in isAllowed
  }

  recordFailure(identifier: string): void {
    // Could implement failure-specific logic here
  }

  getStats(): {
    activeUsers: number;
    requestsInWindow: number;
    isRateLimited: boolean;
  } {
    const now = Date.now();
    let totalRequests = 0;
    let activeUsers = 0;

    for (const [identifier, requests] of this.requests.entries()) {
      const validRequests = requests.filter(time => now - time < this.windowMs);
      if (validRequests.length > 0) {
        activeUsers++;
        totalRequests += validRequests.length;
      } else {
        this.requests.delete(identifier);
      }
    }

    return {
      activeUsers,
      requestsInWindow: totalRequests,
      isRateLimited: totalRequests >= this.maxRequests
    };
  }

  updateConfig(maxRequests: number, windowMs: number): void {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }
}

/**
 * Cost tracker for LLM usage
 */
class CostTracker {
  private totalCost = 0;
  private totalTokens = 0;
  private successfulRequests = 0;
  private failedRequests = 0;

  recordSuccess(tokens: number): void {
    this.successfulRequests++;
    this.totalTokens += tokens;
    this.totalCost += (tokens / 1000) * 0.0001; // Approximate cost
  }

  recordFailure(): void {
    this.failedRequests++;
  }

  getStats(): {
    totalCost: number;
    totalTokens: number;
    successfulRequests: number;
    failedRequests: number;
    averageCostPerRequest: number;
  } {
    const averageCost = this.successfulRequests > 0 ? this.totalCost / this.successfulRequests : 0;
    
    return {
      totalCost: Math.round(this.totalCost * 100) / 100, // Round to 2 decimal places
      totalTokens: this.totalTokens,
      successfulRequests: this.successfulRequests,
      failedRequests: this.failedRequests,
      averageCostPerRequest: Math.round(averageCost * 100) / 100
    };
  }
}

// Export default instance
export const llmIntegration = new LLMIntegrationService();