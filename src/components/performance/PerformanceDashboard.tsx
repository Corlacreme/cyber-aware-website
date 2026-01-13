/**
 * Performance Dashboard Component
 * 
 * Real-time performance monitoring dashboard for the CyberAware application.
 * Displays key metrics, alerts, and performance trends.
 */

'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Progress } from '@/src/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/src/components/ui/alert';
import { ScrollArea } from '@/src/components/ui/scroll-area';
import { Separator } from '@/src/components/ui/separator';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  MemoryStick,
  Globe,
  Database
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { performanceMonitor, PERFORMANCE_BUDGETS } from '@/src/lib/performance-monitor';
import { BenchmarkResult, PerformanceAlert, PerformanceMetrics } from '@/src/lib/interfaces/performance';

interface PerformanceDashboardProps {
  className?: string;
}

const PerformanceDashboard: React.FC<PerformanceDashboardProps> = ({ className }) => {
  const [metrics, setMetrics] = useState<PerformanceMetrics[]>([]);
  const [alerts, setAlerts] = useState<PerformanceAlert[]>([]);
  const [benchmarkResults, setBenchmarkResults] = useState<BenchmarkResult[]>([]);
  const [timeRange, setTimeRange] = useState<number>(300000); // 5 minutes
  const [isMonitoring, setIsMonitoring] = useState(false);

  // Update metrics and alerts from performance monitor
  useEffect(() => {
    const updateData = () => {
      const currentMetrics = performanceMonitor.getMetrics();
      const recentMetrics = currentMetrics.filter(m => Date.now() - m.timestamp < timeRange);
      setMetrics(recentMetrics);
      
      // Get benchmark results from localStorage or state management
      const storedResults = localStorage.getItem('benchmarkResults');
      if (storedResults) {
        setBenchmarkResults(JSON.parse(storedResults));
      }
    };

    updateData();
    const interval = setInterval(updateData, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [timeRange]);

  // Setup alert listener
  useEffect(() => {
    const handleAlert = (alert: PerformanceAlert) => {
      setAlerts(prev => [alert, ...prev.slice(0, 9)]); // Keep last 10 alerts
    };

    performanceMonitor.onAlert(handleAlert);

    return () => {
      performanceMonitor.offAlert(handleAlert);
    };
  }, []);

  // Calculate performance summary
  const performanceSummary = useMemo(() => {
    const lcpMetrics = metrics.filter(m => m.name === 'LCP');
    const fidMetrics = metrics.filter(m => m.name === 'FID');
    const clsMetrics = metrics.filter(m => m.name === 'CLS');
    const memoryMetrics = metrics.filter(m => m.name === 'Memory_Used');

    return {
      averageLCP: lcpMetrics.length > 0 ? lcpMetrics.reduce((sum, m) => sum + m.value, 0) / lcpMetrics.length : 0,
      averageFID: fidMetrics.length > 0 ? fidMetrics.reduce((sum, m) => sum + m.value, 0) / fidMetrics.length : 0,
      averageCLS: clsMetrics.length > 0 ? clsMetrics.reduce((sum, m) => sum + m.value, 0) / clsMetrics.length : 0,
      currentMemory: memoryMetrics.length > 0 ? memoryMetrics[memoryMetrics.length - 1].value : 0,
      alertCount: alerts.length,
      passedBenchmarks: benchmarkResults.filter(r => r.passed).length,
      failedBenchmarks: benchmarkResults.filter(r => !r.passed).length
    };
  }, [metrics, alerts, benchmarkResults]);

  // Format bytes to human readable
  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Get status color for metrics
  const getMetricStatus = (metric: string, value: number): string => {
    const threshold = (PERFORMANCE_BUDGETS as any)[metric];
    if (!threshold) return 'text-gray-600';
    
    if (value <= threshold) return 'text-green-600';
    if (value <= threshold * 1.5) return 'text-yellow-600';
    return 'text-red-600';
  };

  // Get status icon for metrics
  const getMetricIcon = (metric: string, value: number) => {
    const threshold = (PERFORMANCE_BUDGETS as any)[metric];
    if (!threshold) return <TrendingUp className="h-4 w-4" />;
    
    return value <= threshold ? 
      <CheckCircle className="h-4 w-4 text-green-600" /> : 
      <AlertTriangle className="h-4 w-4 text-red-600" />;
  };

  // Prepare chart data
  const chartData = useMemo(() => {
    const lcpData = metrics
      .filter(m => m.name === 'LCP')
      .map(m => ({
        time: new Date(m.timestamp).toLocaleTimeString(),
        value: m.value
      }))
      .slice(-20); // Last 20 data points

    return lcpData;
  }, [metrics]);

  // Prepare alert data for pie chart
  const alertData = useMemo(() => {
    const alertCounts = alerts.reduce((acc, alert) => {
      acc[alert.severity] = (acc[alert.severity] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(alertCounts).map(([severity, count]) => ({
      name: severity.toUpperCase(),
      value: count,
      color: severity === 'critical' ? '#ef4444' : severity === 'warning' ? '#f59e0b' : '#3b82f6'
    }));
  }, [alerts]);

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Performance Dashboard</h1>
          <p className="text-muted-foreground">
            Real-time monitoring and performance validation for CyberAware
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant={isMonitoring ? "default" : "secondary"}>
            {isMonitoring ? "Monitoring Active" : "Monitoring Paused"}
          </Badge>
          <div className="text-sm text-muted-foreground">
            Last update: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Critical Alerts */}
      {alerts.length > 0 && (
        <Alert variant={alerts.some(a => a.severity === 'critical') ? "destructive" : "default"}>
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Performance Alerts</AlertTitle>
          <AlertDescription>
            <ScrollArea className="h-24">
              {alerts.slice(0, 5).map((alert, index) => (
                <div key={alert.id} className="flex items-center justify-between py-1">
                  <span className={`text-sm ${alert.severity === 'critical' ? 'text-red-600' : alert.severity === 'warning' ? 'text-yellow-600' : 'text-blue-600'}`}>
                    {alert.message}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </ScrollArea>
          </AlertDescription>
        </Alert>
      )}

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* LCP Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Largest Contentful Paint</CardTitle>
            {getMetricIcon('LCP', performanceSummary.averageLCP)}
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getMetricStatus('LCP', performanceSummary.averageLCP)}`}>
              {performanceSummary.averageLCP.toFixed(0)}ms
            </div>
            <p className="text-xs text-muted-foreground">
              Target: ≤ {PERFORMANCE_BUDGETS.LCP}ms
            </p>
            <Progress 
              value={(performanceSummary.averageLCP / PERFORMANCE_BUDGETS.LCP) * 100} 
              className="mt-2" 
              variant={performanceSummary.averageLCP > PERFORMANCE_BUDGETS.LCP ? "destructive" : "default"}
            />
          </CardContent>
        </Card>

        {/* FID Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">First Input Delay</CardTitle>
            {getMetricIcon('FID', performanceSummary.averageFID)}
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getMetricStatus('FID', performanceSummary.averageFID)}`}>
              {performanceSummary.averageFID.toFixed(0)}ms
            </div>
            <p className="text-xs text-muted-foreground">
              Target: ≤ {PERFORMANCE_BUDGETS.FID}ms
            </p>
            <Progress 
              value={(performanceSummary.averageFID / PERFORMANCE_BUDGETS.FID) * 100} 
              className="mt-2" 
              variant={performanceSummary.averageFID > PERFORMANCE_BUDGETS.FID ? "destructive" : "default"}
            />
          </CardContent>
        </Card>

        {/* CLS Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cumulative Layout Shift</CardTitle>
            {getMetricIcon('CLS', performanceSummary.averageCLS)}
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getMetricStatus('CLS', performanceSummary.averageCLS)}`}>
              {performanceSummary.averageCLS.toFixed(3)}
            </div>
            <p className="text-xs text-muted-foreground">
              Target: ≤ {PERFORMANCE_BUDGETS.CLS}
            </p>
            <Progress 
              value={(performanceSummary.averageCLS / PERFORMANCE_BUDGETS.CLS) * 100} 
              className="mt-2" 
              variant={performanceSummary.averageCLS > PERFORMANCE_BUDGETS.CLS ? "destructive" : "default"}
            />
          </CardContent>
        </Card>

        {/* Memory Usage Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Memory Usage</CardTitle>
            <MemoryStick className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatBytes(performanceSummary.currentMemory)}
            </div>
            <p className="text-xs text-muted-foreground">
              Target: ≤ {formatBytes(PERFORMANCE_BUDGETS.MEMORY_USAGE)}
            </p>
            <Progress 
              value={(performanceSummary.currentMemory / PERFORMANCE_BUDGETS.MEMORY_USAGE) * 100} 
              className="mt-2" 
              variant={performanceSummary.currentMemory > PERFORMANCE_BUDGETS.MEMORY_USAGE ? "destructive" : "default"}
            />
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LCP Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle>LCP Trend (Last 20 Measurements)</CardTitle>
            <CardDescription>Performance over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Alerts Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Alert Distribution</CardTitle>
            <CardDescription>Performance alert severity breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={alertData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {alertData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Benchmark Results */}
      <Card>
        <CardHeader>
          <CardTitle>Benchmark Results</CardTitle>
          <CardDescription>Recent performance test results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Total Benchmarks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{benchmarkResults.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-green-600">Passed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">{performanceSummary.passedBenchmarks}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-red-600">Failed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600">{performanceSummary.failedBenchmarks}</div>
              </CardContent>
            </Card>
          </div>
          
          {benchmarkResults.length > 0 && (
            <div className="mt-6">
              <h4 className="text-sm font-medium mb-2">Recent Results</h4>
              <ScrollArea className="h-40">
                {benchmarkResults.slice(0, 5).map((result) => (
                  <div key={result.id} className="flex items-center justify-between py-2 border-b">
                    <div>
                      <div className="font-medium">{result.name}</div>
                      <div className="text-sm text-muted-foreground">{result.description}</div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge variant={result.passed ? "default" : "destructive"}>
                        {result.passed ? "PASSED" : "FAILED"}
                      </Badge>
                      <div className="text-sm text-muted-foreground">
                        {new Date(result.startTime).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </ScrollArea>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Performance Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Recommendations</CardTitle>
          <CardDescription>Based on current metrics and trends</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {performanceSummary.averageLCP > PERFORMANCE_BUDGETS.LCP && (
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-red-600">LCP Optimization Needed</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Consider optimizing images, reducing server response times, and minimizing render-blocking resources.
                </p>
              </div>
            )}
            {performanceSummary.averageFID > PERFORMANCE_BUDGETS.FID && (
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-red-600">FID Optimization Needed</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Reduce JavaScript execution time and break up long tasks to improve responsiveness.
                </p>
              </div>
            )}
            {performanceSummary.averageCLS > PERFORMANCE_BUDGETS.CLS && (
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-red-600">CLS Optimization Needed</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Specify dimensions for images and ads to prevent layout shifts.
                </p>
              </div>
            )}
            {performanceSummary.currentMemory > PERFORMANCE_BUDGETS.MEMORY_USAGE && (
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-red-600">Memory Usage High</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Check for memory leaks and optimize data structures to reduce memory consumption.
                </p>
              </div>
            )}
            {alerts.length === 0 && (
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-green-600">Great Performance!</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  All metrics are within acceptable ranges. Continue monitoring for any changes.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PerformanceDashboard;
