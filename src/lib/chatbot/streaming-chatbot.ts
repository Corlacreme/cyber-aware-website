// src/lib/chatbot/streaming-chatbot.ts
// Streaming chatbot implementation with real-time feedback and interactive elements

import { ChatbotRouter } from './chatbot-router';
import { advancedCacheManager } from './advanced-cache-manager';
import { securityBreachIntegrator } from './security-breach-integrator';
import { enhancedEliza } from './eliza-enhanced';
import { MockResponseGenerator } from './mock-responses';
import { llmIntegration } from './llm-integration';
import { sessionManager } from './session-manager';
import { chatbotErrorHandler } from './error-handler';
import { 
  StreamingResponse, 
  StreamingStatus, 
  ChatbotMessage, 
  QueryAnalysis,
  ResponseResult,
  BreachAnalysisRequest
} from '@/src/lib/interfaces/chatbot';
import { SecurityProfile } from '@/src/lib/interfaces/security';
import { Badge } from '@/src/components/ui/badge';
import { Shield, AlertTriangle, CheckCircle, Eye, Bot, Brain, Database, Zap } from 'lucide-react';

export class StreamingChatbot {
  private router: ChatbotRouter;
  private cacheManager: typeof advancedCacheManager;
  private breachIntegrator: typeof securityBreachIntegrator;
  private eliza: typeof enhancedEliza;
  private mockGenerator: typeof MockResponseGenerator;
  private llm: typeof llmIntegration;
  private sessionManager: typeof sessionManager;
  private isStreaming: boolean;

  constructor() {
    this.router = ChatbotRouter;
    this.cacheManager = advancedCacheManager;
    this.breachIntegrator = securityBreachIntegrator;
    this.eliza = enhancedEliza;
    this.mockGenerator = MockResponseGenerator;
    this.llm = llmIntegration;
    this.sessionManager = sessionManager;
    this.isStreaming = false;
  }

  /**
   * Process user query with streaming response
   */
  async processQueryStreaming(
    query: string, 
    userId: string,
    onProgress: (response: StreamingResponse) => void
  ): Promise<StreamingResponse> {
    const streamId = this.generateStreamId();
    let currentResponse: StreamingResponse = {
      id: streamId,
      content: '',
      status: 'initializing',
      progress: 0,
      statusMessage: 'Initializing chatbot...',
      mechanism: { type: 'cache', priority: 1, confidence: 0, responseTime: 0, cost: 0 }
    };

    try {
      this.isStreaming = true;
      
      // Step 1: Update session and get user context
      onProgress({ ...currentResponse, status: 'processing', statusMessage: 'Analyzing query...' });
      const session = this.sessionManager.startSession(userId);
      const userContext = this.sessionManager.getUserContext();
      
      // Step 2: Check cache first
      onProgress({ ...currentResponse, progress: 10, statusMessage: 'Checking cache...' });
      const cachedResponse = await this.checkCache(query);
      if (cachedResponse) {
        onProgress({ ...currentResponse, progress: 100, status: 'completed', content: cachedResponse.content });
        return { ...currentResponse, progress: 100, status: 'completed', content: cachedResponse.content };
      }

      // Step 3: Analyze query
      onProgress({ ...currentResponse, progress: 20, statusMessage: 'Analyzing query intent...' });
      const analysis = await this.analyzeQuery(query, userContext);
      
      // Step 4: Route to appropriate handler
      onProgress({ ...currentResponse, progress: 30, statusMessage: 'Routing to appropriate handler...' });
      const routing = await this.router.analyzeQuery(query, userContext);
      
      // Step 5: Process with selected mechanism
      onProgress({ ...currentResponse, progress: 40, statusMessage: 'Generating response...' });
      const response = await this.processWithMechanism(query, analysis, routing, userContext, onProgress);
      
      // Step 6: Cache the response
      onProgress({ ...currentResponse, progress: 90, statusMessage: 'Caching response...' });
      await this.cacheManager.set(query, response, response.metadata.qualityScore);
      
      // Step 7: Complete
      onProgress({ ...currentResponse, progress: 100, status: 'completed', content: response.content });
      
      return {
        id: streamId,
        content: response.content,
        status: 'completed',
        progress: 100,
        statusMessage: 'Response generated successfully',
        mechanism: response.mechanism
      };

    } catch (error) {
      chatbotErrorHandler.handleError(error, 'streaming-chatbot', 'streaming');
      
      onProgress({
        ...currentResponse,
        status: 'error',
        statusMessage: 'An error occurred while processing your request',
        error: error as Error
      });

      return {
        id: streamId,
        content: 'I apologize, but I encountered an error while processing your request. Please try again or contact support if the problem persists.',
        status: 'error',
        progress: 100,
        statusMessage: 'Error occurred',
        mechanism: { type: 'fallback', priority: 4, confidence: 0.5, responseTime: 0, cost: 0 },
        error: error as Error
      };

    } finally {
      this.isStreaming = false;
    }
  }

  /**
   * Check cache for existing response
   */
  private async checkCache(query: string): Promise<ResponseResult | null> {
    try {
      const cached = await this.cacheManager.get(query);
      if (cached) {
        return {
          content: cached.response,
          mechanism: { type: 'cache', priority: 1, confidence: 1, responseTime: 10, cost: 0 },
          metadata: {
            timestamp: Date.now(),
            qualityScore: 100,
            educationalValue: 100,
            topicRelevance: 100,
            userSatisfaction: 100,
            relatedTopics: [],
            recommendations: [],
            sources: ['cache']
          },
          conversationHistory: [],
          userProfile: undefined
        };
      }
      return null;
    } catch (error) {
      console.warn('Cache check failed:', error);
      return null;
    }
  }

  /**
   * Analyze query with progress updates
   */
  private async analyzeQuery(query: string, userContext: any): Promise<QueryAnalysis> {
    // Simulate analysis progress
    await this.simulateDelay(500);
    
    return {
      originalQuery: query,
      normalizedQuery: query.toLowerCase().trim(),
      fingerprint: this.generateFingerprint(query),
      intent: { type: 'general_cybersecurity_advice', confidence: 0.8, keywords: ['security', 'advice'] },
      topics: ['cybersecurity', 'security'],
      confidence: 0.8,
      entities: [],
      complexity: 'medium'
    };
  }

  /**
   * Process query with the selected mechanism
   */
  private async processWithMechanism(
    query: string,
    analysis: QueryAnalysis,
    routing: any,
    userContext: any,
    onProgress: (response: StreamingResponse) => void
  ): Promise<ResponseResult> {
    const mechanism = routing.handler;
    
    switch (mechanism) {
      case 'security_breach_analyzer':
        return await this.processSecurityBreach(query, onProgress);
      
      case 'cybersecurity_advisor':
        return await this.processCybersecurityAdvice(query, analysis, onProgress);
      
      case 'phishing_detector':
        return await this.processPhishingDetection(query, onProgress);
      
      default:
        return await this.processGeneralQuery(query, analysis, userContext, onProgress);
    }
  }

  /**
   * Process security breach analysis with streaming
   */
  private async processSecurityBreach(
    query: string, 
    onProgress: (response: StreamingResponse) => void
  ): Promise<ResponseResult> {
    // Extract email from query
    const emailMatch = query.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
    if (!emailMatch) {
      return {
        content: "I can help you check for security breaches, but I need an email address to analyze. Please provide the email address you'd like me to check.",
        mechanism: { type: 'eliza', priority: 2, confidence: 0.9, responseTime: 100, cost: 0 },
        metadata: this.createMetadata('eliza', 90),
        conversationHistory: [],
        userProfile: undefined
      };
    }

    const email = emailMatch[0];
    
    onProgress({ id: this.generateStreamId(), content: '', status: 'processing', progress: 50, statusMessage: 'Checking for security breaches...' });
    
    try {
      const result = await this.breachIntegrator.analyzeBreach(email, 'quick');
      
      let content = `Security Breach Analysis for ${email}:\n\n`;
      content += `**Risk Score:** ${result.riskScore}/100 (${this.getRiskLevel(result.riskScore)})\n`;
      content += `**Breaches Found:** ${result.breachCount}\n`;
      content += `**Affected Services:** ${result.affectedServices.join(', ')}\n\n`;
      
      if (result.hasBreaches) {
        content += "**Immediate Actions Required:**\n";
        result.recommendations.slice(0, 3).forEach((rec, index) => {
          content += `${index + 1}. ${rec.title}: ${rec.description}\n`;
        });
      } else {
        content += "**Good News:** No breaches detected for this email address.\n";
        content += "Continue practicing good security hygiene to stay protected.";
      }

      return {
        content,
        mechanism: { type: 'llm', priority: 4, confidence: 0.95, responseTime: 2000, cost: 0.05 },
        metadata: this.createMetadata('llm', 95),
        conversationHistory: [],
        userProfile: result.securityProfile
      };

    } catch (error) {
      return {
        content: `I apologize, but I encountered an error while checking for security breaches: ${error.message}`,
        mechanism: { type: 'fallback', priority: 4, confidence: 0.5, responseTime: 0, cost: 0 },
        metadata: this.createMetadata('fallback', 50),
        conversationHistory: [],
        userProfile: undefined
      };
    }
  }

  /**
   * Process cybersecurity advice with streaming
   */
  private async processCybersecurityAdvice(
    query: string,
    analysis: QueryAnalysis,
    onProgress: (response: StreamingResponse) => void
  ): Promise<ResponseResult> {
    onProgress({ id: this.generateStreamId(), content: '', status: 'processing', progress: 60, statusMessage: 'Generating cybersecurity advice...' });
    
    // Use Eliza for structured advice
    const elizaResponse = await this.eliza.generateResponse(analysis);
    
    return {
      content: elizaResponse.content,
      mechanism: elizaResponse.mechanism,
      metadata: elizaResponse.metadata,
      conversationHistory: [],
      userProfile: undefined
    };
  }

  /**
   * Process phishing detection with streaming
   */
  private async processPhishingDetection(
    query: string,
    onProgress: (response: StreamingResponse) => void
  ): Promise<ResponseResult> {
    onProgress({ id: this.generateStreamId(), content: '', status: 'processing', progress: 70, statusMessage: 'Analyzing for phishing indicators...' });
    
    // Simple phishing detection logic
    const phishingIndicators = [
      'urgent action required',
      'verify your account',
      'click here',
      'suspicious link',
      'too good to be true'
    ];
    
    const lowerQuery = query.toLowerCase();
    const indicatorsFound = phishingIndicators.filter(indicator => lowerQuery.includes(indicator));
    
    let content = "**Phishing Analysis Results:**\n\n";
    
    if (indicatorsFound.length > 0) {
      content += `⚠️ **Potential phishing indicators detected:** ${indicatorsFound.join(', ')}\n\n`;
      content += "**Recommendations:**\n";
      content += "1. Do not click on suspicious links\n";
      content += "2. Verify the sender's identity\n";
      content += "3. Check for spelling and grammar errors\n";
      content += "4. Be cautious of urgent requests for personal information\n";
    } else {
      content += "✅ **No obvious phishing indicators detected.**\n\n";
      content += "However, always remain vigilant and follow security best practices.";
    }

    return {
      content,
      mechanism: { type: 'eliza', priority: 2, confidence: 0.8, responseTime: 500, cost: 0 },
      metadata: this.createMetadata('eliza', 80),
      conversationHistory: [],
      userProfile: undefined
    };
  }

  /**
   * Process general queries with streaming
   */
  private async processGeneralQuery(
    query: string,
    analysis: QueryAnalysis,
    userContext: any,
    onProgress: (response: StreamingResponse) => void
  ): Promise<ResponseResult> {
    // Try Eliza first for structured responses
    onProgress({ id: this.generateStreamId(), content: '', status: 'processing', progress: 80, statusMessage: 'Generating response...' });
    
    const elizaResponse = await this.eliza.generateResponse(analysis);
    if (elizaResponse && elizaResponse.metadata.qualityScore > 70) {
      return elizaResponse;
    }

    // Fall back to mock responses for personalized content
    const mockResponse = this.mockGenerator.generateResponse(query, userContext);
    if (mockResponse && mockResponse.metadata.qualityScore > 60) {
      return mockResponse;
    }

    // Final fallback to LLM
    const llmResponse = await this.llm.generateResponse(query, userContext);
    return llmResponse;
  }

  /**
   * Create response metadata
   */
  private createMetadata(mechanismType: string, qualityScore: number): any {
    return {
      timestamp: Date.now(),
      qualityScore,
      educationalValue: 90,
      topicRelevance: 85,
      userSatisfaction: 80,
      relatedTopics: [],
      recommendations: [],
      sources: [mechanismType]
    };
  }

  /**
   * Generate stream ID
   */
  private generateStreamId(): string {
    return `stream_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Generate fingerprint for caching
   */
  private generateFingerprint(text: string): string {
    return text.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/).sort().join(' ');
  }

  /**
   * Get risk level from score
   */
  private getRiskLevel(score: number): string {
    if (score >= 80) return 'CRITICAL';
    if (score >= 60) return 'HIGH';
    if (score >= 30) return 'MEDIUM';
    return 'LOW';
  }

  /**
   * Simulate processing delay
   */
  private async simulateDelay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Get streaming status component for UI
   */
  getStreamingStatusComponent(response: StreamingResponse): React.ReactNode {
    const getStatusIcon = (status: StreamingStatus) => {
      switch (status) {
        case 'initializing': return <Database className="h-4 w-4 animate-pulse" />;
        case 'processing': return <Brain className="h-4 w-4 animate-spin" />;
        case 'streaming': return <Zap className="h-4 w-4 animate-pulse" />;
        case 'completed': return <CheckCircle className="h-4 w-4" />;
        case 'error': return <AlertTriangle className="h-4 w-4" />;
        case 'cancelled': return <Shield className="h-4 w-4" />;
        default: return <Bot className="h-4 w-4" />;
      }
    };

    const getStatusColor = (status: StreamingStatus) => {
      switch (status) {
        case 'initializing': return 'bg-blue-100 text-blue-800 border-blue-200';
        case 'processing': return 'bg-purple-100 text-purple-800 border-purple-200';
        case 'streaming': return 'bg-orange-100 text-orange-800 border-orange-200';
        case 'completed': return 'bg-green-100 text-green-800 border-green-200';
        case 'error': return 'bg-red-100 text-red-800 border-red-200';
        case 'cancelled': return 'bg-gray-100 text-gray-800 border-gray-200';
        default: return 'bg-gray-100 text-gray-800 border-gray-200';
      }
    };

    return (
      <Badge className={`${getStatusColor(response.status)} flex items-center space-x-2`}>
        {getStatusIcon(response.status)}
        <span>{response.statusMessage}</span>
        {response.progress > 0 && (
          <span className="text-xs">({response.progress}%)</span>
        )}
      </Badge>
    );
  }

  /**
   * Check if currently streaming
   */
  isCurrentlyStreaming(): boolean {
    return this.isStreaming;
  }

  /**
   * Cancel current streaming operation
   */
  cancelStreaming(): void {
    this.isStreaming = false;
  }
}

// Export singleton instance
export const streamingChatbot = new StreamingChatbot();
