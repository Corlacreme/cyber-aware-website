// src/lib/chatbot/semantic-router.ts
// Enhanced router with semantic similarity and keyword matching

import { QueryAnalyzer } from './query-analyzer';
import { RuleEngine } from './rule-engine';
import { chatbotErrorHandler } from './error-handler';
import { 
  QueryAnalysis, 
  RoutingDecision, 
  RoutingHandler, 
  RoutingPriority,
  QueryIntentType,
  BreachAnalysisRequest,
  SecurityProfile
} from '@/src/lib/interfaces/chatbot';
import { ChatbotMessage } from '@/src/lib/interfaces/data';
import { SecurityProfile as SecurityProfileInterface } from '@/src/lib/interfaces/security';

export class SemanticRouter {
  private queryAnalyzer: QueryAnalyzer;
  private ruleEngine: RuleEngine;
  private semanticThreshold: number;
  private keywordMappings: Map<string, RoutingHandler[]>;

  constructor() {
    this.queryAnalyzer = QueryAnalyzer;
    this.ruleEngine = RuleEngine;
    this.semanticThreshold = 0.7; // Minimum similarity for semantic routing
    this.keywordMappings = this.initializeKeywordMappings();
  }

  /**
   * Initialize keyword mappings for different handler types
   */
  private initializeKeywordMappings(): Map<string, RoutingHandler[]> {
    const mappings = new Map<string, RoutingHandler[]>();

    // Security breach analysis keywords
    mappings.set('breach', ['security_breach_analyzer']);
    mappings.set('compromised', ['security_breach_analyzer']);
    mappings.set('leak', ['security_breach_analyzer']);
    mappings.set('pwned', ['security_breach_analyzer']);
    mappings.set('dehashed', ['security_breach_analyzer']);
    mappings.set('leakcheck', ['security_breach_analyzer']);

    // General cybersecurity advice keywords
    mappings.set('security', ['cybersecurity_advisor']);
    mappings.set('protect', ['cybersecurity_advisor']);
    mappings.set('secure', ['cybersecurity_advisor']);
    mappings.set('safe', ['cybersecurity_advisor']);
    mappings.set('vulnerability', ['cybersecurity_advisor']);

    // Technical support keywords
    mappings.set('help', ['technical_support']);
    mappings.set('issue', ['technical_support']);
    mappings.set('problem', ['technical_support']);
    mappings.set('error', ['technical_support']);
    mappings.set('fix', ['technical_support']);

    // Phishing detection keywords
    mappings.set('phishing', ['phishing_detector']);
    mappings.set('suspicious', ['phishing_detector']);
    mappings.set('scam', ['phishing_detector']);
    mappings.set('fraud', ['phishing_detector']);
    mappings.set('fake', ['phishing_detector']);

    // Password security keywords
    mappings.set('password', ['password_manager']);
    mappings.set('credential', ['password_manager']);
    mappings.set('login', ['password_manager']);
    mappings.set('authentication', ['password_manager']);

    // Network security keywords
    mappings.set('network', ['network_analyzer']);
    mappings.set('firewall', ['network_analyzer']);
    mappings.set('vpn', ['network_analyzer']);
    mappings.set('router', ['network_analyzer']);

    // Malware analysis keywords
    mappings.set('malware', ['malware_analyzer']);
    mappings.set('virus', ['malware_analyzer']);
    mappings.set('trojan', ['malware_analyzer']);
    mappings.set('ransomware', ['malware_analyzer']);

    // Incident response keywords
    mappings.set('incident', ['incident_responder']);
    mappings.set('response', ['incident_responder']);
    mappings.set('attack', ['incident_responder']);
    mappings.set('compromise', ['incident_responder']);

    // Security policy keywords
    mappings.set('policy', ['policy_advisor']);
    mappings.set('compliance', ['policy_advisor']);
    mappings.set('regulation', ['policy_advisor']);
    mappings.set('gdpr', ['policy_advisor']);
    mappings.set('hipaa', ['policy_advisor']);

    // Educational content keywords
    mappings.set('learn', ['educator']);
    mappings.set('tutorial', ['educator']);
    mappings.set('guide', ['educator']);
    mappings.set('course', ['educator']);
    mappings.set('training', ['educator']);

    return mappings;
  }

  /**
   * Analyze query and determine the best handler using semantic similarity and keyword matching
   */
  async analyzeQuery(query: string, userContext?: SecurityProfileInterface): Promise<RoutingDecision> {
    try {
      // Step 1: Perform comprehensive query analysis
      const analysis = await this.queryAnalyzer.analyzeQuery(query);
      
      // Step 2: Apply rule-based filtering
      const ruleResult = this.ruleEngine.analyzeQuery(query);
      
      // Step 3: Determine routing based on analysis
      const routing = await this.determineRouting(analysis, ruleResult, userContext);
      
      // Step 4: Validate and optimize routing decision
      return this.validateRouting(routing, analysis);

    } catch (error) {
      chatbotErrorHandler.handleError(error, 'semantic-router', 'routing');
      return this.getFallbackRouting(query);
    }
  }

  /**
   * Determine the best routing based on query analysis and user context
   */
  private async determineRouting(
    analysis: QueryAnalysis, 
    ruleResult: any, 
    userContext?: SecurityProfileInterface
  ): Promise<RoutingDecision> {
    
    // Check for security breach analysis requests
    const breachRouting = this.checkBreachAnalysis(analysis, userContext);
    if (breachRouting) {
      return breachRouting;
    }

    // Check for specific handler requests
    const specificRouting = this.checkSpecificHandlers(analysis);
    if (specificRouting) {
      return specificRouting;
    }

    // Use semantic similarity for general queries
    const semanticRouting = await this.getSemanticRouting(analysis);
    if (semanticRouting) {
      return semanticRouting;
    }

    // Fallback to keyword-based routing
    return this.getKeywordRouting(analysis);
  }

  /**
   * Check if this is a security breach analysis request
   */
  private checkBreachAnalysis(
    analysis: QueryAnalysis, 
    userContext?: SecurityProfileInterface
  ): RoutingDecision | null {
    
    // Check if intent is security breach check
    if (analysis.intent.type === 'security_breach_check') {
      return {
        handler: 'security_breach_analyzer',
        confidence: analysis.intent.confidence,
        alternativeHandlers: ['cybersecurity_advisor', 'educator'],
        priority: 'immediate',
        requiredServices: ['haveibeenpwned', 'dehashed', 'leakcheck']
      };
    }

    // Check for email addresses in the query
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
    const hasEmail = emailRegex.test(analysis.originalQuery);
    
    if (hasEmail && analysis.topics.some(topic => 
      ['breach', 'compromised', 'leak', 'pwned'].includes(topic.toLowerCase())
    )) {
      return {
        handler: 'security_breach_analyzer',
        confidence: 0.8,
        alternativeHandlers: ['cybersecurity_advisor'],
        priority: 'high',
        requiredServices: ['haveibeenpwned', 'dehashed']
      };
    }

    return null;
  }

  /**
   * Check for specific handler requests based on intent
   */
  private checkSpecificHandlers(analysis: QueryAnalysis): RoutingDecision | null {
    switch (analysis.intent.type) {
      case 'phishing_detection':
        return {
          handler: 'phishing_detector',
          confidence: analysis.intent.confidence,
          alternativeHandlers: ['cybersecurity_advisor', 'educator'],
          priority: 'high',
          requiredServices: []
        };

      case 'password_security':
        return {
          handler: 'password_manager',
          confidence: analysis.intent.confidence,
          alternativeHandlers: ['cybersecurity_advisor'],
          priority: 'medium',
          requiredServices: []
        };

      case 'network_security':
        return {
          handler: 'network_analyzer',
          confidence: analysis.intent.confidence,
          alternativeHandlers: ['cybersecurity_advisor'],
          priority: 'medium',
          requiredServices: []
        };

      case 'malware_analysis':
        return {
          handler: 'malware_analyzer',
          confidence: analysis.intent.confidence,
          alternativeHandlers: ['cybersecurity_advisor', 'incident_responder'],
          priority: 'high',
          requiredServices: []
        };

      case 'incident_response':
        return {
          handler: 'incident_responder',
          confidence: analysis.intent.confidence,
          alternativeHandlers: ['cybersecurity_advisor'],
          priority: 'immediate',
          requiredServices: []
        };

      case 'security_policy':
        return {
          handler: 'policy_advisor',
          confidence: analysis.intent.confidence,
          alternativeHandlers: ['cybersecurity_advisor'],
          priority: 'medium',
          requiredServices: []
        };

      case 'educational_content':
        return {
          handler: 'educator',
          confidence: analysis.intent.confidence,
          alternativeHandlers: ['cybersecurity_advisor'],
          priority: 'low',
          requiredServices: []
        };

      default:
        return null;
    }
  }

  /**
   * Get routing based on semantic similarity
   */
  private async getSemanticRouting(analysis: QueryAnalysis): Promise<RoutingDecision | null> {
    // Calculate semantic similarity with handler descriptions
    const handlerSimilarities = await this.calculateHandlerSimilarities(analysis.normalizedQuery);
    
    const bestMatch = handlerSimilarities.reduce((prev, current) => 
      prev.similarity > current.similarity ? prev : current
    );

    if (bestMatch.similarity >= this.semanticThreshold) {
      return {
        handler: bestMatch.handler,
        confidence: bestMatch.similarity,
        alternativeHandlers: this.getAlternativeHandlers(bestMatch.handler),
        priority: this.getPriorityForHandler(bestMatch.handler),
        requiredServices: this.getRequiredServices(bestMatch.handler)
      };
    }

    return null;
  }

  /**
   * Calculate semantic similarity with handler descriptions
   */
  private async calculateHandlerSimilarities(query: string): Promise<Array<{handler: RoutingHandler, similarity: number}>> {
    const handlerDescriptions = {
      'security_breach_analyzer': 'Check if your email or personal information has been compromised in data breaches',
      'cybersecurity_advisor': 'Get general cybersecurity advice and protection recommendations',
      'technical_support': 'Get help with technical issues and troubleshooting',
      'phishing_detector': 'Analyze suspicious emails, messages, or websites for phishing attempts',
      'password_manager': 'Get advice on password security, credential management, and authentication',
      'network_analyzer': 'Analyze network security, firewall configurations, and connectivity issues',
      'malware_analyzer': 'Analyze suspicious files, software behavior, and malware detection',
      'incident_responder': 'Get guidance for security incidents, breaches, and emergency response',
      'policy_advisor': 'Get advice on security policies, compliance, and regulatory requirements',
      'educator': 'Learn about cybersecurity concepts, best practices, and educational content'
    };

    const similarities = Object.entries(handlerDescriptions).map(([handler, description]) => {
      const similarity = this.calculateTextSimilarity(query, description);
      return { handler: handler as RoutingHandler, similarity };
    });

    return similarities;
  }

  /**
   * Calculate text similarity using simple word overlap
   */
  private calculateTextSimilarity(text1: string, text2: string): number {
    const words1 = new Set(text1.toLowerCase().split(/\s+/));
    const words2 = new Set(text2.toLowerCase().split(/\s+/));
    
    const intersection = new Set([...words1].filter(word => words2.has(word)));
    const union = new Set([...words1, ...words2]);
    
    return intersection.size / union.size;
  }

  /**
   * Get routing based on keyword matching
   */
  private getKeywordRouting(analysis: QueryAnalysis): RoutingDecision {
    const queryWords = analysis.normalizedQuery.toLowerCase().split(/\s+/);
    const handlerCounts = new Map<RoutingHandler, number>();

    // Count keyword matches for each handler
    for (const word of queryWords) {
      const handlers = this.keywordMappings.get(word);
      if (handlers) {
        handlers.forEach(handler => {
          handlerCounts.set(handler, (handlerCounts.get(handler) || 0) + 1);
        });
      }
    }

    // Find the handler with the most keyword matches
    let bestHandler: RoutingHandler | null = null;
    let maxCount = 0;

    handlerCounts.forEach((count, handler) => {
      if (count > maxCount) {
        maxCount = count;
        bestHandler = handler;
      }
    });

    if (bestHandler && maxCount > 0) {
      return {
        handler: bestHandler,
        confidence: Math.min(maxCount / queryWords.length, 0.9), // Normalize confidence
        alternativeHandlers: this.getAlternativeHandlers(bestHandler),
        priority: this.getPriorityForHandler(bestHandler),
        requiredServices: this.getRequiredServices(bestHandler)
      };
    }

    // Fallback to default handler
    return this.getFallbackRouting(analysis.originalQuery);
  }

  /**
   * Get fallback routing for unknown queries
   */
  private getFallbackRouting(query: string): RoutingDecision {
    return {
      handler: 'cybersecurity_advisor',
      confidence: 0.5,
      alternativeHandlers: ['educator', 'technical_support'],
      priority: 'medium',
      requiredServices: []
    };
  }

  /**
   * Validate and optimize the routing decision
   */
  private validateRouting(routing: RoutingDecision, analysis: QueryAnalysis): RoutingDecision {
    // Adjust priority based on query complexity and user context
    if (analysis.complexity === 'expert') {
      routing.priority = 'high';
    } else if (analysis.complexity === 'simple') {
      routing.priority = 'low';
    }

    // Adjust confidence based on analysis confidence
    if (analysis.confidence < 0.6) {
      routing.confidence = Math.min(routing.confidence * 0.8, 0.7);
    }

    return routing;
  }

  /**
   * Get alternative handlers for a given handler
   */
  private getAlternativeHandlers(handler: RoutingHandler): RoutingHandler[] {
    const alternatives: Record<RoutingHandler, RoutingHandler[]> = {
      'security_breach_analyzer': ['cybersecurity_advisor', 'educator'],
      'cybersecurity_advisor': ['educator', 'technical_support'],
      'technical_support': ['cybersecurity_advisor'],
      'phishing_detector': ['cybersecurity_advisor', 'educator'],
      'password_manager': ['cybersecurity_advisor'],
      'network_analyzer': ['cybersecurity_advisor'],
      'malware_analyzer': ['incident_responder', 'cybersecurity_advisor'],
      'incident_responder': ['cybersecurity_advisor'],
      'policy_advisor': ['cybersecurity_advisor'],
      'educator': ['cybersecurity_advisor'],
      'fallback': ['cybersecurity_advisor', 'technical_support']
    };

    return alternatives[handler] || ['cybersecurity_advisor'];
  }

  /**
   * Get priority for a given handler
   */
  private getPriorityForHandler(handler: RoutingHandler): RoutingPriority {
    const priorities: Record<RoutingHandler, RoutingPriority> = {
      'security_breach_analyzer': 'immediate',
      'incident_responder': 'immediate',
      'phishing_detector': 'high',
      'malware_analyzer': 'high',
      'cybersecurity_advisor': 'medium',
      'password_manager': 'medium',
      'network_analyzer': 'medium',
      'policy_advisor': 'medium',
      'technical_support': 'medium',
      'educator': 'low',
      'fallback': 'low'
    };

    return priorities[handler] || 'medium';
  }

  /**
   * Get required services for a given handler
   */
  private getRequiredServices(handler: RoutingHandler): string[] {
    const services: Record<RoutingHandler, string[]> = {
      'security_breach_analyzer': ['haveibeenpwned', 'dehashed', 'leakcheck'],
      'cybersecurity_advisor': [],
      'technical_support': [],
      'phishing_detector': [],
      'password_manager': [],
      'network_analyzer': [],
      'malware_analyzer': [],
      'incident_responder': [],
      'policy_advisor': [],
      'educator': [],
      'fallback': []
    };

    return services[handler] || [];
  }

  /**
   * Get handler capabilities and supported services
   */
  getHandlerCapabilities(): Record<RoutingHandler, {description: string, supportedServices: string[]}> {
    return {
      'security_breach_analyzer': {
        description: 'Analyzes email addresses and personal information for data breaches',
        supportedServices: ['haveibeenpwned', 'dehashed', 'leakcheck']
      },
      'cybersecurity_advisor': {
        description: 'Provides general cybersecurity advice and recommendations',
        supportedServices: []
      },
      'technical_support': {
        description: 'Assists with technical issues and troubleshooting',
        supportedServices: []
      },
      'phishing_detector': {
        description: 'Analyzes suspicious content for phishing attempts',
        supportedServices: []
      },
      'password_manager': {
        description: 'Provides password security and credential management advice',
        supportedServices: []
      },
      'network_analyzer': {
        description: 'Analyzes network security and connectivity issues',
        supportedServices: []
      },
      'malware_analyzer': {
        description: 'Analyzes suspicious files and malware behavior',
        supportedServices: []
      },
      'incident_responder': {
        description: 'Provides guidance for security incidents and emergency response',
        supportedServices: []
      },
      'policy_advisor': {
        description: 'Provides advice on security policies and compliance',
        supportedServices: []
      },
      'educator': {
        description: 'Provides educational content and cybersecurity training',
        supportedServices: []
      },
      'fallback': {
        description: 'Fallback handler for unknown or complex queries',
        supportedServices: []
      }
    };
  }
}

// Export singleton instance
export const semanticRouter = new SemanticRouter();
