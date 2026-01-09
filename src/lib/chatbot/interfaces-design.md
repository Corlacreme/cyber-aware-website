# Chatbot Interfaces Design

## Overview

This document defines the TypeScript interfaces for the CyberAware chatbot system, extending the existing interface architecture with chatbot-specific types and structures.

## Core Interfaces

### 1. Chatbot Configuration Interface

```typescript
interface ChatbotConfig {
  maxHistory: number;           // Maximum conversation history to keep
  sessionTimeout: number;       // Session timeout in milliseconds
  cacheTTL: number;            // Cache TTL for responses in milliseconds
  rateLimit: number;           // Rate limit for LLM calls per minute
  debug: boolean;              // Enable debug logging
  fallbackTimeout: number;     // Fallback response timeout
}
```

**Purpose**: Centralized configuration for chatbot behavior and performance tuning.

**Integration**: Extends existing configuration patterns in the codebase.

### 2. Conversation Session Interface

```typescript
interface ConversationSession {
  sessionId: string;           // Unique session identifier
  userId?: string;             // User identifier
  startTime: number;           // Session start time
  lastActivity: number;        // Last activity time
  history: Message[];          // Conversation history
  context: UserContext;        // User context and preferences
  metadata: {                  // Session metadata
    userAgent: string;
    ipAddress?: string;
    deviceType: 'desktop' | 'mobile' | 'tablet';
    language: string;
  };
}
```

**Purpose**: Manages conversation state and user context across sessions.

**Integration**: Builds on existing `Message` interface from `src/lib/interfaces/ui.ts`.

### 3. User Context Interface

```typescript
interface UserContext {
  preferences: {               // User preferences
    responseStyle: 'formal' | 'casual' | 'technical';
    responseLength: 'short' | 'medium' | 'detailed';
    topicsOfInterest: string[];
    learningLevel: 'beginner' | 'intermediate' | 'advanced';
  };
  
  securityProfile?: SecurityProfile;  // Security profile from existing interfaces
  
  interactionHistory: {        // Interaction tracking
    topics: string[];
    questions: string[];
    responses: string[];
    lastInteraction: number;
  };
  
  progress: {                  // Progress tracking
    knowledgeLevel: number;
    masteredTopics: string[];
    improvementAreas: string[];
    lastAssessment?: Date;
  };
}
```

**Purpose**: Personalizes responses based on user preferences and learning progress.

**Integration**: Leverages existing `SecurityProfile` interface from `src/lib/interfaces/security.ts`.

### 4. Query Analysis Interface

```typescript
interface QueryAnalysis {
  originalQuery: string;       // Original user query
  normalizedQuery: string;     // Normalized query for processing
  fingerprint: string;         // Query fingerprint for caching
  intent: QueryIntent;         // Detected intent
  topics: string[];            // Topic classification
  confidence: number;          // Classification confidence
  entities: QueryEntity[];     // Detected entities
  complexity: 'simple' | 'medium' | 'complex';  // Query complexity
}
```

**Purpose**: Analyzes user queries for intelligent routing and response generation.

### 5. Response Mechanism Interface

```typescript
interface ResponseMechanism {
  type: 'cache' | 'eliza' | 'mock' | 'llm' | 'fallback';  // Mechanism type
  priority: number;            // Priority level (1-4)
  confidence: number;          // Response quality confidence
  responseTime: number;        // Response time in milliseconds
  cost: number;               // Associated cost
  metadata?: Record<string, any>;  // Mechanism-specific metadata
}
```

**Purpose**: Defines the response mechanism selection and prioritization system.

### 6. Response Result Interface

```typescript
interface ResponseResult {
  content: string;            // Response content
  mechanism: ResponseMechanism;  // Mechanism used
  metadata: {                 // Response metadata
    timestamp: number;
    qualityScore: number;
    educationalValue: number;
    topicRelevance: number;
    userSatisfaction: number;
  };
  followUp?: FollowUpSuggestion[];  // Follow-up suggestions
  resources?: ResourceLink[];       // Related resources
  educationalAlternatives?: EducationalAlternative[];  // For off-topic queries
}
```

**Purpose**: Standardized response format with quality metrics and educational value.

## Integration with Existing Interfaces

### Security Integration

The chatbot interfaces seamlessly integrate with existing security interfaces:

- **SecurityProfile**: Used for personalized security recommendations
- **AIRecommendation**: Extended for chatbot-specific recommendations
- **PersonalizedThreatModel**: Used for context-aware responses

### UI Integration

Leverages existing UI interfaces:

- **Message**: Extended for chatbot-specific message types
- **ChartConfig**: Used for security visualization in responses

### Data Integration

Builds on existing data interfaces:

- **LearnItem**: Used for educational content delivery
- **Resource**: Extended for chatbot resource recommendations

## State Management Interfaces

### Chatbot State Interface

```typescript
interface ChatbotState {
  session?: ConversationSession;  // Current session
  isLoading: boolean;             // Loading state
  error?: ChatbotError;           // Error state
  metrics: ChatbotMetrics;        // Performance metrics
  config: ChatbotConfig;          // Configuration
}
```

### Chatbot Action Types

```typescript
type ChatbotAction =
  | { type: 'START_SESSION'; payload: ConversationSession }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: ChatbotError }
  | { type: 'UPDATE_METRICS'; payload: Partial<ChatbotMetrics> }
  | { type: 'UPDATE_CONFIG'; payload: Partial<ChatbotConfig> }
  | { type: 'RESET_SESSION' }
  | { type: 'UPDATE_CONTEXT'; payload: Partial<UserContext> };
```

## Error Handling Interfaces

### Chatbot Error Interface

```typescript
interface ChatbotError {
  code: string;               // Error code
  message: string;            // Error message
  severity: 'info' | 'warning' | 'error' | 'critical';  // Error severity
  timestamp: number;          // Error timestamp
  context?: Record<string, any>;  // Error context
  suggestedAction?: string;   // Suggested action
}
```

**Integration**: Extends existing error handling patterns from `src/lib/interfaces/utils.ts`.

## Performance Metrics Interface

```typescript
interface ChatbotMetrics {
  totalRequests: number;      // Total requests handled
  cacheHitRate: number;       // Cache hit rate percentage
  averageResponseTime: number; // Average response time
  errorRate: number;          // Error rate percentage
  llmUsage: {                 // LLM usage statistics
    totalCalls: number;
    successfulCalls: number;
    failedCalls: number;
    averageTokens: number;
    totalCost: number;
  };
  userEngagement: {           // User engagement metrics
    activeSessions: number;
    averageSessionDuration: number;
    userSatisfaction: number;
    topicsDistribution: Record<string, number>;
  };
}
```

## Default Configuration

```typescript
const defaultChatbotConfig: ChatbotConfig = {
  maxHistory: 50,                    // Maximum conversation history
  sessionTimeout: 30 * 60 * 1000,    // 30 minutes
  cacheTTL: 60 * 60 * 1000,          // 1 hour
  rateLimit: 60,                     // 60 requests per minute
  debug: process.env.NODE_ENV === 'development',
  fallbackTimeout: 5000,             // 5 seconds
};
```

## Implementation Strategy

### Phase 1: Core Interfaces
1. Create the interfaces file in `src/lib/chatbot/interfaces.ts`
2. Extend existing interface exports in `src/lib/interfaces/index.ts`
3. Update TypeScript configuration for proper module resolution

### Phase 2: Integration
1. Modify existing components to use new interfaces
2. Update type definitions across the codebase
3. Ensure backward compatibility with existing interfaces

### Phase 3: Enhancement
1. Add interface validation utilities
2. Implement interface-based testing
3. Create interface documentation and examples

## Benefits

1. **Type Safety**: Full TypeScript support for chatbot functionality
2. **Consistency**: Follows existing interface patterns in the codebase
3. **Maintainability**: Clear separation of concerns and responsibilities
4. **Extensibility**: Easy to add new features and functionality
5. **Integration**: Seamless integration with existing security and UI interfaces

This interface design provides a solid foundation for the chatbot system while maintaining consistency with the existing codebase architecture.