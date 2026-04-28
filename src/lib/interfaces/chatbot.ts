import { ChatbotMessage } from "./data";

export interface ResponseMechanism {
  type: 'cache' | 'eliza' | 'mock' | 'llm';
  priority: number;
  confidence: number;
  responseTime: number;
  cost: number;
  metadata: Record<string, any>;
}

export interface ResponseMetadata {
  timestamp: number;
  qualityScore: number;
  educationalValue: number;
  topicRelevance: number;
  userSatisfaction: number;
  relatedTopics: string[];
  recommendations: string[];
  sources: string[];
}

export interface ResponseResult {
  content: string;
  mechanism: ResponseMechanism;
  metadata: ResponseMetadata;
  followUp: any[];
  resources: any[];
}

export interface ChatbotSession {
  userProfile?: {
    name?: string;
    email?: string;
  };
  preferences: {
    learningLevel: 'beginner' | 'intermediate' | 'advanced';
    topicsOfInterest: string[];
  };
  progress: {
    masteredTopics: string[];
    improvementAreas: string[];
  };
  conversationHistory: {
    messages: ChatbotMessage[];
    questions: string[];
    topics: string[];
    lastInteraction: number;
  };
}