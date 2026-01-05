// src/types/security.ts
export interface SecurityProfile {
    email: string;
    name: string;
    breachData?: any;
    socialData?: any;
    riskLevel: "low" | "medium" | "high" | "critical";
    threatVectors: string[];
    vulnerabilities: string[];
    strengths: string[];
}

export interface AIRecommendation {
    category: "immediate" | "short_term" | "long_term" | "ongoing";
    priority: "critical" | "high" | "medium" | "low";
    title: string;
    description: string;
    actionSteps: string[];
    timeframe: string;
    difficulty: "easy" | "medium" | "hard";
    impact: "low" | "medium" | "high";
    resources?: string[];
}

export interface PersonalizedThreatModel {
    primaryThreats: string[];
    attackScenarios: {
        scenario: string;
        likelihood: "low" | "medium" | "high";
        impact: "low" | "medium" | "high";
        description: string;
        prevention: string[];
    }[];
    riskFactors: {
        factor: string;
        severity: "low" | "medium" | "high" | "critical";
        explanation: string;
        mitigation: string[];
    }[];
}
