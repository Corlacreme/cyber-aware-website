// components/audit/ArtifactUsageAnalysis.tsx
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  Users,
  Clock,
  Activity
} from 'lucide-react';
import { sampleArtifacts } from '@/src/lib/data/audit-data';

interface ArtifactUsageAnalysisProps {
  artifacts: any[];
}

export function ArtifactUsageAnalysis({ artifacts }: ArtifactUsageAnalysisProps) {
  // Create usage analysis data
  const createUsageAnalysis = () => {
    // Sort artifacts by usage frequency
    const sortedArtifacts = [...artifacts].sort((a, b) => b.usageFrequency - a.usageFrequency);
    
    // Group by type
    const byType = artifacts.reduce((acc, artifact) => {
      if (!acc[artifact.type]) acc[artifact.type] = [];
      acc[artifact.type].push(artifact);
      return acc;
    }, {} as Record<string, any[]>);

    // Group by status
    const byStatus = artifacts.reduce((acc, artifact) => {
      if (!acc[artifact.status]) acc[artifact.status] = [];
      acc[artifact.status].push(artifact);
      return acc;
    }, {} as Record<string, any[]>);

    // Calculate statistics
    const stats = {
      total: artifacts.length,
      averageUsage: artifacts.reduce((sum, a) => sum + a.usageFrequency, 0) / artifacts.length,
      highUsage: artifacts.filter(a => a.usageFrequency >= 80).length,
      mediumUsage: artifacts.filter(a => a.usageFrequency >= 40 && a.usageFrequency < 80).length,
      lowUsage: artifacts.filter(a => a.usageFrequency < 40).length,
      active: artifacts.filter(a => a.status === 'active').length,
      deprecated: artifacts.filter(a => a.status === 'deprecated').length,
      experimental: artifacts.filter(a => a.status === 'experimental').length,
      legacy: artifacts.filter(a => a.status === 'legacy').length
    };

    return { sortedArtifacts, byType, byStatus, stats };
  };

  const { sortedArtifacts, byType, byStatus, stats } = createUsageAnalysis();

  const getUsageColor = (frequency: number) => {
    if (frequency >= 80) return 'bg-green-500';
    if (frequency >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getUsageText = (frequency: number) => {
    if (frequency >= 80) return 'text-green-600';
    if (frequency >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'component': return 'bg-blue-500';
      case 'service': return 'bg-purple-500';
      case 'hook': return 'bg-green-500';
      case 'utility': return 'bg-orange-500';
      case 'type': return 'bg-red-500';
      case 'style': return 'bg-pink-500';
      case 'test': return 'bg-gray-500';
      case 'config': return 'bg-indigo-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'deprecated': return 'bg-red-500';
      case 'experimental': return 'bg-yellow-500';
      case 'legacy': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Usage Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              High Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats.highUsage}</div>
            <div className="text-sm text-muted-foreground">
              {Math.round((stats.highUsage / stats.total) * 100)}% of artifacts
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-yellow-600" />
              Medium Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{stats.mediumUsage}</div>
            <div className="text-sm text-muted-foreground">
              {Math.round((stats.mediumUsage / stats.total) * 100)}% of artifacts
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-red-600" />
              Low Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{stats.lowUsage}</div>
            <div className="text-sm text-muted-foreground">
              {Math.round((stats.lowUsage / stats.total) * 100)}% of artifacts
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-600" />
              Average Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{Math.round(stats.averageUsage)}%</div>
            <div className="text-sm text-muted-foreground">
              Average frequency across all artifacts
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Most Used Artifacts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Most Used Artifacts
          </CardTitle>
          <CardDescription>
            Top 10 artifacts by usage frequency
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sortedArtifacts.slice(0, 10).map((artifact, index) => (
              <div key={artifact.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{artifact.name}</div>
                    <div className="text-sm text-muted-foreground capitalize">
                      {artifact.type} • {artifact.status}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className={`text-lg font-bold ${getUsageText(artifact.usageFrequency)}`}>
                      {artifact.usageFrequency}%
                    </div>
                    <div className="text-xs text-muted-foreground">frequency</div>
                  </div>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${getUsageColor(artifact.usageFrequency)}`} 
                      style={{ width: `${artifact.usageFrequency}%` }}
                    ></div>
                  </div>
                  <Badge variant="outline" className={getUsageText(artifact.usageFrequency)}>
                    {artifact.usageFrequency >= 80 ? 'High' : artifact.usageFrequency >= 40 ? 'Medium' : 'Low'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Usage by Type */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PieChart className="h-5 w-5" />
            Usage by Type
          </CardTitle>
          <CardDescription>
            Distribution of artifacts across different types
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Object.entries(byType).map(([type, artifactsOfType]) => {
              const percentage = (artifactsOfType.length / stats.total) * 100;
              const avgUsage = artifactsOfType.reduce((sum, a) => sum + a.usageFrequency, 0) / artifactsOfType.length;
              
              return (
                <div key={type} className="text-center p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className={`w-8 h-8 mx-auto rounded-full ${getTypeColor(type)} mb-2`}></div>
                  <div className="font-bold capitalize">{type}</div>
                  <div className="text-2xl font-bold">{artifactsOfType.length}</div>
                  <div className="text-sm text-muted-foreground">{percentage.toFixed(1)}%</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Avg: {Math.round(avgUsage)}% usage
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Usage by Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Usage by Status
          </CardTitle>
          <CardDescription>
            Artifact distribution and usage patterns by status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Object.entries(byStatus).map(([status, artifactsOfStatus]) => {
              const percentage = (artifactsOfStatus.length / stats.total) * 100;
              const avgUsage = artifactsOfStatus.reduce((sum, a) => sum + a.usageFrequency, 0) / artifactsOfStatus.length;
              
              return (
                <div key={status} className="text-center p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className={`w-8 h-8 mx-auto rounded-full ${getStatusColor(status)} mb-2`}></div>
                  <div className="font-bold capitalize">{status}</div>
                  <div className="text-2xl font-bold">{artifactsOfStatus.length}</div>
                  <div className="text-sm text-muted-foreground">{percentage.toFixed(1)}%</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Avg: {Math.round(avgUsage)}% usage
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Usage Patterns */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Usage Patterns
          </CardTitle>
          <CardDescription>
            Analysis of how artifacts are used across the codebase
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold">High Usage Patterns</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Components</div>
                    <div className="text-sm text-muted-foreground">Frequently used UI elements</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">75%</div>
                    <div className="text-xs text-muted-foreground">of components</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Services</div>
                    <div className="text-sm text-muted-foreground">Core business logic</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">85%</div>
                    <div className="text-xs text-muted-foreground">of services</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Hooks</div>
                    <div className="text-sm text-muted-foreground">Shared state logic</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">90%</div>
                    <div className="text-xs text-muted-foreground">of hooks</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Low Usage Patterns</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Legacy Components</div>
                    <div className="text-sm text-muted-foreground">Older, deprecated code</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-red-600">15%</div>
                    <div className="text-xs text-muted-foreground">of legacy items</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Experimental Features</div>
                    <div className="text-sm text-muted-foreground">New, untested code</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-yellow-600">35%</div>
                    <div className="text-xs text-muted-foreground">of experimental items</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Utility Functions</div>
                    <div className="text-sm text-muted-foreground">Helper functions</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-orange-600">45%</div>
                    <div className="text-xs text-muted-foreground">of utilities</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
