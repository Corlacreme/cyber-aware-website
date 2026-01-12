// src/components/chatbot/ChatbotStats.tsx
// Performance monitoring and metrics display component

"use client";

import React from 'react';
import { useChatbot, useChatbotState } from './ChatbotProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  MessageSquare, 
  Timer, 
  Shield, 
  Bot, 
  Activity, 
  TrendingUp,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface ChatbotStatsProps {
  className?: string;
  showDetailedStats?: boolean;
}

export function ChatbotStats({ className = "", showDetailedStats = true }: ChatbotStatsProps) {
  const { getStats } = useChatbot();
  const { metrics, isLoading } = useChatbotState();
  const stats = getStats();

  // Sample data for charts (in a real implementation, this would come from actual metrics)
  const responseTimeData = [
    { time: '12:00', responseTime: 200 },
    { time: '12:15', responseTime: 150 },
    { time: '12:30', responseTime: 300 },
    { time: '12:45', responseTime: 180 },
    { time: '13:00', responseTime: 250 },
  ];

  const mechanismData = [
    { name: 'Cache', value: 45, color: '#10b981' },
    { name: 'Eliza', value: 30, color: '#3b82f6' },
    { name: 'Mock', value: 15, color: '#f59e0b' },
    { name: 'LLM', value: 10, color: '#ef4444' },
  ];

  const topicsData = [
    { name: 'Passwords', value: 25 },
    { name: 'Phishing', value: 20 },
    { name: 'Malware', value: 15 },
    { name: 'Network', value: 12 },
    { name: 'Encryption', value: 10 },
    { name: 'Other', value: 18 },
  ];

  const getResponseTimeColor = (time: number) => {
    if (time < 200) return 'text-green-600';
    if (time < 500) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getCacheHitRateColor = (rate: number) => {
    if (rate > 70) return 'text-green-600';
    if (rate > 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getErrorRateColor = (rate: number) => {
    if (rate < 1) return 'text-green-600';
    if (rate < 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.totalRequests}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Timer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getResponseTimeColor(metrics.averageResponseTime)}`}>
              {metrics.averageResponseTime.toFixed(0)}ms
            </div>
            <p className="text-xs text-muted-foreground">Last request</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cache Hit Rate</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getCacheHitRateColor(metrics.cacheHitRate)}`}>
              {metrics.cacheHitRate.toFixed(1)}%
            </div>
            <Progress value={metrics.cacheHitRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Error Rate</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getErrorRateColor(metrics.errorRate)}`}>
              {metrics.errorRate.toFixed(2)}%
            </div>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </CardContent>
        </Card>
      </div>

      {showDetailedStats && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Response Time Trend */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Response Time Trend</span>
              </CardTitle>
              <CardDescription>Performance over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={responseTimeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="responseTime" stroke="#3b82f6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Response Mechanism Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5" />
                <span>Response Distribution</span>
              </CardTitle>
              <CardDescription>By mechanism type</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={mechanismData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {mechanismData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {mechanismData.map((mechanism, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: mechanism.color }}></div>
                      <span>{mechanism.name}</span>
                    </div>
                    <span className="font-medium">{mechanism.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Topic Distribution */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bot className="h-5 w-5" />
                <span>Topic Distribution</span>
              </CardTitle>
              <CardDescription>Most discussed cybersecurity topics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {topicsData.map((topic, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2 bg-primary/10 rounded-full flex items-center justify-center">
                      <Bot className="h-8 w-8 text-primary" />
                    </div>
                    <div className="font-semibold">{topic.name}</div>
                    <div className="text-sm text-muted-foreground">{topic.value}%</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Health */}
          <Card>
            <CardHeader>
              <CardTitle>System Health</CardTitle>
              <CardDescription>Component status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Chatbot Router</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Healthy
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Cache System</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Healthy
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Knowledgebase</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Healthy
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">LLM Integration</span>
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Rate Limited
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Session Information */}
          <Card>
            <CardHeader>
              <CardTitle>Session Info</CardTitle>
              <CardDescription>Current session details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Session Duration</div>
                  <div className="font-semibold">{Math.floor(stats.sessionStats.sessionDuration / 60)} minutes</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Messages</div>
                  <div className="font-semibold">{stats.sessionStats.messageCount}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Topics</div>
                  <div className="font-semibold">{stats.sessionStats.topicsDiscussed.length}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Last Activity</div>
                  <div className="font-semibold">
                    {new Date(stats.sessionStats.lastActivity).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Status Indicators */}
      <div className="flex flex-wrap gap-2">
        <Badge variant="outline" className={isLoading ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"}>
          {isLoading ? "Processing..." : "Ready"}
        </Badge>
        <Badge variant="outline">
          Cache: {metrics.cacheHitRate.toFixed(1)}%
        </Badge>
        <Badge variant="outline">
          LLM Calls: {metrics.llmUsage.totalCalls}
        </Badge>
        <Badge variant="outline">
          Active Sessions: {metrics.userEngagement.activeSessions}
        </Badge>
      </div>
    </div>
  );
}