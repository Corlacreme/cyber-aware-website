// components/audit/TechnicalDebtHeatmap.tsx
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { 
  AlertTriangle, 
  TrendingUp, 
  Shield, 
  Code, 
  FileText,
  Users
} from 'lucide-react';
import { sampleTechnicalDebt, sampleArtifacts } from '@/src/lib/data/audit-data';

interface TechnicalDebtHeatmapProps {
  artifacts: any[];
}

export function TechnicalDebtHeatmap({ artifacts }: TechnicalDebtHeatmapProps) {
  // Create debt analysis data
  const createDebtAnalysis = () => {
    const debtByArtifact = artifacts.map(artifact => {
      const debts = sampleTechnicalDebt.filter(debt => debt.artifactId === artifact.id);
      const totalEffort = debts.reduce((sum, debt) => sum + debt.estimatedEffort, 0);
      const criticalCount = debts.filter(d => d.severity === 'critical').length;
      const highCount = debts.filter(d => d.severity === 'high').length;
      const mediumCount = debts.filter(d => d.severity === 'medium').length;
      const lowCount = debts.filter(d => d.severity === 'low').length;

      return {
        ...artifact,
        debtCount: debts.length,
        totalEffort,
        criticalCount,
        highCount,
        mediumCount,
        lowCount,
        riskLevel: criticalCount > 0 ? 'critical' : highCount > 0 ? 'high' : mediumCount > 0 ? 'medium' : 'low'
      };
    });

    // Sort by risk level and debt count
    debtByArtifact.sort((a, b) => {
      const riskOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      const riskDiff = riskOrder[b.riskLevel] - riskOrder[a.riskLevel];
      if (riskDiff !== 0) return riskDiff;
      return b.debtCount - a.debtCount;
    });

    return debtByArtifact;
  };

  const debtAnalysis = createDebtAnalysis();

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getRiskText = (riskLevel: string) => {
    switch (riskLevel) {
      case 'critical': return 'text-red-600';
      case 'high': return 'text-orange-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const getDebtTypeIcon = (type: string) => {
    switch (type) {
      case 'code_smell': return <Code className="h-4 w-4" />;
      case 'security_vulnerability': return <Shield className="h-4 w-4" />;
      case 'performance_issue': return <TrendingUp className="h-4 w-4" />;
      case 'documentation_missing': return <FileText className="h-4 w-4" />;
      case 'test_coverage_low': return <Users className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  const getDebtTypeColor = (type: string) => {
    switch (type) {
      case 'code_smell': return 'text-blue-600';
      case 'security_vulnerability': return 'text-red-600';
      case 'performance_issue': return 'text-orange-600';
      case 'documentation_missing': return 'text-yellow-600';
      case 'test_coverage_low': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  // Calculate summary statistics
  const totalDebt = debtAnalysis.reduce((sum, item) => sum + item.debtCount, 0);
  const totalEffort = debtAnalysis.reduce((sum, item) => sum + item.totalEffort, 0);
  const criticalArtifacts = debtAnalysis.filter(item => item.riskLevel === 'critical').length;
  const highRiskArtifacts = debtAnalysis.filter(item => item.riskLevel === 'high').length;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Total Debt Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{totalDebt}</div>
            <div className="text-sm text-muted-foreground">Technical debt items found</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange-600" />
              Total Effort
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{totalEffort}h</div>
            <div className="text-sm text-muted-foreground">Estimated remediation time</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-red-600" />
              Critical Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{criticalArtifacts}</div>
            <div className="text-sm text-muted-foreground">Components need immediate attention</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-yellow-600" />
              High Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{highRiskArtifacts}</div>
            <div className="text-sm text-muted-foreground">Components need attention soon</div>
          </CardContent>
        </Card>
      </div>

      {/* Debt Distribution by Severity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Debt Distribution by Severity
          </CardTitle>
          <CardDescription>
            Breakdown of technical debt by severity level
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {[
              { severity: 'critical', count: sampleTechnicalDebt.filter(d => d.severity === 'critical').length, color: 'bg-red-500', text: 'Critical' },
              { severity: 'high', count: sampleTechnicalDebt.filter(d => d.severity === 'high').length, color: 'bg-orange-500', text: 'High' },
              { severity: 'medium', count: sampleTechnicalDebt.filter(d => d.severity === 'medium').length, color: 'bg-yellow-500', text: 'Medium' },
              { severity: 'low', count: sampleTechnicalDebt.filter(d => d.severity === 'low').length, color: 'bg-green-500', text: 'Low' }
            ].map((item) => (
              <div key={item.severity} className="text-center p-4 border rounded-lg">
                <div className={`w-8 h-8 mx-auto rounded-full ${item.color} mb-2`}></div>
                <div className="text-2xl font-bold">{item.count}</div>
                <div className="text-sm text-muted-foreground">{item.text}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Debt Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Component Risk Heatmap
          </CardTitle>
          <CardDescription>
            Visual representation of technical debt across components
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {debtAnalysis.slice(0, 10).map((item) => (
              <div key={item.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${getRiskColor(item.riskLevel)}`} />
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-muted-foreground capitalize">{item.type}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={getRiskText(item.riskLevel)}>
                      {item.riskLevel.toUpperCase()}
                    </Badge>
                    <Badge variant="outline">{item.debtCount} issues</Badge>
                    <Badge variant="outline">{item.totalEffort}h</Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span>{item.criticalCount} Critical</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>{item.highCount} High</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span>{item.mediumCount} Medium</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>{item.lowCount} Low</span>
                  </div>
                  <div className="text-right font-medium">
                    {item.totalEffort}h total
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Debt Types Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="h-5 w-5" />
            Debt Types Analysis
          </CardTitle>
          <CardDescription>
            Distribution of technical debt by type
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { type: 'code_smell', label: 'Code Smells', count: sampleTechnicalDebt.filter(d => d.type === 'code_smell').length },
              { type: 'security_vulnerability', label: 'Security Issues', count: sampleTechnicalDebt.filter(d => d.type === 'security_vulnerability').length },
              { type: 'performance_issue', label: 'Performance', count: sampleTechnicalDebt.filter(d => d.type === 'performance_issue').length },
              { type: 'documentation_missing', label: 'Documentation', count: sampleTechnicalDebt.filter(d => d.type === 'documentation_missing').length },
              { type: 'test_coverage_low', label: 'Testing', count: sampleTechnicalDebt.filter(d => d.type === 'test_coverage_low').length }
            ].map((item) => (
              <div key={item.type} className="text-center p-4 border rounded-lg">
                <div className={`text-2xl mb-2 ${getDebtTypeColor(item.type)}`}>
                  {getDebtTypeIcon(item.type)}
                </div>
                <div className="font-bold">{item.count}</div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Remediation Priority */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Remediation Priority
          </CardTitle>
          <CardDescription>
            Recommended order for addressing technical debt
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {debtAnalysis
              .filter(item => item.debtCount > 0)
              .slice(0, 5)
              .map((item, index) => (
                <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.debtCount} issues, {item.totalEffort}h effort
                      </div>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={`${getRiskColor(item.riskLevel)} ${item.riskLevel === "medium" ? "text-slate-900" : "text-white"} border-transparent`}
                  >
                    {item.riskLevel.toUpperCase()}
                  </Badge>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
