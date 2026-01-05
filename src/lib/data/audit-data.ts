// lib/data/audit-data.ts

export interface Artifact {
  id: string;
  name: string;
  type: 'component' | 'service' | 'utility' | 'hook' | 'type' | 'style' | 'test' | 'config';
  path: string;
  size: number;
  lastModified: string;
  dependencies: string[];
  dependents: string[];
  usageFrequency: number;
  complexity: number;
  maintainability: number;
  testCoverage: number;
  lastUpdated: string;
  status: 'active' | 'deprecated' | 'experimental' | 'legacy';
  tags: string[];
}

export interface TechnicalDebt {
  id: string;
  artifactId: string;
  type: 'code_smell' | 'security_vulnerability' | 'performance_issue' | 'documentation_missing' | 'test_coverage_low';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  impact: 'low' | 'medium' | 'high' | 'critical';
  estimatedEffort: number; // in hours
  createdAt: string;
  status: 'open' | 'in_progress' | 'resolved';
  assignee?: string;
}

export interface OptimizationOpportunity {
  id: string;
  artifactId: string;
  type: 'performance' | 'bundle_size' | 'code_splitting' | 'caching' | 'lazy_loading';
  title: string;
  description: string;
  potentialImpact: 'low' | 'medium' | 'high' | 'critical';
  estimatedEffort: number; // in hours
  priority: 'low' | 'medium' | 'high' | 'critical';
  implementationStatus: 'not_started' | 'in_progress' | 'completed' | 'blocked';
  createdAt: string;
  benefits: string[];
}

export interface DependencyRelationship {
  source: string;
  target: string;
  type: 'direct' | 'indirect' | 'peer';
  weight: number;
  lastUsed: string;
}

export interface AuditMetrics {
  totalArtifacts: number;
  totalDependencies: number;
  technicalDebtCount: number;
  optimizationOpportunities: number;
  averageComplexity: number;
  averageMaintainability: number;
  averageTestCoverage: number;
  bundleSize: number;
  performanceScore: number;
}

// Sample audit data
export const sampleArtifacts: Artifact[] = [
  {
    id: 'art-001',
    name: 'Navigation',
    type: 'component',
    path: 'src/components/Navigation.tsx',
    size: 15000,
    lastModified: '2025-12-20',
    dependencies: ['react', 'next/navigation', 'lucide-react'],
    dependents: ['Layout', 'Dashboard', 'AdminPanel'],
    usageFrequency: 95,
    complexity: 3.2,
    maintainability: 8.1,
    testCoverage: 90,
    lastUpdated: '2025-12-20',
    status: 'active',
    tags: ['navigation', 'layout', 'ui']
  },
  {
    id: 'art-002',
    name: 'useAuth',
    type: 'hook',
    path: 'src/hooks/useAuth.ts',
    size: 8000,
    lastModified: '2025-12-18',
    dependencies: ['react', 'next-auth'],
    dependents: ['ProtectedRoute', 'UserProfile', 'Dashboard'],
    usageFrequency: 85,
    complexity: 4.1,
    maintainability: 7.5,
    testCoverage: 85,
    lastUpdated: '2025-12-18',
    status: 'active',
    tags: ['authentication', 'hooks', 'security']
  },
  {
    id: 'art-003',
    name: 'api-client',
    type: 'service',
    path: 'src/lib/api-client.ts',
    size: 12000,
    lastModified: '2025-12-15',
    dependencies: ['axios', 'zod'],
    dependents: ['UserService', 'ProductService', 'AnalyticsService'],
    usageFrequency: 90,
    complexity: 2.8,
    maintainability: 8.8,
    testCoverage: 95,
    lastUpdated: '2025-12-15',
    status: 'active',
    tags: ['api', 'service', 'networking']
  },
  {
    id: 'art-004',
    name: 'formatCurrency',
    type: 'utility',
    path: 'src/lib/utils.ts',
    size: 2000,
    lastModified: '2025-12-10',
    dependencies: [],
    dependents: ['PriceDisplay', 'CheckoutForm', 'Invoice'],
    usageFrequency: 70,
    complexity: 1.2,
    maintainability: 9.5,
    testCoverage: 100,
    lastUpdated: '2025-12-10',
    status: 'active',
    tags: ['utility', 'formatting', 'helpers']
  },
  {
    id: 'art-005',
    name: 'LegacyButton',
    type: 'component',
    path: 'src/components/legacy/LegacyButton.tsx',
    size: 5000,
    lastModified: '2025-11-01',
    dependencies: ['react'],
    dependents: ['OldForm', 'LegacyPage'],
    usageFrequency: 15,
    complexity: 2.5,
    maintainability: 6.2,
    testCoverage: 40,
    lastUpdated: '2025-11-01',
    status: 'deprecated',
    tags: ['legacy', 'deprecated', 'ui']
  }
];

export const sampleTechnicalDebt: TechnicalDebt[] = [
  {
    id: 'debt-001',
    artifactId: 'art-001',
    type: 'code_smell',
    severity: 'medium',
    description: 'Navigation component has too many responsibilities',
    impact: 'medium',
    estimatedEffort: 4,
    createdAt: '2025-12-15',
    status: 'open',
    assignee: 'frontend-team'
  },
  {
    id: 'debt-002',
    artifactId: 'art-002',
    type: 'security_vulnerability',
    severity: 'high',
    description: 'Potential XSS vulnerability in auth token handling',
    impact: 'high',
    estimatedEffort: 8,
    createdAt: '2025-12-10',
    status: 'in_progress',
    assignee: 'security-team'
  },
  {
    id: 'debt-003',
    artifactId: 'art-005',
    type: 'documentation_missing',
    severity: 'low',
    description: 'LegacyButton lacks proper documentation and type definitions',
    impact: 'low',
    estimatedEffort: 2,
    createdAt: '2025-12-05',
    status: 'open',
    assignee: 'documentation-team'
  }
];

export const sampleOptimizationOpportunities: OptimizationOpportunity[] = [
  {
    id: 'opt-001',
    artifactId: 'art-001',
    type: 'code_splitting',
    title: 'Implement lazy loading for navigation components',
    description: 'Split navigation into smaller chunks to improve initial load time',
    potentialImpact: 'high',
    estimatedEffort: 6,
    priority: 'high',
    implementationStatus: 'not_started',
    createdAt: '2025-12-20',
    benefits: ['Faster initial page load', 'Reduced bundle size', 'Better user experience']
  },
  {
    id: 'opt-002',
    artifactId: 'art-003',
    type: 'caching',
    title: 'Add intelligent caching for API responses',
    description: 'Implement caching strategy to reduce redundant API calls',
    potentialImpact: 'medium',
    estimatedEffort: 8,
    priority: 'medium',
    implementationStatus: 'in_progress',
    createdAt: '2025-12-18',
    benefits: ['Reduced server load', 'Faster response times', 'Better offline support']
  }
];

export const sampleDependencyRelationships: DependencyRelationship[] = [
  {
    source: 'art-001',
    target: 'art-002',
    type: 'direct',
    weight: 0.8,
    lastUsed: '2025-12-20'
  },
  {
    source: 'art-002',
    target: 'art-003',
    type: 'direct',
    weight: 0.9,
    lastUsed: '2025-12-18'
  },
  {
    source: 'art-004',
    target: 'art-001',
    type: 'indirect',
    weight: 0.3,
    lastUsed: '2025-12-15'
  }
];

export const sampleAuditMetrics: AuditMetrics = {
  totalArtifacts: 50,
  totalDependencies: 120,
  technicalDebtCount: 15,
  optimizationOpportunities: 8,
  averageComplexity: 3.2,
  averageMaintainability: 7.8,
  averageTestCoverage: 75,
  bundleSize: 2.5, // MB
  performanceScore: 85
};

// Helper functions for data manipulation
export const getArtifactById = (id: string) => 
  sampleArtifacts.find(artifact => artifact.id === id);

export const getTechnicalDebtByArtifact = (artifactId: string) =>
  sampleTechnicalDebt.filter(debt => debt.artifactId === artifactId);

export const getOptimizationOpportunitiesByArtifact = (artifactId: string) =>
  sampleOptimizationOpportunities.filter(opt => opt.artifactId === artifactId);

export const getDependenciesForArtifact = (artifactId: string) =>
  sampleDependencyRelationships.filter(rel => rel.source === artifactId);

export const getDependentsForArtifact = (artifactId: string) =>
  sampleDependencyRelationships.filter(rel => rel.target === artifactId);

export const getArtifactsByType = (type: Artifact['type']) =>
  sampleArtifacts.filter(artifact => artifact.type === type);

export const getArtifactsByStatus = (status: Artifact['status']) =>
  sampleArtifacts.filter(artifact => artifact.status === status);

export const getArtifactsByTag = (tag: string) =>
  sampleArtifacts.filter(artifact => artifact.tags.includes(tag));

export const getArtifactsByComplexity = (minComplexity: number, maxComplexity: number) =>
  sampleArtifacts.filter(artifact => 
    artifact.complexity >= minComplexity && artifact.complexity <= maxComplexity
  );

export const getArtifactsByMaintainability = (minMaintainability: number, maxMaintainability: number) =>
  sampleArtifacts.filter(artifact => 
    artifact.maintainability >= minMaintainability && artifact.maintainability <= maxMaintainability
  );

export const getArtifactsByTestCoverage = (minCoverage: number, maxCoverage: number) =>
  sampleArtifacts.filter(artifact => 
    artifact.testCoverage >= minCoverage && artifact.testCoverage <= maxCoverage
  );

export const getArtifactsByUsageFrequency = (minFrequency: number, maxFrequency: number) =>
  sampleArtifacts.filter(artifact => 
    artifact.usageFrequency >= minFrequency && artifact.usageFrequency <= maxFrequency
  );

export const getArtifactsByDateRange = (startDate: string, endDate: string) =>
  sampleArtifacts.filter(artifact => {
    const date = new Date(artifact.lastUpdated);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return date >= start && date <= end;
  });

export const searchArtifacts = (query: string) =>
  sampleArtifacts.filter(artifact => 
    artifact.name.toLowerCase().includes(query.toLowerCase()) ||
    artifact.path.toLowerCase().includes(query.toLowerCase()) ||
    artifact.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
  );

export const getTechnicalDebtBySeverity = (severity: TechnicalDebt['severity']) =>
  sampleTechnicalDebt.filter(debt => debt.severity === severity);

export const getTechnicalDebtByStatus = (status: TechnicalDebt['status']) =>
  sampleTechnicalDebt.filter(debt => debt.status === status);

export const getOptimizationOpportunitiesByPriority = (priority: OptimizationOpportunity['priority']) =>
  sampleOptimizationOpportunities.filter(opt => opt.priority === priority);

export const getOptimizationOpportunitiesByStatus = (status: OptimizationOpportunity['implementationStatus']) =>
  sampleOptimizationOpportunities.filter(opt => opt.implementationStatus === status);

export const calculateTechnicalDebtMetrics = () => {
  const totalDebt = sampleTechnicalDebt.length;
  const openDebt = sampleTechnicalDebt.filter(d => d.status === 'open').length;
  const inProgressDebt = sampleTechnicalDebt.filter(d => d.status === 'in_progress').length;
  const resolvedDebt = sampleTechnicalDebt.filter(d => d.status === 'resolved').length;
  
  const criticalDebt = sampleTechnicalDebt.filter(d => d.severity === 'critical').length;
  const highDebt = sampleTechnicalDebt.filter(d => d.severity === 'high').length;
  const mediumDebt = sampleTechnicalDebt.filter(d => d.severity === 'medium').length;
  const lowDebt = sampleTechnicalDebt.filter(d => d.severity === 'low').length;

  return {
    total: totalDebt,
    open: openDebt,
    inProgress: inProgressDebt,
    resolved: resolvedDebt,
    critical: criticalDebt,
    high: highDebt,
    medium: mediumDebt,
    low: lowDebt
  };
};

export const calculateOptimizationMetrics = () => {
  const totalOpportunities = sampleOptimizationOpportunities.length;
  const notStarted = sampleOptimizationOpportunities.filter(o => o.implementationStatus === 'not_started').length;
  const inProgress = sampleOptimizationOpportunities.filter(o => o.implementationStatus === 'in_progress').length;
  const completed = sampleOptimizationOpportunities.filter(o => o.implementationStatus === 'completed').length;
  const blocked = sampleOptimizationOpportunities.filter(o => o.implementationStatus === 'blocked').length;

  const highPriority = sampleOptimizationOpportunities.filter(o => o.priority === 'high').length;
  const mediumPriority = sampleOptimizationOpportunities.filter(o => o.priority === 'medium').length;
  const lowPriority = sampleOptimizationOpportunities.filter(o => o.priority === 'low').length;

  return {
    total: totalOpportunities,
    notStarted,
    inProgress,
    completed,
    blocked,
    highPriority,
    mediumPriority,
    lowPriority
  };
};

export const calculateArtifactMetrics = () => {
  const totalArtifacts = sampleArtifacts.length;
  const activeArtifacts = sampleArtifacts.filter(a => a.status === 'active').length;
  const deprecatedArtifacts = sampleArtifacts.filter(a => a.status === 'deprecated').length;
  const experimentalArtifacts = sampleArtifacts.filter(a => a.status === 'experimental').length;
  const legacyArtifacts = sampleArtifacts.filter(a => a.status === 'legacy').length;

  const componentCount = sampleArtifacts.filter(a => a.type === 'component').length;
  const serviceCount = sampleArtifacts.filter(a => a.type === 'service').length;
  const utilityCount = sampleArtifacts.filter(a => a.type === 'utility').length;
  const hookCount = sampleArtifacts.filter(a => a.type === 'hook').length;

  const avgComplexity = sampleArtifacts.reduce((sum, a) => sum + a.complexity, 0) / totalArtifacts;
  const avgMaintainability = sampleArtifacts.reduce((sum, a) => sum + a.maintainability, 0) / totalArtifacts;
  const avgTestCoverage = sampleArtifacts.reduce((sum, a) => sum + a.testCoverage, 0) / totalArtifacts;

  return {
    total: totalArtifacts,
    active: activeArtifacts,
    deprecated: deprecatedArtifacts,
    experimental: experimentalArtifacts,
    legacy: legacyArtifacts,
    components: componentCount,
    services: serviceCount,
    utilities: utilityCount,
    hooks: hookCount,
    avgComplexity: Math.round(avgComplexity * 100) / 100,
    avgMaintainability: Math.round(avgMaintainability * 100) / 100,
    avgTestCoverage: Math.round(avgTestCoverage * 100) / 100
  };
};