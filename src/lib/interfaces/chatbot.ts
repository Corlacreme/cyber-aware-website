/**
 * Chatbot-specific interfaces for the CyberAware application.
 * 
 * This module defines interfaces for chatbot query analysis, routing decisions,
 * response generation, and security breach analysis integration.
 * 
 * @module interfaces/chatbot
 */

import { ChatbotMessage } from './data';
import { SecurityProfile, AIRecommendation, PersonalizedThreatModel } from './security';
import { LLMConfig, CacheConfig, CacheStats, ChatbotCacheConfig, SemanticCacheEntry, CacheMetrics } from './ai';

/**
 * Query analysis result with intent detection and topic classification.
 * 
 * @interface QueryAnalysis
 * @property {string} originalQuery - The original user query
 * @property {string} normalizedQuery - Normalized version for processing
 * @property {string} fingerprint - Unique fingerprint for caching
 * @property {QueryIntent} intent - Detected intent and confidence
 * @property {string[]} topics - Extracted topics with confidence scores
 * @property {number} confidence - Overall confidence score (0-1)
 * @property {string[]} entities - Extracted entities (names, dates, etc.)
 * @property {QueryComplexity} complexity - Query complexity level
 */
export interface QueryAnalysis {
  originalQuery: string;
  normalizedQuery: string;
  fingerprint: string;
  intent: QueryIntent;
  topics: string[];
  confidence: number;
  entities: string[];
  complexity: QueryComplexity;
}

/**
 * Detected query intent with type and confidence.
 * 
 * @interface QueryIntent
 * @property {QueryIntentType} type - Type of intent detected
 * @property {number} confidence - Confidence score (0-1)
 * @property {string[]} keywords - Keywords supporting the intent
 */
export interface QueryIntent {
  type: QueryIntentType;
  confidence: number;
  keywords: string[];
}

/**
 * Query complexity classification.
 */
export type QueryComplexity = 'simple' | 'medium' | 'complex' | 'expert';

/**
 * Types of query intents supported by the chatbot.
 */
export type QueryIntentType = 
  | 'security_breach_check'
  | 'general_cybersecurity_advice'
  | 'technical_support'
  | 'phishing_detection'
  | 'password_security'
  | 'network_security'
  | 'malware_analysis'
  | 'incident_response'
  | 'security_policy'
  | 'educational_content'
  | 'unknown';

/**
 * Routing decision for directing queries to appropriate handlers.
 * 
 * @interface RoutingDecision
 * @property {RoutingHandler} handler - Target handler for the query
 * @property {number} confidence - Routing confidence (0-1)
 * @property {string[]} alternativeHandlers - Alternative handlers if primary fails
 * @property {RoutingPriority} priority - Processing priority level
 * @property {string[]} requiredServices - External services required
 */
export interface RoutingDecision {
  handler: RoutingHandler;
  confidence: number;
  alternativeHandlers: RoutingHandler[];
  priority: RoutingPriority;
  requiredServices: string[];
}

/**
 * Types of handlers available for processing queries.
 */
export type RoutingHandler = 
  | 'security_breach_analyzer'
  | 'cybersecurity_advisor'
  | 'technical_support'
  | 'phishing_detector'
  | 'password_manager'
  | 'network_analyzer'
  | 'malware_analyzer'
  | 'incident_responder'
  | 'policy_advisor'
  | 'educator'
  | 'fallback';

/**
 * Routing priority levels.
 */
export type RoutingPriority = 'immediate' | 'high' | 'medium' | 'low';

/**
 * Response mechanism and quality information.
 * 
 * @interface ResponseMechanism
 * @property {ResponseMechanismType} type - Type of response mechanism used
 * @property {number} priority - Priority level (1-4, where 1 is highest)
 * @property {number} confidence - Confidence in the response (0-1)
 * @property {number} responseTime - Response time in milliseconds
 * @property {number} cost - Estimated cost of generating the response
 */
export interface ResponseMechanism {
  type: ResponseMechanismType;
  priority: number;
  confidence: number;
  responseTime: number;
  cost: number;
}

/**
 * Types of response mechanisms available.
 */
export type ResponseMechanismType = 'cache' | 'eliza' | 'mock' | 'llm' | 'fallback';

/**
 * Enhanced response result with metadata and quality scores.
 * 
 * @interface ResponseResult
 * @property {string} content - The response content
 * @property {ResponseMechanism} mechanism - Mechanism used to generate response
 * @property {ResponseMetadata} metadata - Additional response metadata
 * @property {ChatbotMessage[]} conversationHistory - Relevant conversation history
 * @property {SecurityProfile} [userProfile] - User's security profile (if available)
 */
export interface ResponseResult {
  content: string;
  mechanism: ResponseMechanism;
  metadata: ResponseMetadata;
  conversationHistory: ChatbotMessage[];
  userProfile?: SecurityProfile;
}

/**
 * Additional metadata for response quality and user experience.
 * 
 * @interface ResponseMetadata
 * @property {number} timestamp - Response generation timestamp
 * @property {number} qualityScore - Quality score (0-100)
 * @property {number} educationalValue - Educational value score (0-100)
 * @property {number} topicRelevance - Topic relevance score (0-100)
 * @property {number} userSatisfaction - Predicted user satisfaction (0-100)
 * @property {string[]} relatedTopics - Related topics for follow-up
 * @property {AIRecommendation[]} recommendations - Security recommendations
 * @property {string[]} sources - Sources used for the response
 */
export interface ResponseMetadata {
  timestamp: number;
  qualityScore: number;
  educationalValue: number;
  topicRelevance: number;
  userSatisfaction: number;
  relatedTopics: string[];
  recommendations: AIRecommendation[];
  sources: string[];
}

/**
 * Security breach analysis request with user context.
 * 
 * @interface BreachAnalysisRequest
 * @property {string} email - Email address to check for breaches
 * @property {string} [name] - Optional name for enhanced analysis
 * @property {string[]} [additionalContext] - Additional context for analysis
 * @property {BreachAnalysisType} analysisType - Type of breach analysis
 * @property {string[]} services - Services to check (haveibeenpwned, dehashed, etc.)
 */
export interface BreachAnalysisRequest {
  email: string;
  name?: string;
  additionalContext?: string[];
  analysisType: BreachAnalysisType;
  services: string[];
}

/**
 * Types of breach analysis available.
 */
export type BreachAnalysisType = 'comprehensive' | 'quick' | 'detailed';

/**
 * Security breach analysis result with recommendations.
 * 
 * @interface BreachAnalysisResult
 * @property {string} email - Email address analyzed
 * @property {boolean} hasBreaches - Whether breaches were found
 * @property {number} breachCount - Number of breaches found
 * @property {BreachDetail[]} breaches - Details of each breach
 * @property {SecurityProfile} securityProfile - Updated security profile
 * @property {PersonalizedThreatModel} threatModel - Personalized threat model
 * @property {AIRecommendation[]} recommendations - Priority recommendations
 * @property {number} riskScore - Overall risk score (0-100)
 * @property {string[]} affectedServices - Services affected by breaches
 */
export interface BreachAnalysisResult {
  email: string;
  hasBreaches: boolean;
  breachCount: number;
  breaches: BreachDetail[];
  securityProfile: SecurityProfile;
  threatModel: PersonalizedThreatModel;
  recommendations: AIRecommendation[];
  riskScore: number;
  affectedServices: string[];
}

/**
 * Detailed information about a specific breach.
 * 
 * @interface BreachDetail
 * @property {string} name - Name of the breached service
 * @property {string} date - Date of the breach
 * @property {string[]} exposedData - Types of data exposed
 * @property {string} description - Description of the breach
 * @property {string} source - Source of the breach information
 * @property {boolean} isActive - Whether the breach is still active
 * @property {string[]} recommendedActions - Recommended actions for users
 */
export interface BreachDetail {
  name: string;
  date: string;
  exposedData: string[];
  description: string;
  source: string;
  isActive: boolean;
  recommendedActions: string[];
}

/**
 * Streaming response for real-time chatbot interactions.
 * 
 * @interface StreamingResponse
 * @property {string} id - Unique identifier for the stream
 * @property {string} content - Current content chunk
 * @property {StreamingStatus} status - Current streaming status
 * @property {number} progress - Progress percentage (0-100)
 * @property {string} statusMessage - Human-readable status message
 * @property {ResponseMechanism} mechanism - Current response mechanism
 * @property {Error} [error] - Error information if streaming failed
 */
export interface StreamingResponse {
  id: string;
  content: string;
  status: StreamingStatus;
  progress: number;
  statusMessage: string;
  mechanism: ResponseMechanism;
  error?: Error;
}

/**
 * Streaming status types.
 */
export type StreamingStatus = 'initializing' | 'processing' | 'streaming' | 'completed' | 'error' | 'cancelled';

/**
 * Chatbot configuration with all settings and integrations.
 * 
 * @interface ChatbotConfig
 * @property {LLMConfig} llm - LLM configuration
 * @property {ChatbotCacheConfig} cache - Cache configuration
 * @property {SecurityConfig} security - Security settings
 * @property {RoutingConfig} routing - Routing configuration
 * @property {PerformanceConfig} performance - Performance settings
 * @property {string[]} enabledHandlers - Enabled handler types
 * @property {number} maxConcurrentRequests - Maximum concurrent requests
 * @property {number} requestTimeout - Request timeout in milliseconds
 */
export interface ChatbotConfig {
  llm: LLMConfig;
  cache: ChatbotCacheConfig;
  security: SecurityConfig;
  routing: RoutingConfig;
  performance: PerformanceConfig;
  enabledHandlers: RoutingHandler[];
  maxConcurrentRequests: number;
  requestTimeout: number;
}

/**
 * Security configuration for chatbot operations.
 * 
 * @interface SecurityConfig
 * @property {boolean} enableContentFiltering - Whether to filter inappropriate content
 * @property {boolean} enableRateLimiting - Whether to enable rate limiting
 * @property {number} maxRequestsPerMinute - Maximum requests per minute per user
 * @property {boolean} enableInputValidation - Whether to validate user inputs
 * @property {string[]} blockedKeywords - Keywords to block
 * @property {boolean} enableLogging - Whether to enable security logging
 */
export interface SecurityConfig {
  enableContentFiltering: boolean;
  enableRateLimiting: boolean;
  maxRequestsPerMinute: number;
  enableInputValidation: boolean;
  blockedKeywords: string[];
  enableLogging: boolean;
}

/**
 * Routing configuration for query handling.
 * 
 * @interface RoutingConfig
 * @property {number} intentConfidenceThreshold - Minimum confidence for intent routing
 * @property {number} topicConfidenceThreshold - Minimum confidence for topic routing
 * @property {boolean} enableFallbackRouting - Whether to enable fallback routing
 * @property {RoutingHandler} defaultHandler - Default handler for unknown queries
 * @property {number} maxRoutingAttempts - Maximum routing attempts before fallback
 */
export interface RoutingConfig {
  intentConfidenceThreshold: number;
  topicConfidenceThreshold: number;
  enableFallbackRouting: boolean;
  defaultHandler: RoutingHandler;
  maxRoutingAttempts: number;
}

/**
 * Performance configuration for monitoring and optimization.
 * 
 * @interface PerformanceConfig
 * @property {boolean} enableMetricsCollection - Whether to collect performance metrics
 * @property {number} metricsCollectionInterval - Metrics collection interval in milliseconds
 * @property {boolean} enableResponseTimeTracking - Whether to track response times
 * @property {number} slowResponseThreshold - Threshold for slow responses in milliseconds
 * @property {boolean} enableCacheMetrics - Whether to track cache performance
 * @property {number} maxMemoryUsage - Maximum memory usage in bytes
 */
export interface PerformanceConfig {
  enableMetricsCollection: boolean;
  metricsCollectionInterval: number;
  enableResponseTimeTracking: boolean;
  slowResponseThreshold: number;
  enableCacheMetrics: boolean;
  maxMemoryUsage: number;
}

/**
 * Chatbot session state for maintaining conversation context.
 * 
 * @interface ChatbotSession
 * @property {string} sessionId - Unique session identifier
 * @property {string} userId - User identifier
 * @property {ChatbotMessage[]} conversationHistory - Complete conversation history
 * @property {SecurityProfile} userProfile - User's security profile
 * @property {number} lastActivity - Timestamp of last activity
 * @property {string[]} topicsDiscussed - Topics discussed in the session
 * @property {number} sessionDuration - Session duration in milliseconds
 * @property {number} totalQueries - Total number of queries in session
 * @property {CacheMetrics} cacheMetrics - Cache performance metrics for session
 */
export interface ChatbotSession {
  sessionId: string;
  userId: string;
  conversationHistory: ChatbotMessage[];
  userProfile: SecurityProfile;
  lastActivity: number;
  topicsDiscussed: string[];
  sessionDuration: number;
  totalQueries: number;
  cacheMetrics: CacheMetrics;
}

/**
 * Error context for chatbot error handling and reporting.
 * 
 * @interface ChatbotErrorContext
 * @property {string} sessionId - Session identifier where error occurred
 * @property {string} userId - User identifier
 * @property {string} query - Query that caused the error
 * @property {RoutingDecision} routingDecision - Routing decision made
 * @property {ResponseMechanism} mechanism - Response mechanism being used
 * @property {string} service - Service where error occurred
 * @property {number} timestamp - Error timestamp
 * @property {string} stackTrace - Error stack trace
 */
export interface ChatbotErrorContext {
  sessionId: string;
  userId: string;
  query: string;
  routingDecision: RoutingDecision;
  mechanism: ResponseMechanism;
  service: string;
  timestamp: number;
  stackTrace: string;
}