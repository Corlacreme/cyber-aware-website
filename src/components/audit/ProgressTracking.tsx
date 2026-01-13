// components/audit/ProgressTracking.tsx
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  TrendingUp,
  Users,
  FileText
} from 'lucide-react';

interface ProgressTrackingProps {
  debtMetrics: {
    total: number;
    open: number;
    inProgress: number;
    resolved: number;
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  optimizationMetrics: {
    total: number;
    notStarted: number;
    inProgress: number;
    completed: number;
    blocked: number;
    highPriority: number;
    mediumPriority: number;
    lowPriority: number;
  };
}

export function ProgressTracking({ debtMetrics, optimizationMetrics }: ProgressTrackingProps) {
  // Calculate progress percentages
  const debtResolutionRate = debtMetrics.total > 0 
    ? Math.round((debtMetrics.resolved / debtMetrics.total) * 100) 
    : 0;
  
  const debtInProgressRate = debtMetrics.total > 0 
    ? Math.round((debtMetrics.inProgress / debtMetrics.total) * 100) 
    : 0;

  const optimizationCompletionRate = optimizationMetrics.total > 0 
    ? Math.round((optimizationMetrics.completed / optimizationMetrics.total) * 100) 
    : 0;
  
  const optimizationInProgressRate = optimizationMetrics.total > 0 
    ? Math.round((optimizationMetrics.inProgress / optimizationMetrics.total) * 100) 
    : 0;

  // Calculate effort distribution
  const totalDebtEffort = debtMetrics.critical * 8 + debtMetrics.high * 4 + debtMetrics.medium * 2 + debtMetrics.low * 1;
  const resolvedDebtEffort = Math.round(totalDebtEffort * (debtMetrics.resolved / debtMetrics.total));
  const inProgressDebtEffort = Math.round(totalDebtEffort * (debtMetrics.inProgress / debtMetrics.total));

  const totalOptimizationEffort = optimizationMetrics.highPriority * 6 + optimizationMetrics.mediumPriority * 3 + optimizationMetrics.lowPriority * 1;
  const completedOptimizationEffort = Math.round(totalOptimizationEffort * (optimizationMetrics.completed / optimizationMetrics.total));
  const inProgressOptimizationEffort = Math.round(totalOptimizationEffort * (optimizationMetrics.inProgress / optimizationMetrics.total));

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 50) return 'bg-yellow-500';
    if (percentage >= 20) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getProgressText = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 50) return 'text-yellow-600';
    if (percentage >= 20) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Overall Progress Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              Technical Debt Resolution
            </CardTitle>
            <CardDescription>
              Progress in addressing technical debt items
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Resolution Rate</span>
                <span className={`text-lg font-bold ${getProgressText(debtResolutionRate)}`}>
                  {debtResolutionRate}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full ${getProgressColor(debtResolutionRate)}`} 
                  style={{ width: `${debtResolutionRate}%` }}
                ></div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="text-center">
                  <div className="font-bold text-green-600">{debtMetrics.resolved}</div>
                  <div className="text-muted-foreground">Resolved</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-blue-600">{debtMetrics.inProgress}</div>
                  <div className="text-muted-foreground">In Progress</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-red-600">{debtMetrics.open}</div>
                  <div className="text-muted-foreground">Open</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Optimization Completion
            </CardTitle>
            <CardDescription>
              Progress in implementing optimization opportunities
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Completion Rate</span>
                <span className={`text-lg font-bold ${getProgressText(optimizationCompletionRate)}`}>
                  {optimizationCompletionRate}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full ${getProgressColor(optimizationCompletionRate)}`} 
                  style={{ width: `${optimizationCompletionRate}%` }}
                ></div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="text-center">
                  <div className="font-bold text-green-600">{optimizationMetrics.completed}</div>
                  <div className="text-muted-foreground">Completed</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-blue-600">{optimizationMetrics.inProgress}</div>
                  <div className="text-muted-foreground">In Progress</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-red-600">{optimizationMetrics.notStarted}</div>
                  <div className="text-muted-foreground">Not Started</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Progress Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Debt Progress by Severity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Debt Resolution by Severity
            </CardTitle>
            <CardDescription>
              Progress broken down by debt severity levels
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { severity: 'Critical', count: debtMetrics.critical, color: 'bg-red-500', icon: <AlertTriangle className="h-4 w-4" /> },
                { severity: 'High', count: debtMetrics.high, color: 'bg-orange-500', icon: <AlertTriangle className="h-4 w-4" /> },
                { severity: 'Medium', count: debtMetrics.medium, color: 'bg-yellow-500', icon: <AlertTriangle className="h-4 w-4" /> },
                { severity: 'Low', count: debtMetrics.low, color: 'bg-green-500', icon: <AlertTriangle className="h-4 w-4" /> }
              ].map((item) => (
                <div key={item.severity} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <div>
                      <div className="font-medium">{item.severity}</div>
                      <div className="text-sm text-muted-foreground">{item.count} items</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{Math.round((item.count / debtMetrics.total) * 100)}%</Badge>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className={`h-2 rounded-full ${item.color}`} style={{ width: '60%' }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Optimization Progress by Priority */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Optimization by Priority
            </CardTitle>
            <CardDescription>
              Progress broken down by optimization priority levels
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { priority: 'High', count: optimizationMetrics.highPriority, color: 'bg-red-500', icon: <TrendingUp className="h-4 w-4" /> },
                { priority: 'Medium', count: optimizationMetrics.mediumPriority, color: 'bg-yellow-500', icon: <TrendingUp className="h-4 w-4" /> },
                { priority: 'Low', count: optimizationMetrics.lowPriority, color: 'bg-green-500', icon: <TrendingUp className="h-4 w-4" /> }
              ].map((item) => (
                <div key={item.priority} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <div>
                      <div className="font-medium">{item.priority} Priority</div>
                      <div className="text-sm text-muted-foreground">{item.count} opportunities</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{Math.round((item.count / optimizationMetrics.total) * 100)}%</Badge>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className={`h-2 rounded-full ${item.color}`} style={{ width: '40%' }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Effort Tracking */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Effort Tracking
          </CardTitle>
          <CardDescription>
            Estimated effort distribution and completion
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold">Technical Debt Effort</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Total Estimated Effort</div>
                    <div className="text-sm text-muted-foreground">Based on severity weighting</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold">{totalDebtEffort} hours</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium text-green-600">Resolved Effort</div>
                    <div className="text-sm text-muted-foreground">Completed work</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">{resolvedDebtEffort} hours</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium text-blue-600">In Progress Effort</div>
                    <div className="text-sm text-muted-foreground">Currently being worked on</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-blue-600">{inProgressDebtEffort} hours</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Optimization Effort</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Total Estimated Effort</div>
                    <div className="text-sm text-muted-foreground">Based on priority weighting</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold">{totalOptimizationEffort} hours</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium text-green-600">Completed Effort</div>
                    <div className="text-sm text-muted-foreground">Implemented optimizations</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">{completedOptimizationEffort} hours</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium text-blue-600">In Progress Effort</div>
                    <div className="text-sm text-muted-foreground">Currently being implemented</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-blue-600">{inProgressOptimizationEffort} hours</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Status Summary
          </CardTitle>
          <CardDescription>
            Key metrics and recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="font-bold text-green-600">{debtResolutionRate}%</div>
              <div className="text-sm text-muted-foreground">Debt Resolution</div>
              <div className="text-xs text-muted-foreground mt-1">Target: 80%</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="font-bold text-blue-600">{optimizationCompletionRate}%</div>
              <div className="text-sm text-muted-foreground">Optimization Complete</div>
              <div className="text-xs text-muted-foreground mt-1">Target: 70%</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <AlertTriangle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="font-bold text-orange-600">{debtMetrics.open}</div>
              <div className="text-sm text-muted-foreground">Blocked Items</div>
              <div className="text-xs text-muted-foreground mt-1">Need attention</div>
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">Recommendations</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Focus on critical debt items first</li>
                <li>• Allocate resources to high-priority optimizations</li>
                <li>• Review and unblock blocked items</li>
                <li>• Maintain momentum on current progress</li>
              </ul>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">Next Milestones</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Reach 80% debt resolution</li>
                <li>• Complete 70% of optimizations</li>
                <li>• Reduce blocked items to zero</li>
                <li>• Maintain consistent progress rate</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
