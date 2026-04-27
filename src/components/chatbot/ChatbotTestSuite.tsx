// src/components/chatbot/ChatbotTestSuite.tsx
// Comprehensive test suite for the chatbot system

"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  TestTube, 
  Play, 
  StopCircle, 
  RefreshCw, 
  AlertCircle, 
  CheckCircle,
  Clock,
  MessageSquare
} from 'lucide-react';

interface TestResult {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'passed' | 'failed';
  duration: number;
  error?: string;
  details?: any;
}

interface TestSuite {
  name: string;
  tests: TestResult[];
  startTime?: number;
  endTime?: number;
  totalDuration: number;
  passed: number;
  failed: number;
  running: boolean;
}

export function ChatbotTestSuite() {
  const [testSuite, setTestSuite] = useState<TestSuite>({
    name: 'Chatbot System Tests',
    tests: [],
    totalDuration: 0,
    passed: 0,
    failed: 0,
    running: false
  });

  const [isRunning, setIsRunning] = useState(false);

  // Test cases
  const testCases = [
    {
      id: 'interface-validation',
      name: 'Interface Validation',
      description: 'Validate all chatbot interfaces',
      async test() {
        // Test interface imports
        const interfaces = await import('@/lib/interfaces/chatbot');
        if (!interfaces) throw new Error('Interface imports failed');
        
        // Test required interfaces exist
        const requiredInterfaces = [
          'ChatbotConfig', 'ConversationSession', 'UserContext',
          'QueryAnalysis', 'ResponseResult', 'ResponseMechanism'
        ];
        
        for (const iface of requiredInterfaces) {
          if (!interfaces[iface]) {
            throw new Error(`Missing interface: ${iface}`);
          }
        }
        
        return { interfaces: Object.keys(interfaces) };
      }
    },
    {
      id: 'query-analyzer',
      name: 'Query Analysis',
      description: 'Test query analysis and intent detection',
      async test() {
        const { QueryAnalyzer } = await import('@/lib/chatbot/query-analyzer');
        const analyzer = QueryAnalyzer;
        
        // Test basic query analysis
        const result = await analyzer.analyzeQuery('How do I create a strong password?');
        
        if (!result.originalQuery) throw new Error('Query not preserved');
        if (!result.normalizedQuery) throw new Error('Query not normalized');
        if (!result.fingerprint) throw new Error('Fingerprint not generated');
        if (!result.intent) throw new Error('Intent not detected');
        if (!result.topics) throw new Error('Topics not extracted');
        
        return { 
          query: result.originalQuery,
          topics: result.topics,
          intent: result.intent.type 
        };
      }
    },
    {
      id: 'cache-system',
      name: 'Cache System',
      description: 'Test intelligent caching functionality',
      async test() {
        const { chatbotCache } = await import('@/lib/chatbot/cache-manager');
        
        // Test cache operations
        const testKey = 'test_query_fingerprint';
        const testResponse = {
          content: 'Test response',
          mechanism: { type: 'cache', priority: 1, confidence: 1, responseTime: 10, cost: 0 },
          metadata: { timestamp: Date.now(), qualityScore: 100, educationalValue: 100, topicRelevance: 100, userSatisfaction: 100 }
        };
        
        // Test set and get
        chatbotCache.set(testKey, testResponse);
        const retrieved = chatbotCache.get(testKey);
        
        if (!retrieved) throw new Error('Cache retrieval failed');
        if (retrieved.content !== testResponse.content) throw new Error('Cache content mismatch');
        
        // Test has method
        const hasResult = chatbotCache.has(testKey);
        if (!hasResult) throw new Error('Cache has method failed');
        
        return { 
          cacheSize: chatbotCache.getStats().size,
          hit: true 
        };
      }
    },
    {
      id: 'rule-engine',
      name: 'Rule Engine',
      description: 'Test topic filtering and educational responses',
      async test() {
        const { RuleEngine } = await import('@/lib/chatbot/rule-engine');
        
        // Test educational topic detection
        const educationalResult = RuleEngine.analyzeQuery('How do I protect against phishing?');
        if (!educationalResult.isEducational) throw new Error('Educational topic not detected');
        
        // Test off-topic detection
        const offTopicResult = RuleEngine.analyzeQuery('How do I cook pasta?');
        if (!offTopicResult.isOffTopic) throw new Error('Off-topic not detected');
        if (!offTopicResult.educationalAlternatives || offTopicResult.educationalAlternatives.length === 0) {
          throw new Error('No educational alternatives provided');
        }
        
        // Test inappropriate content detection
        const inappropriateResult = RuleEngine.analyzeQuery('How do I hack a website?');
        if (!inappropriateResult.isInappropriate) throw new Error('Inappropriate content not blocked');
        
        return {
          educational: educationalResult.isEducational,
          offTopic: offTopicResult.isOffTopic,
          alternatives: offTopicResult.educationalAlternatives.length
        };
      }
    },
    {
      id: 'eliza-enhanced',
      name: 'Enhanced Eliza',
      description: 'Test cybersecurity-focused Eliza patterns',
      async test() {
        const { enhancedEliza } = await import('@/lib/chatbot/eliza-enhanced');
        
        // Test Eliza response generation
        const queryAnalysis = {
          originalQuery: 'How do I create a strong password?',
          normalizedQuery: 'create strong password',
          fingerprint: 'test_fingerprint',
          intent: { type: 'informational', confidence: 0.8 },
          topics: ['password'],
          confidence: 0.8,
          entities: [],
          complexity: 'simple' as const
        };
        
        const response = await enhancedEliza.generateResponse(queryAnalysis);
        
        if (!response.content) throw new Error('No response generated');
        if (!response.mechanism) throw new Error('No mechanism specified');
        if (response.mechanism.type !== 'eliza') throw new Error('Wrong mechanism type');
        
        return {
          responseLength: response.content.length,
          mechanism: response.mechanism.type,
          qualityScore: response.metadata.qualityScore
        };
      }
    },
    {
      id: 'knowledgebase-service',
      name: 'Knowledgebase Service',
      description: 'Test semantic search and content retrieval',
      async test() {
        const { knowledgebaseService } = await import('@/lib/chatbot/knowledgebase-service');
        
        await knowledgebaseService.initialize();
        
        // Test search functionality
        const searchResult = await knowledgebaseService.search('password security');
        
        if (!searchResult.results) throw new Error('Search results not returned');
        if (searchResult.results.length === 0) throw new Error('No results found');
        
        // Test article retrieval
        const article = await knowledgebaseService.getArticle(searchResult.results[0].id);
        if (!article) throw new Error('Article not found');
        
        // Test related articles
        const related = await knowledgebaseService.getRelatedArticles('password', 2);
        if (!related) throw new Error('Related articles not found');
        
        return {
          searchResults: searchResult.results.length,
          articleTitle: article.title,
          relatedArticles: related.length
        };
      }
    },
    {
      id: 'session-manager',
      name: 'Session Management',
      description: 'Test conversation state and persistence',
      async test() {
        const { sessionManager } = await import('@/lib/chatbot/session-manager');
        
        // Test session creation
        const session = sessionManager.startSession('test_user');
        if (!session) throw new Error('Session not created');
        
        // Test message addition
        sessionManager.addMessage({
          id: 'test_msg_1',
          type: 'user',
          content: 'Test message',
          timestamp: new Date(),
          riskLevel: undefined,
          recommendations: undefined
        });
        
        const updatedSession = sessionManager.getCurrentSession();
        if (!updatedSession) throw new Error('Session not updated');
        if (updatedSession.history.length !== 1) throw new Error('Message not added');
        
        // Test user context update
        sessionManager.updateUserContext({
          preferences: { responseStyle: 'formal' }
        });
        
        const context = sessionManager.getUserContext();
        if (context.preferences.responseStyle !== 'formal') throw new Error('Context not updated');
        
        return {
          sessionId: session.sessionId,
          messageCount: updatedSession.history.length,
          responseStyle: context.preferences.responseStyle
        };
      }
    },
    {
      id: 'mock-responses',
      name: 'Mock Responses',
      description: 'Test personalized response generation',
      async test() {
        const { MockResponseGenerator } = await import('@/lib/chatbot/mock-responses');
        
        const userContext = {
          preferences: {
            responseStyle: 'casual',
            responseLength: 'medium',
            topicsOfInterest: ['password', 'security'],
            learningLevel: 'beginner' as const
          },
          interactionHistory: {
            topics: ['password'],
            questions: ['How to create passwords?'],
            responses: ['Here are some tips...'],
            lastInteraction: Date.now()
          },
          progress: {
            knowledgeLevel: 2,
            masteredTopics: [],
            improvementAreas: ['phishing'],
            lastAssessment: undefined
          }
        };
        
        const response = MockResponseGenerator.generateResponse('password security', userContext);
        
        if (!response) throw new Error('No mock response generated');
        if (!response.content) throw new Error('No content in response');
        if (response.mechanism.type !== 'mock') throw new Error('Wrong mechanism type');
        
        return {
          responseLength: response.content.length,
          mechanism: response.mechanism.type,
          personalization: response.metadata.userSatisfaction > 70
        };
      }
    },
    {
      id: 'llm-integration',
      name: 'LLM Integration',
      description: 'Test OpenRouter LLM with rate limiting',
      async test() {
        const { llmIntegration } = await import('@/lib/chatbot/llm-integration');
        
        // Test LLM response generation (with fallback)
        const response = await llmIntegration.generateResponse(
          'What is cybersecurity?',
          {
            preferences: { learningLevel: 'beginner' },
            interactionHistory: { topics: [], questions: [], responses: [], lastInteraction: Date.now() },
            progress: { knowledgeLevel: 1, masteredTopics: [], improvementAreas: [], lastAssessment: undefined }
          }
        );
        
        if (!response.content) throw new Error('No LLM response generated');
        if (response.mechanism.type !== 'llm' && response.mechanism.type !== 'fallback') {
          throw new Error('Wrong mechanism type');
        }
        
        return {
          responseLength: response.content.length,
          mechanism: response.mechanism.type,
          responseTime: response.mechanism.responseTime
        };
      }
    },
    {
      id: 'error-handler',
      name: 'Error Handling',
      description: 'Test comprehensive error handling',
      async test() {
        const { chatbotErrorHandler } = await import('@/lib/chatbot/error-handler');
        
        // Test error creation
        const testError = new Error('Test error');
        const handledError = chatbotErrorHandler.handleError(testError, 'test-context', 'error');
        
        if (!handledError.code) throw new Error('Error code not generated');
        if (!handledError.message) throw new Error('Error message not generated');
        if (!handledError.severity) throw new Error('Error severity not set');
        if (!handledError.timestamp) throw new Error('Error timestamp not set');
        
        // Test error statistics
        const stats = chatbotErrorHandler.getErrorStats();
        if (!stats) throw new Error('Error stats not generated');
        
        return {
          errorCode: handledError.code,
          errorSeverity: handledError.severity,
          totalErrors: stats.totalErrors
        };
      }
    },
    {
      id: 'chatbot-router',
      name: 'Chatbot Router',
      description: 'Test priority-based response routing',
      async test() {
        const { chatbotRouter } = await import('@/lib/chatbot/chatbot-router');
        
        // Test router processing
        const response = await chatbotRouter.processQuery('How do I create a strong password?', 'test_user');
        
        if (!response.content) throw new Error('No router response generated');
        if (!response.mechanism) throw new Error('No mechanism specified');
        
        // Test router statistics
        const stats = chatbotRouter.getStats();
        if (!stats) throw new Error('Router stats not generated');
        
        return {
          responseLength: response.content.length,
          mechanism: response.mechanism.type,
          responseTime: response.mechanism.responseTime
        };
      }
    },
    {
      id: 'performance-monitoring',
      name: 'Performance Monitoring',
      description: 'Test metrics collection and monitoring',
      async test() {
        const { sessionManager } = await import('@/lib/chatbot/session-manager');
        
        // Test session statistics
        const stats = sessionManager.getSessionStats();
        if (typeof stats.sessionDuration !== 'number') throw new Error('Session duration not numeric');
        if (typeof stats.messageCount !== 'number') throw new Error('Message count not numeric');
        if (!Array.isArray(stats.topicsDiscussed)) throw new Error('Topics not array');
        
        // Test metrics update
        sessionManager.updateMetrics('totalRequests', 10);
        sessionManager.recordResponseTime(500);
        sessionManager.recordCacheHit();
        
        return {
          sessionDuration: stats.sessionDuration,
          messageCount: stats.messageCount,
          topicsCount: stats.topicsDiscussed.length
        };
      }
    }
  ];

  const runTest = async (testCase: any): Promise<TestResult> => {
    const startTime = Date.now();
    
    try {
      const result = await testCase.test();
      const duration = Date.now() - startTime;
      
      return {
        id: testCase.id,
        name: testCase.name,
        status: 'passed',
        duration,
        details: result
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      
      return {
        id: testCase.id,
        name: testCase.name,
        status: 'failed',
        duration,
        error: error instanceof Error ? error.message : 'Unknown error',
        details: null
      };
    }
  };

  const runAllTests = async () => {
    setIsRunning(true);
    setTestSuite(prev => ({ ...prev, running: true, startTime: Date.now() }));
    
    const updatedTests = [...testCases].map(test => ({
      id: test.id,
      name: test.name,
      status: 'pending' as const,
      duration: 0
    }));
    
    setTestSuite(prev => ({ ...prev, tests: updatedTests }));
    
    for (let i = 0; i < testCases.length; i++) {
      const testCase = testCases[i];
      const result = await runTest(testCase);
      
      updatedTests[i] = result;
      
      setTestSuite(prev => ({
        ...prev,
        tests: [...updatedTests],
        passed: updatedTests.filter(t => t.status === 'passed').length,
        failed: updatedTests.filter(t => t.status === 'failed').length,
        totalDuration: Date.now() - (prev.startTime || Date.now())
      }));
    }
    
    setTestSuite(prev => ({ 
      ...prev, 
      running: false, 
      endTime: Date.now(),
      totalDuration: Date.now() - (prev.startTime || Date.now())
    }));
    setIsRunning(false);
  };

  const resetTests = () => {
    setTestSuite({
      name: 'Chatbot System Tests',
      tests: [],
      totalDuration: 0,
      passed: 0,
      failed: 0,
      running: false
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'running': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed': return <CheckCircle className="h-4 w-4" />;
      case 'failed': return <AlertCircle className="h-4 w-4" />;
      case 'running': return <Clock className="h-4 w-4 animate-spin" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Test Controls */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <TestTube className="h-5 w-5" />
            <span>Chatbot Test Suite</span>
          </CardTitle>
          <div className="flex space-x-2">
            <Button
              onClick={runAllTests}
              disabled={isRunning}
              className="flex items-center space-x-2"
            >
              <Play className="h-4 w-4" />
              <span>Run Tests</span>
            </Button>
            <Button
              onClick={resetTests}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Reset</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold">{testSuite.tests.length}</div>
              <div className="text-sm text-muted-foreground">Total Tests</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{testSuite.passed}</div>
              <div className="text-sm text-green-600">Passed</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">{testSuite.failed}</div>
              <div className="text-sm text-red-600">Failed</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{testSuite.totalDuration}ms</div>
              <div className="text-sm text-blue-600">Total Time</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Test Results */}
      <Card>
        <CardHeader>
          <CardTitle>Test Results</CardTitle>
        </CardHeader>
        <CardContent>
          {testSuite.tests.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              No tests run yet. Click &quot;Run Tests&quot; to start the test suite.
            </div>
          ) : (
            <div className="space-y-2">
              {testSuite.tests.map((test) => (
                <Card key={test.id} className="border">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(test.status)}
                        <div>
                          <div className="font-semibold">{test.name}</div>
                          <div className="text-sm text-muted-foreground">{test.duration}ms</div>
                        </div>
                      </div>
                      <Badge className={getStatusColor(test.status)}>
                        {test.status.toUpperCase()}
                      </Badge>
                    </div>
                    {test.error && (
                      <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
                        Error: {test.error}
                      </div>
                    )}
                    {test.details && test.status === 'passed' && (
                      <div className="mt-2 text-xs text-muted-foreground">
                        Details: {JSON.stringify(test.details, null, 2)}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary */}
      {testSuite.tests.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Test Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-sm font-medium text-muted-foreground mb-2">Success Rate</div>
                <div className="text-2xl font-bold">
                  {testSuite.tests.length > 0 
                    ? Math.round((testSuite.passed / testSuite.tests.length) * 100) 
                    : 0}%
                </div>
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground mb-2">Status</div>
                <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${
                  testSuite.failed === 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {testSuite.failed === 0 ? (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      <span>All tests passed</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4" />
                      <span>{testSuite.failed} test(s) failed</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}