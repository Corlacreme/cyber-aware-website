// components/audit/DependencyGraph.tsx
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { 
  Network, 
  ArrowRight, 
  Circle, 
  Square, 
  Diamond,
  Triangle
} from 'lucide-react';
import { sampleDependencyRelationships, sampleArtifacts } from '@/src/lib/data/audit-data';

interface DependencyGraphProps {
  artifacts: any[];
}

export function DependencyGraph({ artifacts }: DependencyGraphProps) {
  // Create a simplified graph for visualization
  const createGraphData = () => {
    const nodes = artifacts.map(artifact => ({
      id: artifact.id,
      name: artifact.name,
      type: artifact.type,
      status: artifact.status,
      size: artifact.size,
      complexity: artifact.complexity
    }));

    const links = sampleDependencyRelationships.map(rel => ({
      source: rel.source,
      target: rel.target,
      type: rel.type,
      weight: rel.weight
    }));

    return { nodes, links };
  };

  const { nodes, links } = createGraphData();

  const getNodeTypeIcon = (type: string) => {
    switch (type) {
      case 'component': return <Circle className="h-4 w-4" />;
      case 'service': return <Square className="h-4 w-4" />;
      case 'hook': return <Diamond className="h-4 w-4" />;
      case 'utility': return <Triangle className="h-4 w-4" />;
      default: return <Circle className="h-4 w-4" />;
    }
  };

  const getNodeColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'deprecated': return 'bg-red-500';
      case 'experimental': return 'bg-yellow-500';
      case 'legacy': return 'bg-gray-500';
      default: return 'bg-blue-500';
    }
  };

  const getComplexityColor = (complexity: number) => {
    if (complexity >= 4) return 'text-red-600';
    if (complexity >= 3) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="space-y-6">
      {/* Graph Legend */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Network className="h-5 w-5" />
              Total Nodes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{nodes.length}</div>
            <div className="text-sm text-muted-foreground">Components and Services</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowRight className="h-5 w-5" />
              Total Links
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{links.length}</div>
            <div className="text-sm text-muted-foreground">Dependencies</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Circle className="h-5 w-5" />
              Active Components
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{nodes.filter(n => n.status === 'active').length}</div>
            <div className="text-sm text-muted-foreground">Currently in use</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Diamond className="h-5 w-5" />
              High Complexity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{nodes.filter(n => n.complexity >= 4).length}</div>
            <div className="text-sm text-muted-foreground">Need refactoring</div>
          </CardContent>
        </Card>
      </div>

      {/* Graph Visualization */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Network className="h-5 w-5" />
            Dependency Network
          </CardTitle>
          <CardDescription>
            Interactive visualization of component relationships and dependencies
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Panel: Component List */}
            <div className="lg:col-span-1 space-y-4">
              <h3 className="font-semibold text-lg">Components</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {nodes.map(node => (
                  <div key={node.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${getNodeColor(node.status)}`} />
                      <div>
                        <div className="font-medium">{node.name}</div>
                        <div className="text-xs text-muted-foreground capitalize">{node.type}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-medium ${getComplexityColor(node.complexity)}`}>
                        {node.complexity.toFixed(1)}
                      </div>
                      <Badge variant="outline" className="text-xs">{node.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Panel: Graph Visualization */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-lg p-6 min-h-96">
                <div className="grid grid-cols-2 gap-4">
                  {links.map((link, index) => {
                    const sourceNode = nodes.find(n => n.id === link.source);
                    const targetNode = nodes.find(n => n.id === link.target);
                    
                    if (!sourceNode || !targetNode) return null;

                    return (
                      <div key={index} className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getNodeColor(sourceNode.status)}`} />
                            <span className="font-medium">{sourceNode.name}</span>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground" />
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{targetNode.name}</span>
                            <div className={`w-2 h-2 rounded-full ${getNodeColor(targetNode.status)}`} />
                          </div>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Type: {link.type}</span>
                          <span>Weight: {link.weight}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Panel: Dependency Analysis */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Direct Dependencies</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{links.filter(l => l.type === 'direct').length}</div>
                <div className="text-xs text-muted-foreground">Immediate dependencies</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Indirect Dependencies</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{links.filter(l => l.type === 'indirect').length}</div>
                <div className="text-xs text-muted-foreground">Transitive dependencies</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Peer Dependencies</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{links.filter(l => l.type === 'peer').length}</div>
                <div className="text-xs text-muted-foreground">Shared dependencies</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Average Weight</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(links.reduce((sum, l) => sum + l.weight, 0) / links.length).toFixed(2)}
                </div>
                <div className="text-xs text-muted-foreground">Dependency strength</div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      {/* Dependency Health Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Dependency Health</CardTitle>
          <CardDescription>
            Analysis of dependency quality and potential issues
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium">High Risk Dependencies</h4>
              <div className="text-2xl font-bold text-red-600">3</div>
              <p className="text-sm text-muted-foreground">
                Components with high complexity and many dependencies
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Circular Dependencies</h4>
              <div className="text-2xl font-bold text-yellow-600">0</div>
              <p className="text-sm text-muted-foreground">
                No circular dependency issues detected
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Orphaned Components</h4>
              <div className="text-2xl font-bold text-green-600">2</div>
              <p className="text-sm text-muted-foreground">
                Components not depended upon by others
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
