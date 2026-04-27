// src/components/chatbot/ChatbotProvider.tsx
// React context provider for the chatbot system

"use client";

import React, { createContext, useContext, useReducer, useEffect, useCallback, ReactNode } from 'react';
import { 
  ChatbotState, 
  ChatbotAction, 
  ResponseResult, 
  UserContext,
  ConversationSession 
} from "@/lib/interfaces/chatbot";
import { chatbotRouter } from "@/lib/chatbot";
import { sessionManager } from "@/lib/chatbot/session-manager";
import { chatbotErrorHandler } from "@/lib/chatbot/error-handler";

// Context Types
interface ChatbotContextValue extends ChatbotState {
  sendMessage: (message: string) => Promise<ResponseResult>;
  clearConversation: () => void;
  getHistory: () => any[];
  getContext: () => UserContext;
  updatePreferences: (preferences: Partial<UserContext['preferences']>) => void;
  resetChatbot: () => void;
  getStats: () => any;
}

// Context Creation
const ChatbotContext = createContext<ChatbotContextValue | undefined>(undefined);

// Initial State
const initialState: ChatbotState = {
  session: null,
  isLoading: false,
  error: undefined,
  metrics: {
    totalRequests: 0,
    cacheHitRate: 0,
    averageResponseTime: 0,
    errorRate: 0,
    llmUsage: {
      totalCalls: 0,
      successfulCalls: 0,
      failedCalls: 0,
      averageTokens: 0,
      totalCost: 0
    },
    userEngagement: {
      activeSessions: 0,
      averageSessionDuration: 0,
      userSatisfaction: 0,
      topicsDistribution: {}
    }
  },
  config: {
    maxHistory: 50,
    sessionTimeout: 30 * 60 * 1000, // 30 minutes
    cacheTTL: 60 * 60 * 1000, // 1 hour
    rateLimit: 60, // 60 requests per minute
    debug: process.env.NODE_ENV === 'development',
    fallbackTimeout: 5000 // 5 seconds
  }
};

// Reducer
function chatbotReducer(state: ChatbotState, action: ChatbotAction): ChatbotState {
  switch (action.type) {
    case 'START_SESSION':
      return {
        ...state,
        session: action.payload,
        isLoading: false,
        error: undefined
      };

    case 'ADD_MESSAGE':
      if (!state.session) return state;
      
      return {
        ...state,
        session: {
          ...state.session,
          history: [...state.session.history, action.payload]
        }
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };

    case 'SET_ERROR':
      return {
        ...state,
        isLoading: false,
        error: action.payload
      };

    case 'UPDATE_METRICS':
      return {
        ...state,
        metrics: { ...state.metrics, ...action.payload }
      };

    case 'UPDATE_CONFIG':
      return {
        ...state,
        config: { ...state.config, ...action.payload }
      };

    case 'RESET_SESSION':
      return {
        ...state,
        session: null,
        isLoading: false,
        error: undefined
      };

    case 'UPDATE_CONTEXT':
      if (!state.session) return state;
      
      return {
        ...state,
        session: {
          ...state.session,
          context: { ...state.session.context, ...action.payload }
        }
      };

    default:
      return state;
  }
}

// Provider Component
interface ChatbotProviderProps {
  children: ReactNode;
  userId?: string;
}

export function ChatbotProvider({ children, userId }: ChatbotProviderProps) {
  const [state, dispatch] = useReducer(chatbotReducer, initialState);

  // Initialize session
  const initializeChatbot = useCallback(async () => {
    try {
      // Migrate old session data if needed
      sessionManager.migrateSessionData();

      // Get or create session
      let session = sessionManager.getCurrentSession();
      if (!session || sessionManager.isSessionExpired()) {
        session = sessionManager.startSession(userId);
        dispatch({ type: 'START_SESSION', payload: session });
      } else {
        dispatch({ type: 'START_SESSION', payload: session });
      }
    } catch (error) {
      const handledError = chatbotErrorHandler.handleError(error, 'ChatbotProvider', 'error');
      dispatch({ type: 'SET_ERROR', payload: handledError });
    }
  }, [userId]);

  // Initialize chatbot
  useEffect(() => {
    initializeChatbot();
  }, [initializeChatbot]);

  // Send message function
  const sendMessage = useCallback(async (message: string): Promise<ResponseResult> => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: undefined });

    try {
      // Validate message
      if (!message || message.trim().length === 0) {
        throw new Error('Message cannot be empty');
      }

      // Process through router
      const response = await chatbotRouter.processQuery(message, userId);
      
      // Add response to history
      dispatch({ type: 'ADD_MESSAGE', payload: {
        id: `response_${Date.now()}`,
        type: 'assistant',
        content: response.content,
        timestamp: new Date(),
        riskLevel: response.metadata.topicRelevance > 70 ? 'low' : 'medium',
        recommendations: response.followUp?.map((f: any) => f.text) || []
      }});

      // Update metrics
      dispatch({ type: 'UPDATE_METRICS', payload: {
        totalRequests: state.metrics.totalRequests + 1,
        averageResponseTime: response.mechanism.responseTime
      }});

      return response;

    } catch (error) {
      const handledError = chatbotErrorHandler.handleError(error, 'sendMessage', 'error');
      dispatch({ type: 'SET_ERROR', payload: handledError });
      
      // Return fallback response
      return {
        content: handledError.message,
        mechanism: {
          type: 'fallback',
          priority: 4,
          confidence: 0.1,
          responseTime: 0,
          cost: 0,
          metadata: { error: true }
        },
        metadata: {
          timestamp: Date.now(),
          qualityScore: 30,
          educationalValue: 40,
          topicRelevance: 20,
          userSatisfaction: 30
        }
      };
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [userId, state.metrics.totalRequests]);

  // Clear conversation
  const clearConversation = useCallback(() => {
    try {
      sessionManager.clearSession();
      dispatch({ type: 'RESET_SESSION' });
    } catch (error) {
      const handledError = chatbotErrorHandler.handleError(error, 'clearConversation', 'error');
      dispatch({ type: 'SET_ERROR', payload: handledError });
    }
  }, []);

  // Get history
  const getHistory = useCallback(() => {
    return state.session?.history || [];
  }, [state.session]);

  // Get context
  const getContext = useCallback((): UserContext => {
    return state.session?.context || {
      preferences: {
        responseStyle: 'casual',
        responseLength: 'medium',
        topicsOfInterest: [],
        learningLevel: 'beginner'
      },
      interactionHistory: {
        topics: [],
        questions: [],
        responses: [],
        lastInteraction: Date.now()
      },
      progress: {
        knowledgeLevel: 1,
        masteredTopics: [],
        improvementAreas: [],
        lastAssessment: undefined
      }
    };
  }, [state.session]);

  // Update preferences
  const updatePreferences = useCallback((preferences: Partial<UserContext['preferences']>) => {
    try {
      sessionManager.updateUserContext({ preferences });
      dispatch({ type: 'UPDATE_CONTEXT', payload: { preferences } });
    } catch (error) {
      const handledError = chatbotErrorHandler.handleError(error, 'updatePreferences', 'error');
      dispatch({ type: 'SET_ERROR', payload: handledError });
    }
  }, []);

  // Reset chatbot
  const resetChatbot = useCallback(() => {
    try {
      sessionManager.reset();
      chatbotErrorHandler.clearErrorLog();
      dispatch({ type: 'RESET_SESSION' });
      dispatch({ type: 'UPDATE_METRICS', payload: initialState.metrics });
    } catch (error) {
      const handledError = chatbotErrorHandler.handleError(error, 'resetChatbot', 'error');
      dispatch({ type: 'SET_ERROR', payload: handledError });
    }
  }, []);

  // Get statistics
  const getStats = useCallback(() => {
    return {
      sessionStats: sessionManager.getSessionStats(),
      errorStats: chatbotErrorHandler.getErrorStats(),
      routerStats: chatbotRouter.getStats()
    };
  }, []);

  // Context value
  const contextValue: ChatbotContextValue = {
    ...state,
    sendMessage,
    clearConversation,
    getHistory,
    getContext,
    updatePreferences,
    resetChatbot,
    getStats
  };

  return (
    <ChatbotContext.Provider value={contextValue}>
      {children}
    </ChatbotContext.Provider>
  );
}

// Hook to use chatbot context
export function useChatbot(): ChatbotContextValue {
  const context = useContext(ChatbotContext);
  if (context === undefined) {
    throw new Error('useChatbot must be used within a ChatbotProvider');
  }
  return context;
}

// Hook for chatbot actions only
export function useChatbotActions() {
  const { sendMessage, clearConversation, updatePreferences, resetChatbot } = useChatbot();
  return { sendMessage, clearConversation, updatePreferences, resetChatbot };
}

// Hook for chatbot state only
export function useChatbotState() {
  const { isLoading, error, metrics, config } = useChatbot();
  return { isLoading, error, metrics, config };
}