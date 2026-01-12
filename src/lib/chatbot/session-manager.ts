// src/lib/chatbot/session-manager.ts
// Conversation state management and persistence

import type { ConversationSession, UserContext, ChatbotMetrics } from "@/lib/interfaces/chatbot";

/**
 * Session manager for conversation state and user context persistence
 */
export class SessionManager {
  private static readonly STORAGE_KEY = 'cyberaware_chatbot_session';
  private static readonly METRICS_KEY = 'cyberaware_chatbot_metrics';
  private static readonly USER_CONTEXT_KEY = 'cyberaware_user_context';

  private currentSession: ConversationSession | null = null;
  private metrics: ChatbotMetrics;

  constructor() {
    this.metrics = this.loadMetrics();
    this.loadSession();
    this.loadUserContext();
  }

  /**
   * Start a new conversation session
   */
  startSession(userId?: string): ConversationSession {
    const session: ConversationSession = {
      sessionId: this.generateSessionId(),
      userId,
      startTime: Date.now(),
      lastActivity: Date.now(),
      history: [],
      context: this.createUserContext(),
      metadata: {
        userAgent: navigator.userAgent,
        ipAddress: this.getClientIP(),
        deviceType: this.getDeviceType(),
        language: navigator.language
      }
    };

    this.currentSession = session;
    this.saveSession();
    
    return session;
  }

  /**
   * Get current session
   */
  getCurrentSession(): ConversationSession | null {
    return this.currentSession;
  }

  /**
   * Add message to conversation history
   */
  addMessage(message: any): void {
    if (!this.currentSession) {
      this.startSession();
    }

    this.currentSession!.history.push(message);
    this.currentSession!.lastActivity = Date.now();
    
    // Limit history size
    if (this.currentSession!.history.length > 100) {
      this.currentSession!.history = this.currentSession!.history.slice(-50);
    }

    this.saveSession();
    this.updateMetrics('totalRequests', this.metrics.totalRequests + 1);
  }

  /**
   * Update user context
   */
  updateUserContext(updates: Partial<UserContext>): void {
    if (!this.currentSession) {
      this.startSession();
    }

    this.currentSession!.context = {
      ...this.currentSession!.context,
      ...updates,
      interactionHistory: {
        ...this.currentSession!.context.interactionHistory,
        lastInteraction: Date.now()
      }
    };

    this.saveSession();
    this.saveUserContext();
  }

  /**
   * Get user context
   */
  getUserContext(): UserContext {
    if (!this.currentSession) {
      this.startSession();
    }
    return this.currentSession!.context;
  }

  /**
   * Update conversation metrics
   */
  updateMetrics(key: keyof ChatbotMetrics, value: any): void {
    this.metrics[key] = value;
    this.saveMetrics();
  }

  /**
   * Record response time
   */
  recordResponseTime(duration: number): void {
    this.updateMetrics('averageResponseTime', 
      (this.metrics.averageResponseTime * this.metrics.totalRequests + duration) / 
      (this.metrics.totalRequests + 1)
    );
  }

  /**
   * Record cache hit
   */
  recordCacheHit(): void {
    const newTotal = this.metrics.totalRequests + 1;
    const newHitRate = ((this.metrics.cacheHitRate * this.metrics.totalRequests) + 1) / newTotal;
    
    this.updateMetrics('totalRequests', newTotal);
    this.updateMetrics('cacheHitRate', newHitRate);
  }

  /**
   * Record cache miss
   */
  recordCacheMiss(): void {
    const newTotal = this.metrics.totalRequests + 1;
    const newHitRate = (this.metrics.cacheHitRate * this.metrics.totalRequests) / newTotal;
    
    this.updateMetrics('totalRequests', newTotal);
    this.updateMetrics('cacheHitRate', newHitRate);
  }

  /**
   * Record error
   */
  recordError(): void {
    const newTotal = this.metrics.totalRequests + 1;
    const newErrorRate = ((this.metrics.errorRate * this.metrics.totalRequests) + 1) / newTotal;
    
    this.updateMetrics('totalRequests', newTotal);
    this.updateMetrics('errorRate', newErrorRate);
  }

  /**
   * Get session statistics
   */
  getSessionStats(): {
    sessionDuration: number;
    messageCount: number;
    topicsDiscussed: string[];
    lastActivity: number;
  } {
    if (!this.currentSession) {
      return {
        sessionDuration: 0,
        messageCount: 0,
        topicsDiscussed: [],
        lastActivity: 0
      };
    }

    const duration = Date.now() - this.currentSession.startTime;
    const messageCount = this.currentSession.history.length;
    const topics = this.extractTopicsFromHistory();
    const lastActivity = this.currentSession.lastActivity;

    return {
      sessionDuration: Math.floor(duration / 1000), // in seconds
      messageCount,
      topicsDiscussed: topics,
      lastActivity
    };
  }

  /**
   * Clear current session
   */
  clearSession(): void {
    this.currentSession = null;
    localStorage.removeItem(SessionManager.STORAGE_KEY);
  }

  /**
   * Reset all data
   */
  reset(): void {
    this.clearSession();
    this.metrics = this.getDefaultMetrics();
    this.saveMetrics();
    localStorage.removeItem(SessionManager.USER_CONTEXT_KEY);
  }

  /**
   * Check if session is expired
   */
  isSessionExpired(timeout: number = 30 * 60 * 1000): boolean {
    if (!this.currentSession) {
      return true;
    }

    const timeSinceLastActivity = Date.now() - this.currentSession.lastActivity;
    return timeSinceLastActivity > timeout;
  }

  /**
   * Migrate old session data
   */
  migrateSessionData(): void {
    // Check for old session data format and migrate if needed
    const oldSession = localStorage.getItem('chatbot_session');
    if (oldSession) {
      try {
        const parsed = JSON.parse(oldSession);
        if (parsed && parsed.history) {
          this.currentSession = {
            sessionId: parsed.sessionId || this.generateSessionId(),
            userId: parsed.userId,
            startTime: parsed.startTime || Date.now(),
            lastActivity: parsed.lastActivity || Date.now(),
            history: parsed.history,
            context: parsed.context || this.createUserContext(),
            metadata: {
              userAgent: navigator.userAgent,
              ipAddress: this.getClientIP(),
              deviceType: this.getDeviceType(),
              language: navigator.language
            }
          };
          this.saveSession();
          localStorage.removeItem('chatbot_session');
        }
      } catch (error) {
        console.warn('Failed to migrate old session data:', error);
      }
    }
  }

  // Private methods

  /**
   * Generate unique session ID
   */
  private generateSessionId(): string {
    return 'session_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Create default user context
   */
  private createUserContext(): UserContext {
    return {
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
  }

  /**
   * Get client IP (approximate from WebRTC)
   */
  private getClientIP(): string {
    // This is a simplified implementation
    // In a real application, you might want to use a service to get the actual IP
    return 'unknown';
  }

  /**
   * Get device type
   */
  private getDeviceType(): 'desktop' | 'mobile' | 'tablet' {
    const userAgent = navigator.userAgent.toLowerCase();
    
    if (/mobile|android|iphone|ipod|phone/i.test(userAgent)) {
      return 'mobile';
    } else if (/tablet|ipad|android(?!.*mobile)/i.test(userAgent)) {
      return 'tablet';
    } else {
      return 'desktop';
    }
  }

  /**
   * Extract topics from conversation history
   */
  private extractTopicsFromHistory(): string[] {
    if (!this.currentSession) return [];

    const topics = new Set<string>();
    
    for (const message of this.currentSession.history) {
      if (message.content) {
        const content = message.content.toLowerCase();
        
        // Simple topic extraction based on keywords
        const topicKeywords = [
          'password', 'security', 'phishing', 'malware', 'network',
          'encryption', 'authentication', 'vpn', 'firewall', 'privacy'
        ];
        
        for (const keyword of topicKeywords) {
          if (content.includes(keyword)) {
            topics.add(keyword);
          }
        }
      }
    }
    
    return Array.from(topics);
  }

  /**
   * Get default metrics
   */
  private getDefaultMetrics(): ChatbotMetrics {
    return {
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
    };
  }

  /**
   * Load session from storage
   */
  private loadSession(): void {
    try {
      const stored = localStorage.getItem(SessionManager.STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        this.currentSession = parsed;
      }
    } catch (error) {
      console.warn('Failed to load session:', error);
    }
  }

  /**
   * Save session to storage
   */
  private saveSession(): void {
    if (this.currentSession) {
      try {
        localStorage.setItem(SessionManager.STORAGE_KEY, JSON.stringify(this.currentSession));
      } catch (error) {
        console.warn('Failed to save session:', error);
      }
    }
  }

  /**
   * Load user context from storage
   */
  private loadUserContext(): void {
    try {
      const stored = localStorage.getItem(SessionManager.USER_CONTEXT_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (this.currentSession) {
          this.currentSession.context = { ...this.createUserContext(), ...parsed };
        }
      }
    } catch (error) {
      console.warn('Failed to load user context:', error);
    }
  }

  /**
   * Save user context to storage
   */
  private saveUserContext(): void {
    if (this.currentSession) {
      try {
        localStorage.setItem(SessionManager.USER_CONTEXT_KEY, JSON.stringify(this.currentSession.context));
      } catch (error) {
        console.warn('Failed to save user context:', error);
      }
    }
  }

  /**
   * Load metrics from storage
   */
  private loadMetrics(): ChatbotMetrics {
    try {
      const stored = localStorage.getItem(SessionManager.METRICS_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.warn('Failed to load metrics:', error);
    }
    return this.getDefaultMetrics();
  }

  /**
   * Save metrics to storage
   */
  private saveMetrics(): void {
    try {
      localStorage.setItem(SessionManager.METRICS_KEY, JSON.stringify(this.metrics));
    } catch (error) {
      console.warn('Failed to save metrics:', error);
    }
  }
}

// Export default instance
export const sessionManager = new SessionManager();