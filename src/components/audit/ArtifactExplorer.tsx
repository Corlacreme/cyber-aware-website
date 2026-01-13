// components/audit/ArtifactExplorer.tsx
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Input } from '@/src/components/ui/input';
import { Button } from '@/src/components/ui/button';
import { 
  Search, 
  Filter, 
  Download, 
  Eye,
  Code,
  FileText,
  Clock,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { useState, useMemo } from 'react';

interface ArtifactExplorerProps {
  artifacts: any[];
}

export function ArtifactExplorer({ artifacts }: ArtifactExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('usageFrequency');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Get unique types and statuses for filters
  const uniqueTypes = useMemo(() => {
    const types = artifacts.map(a => a.type);
    return [...new Set(types)];
  }, [artifacts]);

  const uniqueStatuses = useMemo(() => {
    const statuses = artifacts.map(a => a.status);
    return [...new Set(statuses)];
  }, [artifacts]);

  // Filter and sort artifacts
  const filteredAndSortedArtifacts = useMemo(() => {
    let filtered = artifacts.filter(artifact => {
      const matchesSearch = artifact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           artifact.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           artifact.tags.some((tag: string) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesType = selectedType === 'all' || artifact.type === selectedType;
      const matchesStatus = selectedStatus === 'all' || artifact.status === selectedStatus;

      return matchesSearch && matchesType && matchesStatus;
    });

    // Sort artifacts
    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      // Handle string comparison
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [artifacts, searchQuery, selectedType, selectedStatus, sortBy, sortOrder]);

  const getArtifactIcon = (type: string) => {
    switch (type) {
      case 'component': return <Code className="h-4 w-4" />;
      case 'service': return <FileText className="h-4 w-4" />;
      case 'hook': return <TrendingUp className="h-4 w-4" />;
      case 'utility': return <Clock className="h-4 w-4" />;
      default: return <Eye className="h-4 w-4" />;
    }
  };

  const getArtifactColor = (type: string) => {
    switch (type) {
      case 'component': return 'text-blue-600';
      case 'service': return 'text-purple-600';
      case 'hook': return 'text-green-600';
      case 'utility': return 'text-orange-600';
      default: return 'text-gray-600';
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

  const getUsageColor = (frequency: number) => {
    if (frequency >= 80) return 'bg-green-500';
    if (frequency >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getComplexityColor = (complexity: number) => {
    if (complexity >= 4) return 'text-red-600';
    if (complexity >= 3) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="space-y-6">
      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
          <CardDescription>
            Filter and sort artifacts for detailed analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search by name, path, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full p-2 border rounded-md bg-background"
              >
                <option value="all">All Types</option>
                {uniqueTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full p-2 border rounded-md bg-background"
              >
                <option value="all">All Statuses</option>
                {uniqueStatuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full p-2 border rounded-md bg-background"
              >
                <option value="usageFrequency">Usage Frequency</option>
                <option value="complexity">Complexity</option>
                <option value="maintainability">Maintainability</option>
                <option value="testCoverage">Test Coverage</option>
                <option value="name">Name</option>
                <option value="lastUpdated">Last Updated</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Order</label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
                className="w-full p-2 border rounded-md bg-background"
              >
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground">
          Showing {filteredAndSortedArtifacts.length} of {artifacts.length} artifacts
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Results
        </Button>
      </div>

      {/* Artifact List */}
      <Card>
        <CardHeader>
          <CardTitle>Artifact Details</CardTitle>
          <CardDescription>
            Detailed view of all artifacts with filtering and sorting capabilities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredAndSortedArtifacts.map((artifact) => (
              <div key={artifact.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`text-lg ${getArtifactColor(artifact.type)}`}>
                      {getArtifactIcon(artifact.type)}
                    </div>
                    <div>
                      <div className="font-medium">{artifact.name}</div>
                      <div className="text-sm text-muted-foreground">{artifact.path}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={getArtifactColor(artifact.type)}>
                      {artifact.type}
                    </Badge>
                    <Badge variant="outline" className={getStatusColor(artifact.status)}>
                      {artifact.status}
                    </Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${getUsageColor(artifact.usageFrequency)}`}></div>
                    <span>Usage: {artifact.usageFrequency}%</span>
                  </div>
                  <div className={`flex items-center gap-2 ${getComplexityColor(artifact.complexity)}`}>
                    <AlertTriangle className="h-4 w-4" />
                    <span>Complexity: {artifact.complexity.toFixed(1)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>Maintainability: {artifact.maintainability.toFixed(1)}/10</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>Test Coverage: {artifact.testCoverage}%</span>
                  </div>
                </div>
                
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Last updated: {artifact.lastUpdated}</span>
                    <span>Size: {(artifact.size / 1024).toFixed(1)} KB</span>
                    <span>Dependencies: {artifact.dependencies.length}</span>
                  </div>
                  <div className="flex gap-2">
                    {artifact.tags.map((tag: string) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Statistics</CardTitle>
          <CardDescription>
            Summary statistics for the filtered results
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold">{filteredAndSortedArtifacts.length}</div>
              <div className="text-sm text-muted-foreground">Total Artifacts</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {Math.round(filteredAndSortedArtifacts.reduce((sum, a) => sum + a.usageFrequency, 0) / filteredAndSortedArtifacts.length || 0)}%
              </div>
              <div className="text-sm text-muted-foreground">Average Usage</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(filteredAndSortedArtifacts.reduce((sum, a) => sum + a.complexity, 0) / filteredAndSortedArtifacts.length || 0)}
              </div>
              <div className="text-sm text-muted-foreground">Average Complexity</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {Math.round(filteredAndSortedArtifacts.reduce((sum, a) => sum + a.testCoverage, 0) / filteredAndSortedArtifacts.length || 0)}%
              </div>
              <div className="text-sm text-muted-foreground">Average Test Coverage</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
