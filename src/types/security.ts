import { Dispatch, SetStateAction } from 'react';
import { FraudScore } from '@/src/lib/interfaces/security';

export type AssetType = "email" | "domain" | "social";
export type AssetStatus = "secure" | "warning" | "breached" | "scanning";
export type Severity = "low" | "medium" | "high" | "critical";

export interface MonitoredAsset {
  id: string;
  name: string;
  type: AssetType;
  platform?: string;
  status: AssetStatus;
  lastScan: string;
  isEditable?: boolean;
  isScoreImpactful?: boolean;
}

export interface SecurityMetric {
  name: string;
  value: string | number;
  trend: "up" | "down" | "stable";
  severity: Severity;
  description?: string;
  change?: string;
  lastUpdated?: string;
  history?: number[];
}

export interface SecurityAlert {
  id: string;
  type: "breach" | "social" | "threat" | "vulnerability" | "monitoring";
  severity: Severity;
  title: string;
  description: string;
  timestamp: string | Date;
  fullDescription?: string;
  actionRequired: boolean;
  status: "new" | "acknowledged" | "resolved";
  affectedAssets: string[];
  recommendations: string[];
}

export interface ActivityLog {
  id: string;
  action: string;
  timestamp: string | Date;
  status: "completed" | "failed" | "in-progress";
}

export interface ScoreData {
  overall: number;
  email: number;
  social: number;
  fraud: number;
  riskLevel: Severity | null;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  impact: "high" | "medium" | "low";
  status: "pending" | "completed" | "ignored";
}

export interface DarkWebHit {
  id: string;
  source: string;
  dataType: string;
  date: string;
  severity: "critical" | "high" | "medium";
}

export interface DeductiveAnomaly {
  anomaly: string;
  severity: "High" | "Critical";
  implication: string;
  mathematicalBasis?: string;
}

export interface DeductiveAnalysis {
  anomalies: DeductiveAnomaly[];
  confidenceScore: number;
  bayesianRiskProbability: number;
  digitalEntropy: number;
}

export interface UserInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (email: string, name: string) => void;
}

export interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export interface ExposedAttributeDetail {
  attribute: string;
  sources: string[];
}

export interface InsightBlock {
  heading?: string;
  items?: string[];
  paragraph?: string;
}

export interface InferredAnalysis {
  identityCompleteness: number;
  riskAppetite: number;
  privacyConsciousness: number;
  technicalSophistication: string;
  riskLevel: Severity;
  syntheticIdentityProfile: {
    completenessScore: number;
    exposedAttributes: ExposedAttributeDetail[];
    inferredAttributes: string[];
  } | null;
  correlationMatrix: {
    platformOverlap: number;
    credentialReuseRisk: "Low" | "Medium" | "High" | "Critical";
    crosscontaminationScore: number;
  } | null;
  digitalPsychometrics: {
    riskAppetite: number;
    privacyConsciousness: number;
    technicalSophistication: string;
  } | null;
  forecastedVectors: {
    vector: string;
    probability: number;
    severity: string;
    reasoning: string;
  }[];
  temporalDynamics: {
    breachVelocity: number;
    exposureWindowYears: number;
    dormancyStatus: "Active" | "Dormant" | "Sporadic";
  };
  attackSurfaceTopology: {
    attackSurfaceScore: number;
    criticalPathways: string[];
    vectorDiversity: number;
  };
  socioTechnicalGraph: {
    influencePotential: number;
    targetValue: "Low" | "Medium" | "High" | "Critical";
    socialGraphDensity: number;
  };
  digitalHygiene: {
    score: number;
    breakdown: {
      passwordStrength: number;
      mfaAdoption: number;
      platformDiversity: number;
    };
    primaryWeakness: string;
  };
  targetAttractiveness: {
    score: number;
    factors: {
      financialValue: number;
      influenceValue: number;
      dataRichness: number;
    };
    archetype: "High-Value Individual" | "Influencer" | "Data-Rich Consumer" | "Standard User";
  };
  deceptionSusceptibility: {
    score: number;
    factors: {
      psychologicalTrust: number;
      technicalAwareness: number;
      urgencyResponse: number;
    };
    profile: string;
  } | null;
  recoveryPotential: {
    score: number;
    factors: {
      technicalSkill: number;
      mfaPresence: number;
      accountRedundancy: number;
    };
    outlook: string;
  } | null;
  threatTrajectory: {
    primaryVector: string;
    emergingVectors: { vector: string; confidence: number }[];
    vectorEvolution: string;
  } | null;
  crossVectorSynergy: {
    synergyScores: { vectorA: string; vectorB: string; synergyScore: number }[];
    highestSynergy: { vectors: string[]; score: number; implication: string } | null;
  } | null;
  deductiveSynthesis: DeductiveAnalysis | null;
}

export interface SocialPlatform {
  name: string;
  category: string;
  userBase: string;
  riskLevel: Severity;
  profileFound: boolean;
  profileUrl?: string;
  verificationConfidence?: number;
  publicInfo: string[];
  privacyScore: number;
  lastActive?: string;
  followers?: number;
  posts?: number;
  connections?: number;
  exposureDetails: {
    personalInfo: string[];
    professionalInfo: string[];
    locationData: string[];
    contactInfo: string[];
    mediaContent: string[];
    behavioralData: string[];
  };
  recommendations: string[];
}

export interface PostureSummary {
  overallSecurityScore: number;
  riskLevel: Severity;
  scores: ScoreData;
  metrics: SecurityMetric[];
}

export interface OperationalStatus {
  alerts: SecurityAlert[];
  recommendations: Recommendation[];
  activities: ActivityLog[];
}

export interface IdentityFootprint {
  assets: MonitoredAsset[];
  foundSocialProfiles?: SocialPlatform[];
  darkWebHits: DarkWebHit[];
}

export interface ThreatIntelligence {
  emergingThreats: {
    name: string;
    description: string;
    riskLevel: Severity;
    affectsUser: boolean;
    mitigation: string[];
  }[];
  industryTrends: {
    trend: string;
    impact: string;
    relevance: "low" | "medium" | "high";
  }[];
  geographicRisks: {
    region: string;
    riskFactors: string[];
    recommendations: string[];
  }[];
}

export interface IntelligenceInsights {
  inferredAnalysis: InferredAnalysis | null;
  deductiveAnalysis: DeductiveAnalysis | null;
  threatPersonas: ThreatPersona[];
  aiInsights: {
    insights: string;
    confidence: { score: number; label: string };
  } | null;
  threatIntelligence: ThreatIntelligence | null;
  fraudAnalysis: FraudScore | null;
}

export interface AnalyticsAndCompliance {
  trends: {
    securityScoreHistory: { date: string; score: number }[];
    alertTrends: { date: string; count: number; severity: string }[];
    threatLandscape: { category: string; count: number }[];
  };
  peerComparison: {
    category: string;
    userScore: number;
    averageScore: number;
    topPerformerScore: number;
    percentile: number;
  };
  compliance: {
    frameworks: {
      name: string;
      compliance: number;
      requirements: {
        requirement: string;
        status: "compliant" | "partial" | "non_compliant";
        description: string;
      }[];
    }[];
  } | null;
}

export interface DashboardData
  extends PostureSummary,
    OperationalStatus,
    IdentityFootprint,
    IntelligenceInsights,
    AnalyticsAndCompliance {
  interactivePrompts: string[];
}

export interface DeltaSummary {
  scoreDelta: number
  alertDelta: number
  recommendationDelta: number
  darkWebDelta: number
  lastScan: string
}

export interface ConfirmedSocialProfile {
  platform: string;
  url: string;
}

export interface DashboardCache {
  metrics: SecurityMetric[];
  alerts: SecurityAlert[];
  scores: ScoreData;
  recommendations: Recommendation[];
  darkWebHits: DarkWebHit[];
  inferredAnalysis: InferredAnalysis | null;
  deductiveAnalysis: DeductiveAnalysis | null;
  threatIntelligence: ThreatIntelligence | null;
  compliance: AnalyticsAndCompliance['compliance'] | null;
  peerComparison: AnalyticsAndCompliance['peerComparison'] | null;
  trends: AnalyticsAndCompliance['trends'] | null;
  threatPersonas: ThreatPersona[];
  foundSocialProfiles: SocialPlatform[];
  activities: ActivityLog[];
  aiInsights: string | null;
  aiConfidence: { score: number; label: string } | null;
  lastUpdated: number;
  fraudAnalysis: FraudScore | null;
}

/**
 * Definitions for events streamed via SSE from the comprehensive dashboard
 */
export interface DashboardSSEEvents {
  scores: ScoreData;
  assets: MonitoredAsset[];
  'asset-update': MonitoredAsset;
  metrics: SecurityMetric[];
  threatIntelligence: ThreatIntelligence | null;
  compliance: AnalyticsAndCompliance['compliance'] | null;
  peerComparison: AnalyticsAndCompliance['peerComparison'] | null;
  trends: AnalyticsAndCompliance['trends'] | null;
  alerts: SecurityAlert[];
  recommendations: Recommendation[];
  darkWebHits: DarkWebHit[];
  inferredAnalysis: InferredAnalysis | null;
  deductiveAnalysis: DeductiveAnalysis | null;
  threatPersonas: ThreatPersona[];
  foundSocialProfiles: SocialPlatform[];
  activities: ActivityLog[];
  aiInsights: { insights: string; confidence: { score: number; label: string } };
  fraudAnalysis: FraudScore | null;
}

export interface UserContextType {
  userEmail: string;
  setUserEmail: Dispatch<SetStateAction<string>>;
  userName: string;
  setUserName: Dispatch<SetStateAction<string>>;
  confirmedSocialProfiles: ConfirmedSocialProfile[];
  setConfirmedSocialProfiles: Dispatch<SetStateAction<ConfirmedSocialProfile[]>>;
  monitoredAssets: MonitoredAsset[];
  setMonitoredAssets: Dispatch<SetStateAction<MonitoredAsset[]>>;
  dashboardCache: DashboardCache | null;
  setDashboardCache: Dispatch<SetStateAction<DashboardCache | null>>;
  // Add fields required by MockResponseGenerator
  preferences: {
    learningLevel: 'beginner' | 'intermediate' | 'advanced';
    topicsOfInterest: string[];
  };
  interactionHistory: {
    topics: string[];
    questions: string[];
    lastInteraction: number;
  };
}

export interface ThreatPersona {
  attackerType: "cybercriminal" | "scammer" | "identity_thief" | "stalker" | "social_engineer";
  likelihood: Severity;
  attackVector: string;
  exploitableData: string[];
  attackScenario: string;
  preventionSteps: string[];
}

// --- Component Prop Interfaces ---

export interface SocialProfileReviewProps {
  foundProfiles: SocialPlatform[];
  confirmedProfiles: ConfirmedSocialProfile[];
  reviewedProfiles: string[];
  onConfirm: (profile: ConfirmedSocialProfile) => void;
  onDeny: (url: string) => void;
}

export interface LoadingOverlayProps {
  isLoading: boolean;
}

export interface ExplanationTooltipProps {
  text: string;
}

export interface DashboardHeaderProps {
  onScan: () => void;
  isScanning: boolean;
  lastUpdated: number | null;
}

export interface MetricsGridProps {
  metrics: SecurityMetric[];
}

export interface AlertsSectionProps {
  alerts: SecurityAlert[];
  onDismiss: (id: string) => void;
  onView: (alert: SecurityAlert) => void;
  onResolve: (id: string) => void;
}

export interface ScoreBreakdownProps {
  scores: ScoreData;
  fraudAnalysis?: FraudScore | null;
}

export interface IdentityMonitoringSectionProps {
  assets: MonitoredAsset[];
  onAdd: (asset: Omit<MonitoredAsset, "id" | "lastScan" | "status">) => Promise<void>;
  onUpdate: (asset: MonitoredAsset) => void;
  onDelete: (id: string) => void;
}

export interface SecurityRecommendationsProps {
  recommendations: Recommendation[];
  fraudAnalysis?: FraudScore | null;
  onAction: (id: string, action: 'complete' | 'ignore') => void;
}

export interface DarkWebMonitoringBoardProps {
  hits: DarkWebHit[];
}

export interface RecentActivitySectionProps {
  activities: ActivityLog[];
}

export interface AIInferenceSectionProps {
  data: InferredAnalysis;
}

export interface ScoreHistorySectionProps {
  history: { date: string; score: number }[];
}

export interface ProfileReconstructorSectionProps {
  data: InferredAnalysis | null;
  userName: string;
  userEmail: string;
  socialProfiles: SocialPlatform[];
}

export interface PeerComparisonSectionProps {
  data: AnalyticsAndCompliance['peerComparison'];
}

export interface ThreatIntelligenceSectionProps {
  data: ThreatIntelligence;
}

export interface ComplianceSectionProps {
  data: AnalyticsAndCompliance['compliance'];
}

export interface PersonaCardProps {
  persona: ThreatPersona;
}

export interface DeductiveAnalysisSectionProps {
  data: DeductiveAnalysis;
}

export interface ThreatPersonaSectionProps {
  personas: ThreatPersona[];
}

export interface DeleteConfirmationDialogProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}