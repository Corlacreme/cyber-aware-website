// components/audit/OverviewMetrics.tsx
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Database, 
  AlertTriangle, 
  Target, 
  TrendingUp, 
  Clock, 
  Users,
  FileText
} from 'lucide-react';

interface OverviewMetricsProps {
  metrics: {
    totalArtifacts: number;
    totalDependencies: number;
    technicalDebtCount: number;
    optimizationOpportunities: number;
    averageComplexity: number;
    averageMaintainability: number;
    averageTestCoverage: number;
    bundleSize: number;
    performanceScore: number;
  };
  artifactMetrics: {
    total: number;
    active: number;
    deprecated: number;
    experimental: number;
    legacy: number;
    components: number;
    services: number;
    utilities: number;
    hooks: number;
    avgComplexity: number;
    avgMaintainability: number;
    avgTestCoverage: number;
  };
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

export function OverviewMetrics({ metrics, artifactMetrics, debtMetrics, optimizationMetrics }: OverviewMetricsProps) {
  const getDebtSeverityColor = (severity: number) => {
    if (severity >= 5) return 'bg-red-500';
    if (severity >= 3) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getMaintainabilityColor = (score: number) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 6) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Artifact Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Artifacts</CardTitle>
          <Database className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{metrics.totalArtifacts}</div>
          <p className="text-xs text-muted-foreground">
            {artifactMetrics.components} components, {artifactMetrics.services} services
          </p>
          <div className="mt-2 space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Active:</span>
              <span className="font-medium">{artifactMetrics.active}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Deprecated:</span>
              <span className="font-medium">{artifactMetrics.deprecated}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Legacy:</span>
              <span className="font-medium">{artifactMetrics.legacy}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Technical Debt */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Technical Debt</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{debtMetrics.total}</div>
          <p className="text-xs text-muted-foreground">
            {debtMetrics.open} open, {debtMetrics.inProgress} in progress
          </p>
          <div className="mt-2 space-y-1">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Critical:</span>
              <Badge variant="destructive" className="text-xs">{debtMetrics.critical}</Badge>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">High:</span>
              <Badge variant="destructive" className="text-xs">{debtMetrics.high}</Badge>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Medium:</span>
              <Badge variant="secondary" className="text-xs">{debtMetrics.medium}</Badge>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Low:</span>
              <Badge variant="outline" className="text-xs">{debtMetrics.low}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Optimization Opportunities */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Optimization Opportunities</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{optimizationMetrics.total}</div>
          <p className="text-xs text-muted-foreground">
            {optimizationMetrics.completed} completed, {optimizationMetrics.inProgress} in progress
          </p>
          <div className="mt-2 space-y-1">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">High Priority:</span>
              <Badge variant="destructive" className="text-xs">{optimizationMetrics.highPriority}</Badge>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Medium Priority:</span>
              <Badge variant="secondary" className="text-xs">{optimizationMetrics.mediumPriority}</Badge>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Low Priority:</span>
              <Badge variant="outline" className="text-xs">{optimizationMetrics.lowPriority}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quality Metrics */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Quality Metrics</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm font-medium text-muted-foreground">Maintainability</div>
              <div className={`text-lg font-bold ${getMaintainabilityColor(artifactMetrics.avgMaintainability)}`}>
                {artifactMetrics.avgMaintainability}/10
              </div>
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground">Test Coverage</div>
              <div className="text-lg font-bold text-blue-600">
                {artifactMetrics.avgTestCoverage}%
              </div>
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground">Complexity</div>
              <div className="text-lg font-bold text-orange-600">
                {artifactMetrics.avgComplexity}
              </div>
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground">Performance</div>
              <div className="text-lg font-bold text-green-600">
                {metrics.performanceScore}/100
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dependencies */}
      <Card className="md:col-span-2 lg:col-span-1">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Dependencies</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{metrics.totalDependencies}</div>
          <p className="text-xs text-muted-foreground">
            Bundle size: {metrics.bundleSize} MB
          </p>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Direct Dependencies</span>
              <span className="font-medium">85</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Dev Dependencies</span>
              <span className="font-medium">35</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Peer Dependencies</span>
              <span className="font-medium">0</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Team Status */}
      <Card className="md:col-span-2 lg:col-span-1">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Team Status</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Frontend Team</span>
                <Badge variant="outline">12 items</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Backend Team</span>
                <Badge variant="outline">8 items</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Security Team</span>
                <Badge variant="outline">5 items</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Effort</span>
                <span className="font-medium">120h</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Avg per Team</span>
                <span className="font-medium">40h</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Completion</span>
                <span className="font-medium text-green-600">25%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reports */}
      <Card className="md:col-span-2 lg:col-span-1">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Reports</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <div>
                <div className="font-medium">Technical Debt Report</div>
                <div className="text-xs text-muted-foreground">Last updated: Dec 20, 2025</div>
              </div>
              <Badge variant="secondary">Download</Badge>
            </div>
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <div>
                <div className="font-medium">Dependency Analysis</div>
                <div className="text-xs text-muted-foreground">Last updated: Dec 18, 2025</div>
              </div>
              <Badge variant="secondary">Download</Badge>
            </div>
            <div className="flex justify-between items-center p-3 border rounded-lg">
              <div>
                <div className="font-medium">Performance Audit</div>
                <div className="text-xs text-muted-foreground">Last updated: Dec 15, 2025</div>
              </div>
              <Badge variant="secondary">Download</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}