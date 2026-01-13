// app/audit-dashboard/page.tsx
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Badge } from '@/src/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/src/components/ui/tabs';
import { 
  Search, 
  Filter, 
  Download, 
  RefreshCw, 
  TrendingUp, 
  AlertTriangle, 
  Target,
  Database,
  BarChart3,
  Network,
  Clock,
  Users,
  FileText
} from 'lucide-react';

// Import dashboard components
import { OverviewMetrics } from '@/src/components/audit/OverviewMetrics';
import { DependencyGraph } from '@/src/components/audit/DependencyGraph';
import { TechnicalDebtHeatmap } from '@/src/components/audit/TechnicalDebtHeatmap';
import { OptimizationPrioritization } from '@/src/components/audit/OptimizationPrioritization';
import { ArtifactUsageAnalysis } from '@/src/components/audit/ArtifactUsageAnalysis';
import { ProgressTracking } from '@/src/components/audit/ProgressTracking';
import { ArtifactExplorer } from '@/src/components/audit/ArtifactExplorer';
import { ExportModal } from '@/src/components/audit/ExportModal';

// Import data
import { 
  sampleAuditMetrics, 
  searchArtifacts, 
  getArtifactsByType, 
  getArtifactsByStatus,
  getTechnicalDebtBySeverity,
  getOptimizationOpportunitiesByPriority,
  calculateTechnicalDebtMetrics,
  calculateOptimizationMetrics,
  calculateArtifactMetrics
} from '@/src/lib/data/audit-data';

export default function AuditDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArtifactType, setSelectedArtifactType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Filtered data based on selections
  const filteredArtifacts = searchArtifacts(searchQuery);
  const artifactsByType = selectedArtifactType === 'all' 
    ? filteredArtifacts 
    : getArtifactsByType(selectedArtifactType as any);
  const artifactsByStatus = selectedStatus === 'all'
    ? artifactsByType
    : getArtifactsByStatus(selectedStatus as any);

  const technicalDebtBySeverity = selectedSeverity === 'all'
    ? [] // Would need to implement filtering
    : getTechnicalDebtBySeverity(selectedSeverity as any);

  const optimizationByPriority = selectedPriority === 'all'
    ? [] // Would need to implement filtering
    : getOptimizationOpportunitiesByPriority(selectedPriority as any);

  // Metrics calculations
  const artifactMetrics = calculateArtifactMetrics();
  const debtMetrics = calculateTechnicalDebtMetrics();
  const optimizationMetrics = calculateOptimizationMetrics();

  const handleExport = (format: 'pdf' | 'excel' | 'json') => {
    setIsLoading(true);
    // Simulate export process
    setTimeout(() => {
      setIsLoading(false);
      setIsExportModalOpen(false);
    }, 2000);
  };

  const refreshData = () => {
    setIsLoading(true);
    // Simulate data refresh
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 pb-10 pt-24 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Audit Dashboard</h1>
            <p className="text-muted-foreground max-w-2xl">
              Interactive visualization of technical debt, dependencies, and optimization opportunities.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button 
              variant="outline" 
              onClick={() => setIsExportModalOpen(true)}
              disabled={isLoading}
            >
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button 
              variant="outline" 
              onClick={refreshData}
              disabled={isLoading}
            >
              <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh Data
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 items-start">
          {/* Filters */}
          <aside className="space-y-8 lg:sticky lg:top-24">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filters
                </CardTitle>
                <CardDescription>
                  Narrow results across the dashboard views.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Search Artifacts</label>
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
                  <label className="text-sm font-medium">Artifact Type</label>
                  <select
                    value={selectedArtifactType}
                    onChange={(e) => setSelectedArtifactType(e.target.value)}
                    className="w-full p-2 border rounded-md bg-background"
                  >
                    <option value="all">All Types</option>
                    <option value="component">Components</option>
                    <option value="service">Services</option>
                    <option value="utility">Utilities</option>
                    <option value="hook">Hooks</option>
                    <option value="type">Types</option>
                    <option value="style">Styles</option>
                    <option value="test">Tests</option>
                    <option value="config">Config</option>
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
                    <option value="active">Active</option>
                    <option value="deprecated">Deprecated</option>
                    <option value="experimental">Experimental</option>
                    <option value="legacy">Legacy</option>
                  </select>
                </div>

                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedArtifactType('all');
                    setSelectedStatus('all');
                  }}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Scope Snapshot
                </CardTitle>
                <CardDescription>
                  Current artifact counts in view.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Artifacts</span>
                  <span className="font-medium">{artifactsByStatus.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Dependencies</span>
                  <span className="font-medium">{sampleAuditMetrics.totalDependencies}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Open Debt</span>
                  <span className="font-medium">{debtMetrics.open}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Optimization Items</span>
                  <span className="font-medium">{optimizationMetrics.total}</span>
                </div>
              </CardContent>
            </Card>
          </aside>

          <div className="space-y-8">
      {/* Overview Metrics */}
      <OverviewMetrics 
        metrics={sampleAuditMetrics}
        artifactMetrics={artifactMetrics}
        debtMetrics={debtMetrics}
        optimizationMetrics={optimizationMetrics}
      />

      {/* Main Dashboard Tabs */}
      <Tabs defaultValue="overview" className="space-y-5">
        <TabsList className="w-full flex flex-wrap justify-start gap-3 h-auto p-2">
          <TabsTrigger value="overview">
            <BarChart3 className="mr-2 h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="dependencies">
            <Network className="mr-2 h-4 w-4" />
            Dependencies
          </TabsTrigger>
          <TabsTrigger value="technical-debt">
            <AlertTriangle className="mr-2 h-4 w-4" />
            Technical Debt
          </TabsTrigger>
          <TabsTrigger value="optimization">
            <Target className="mr-2 h-4 w-4" />
            Optimization
          </TabsTrigger>
          <TabsTrigger value="usage-analysis">
            <TrendingUp className="mr-2 h-4 w-4" />
            Usage Analysis
          </TabsTrigger>
          <TabsTrigger value="progress">
            <Clock className="mr-2 h-4 w-4" />
            Progress
          </TabsTrigger>
          <TabsTrigger value="artifacts">
            <Database className="mr-2 h-4 w-4" />
            Artifacts
          </TabsTrigger>
          <TabsTrigger value="team">
            <Users className="mr-2 h-4 w-4" />
            Team
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="space-y-8">
            <section className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Database className="h-5 w-5" />
                Artifact Overview
              </h3>
              <ArtifactUsageAnalysis artifacts={artifactsByStatus} />
            </section>

            <section className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Debt Distribution
              </h3>
              <TechnicalDebtHeatmap artifacts={artifactsByStatus} />
            </section>

            <section className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Target className="h-5 w-5" />
                Optimization Status
              </h3>
              <OptimizationPrioritization artifacts={artifactsByStatus} />
            </section>
          </div>
        </TabsContent>

        <TabsContent value="dependencies" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Network className="h-5 w-5" />
                Dependency Graph
              </CardTitle>
              <CardDescription>
                Interactive visualization of component relationships and dependencies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DependencyGraph artifacts={artifactsByStatus} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="technical-debt" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Technical Debt Analysis
              </CardTitle>
              <CardDescription>
                Detailed analysis of code quality issues and their impact
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TechnicalDebtHeatmap artifacts={artifactsByStatus} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Optimization Opportunities
              </CardTitle>
              <CardDescription>
                Prioritized list of performance and maintainability improvements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <OptimizationPrioritization artifacts={artifactsByStatus} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage-analysis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Usage Frequency Analysis
              </CardTitle>
              <CardDescription>
                How frequently different artifacts are used across the codebase
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ArtifactUsageAnalysis artifacts={artifactsByStatus} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="progress" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Remediation Progress
              </CardTitle>
              <CardDescription>
                Track progress on addressing technical debt and implementing optimizations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProgressTracking 
                debtMetrics={debtMetrics}
                optimizationMetrics={optimizationMetrics}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="artifacts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Artifact Explorer
              </CardTitle>
              <CardDescription>
                Detailed view of all artifacts with filtering and search capabilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ArtifactExplorer artifacts={artifactsByStatus} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Team Assignments</CardTitle>
                <CardDescription>
                  Distribution of technical debt and optimization opportunities by team
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Frontend Team</h4>
                      <p className="text-sm text-muted-foreground">12 items assigned</p>
                    </div>
                    <Badge variant="outline">Active</Badge>
                  </div>
                  <div className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Backend Team</h4>
                      <p className="text-sm text-muted-foreground">8 items assigned</p>
                    </div>
                    <Badge variant="outline">In Progress</Badge>
                  </div>
                  <div className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Security Team</h4>
                      <p className="text-sm text-muted-foreground">5 items assigned</p>
                    </div>
                    <Badge variant="outline">Review</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Workload Distribution</CardTitle>
                <CardDescription>
                  Estimated effort distribution across teams
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Frontend Team</span>
                    <span className="font-medium">45 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Backend Team</span>
                    <span className="font-medium">32 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Security Team</span>
                    <span className="font-medium">28 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Documentation Team</span>
                    <span className="font-medium">15 hours</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
          </Tabs>
        </div>
      </div>

        {/* Export Modal */}
        <ExportModal 
          isOpen={isExportModalOpen}
          onClose={() => setIsExportModalOpen(false)}
          onExport={handleExport}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
