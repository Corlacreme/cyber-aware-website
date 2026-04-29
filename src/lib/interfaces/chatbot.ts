import { ChatbotMessage } from "./data";

export type ResponseStyle = 'casual' | 'professional' | 'technical';
export type ResponseLength = 'short' | 'medium' | 'long';
export type LearningLevel = 'beginner' | 'intermediate' | 'advanced';

export interface UserPreferences {
  responseStyle: ResponseStyle;
  responseLength: ResponseLength;
  topicsOfInterest: string[];
  learningLevel: LearningLevel;
}

export interface InteractionHistory {
  topics: string[];
  questions: string[];
  responses: string[];
  lastInteraction: number;
}

export interface UserProgress {
  knowledgeLevel: number;
  masteredTopics: string[];
  improvementAreas: string[];
  lastAssessment?: number;
}

export interface UserContext {
  userProfile?: {
    name?: string;
    email?: string;
  };
  preferences: UserPreferences;
  interactionHistory: InteractionHistory;
  progress: UserProgress;
}

export interface ConversationSession {
  id: string;
  userId?: string;
  history: ChatbotMessage[];
  context: UserContext;
  startTime: number;
  lastActive: number;
}

export interface ChatbotMetrics {
  totalRequests: number;
  cacheHitRate: number;
  averageResponseTime: number;
  errorRate: number;
  llmUsage: {
    totalCalls: number;
    successfulCalls: number;
    failedCalls: number;
    averageTokens: number;
    totalCost: number;
  };
  userEngagement: {
    activeSessions: number;
    averageSessionDuration: number;
    userSatisfaction: number;
    topicsDistribution: Record<string, number>;
  };
}

export interface ChatbotConfig {
  maxHistory: number;
  sessionTimeout: number;
  cacheTTL: number;
  rateLimit: number;
  debug: boolean;
  fallbackTimeout: number;
}

export interface ChatbotState {
  session: ConversationSession | null;
  isLoading: boolean;
  error?: any;
  metrics: ChatbotMetrics;
  config: ChatbotConfig;
}

export type ChatbotAction =
  | { type: 'START_SESSION'; payload: ConversationSession }
  | { type: 'ADD_MESSAGE'; payload: ChatbotMessage }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: any }
  | { type: 'UPDATE_METRICS'; payload: Partial<ChatbotMetrics> }
  | { type: 'UPDATE_CONFIG'; payload: Partial<ChatbotConfig> }
  | { type: 'RESET_SESSION' }
  | { type: 'UPDATE_CONTEXT'; payload: {
      preferences?: Partial<UserPreferences>;
      interactionHistory?: Partial<InteractionHistory>;
      progress?: Partial<UserProgress>;
    } };

export interface ResponseMechanism {
  type: 'llm' | 'cache' | 'rule' | 'fallback' | 'eliza' | 'mock';
  priority: number;
  confidence: number;
  responseTime: number;
  cost: number;
  metadata?: Record<string, any>;
}

export interface ResponseMetadata {
  timestamp: number;
  qualityScore: number;
  educationalValue: number;
  topicRelevance: number;
  userSatisfaction: number;
  relatedTopics?: string[];
  recommendations?: string[];
  sources?: string[];
}

export interface ResponseResult {
  content: string;
  mechanism: ResponseMechanism;
  metadata: ResponseMetadata;
  followUp?: Array<{ text: string; action?: string }>;
  resources?: any[];
}