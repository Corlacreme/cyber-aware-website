// components/audit/OptimizationPrioritization.tsx
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { 
  Target, 
  TrendingUp, 
  Clock, 
  DollarSign,
  Zap,
  BarChart3
} from 'lucide-react';
import { sampleOptimizationOpportunities, sampleArtifacts } from '@/src/lib/data/audit-data';

interface OptimizationPrioritizationProps {
  artifacts: any[];
}

export function OptimizationPrioritization({ artifacts }: OptimizationPrioritizationProps) {
  // Create optimization analysis data
  const createOptimizationAnalysis = () => {
    const optimizations = sampleOptimizationOpportunities.map(opt => {
      const artifact = artifacts.find(a => a.id === opt.artifactId);
      const priorityScore = calculatePriorityScore(opt);
      
      return {
        ...opt,
        artifactName: artifact?.name || 'Unknown',
        artifactType: artifact?.type || 'unknown',
        priorityScore,
        roi: calculateROI(opt),
        impactDescription: getImpactDescription(opt.potentialImpact)
      };
    });

    // Sort by priority score (highest first)
    optimizations.sort((a, b) => b.priorityScore - a.priorityScore);

    return optimizations;
  };

  const calculatePriorityScore = (opt: any) => {
    const impactWeights = { critical: 10, high: 7, medium: 4, low: 1 };
    const priorityWeights = { critical: 10, high: 7, medium: 4, low: 1 };
    
    const impactScore = impactWeights[opt.potentialImpact] || 1;
    const priorityScore = priorityWeights[opt.priority] || 1;
    const effortPenalty = Math.max(0, 10 - (opt.estimatedEffort / 2));
    
    return impactScore + priorityScore + effortPenalty;
  };

  const calculateROI = (opt: any) => {
    // Simple ROI calculation based on impact and effort
    const impactMultiplier = opt.potentialImpact === 'critical' ? 4 : 
                            opt.potentialImpact === 'high' ? 3 : 
                            opt.potentialImpact === 'medium' ? 2 : 1;
    
    const effortMultiplier = Math.max(0.1, 10 / opt.estimatedEffort);
    
    return impactMultiplier * effortMultiplier;
  };

  const getImpactDescription = (impact: string) => {
    switch (impact) {
      case 'critical': return 'Significant performance or cost improvements';
      case 'high': return 'Notable improvements in user experience or efficiency';
      case 'medium': return 'Moderate improvements with measurable benefits';
      case 'low': return 'Minor improvements with limited impact';
      default: return 'Unknown impact level';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getImplementationStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600';
      case 'in_progress': return 'text-blue-600';
      case 'not_started': return 'text-gray-600';
      case 'blocked': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'performance': return <TrendingUp className="h-4 w-4" />;
      case 'bundle_size': return <BarChart3 className="h-4 w-4" />;
      case 'code_splitting': return <Zap className="h-4 w-4" />;
      case 'caching': return <Clock className="h-4 w-4" />;
      case 'lazy_loading': return <DollarSign className="h-4 w-4" />;
      default: return <Target className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'performance': return 'text-blue-600';
      case 'bundle_size': return 'text-green-600';
      case 'code_splitting': return 'text-purple-600';
      case 'caching': return 'text-orange-600';
      case 'lazy_loading': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const analysis = createOptimizationAnalysis();

  // Calculate summary statistics
  const totalOpportunities = analysis.length;
  const completedCount = analysis.filter(o => o.implementationStatus === 'completed').length;
  const inProgressCount = analysis.filter(o => o.implementationStatus === 'in_progress').length;
  const notStartedCount = analysis.filter(o => o.implementationStatus === 'not_started').length;
  const blockedCount = analysis.filter(o => o.implementationStatus === 'blocked').length;

  const totalEstimatedHours = analysis.reduce((sum, opt) => sum + opt.estimatedEffort, 0);
  const averageROI = analysis.reduce((sum, opt) => sum + opt.roi, 0) / totalOpportunities;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-600" />
              Total Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalOpportunities}</div>
            <div className="text-sm text-muted-foreground">Optimization opportunities identified</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{completedCount}</div>
            <div className="text-sm text-muted-foreground">Successfully implemented</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              In Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{inProgressCount}</div>
            <div className="text-sm text-muted-foreground">Currently being worked on</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-orange-600" />
              Estimated Hours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{totalEstimatedHours}h</div>
            <div className="text-sm text-muted-foreground">Total effort required</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-purple-600" />
              Average ROI
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">{averageROI.toFixed(2)}x</div>
            <div className="text-sm text-muted-foreground">Return on investment</div>
          </CardContent>
        </Card>
      </div>

      {/* Priority Matrix */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Priority Matrix
          </CardTitle>
          <CardDescription>
            Optimization opportunities ranked by priority and impact
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analysis.slice(0, 8).map((opt, index) => (
              <div key={opt.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-medium">{opt.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {opt.artifactName} • {opt.artifactType}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={getImplementationStatusColor(opt.implementationStatus)}>
                      {opt.implementationStatus.replace('_', ' ')}
                    </Badge>
                    <Badge variant="outline">{opt.priority.toUpperCase()}</Badge>
                    <Badge variant="outline">{opt.potentialImpact.toUpperCase()}</Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`text-lg ${getTypeColor(opt.type)}`}>
                      {getTypeIcon(opt.type)}
                    </div>
                    <span className="capitalize">{opt.type.replace('_', ' ')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{opt.estimatedEffort} hours</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span>ROI: {opt.roi.toFixed(2)}x</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-muted-foreground" />
                    <span>Score: {opt.priorityScore.toFixed(1)}</span>
                  </div>
                </div>
                
                <div className="mt-3 text-sm text-muted-foreground">
                  {opt.description}
                </div>
                
                {opt.benefits.length > 0 && (
                  <div className="mt-2">
                    <div className="text-xs font-medium text-muted-foreground mb-1">Benefits:</div>
                    <div className="flex flex-wrap gap-1">
                      {opt.benefits.map((benefit, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Implementation Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Implementation Status
          </CardTitle>
          <CardDescription>
            Progress tracking for optimization opportunities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">{completedCount}</div>
              <div className="text-sm text-muted-foreground">Completed</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: `${(completedCount / totalOpportunities) * 100}%` }}></div>
              </div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{inProgressCount}</div>
              <div className="text-sm text-muted-foreground">In Progress</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(inProgressCount / totalOpportunities) * 100}%` }}></div>
              </div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-gray-600">{notStartedCount}</div>
              <div className="text-sm text-muted-foreground">Not Started</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-gray-600 h-2 rounded-full" style={{ width: `${(notStartedCount / totalOpportunities) * 100}%` }}></div>
              </div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-red-600">{blockedCount}</div>
              <div className="text-sm text-muted-foreground">Blocked</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-red-600 h-2 rounded-full" style={{ width: `${(blockedCount / totalOpportunities) * 100}%` }}></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Type Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Type Distribution
          </CardTitle>
          <CardDescription>
            Breakdown of optimization opportunities by type
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { type: 'performance', label: 'Performance', count: analysis.filter(o => o.type === 'performance').length },
              { type: 'bundle_size', label: 'Bundle Size', count: analysis.filter(o => o.type === 'bundle_size').length },
              { type: 'code_splitting', label: 'Code Splitting', count: analysis.filter(o => o.type === 'code_splitting').length },
              { type: 'caching', label: 'Caching', count: analysis.filter(o => o.type === 'caching').length },
              { type: 'lazy_loading', label: 'Lazy Loading', count: analysis.filter(o => o.type === 'lazy_loading').length }
            ].map((item) => (
              <div key={item.type} className="text-center p-4 border rounded-lg">
                <div className={`text-2xl mb-2 ${getTypeColor(item.type)}`}>
                  {getTypeIcon(item.type)}
                </div>
                <div className="font-bold">{item.count}</div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
