// src/lib/chatbot/interfaces.ts
// Chatbot-specific interfaces extending the existing interface system

import type { SecurityProfile, AIRecommendation, PersonalizedThreatModel } from "@/lib/interfaces/security";
import type { Message } from "@/lib/interfaces/ui";

/**
 * Chatbot-specific interfaces for the CyberAware application
 * 
 * This module defines interfaces specific to the chatbot system,
 * including conversation management, response handling, and user context.
 */

/**
 * Chatbot configuration interface
 */
export interface ChatbotConfig {
  /** Maximum conversation history to keep */
  maxHistory: number;
  /** Session timeout in milliseconds */
  sessionTimeout: number;
  /** Cache TTL for responses in milliseconds */
  cacheTTL: number;
  /** Rate limit for LLM calls per minute */
  rateLimit: number;
  /** Enable debug logging */
  debug: boolean;
  /** Fallback response timeout */
  fallbackTimeout: number;
}

/**
 * Conversation session interface
 */
export interface ConversationSession {
  /** Unique session identifier */
  sessionId: string;
  /** User identifier */
  userId?: string;
  /** Session start time */
  startTime: number;
  /** Last activity time */
  lastActivity: number;
  /** Conversation history */
  history: Message[];
  /** User context and preferences */
  context: UserContext;
  /** Session metadata */
  metadata: {
    userAgent: string;
    ipAddress?: string;
    deviceType: 'desktop' | 'mobile' | 'tablet';
    language: string;
  };
}

/**
 * User context interface for personalized responses
 */
export interface UserContext {
  /** User preferences */
  preferences: {
    /** Preferred response style */
    responseStyle: 'formal' | 'casual' | 'technical';
    /** Response length preference */
    responseLength: 'short' | 'medium' | 'detailed';
    /** Topics of interest */
    topicsOfInterest: string[];
    /** Learning level */
    learningLevel: 'beginner' | 'intermediate' | 'advanced';
  };
  
  /** Security profile */
  securityProfile?: SecurityProfile;
  
  /** Interaction history */
  interactionHistory: {
    /** Topics discussed */
    topics: string[];
    /** Questions asked */
    questions: string[];
    /** Responses received */
    responses: string[];
    /** Last interaction time */
    lastInteraction: number;
  };
  
  /** Progress tracking */
  progress: {
    /** Security knowledge level */
    knowledgeLevel: number;
    /** Topics mastered */
    masteredTopics: string[];
    /** Topics needing improvement */
    improvementAreas: string[];
    /** Last assessment date */
    lastAssessment?: Date;
  };
}

/**
 * Query analysis result interface
 */
export interface QueryAnalysis {
  /** Original user query */
  originalQuery: string;
  /** Normalized query for processing */
  normalizedQuery: string;
  /** Query fingerprint for caching */
  fingerprint: string;
  /** Detected intent */
  intent: QueryIntent;
  /** Topic classification */
  topics: string[];
  /** Confidence score for classification */
  confidence: number;
  /** Detected entities */
  entities: QueryEntity[];
  /** Query complexity level */
  complexity: 'simple' | 'medium' | 'complex';
}

/**
 * Query intent interface
 */
export interface QueryIntent {
  /** Intent type */
  type: 'informational' | 'instructional' | 'conversational' | 'assessment' | 'off_topic';
  /** Intent confidence */
  confidence: number;
  /** Intent-specific parameters */
  parameters?: Record<string, any>;
}

/**
 * Query entity interface
 */
export interface QueryEntity {
  /** Entity type */
  type: 'topic' | 'tool' | 'threat' | 'best_practice' | 'resource';
  /** Entity value */
  value: string;
  /** Entity confidence */
  confidence: number;
  /** Entity position in query */
  position: { start: number; end: number };
}

/**
 * Response mechanism interface
 */
export interface ResponseMechanism {
  /** Mechanism type */
  type: 'cache' | 'eliza' | 'mock' | 'llm' | 'fallback';
  /** Priority level (1-4, 1 being highest) */
  priority: number;
  /** Confidence in response quality */
  confidence: number;
  /** Response time in milliseconds */
  responseTime: number;
  /** Cost associated with this mechanism */
  cost: number;
  /** Mechanism-specific metadata */
  metadata?: Record<string, any>;
}

/**
 * Response result interface
 */
export interface ResponseResult {
  /** Response content */
  content: string;
  /** Response mechanism used */
  mechanism: ResponseMechanism;
  /** Response metadata */
  metadata: {
    /** Response timestamp */
    timestamp: number;
    /** Response quality score */
    qualityScore: number;
    /** Educational value score */
    educationalValue: number;
    /** Topic relevance score */
    topicRelevance: number;
    /** User satisfaction prediction */
    userSatisfaction: number;
  };
  /** Follow-up suggestions */
  followUp?: FollowUpSuggestion[];
  /** Related resources */
  resources?: ResourceLink[];
  /** Educational alternatives (for off-topic queries) */
  educationalAlternatives?: EducationalAlternative[];
}

/**
 * Follow-up suggestion interface
 */
export interface FollowUpSuggestion {
  /** Suggestion text */
  text: string;
  /** Suggested next topic */
  nextTopic?: string;
  /** Suggestion type */
  type: 'topic' | 'question' | 'resource' | 'action';
  /** Confidence in suggestion value */
  confidence: number;
}

/**
 * Resource link interface
 */
export interface ResourceLink {
  /** Resource title */
  title: string;
  /** Resource URL */
  url: string;
  /** Resource type */
  type: 'article' | 'video' | 'tool' | 'course' | 'documentation';
  /** Resource description */
  description: string;
  /** Resource relevance score */
  relevance: number;
}

/**
 * Educational alternative interface
 */
export interface EducationalAlternative {
  /** Alternative topic */
  topic: string;
  /** Alternative content */
  content: string;
  /** Why this alternative */
  reason: string;
  /** Link to related content */
  link?: string;
}

/**
 * Cache entry interface for chatbot responses
 */
export interface ChatbotCacheEntry {
  /** Query fingerprint */
  fingerprint: string;
  /** Response content */
  response: ResponseResult;
  /** Timestamp of creation */
  timestamp: number;
  /** Time to live in milliseconds */
  ttl: number;
  /** Access count */
  accessCount: number;
  /** Last access time */
  lastAccess: number;
}

/**
 * Rate limiting interface
 */
export interface RateLimitState {
  /** User identifier */
  userId: string;
  /** Current request count */
  requestCount: number;
  /** Window start time */
  windowStart: number;
  /** Next allowed request time */
  nextAllowedRequest?: number;
  /** Blocked until */
  blockedUntil?: number;
}

/**
 * Error handling interface
 */
export interface ChatbotError {
  /** Error code */
  code: string;
  /** Error message */
  message: string;
  /** Error severity */
  severity: 'info' | 'warning' | 'error' | 'critical';
  /** Error timestamp */
  timestamp: number;
  /** Error context */
  context?: Record<string, any>;
  /** Suggested action */
  suggestedAction?: string;
}

/**
 * Performance metrics interface
 */
export interface ChatbotMetrics {
  /** Total requests handled */
  totalRequests: number;
  /** Cache hit rate percentage */
  cacheHitRate: number;
  /** Average response time */
  averageResponseTime: number;
  /** Error rate percentage */
  errorRate: number;
  /** LLM usage statistics */
  llmUsage: {
    /** Total LLM calls */
    totalCalls: number;
    /** Successful calls */
    successfulCalls: number;
    /** Failed calls */
    failedCalls: number;
    /** Average tokens used */
    averageTokens: number;
    /** Total cost */
    totalCost: number;
  };
  /** User engagement metrics */
  userEngagement: {
    /** Active sessions */
    activeSessions: number;
    /** Average session duration */
    averageSessionDuration: number;
    /** User satisfaction score */
    userSatisfaction: number;
    /** Topics distribution */
    topicsDistribution: Record<string, number>;
  };
}

/**
 * Default chatbot configuration
 */
export const defaultChatbotConfig: ChatbotConfig = {
  maxHistory: 50,
  sessionTimeout: 30 * 60 * 1000, // 30 minutes
  cacheTTL: 60 * 60 * 1000, // 1 hour
  rateLimit: 60, // 60 requests per minute
  debug: process.env.NODE_ENV === 'development',
  fallbackTimeout: 5000, // 5 seconds
};

/**
 * Chatbot state interface for React context
 */
export interface ChatbotState {
  /** Current session */
  session?: ConversationSession;
  /** Loading state */
  isLoading: boolean;
  /** Error state */
  error?: ChatbotError;
  /** Metrics */
  metrics: ChatbotMetrics;
  /** Configuration */
  config: ChatbotConfig;
}

/**
 * Chatbot action types for state management
 */
export type ChatbotAction =
  | { type: 'START_SESSION'; payload: ConversationSession }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: ChatbotError }
  | { type: 'UPDATE_METRICS'; payload: Partial<ChatbotMetrics> }
  | { type: 'UPDATE_CONFIG'; payload: Partial<ChatbotConfig> }
  | { type: 'RESET_SESSION' }
  | { type: 'UPDATE_CONTEXT'; payload: Partial<UserContext> };

/**
 * Chatbot context interface for React context provider
 */
export interface ChatbotContextValue {
  /** Current state */
  state: ChatbotState;
  /** Dispatch function */
  dispatch: React.Dispatch<ChatbotAction>;
  /** Send message function */
  sendMessage: (message: string) => Promise<ResponseResult>;
  /** Clear conversation function */
  clearConversation: () => void;
  /** Get conversation history */
  getHistory: () => Message[];
  /** Get user context */
  getContext: () => UserContext;
  /** Update user preferences */
  updatePreferences: (preferences: Partial<UserContext['preferences']>) => void;
}