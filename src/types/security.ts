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
}

export interface SecurityAlert {
  id: string;
  type: "breach" | "social" | "threat" | "vulnerability" | "monitoring";
  severity: Severity;
  title: string;
  description: string;
  timestamp: string | Date;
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
  riskLevel?: Severity;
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

export interface InferredAnalysis {
  identityCompleteness: number;
  riskAppetite: number;
  technicalSophistication: string;
  riskLevel: Severity;
  syntheticIdentityProfile?: {
    completenessScore: number;
    exposedAttributes: string[];
    inferredAttributes: string[];
  };
  correlationMatrix?: {
    platformOverlap: number;
    credentialReuseRisk: "Low" | "Medium" | "High" | "Critical";
    crosscontaminationScore: number;
  };
  digitalPsychometrics?: {
    riskAppetite: number;
    privacyConsciousness: number;
    technicalSophistication: string;
  };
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
  deceptionSusceptibility?: {
    score: number;
    factors: {
      psychologicalTrust: number;
      technicalAwareness: number;
      urgencyResponse: number;
    };
    profile: string;
  };
  recoveryPotential?: {
    score: number;
    factors: {
      technicalSkill: number;
      mfaPresence: number;
      accountRedundancy: number;
    };
    outlook: string;
  };
  threatTrajectory?: {
    primaryVector: string;
    emergingVectors: { vector: string; confidence: number }[];
    vectorEvolution: string;
  };
  crossVectorSynergy?: {
    synergyScores: { vectorA: string; vectorB: string; synergyScore: number }[];
    highestSynergy: { vectors: string[]; score: number; implication: string } | null;
  };
  deductiveSynthesis?: {
    anomalies: {
      anomaly: string;
      severity: "High" | "Critical";
      implication: string;
      mathematicalBasis?: string;
    }[];
    confidenceScore: number;
    bayesianRiskProbability: number;
    digitalEntropy: number;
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
  foundSocialProfiles: SocialPlatform[];
  darkWebHits: DarkWebHit[];
}

export interface IntelligenceInsights {
  inferredAnalysis?: InferredAnalysis;
  deductiveAnalysis?: InferredAnalysis["deductiveSynthesis"];
  threatPersonas: ThreatPersona[];
  aiInsights?: {
    insights: string;
    confidence: { score: number; label: string };
  };
  threatIntelligence?: {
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
  };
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
  compliance?: {
    frameworks: {
      name: string;
      compliance: number;
      requirements: {
        requirement: string;
        status: "compliant" | "partial" | "non_compliant";
        description: string;
      }[];
    }[];
  };
}

export interface DashboardData 
  extends PostureSummary, OperationalStatus, IdentityFootprint, IntelligenceInsights, AnalyticsAndCompliance {
  interactivePrompts: string[];
}