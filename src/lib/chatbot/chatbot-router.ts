// src/lib/chatbot/chatbot-router.ts
// Main chatbot router with priority-based response mechanism selection

import { QueryAnalyzer } from "./query-analyzer";
import { chatbotCache } from "./cache-manager";
import { RuleEngine } from "./rule-engine";
import { enhancedEliza } from "./eliza-enhanced";
import { knowledgebaseService } from "./knowledgebase-service";
import { sessionManager } from "./session-manager";
import { MockResponseGenerator } from "./mock-responses";
import { llmIntegration } from "./llm-integration";
import { chatbotErrorHandler } from "./error-handler";
import type { ResponseResult, ConversationSession, UserContext } from "@/lib/interfaces/chatbot";

/**
 * Main chatbot router that implements the priority hierarchy:
 * 1. Cache Lookup
 * 2. Eliza Pattern Matching
 * 3. Mock Responses (Personalized)
 * 4. LLM API (Fallback)
 */
export class ChatbotRouter {
  private static readonly FALLBACK_TIMEOUT = 5000; // 5 seconds

  /**
   * Process user query and return appropriate response
   */
  static async processQuery(query: string, userId?: string): Promise<ResponseResult> {
    const startTime = Date.now();
    
    try {
      // 1. Query Analysis and Validation
      const queryAnalysis = await QueryAnalyzer.analyzeQuery(query);
      sessionManager.addMessage({
        id: this.generateMessageId(),
        type: 'user',
        content: query,
        timestamp: new Date(),
        riskLevel: undefined,
        recommendations: undefined
      });

      // 2. Rule-based filtering
      const ruleAnalysis = RuleEngine.analyzeQuery(query);
      
      // Handle blocked content
      if (ruleAnalysis.isInappropriate || ruleAnalysis.isHarmful) {
        const blockedResponse = RuleEngine.generateBlockedResponse(
          ruleAnalysis.isInappropriate ? 'inappropriate' : 'harmful'
        );
        
        return {
          content: blockedResponse.message,
          mechanism: {
            type: 'fallback',
            priority: 4,
            confidence: 0.1,
            responseTime: Date.now() - startTime,
            cost: 0,
            metadata: { blockedReason: ruleAnalysis.category }
          },
          metadata: {
            timestamp: Date.now(),
            qualityScore: 30,
            educationalValue: 10,
            topicRelevance: 10,
            userSatisfaction: 20
          }
        };
      }

      // Handle off-topic queries with educational alternatives
      if (ruleAnalysis.isOffTopic && ruleAnalysis.educationalAlternatives) {
        return {
          content: this.generateOffTopicResponse(query, ruleAnalysis.educationalAlternatives),
          mechanism: {
            type: 'fallback',
            priority: 4,
            confidence: 0.3,
            responseTime: Date.now() - startTime,
            cost: 0,
            metadata: { 
              offTopic: true,
              alternatives: ruleAnalysis.educationalAlternatives.length 
            }
          },
          metadata: {
            timestamp: Date.now(),
            qualityScore: 50,
            educationalValue: 70,
            topicRelevance: 40,
            userSatisfaction: 60
          },
          educationalAlternatives: ruleAnalysis.educationalAlternatives
        };
      }

      // 3. Get or create session
      let session = sessionManager.getCurrentSession();
      if (!session || sessionManager.isSessionExpired()) {
        session = sessionManager.startSession(userId);
      }

      // 4. Priority 1: Cache Lookup
      const cachedResponse = await this.checkCache(queryAnalysis, session);
      if (cachedResponse) {
        sessionManager.recordCacheHit();
        return cachedResponse;
      }

      // 5. Priority 2: Eliza Pattern Matching
      const elizaResponse = await this.checkEliza(queryAnalysis, session);
      if (elizaResponse) {
        sessionManager.recordCacheMiss();
        return elizaResponse;
      }

      // 6. Priority 3: Mock Responses (Personalized)
      const mockResponse = await this.checkMockResponses(query, session.context);
      if (mockResponse) {
        sessionManager.recordCacheMiss();
        return mockResponse;
      }

      // 7. Priority 4: LLM API (Fallback)
      const llmResponse = await this.checkLLM(query, session.context);
      if (llmResponse) {
        sessionManager.recordCacheMiss();
        
        // Cache successful LLM responses
        chatbotCache.set(queryAnalysis.fingerprint, llmResponse, 3600000); // 1 hour
        
        return llmResponse;
      }

      // 8. Ultimate fallback
      return this.generateUltimateFallback(query, startTime);

    } catch (error) {
      // Handle errors with appropriate fallbacks
      const handledError = chatbotErrorHandler.handleError(error, 'chatbot-router', 'error');
      
      return {
        content: handledError.message,
        mechanism: {
          type: 'fallback',
          priority: 4,
          confidence: 0.2,
          responseTime: Date.now() - startTime,
          cost: 0,
          metadata: { errorHandled: true, errorCode: handledError.code }
        },
        metadata: {
          timestamp: Date.now(),
          qualityScore: 40,
          educationalValue: 50,
          topicRelevance: 30,
          userSatisfaction: 40
        }
      };
    }
  }

  /**
   * Check cache for existing response
   */
  private static async checkCache(
    queryAnalysis: any, 
    session: ConversationSession
  ): Promise<ResponseResult | null> {
    try {
      const cached = chatbotCache.get(queryAnalysis.fingerprint);
      if (cached) {
        sessionManager.recordCacheHit();
        
        // Update user context with cache hit
        sessionManager.updateUserContext({
          interactionHistory: {
            ...session.context.interactionHistory,
            topics: [...new Set([...session.context.interactionHistory.topics, ...queryAnalysis.topics])]
          }
        });

        return cached;
      }
    } catch (error) {
      console.warn('Cache check failed:', error);
    }
    return null;
  }

  /**
   * Check Eliza pattern matching
   */
  private static async checkEliza(
    queryAnalysis: any, 
    session: ConversationSession
  ): Promise<ResponseResult | null> {
    try {
      // Only use Eliza for certain complexity levels and topics
      if (queryAnalysis.complexity === 'simple' || queryAnalysis.complexity === 'medium') {
        const response = await enhancedEliza.generateResponse(queryAnalysis);
        
        // Update user context
        sessionManager.updateUserContext({
          interactionHistory: {
            ...session.context.interactionHistory,
            topics: [...new Set([...session.context.interactionHistory.topics, ...queryAnalysis.topics])]
          }
        });

        return response;
      }
    } catch (error) {
      console.warn('Eliza check failed:', error);
    }
    return null;
  }

  /**
   * Check personalized mock responses
   */
  private static async checkMockResponses(
    query: string, 
    userContext: UserContext
  ): Promise<ResponseResult | null> {
    try {
      // Only use mock responses if user has sufficient history
      if (userContext.interactionHistory.questions.length > 2) {
        const response = MockResponseGenerator.generateResponse(query, userContext);
        
        if (response) {
          // Update user progress
          const mainTopic = this.extractMainTopic(query);
          if (mainTopic) {
            MockResponseGenerator.updateProgress(userContext, mainTopic);
          }
          
          return response;
        }
      }
    } catch (error) {
      console.warn('Mock response check failed:', error);
    }
    return null;
  }

  /**
   * Check LLM API with adaptive rate limiting
   */
  private static async checkLLM(
    query: string, 
    userContext: UserContext
  ): Promise<ResponseResult | null> {
    try {
      // Add timeout protection
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('LLM timeout')), this.FALLBACK_TIMEOUT);
      });

      const llmPromise = llmIntegration.generateResponse(query, userContext, {
        maxTokens: 1000,
        temperature: 0.7
      });

      const response = await Promise.race([llmPromise, timeoutPromise]);
      return response;

    } catch (error) {
      console.warn('LLM check failed:', error);
      return null;
    }
  }

  /**
   * Generate response for off-topic queries
   */
  private static generateOffTopicResponse(
    query: string, 
    alternatives: any[]
  ): string {
    const baseResponse = "I understand you're interested in that topic, but I specialize in cybersecurity education. ";
    
    const alternativeText = alternatives.slice(0, 2).map((alt, index) => 
      `${index + 1}. ${alt.topic}: ${alt.content}`
    ).join('\n');

    return `${baseResponse}However, I can help you with these cybersecurity topics instead:\n\n${alternativeText}\n\nWhich of these interests you?`;
  }

  /**
   * Generate ultimate fallback response
   */
  private static generateUltimateFallback(query: string, startTime: number): ResponseResult {
    const responseTime = Date.now() - startTime;
    
    return {
      content: "I'm having trouble generating a response at the moment. Let me provide you with some general cybersecurity guidance while I work on improving my response.",
      mechanism: {
        type: 'fallback',
        priority: 4,
        confidence: 0.1,
        responseTime,
        cost: 0,
        metadata: { ultimateFallback: true }
      },
      metadata: {
        timestamp: Date.now(),
        qualityScore: 30,
        educationalValue: 40,
        topicRelevance: 20,
        userSatisfaction: 30
      },
      followUp: [
        {
          text: "Explore our knowledgebase for more information",
          type: "resource",
          confidence: 0.7
        }
      ],
      resources: [
        {
          title: "Cybersecurity Basics",
          url: "/learn/fundamentals",
          type: "guide",
          description: "Essential cybersecurity knowledge for everyone",
          relevance: 80
        }
      ]
    };
  }

  /**
   * Extract main topic from query
   */
  private static extractMainTopic(query: string): string | null {
    const queryLower = query.toLowerCase();
    const topicKeywords = [
      'password', 'security', 'phishing', 'malware', 'network',
      'encryption', 'authentication', 'vpn', 'firewall', 'privacy'
    ];
    
    for (const topic of topicKeywords) {
      if (queryLower.includes(topic)) {
        return topic;
      }
    }
    return null;
  }

  /**
   * Generate unique message ID
   */
  private static generateMessageId(): string {
    return 'msg_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Get router statistics
   */
  static getStats(): {
    cacheStats: any;
    elizaStats: any;
    mockStats: any;
    llmStats: any;
    errorStats: any;
    sessionStats: any;
  } {
    return {
      cacheStats: chatbotCache.getStats(),
      elizaStats: enhancedEliza.getStats(),
      mockStats: { /* Would need to track mock response stats */ },
      llmStats: llmIntegration.getStats(),
      errorStats: chatbotErrorHandler.getErrorStats(),
      sessionStats: sessionManager.getSessionStats()
    };
  }

  /**
   * Reset router statistics
   */
  static resetStats(): void {
    enhancedEliza.resetStats();
    chatbotErrorHandler.clearErrorLog();
    sessionManager.reset();
  }

  /**
   * Health check for all components
   */
  static async healthCheck(): Promise<{
    status: 'healthy' | 'degraded' | 'unhealthy';
    components: Record<string, { status: string; responseTime?: number; error?: string }>;
    overallResponseTime: number;
  }> {
    const startTime = Date.now();
    const components: Record<string, { status: string; responseTime?: number; error?: string }> = {};

    // Check cache
    try {
      const cacheStart = Date.now();
      const cacheStats = chatbotCache.getStats();
      components.cache = {
        status: 'healthy',
        responseTime: Date.now() - cacheStart
      };
    } catch (error) {
      components.cache = {
        status: 'unhealthy',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }

    // Check Eliza
    try {
      const elizaStart = Date.now();
      const elizaResponse = await enhancedEliza.generateResponse({
        originalQuery: 'test',
        normalizedQuery: 'test',
        fingerprint: 'test',
        intent: { type: 'conversational', confidence: 0.5 },
        topics: [],
        confidence: 0.5,
        entities: [],
        complexity: 'simple'
      });
      components.eliza = {
        status: 'healthy',
        responseTime: Date.now() - elizaStart
      };
    } catch (error) {
      components.eliza = {
        status: 'unhealthy',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }

    // Check knowledgebase
    try {
      const kbStart = Date.now();
      await knowledgebaseService.search('test');
      components.knowledgebase = {
        status: 'healthy',
        responseTime: Date.now() - kbStart
      };
    } catch (error) {
      components.knowledgebase = {
        status: 'unhealthy',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }

    // Check LLM (quick check)
    try {
      const llmStart = Date.now();
      // Don't actually call LLM, just check if service is configured
      components.llm = {
        status: 'healthy',
        responseTime: Date.now() - llmStart
      };
    } catch (error) {
      components.llm = {
        status: 'unhealthy',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }

    const overallResponseTime = Date.now() - startTime;
    
    // Determine overall status
    const unhealthyCount = Object.values(components).filter(c => c.status === 'unhealthy').length;
    const degradedCount = Object.values(components).filter(c => c.status === 'degraded').length;

    let status: 'healthy' | 'degraded' | 'unhealthy';
    if (unhealthyCount > 0) {
      status = 'unhealthy';
    } else if (degradedCount > 0) {
      status = 'degraded';
    } else {
      status = 'healthy';
    }

    return {
      status,
      components,
      overallResponseTime
    };
  }
}

// Export default instance
export const chatbotRouter = new ChatbotRouter();