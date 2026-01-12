// src/lib/chatbot/index.ts
// Main export file for the chatbot system

// Core interfaces
export * from "./interfaces";

// Core services
export { QueryAnalyzer } from "./query-analyzer";
export { chatbotCache, SemanticSimilarity } from "./cache-manager";
export { RuleEngine } from "./rule-engine";
export { EnhancedElizaBot, EnhancedElizaService, enhancedEliza } from "./eliza-enhanced";
export { knowledgebaseService } from "./knowledgebase-service";
export { sessionManager } from "./session-manager";
export { MockResponseGenerator } from "./mock-responses";
export { llmIntegration } from "./llm-integration";
export { chatbotErrorHandler } from "./error-handler";
export { ChatbotRouter, chatbotRouter } from "./chatbot-router";

// Utility functions (to be implemented)
// export { default as sanitizeInput } from "./utils/sanitize-input";
// export { default as validateQuery } from "./utils/validate-query";
// export { default as formatResponse } from "./utils/format-response";

// Constants (to be implemented)
// export { default as DEFAULT_CONFIG } from "./constants/config";
// export { default as TOPIC_KEYWORDS } from "./constants/topics";
// export { default as RESPONSE_TEMPLATES } from "./constants/responses";

// Types
export type {
  ChatbotConfig,
  ConversationSession,
  UserContext,
  QueryAnalysis,
  QueryIntent,
  QueryEntity,
  ResponseMechanism,
  ResponseResult,
  FollowUpSuggestion,
  ResourceLink,
  EducationalAlternative,
  ChatbotCacheEntry,
  RateLimitState,
  ChatbotError,
  ChatbotMetrics,
  ChatbotAction,
  ChatbotState,
  ChatbotContextValue
} from "./interfaces";