/**
 * Security-related interfaces for the CyberAware application.
 * 
 * This module defines interfaces for security profiles, threat modeling,
 * AI recommendations, and security error handling.
 * 
 * @module interfaces/security
 */

/**
 * Represents a user's security profile with breach data, risk assessment, and vulnerabilities.
 * 
 * @interface SecurityProfile
 * @property {string} email - The user's email address
 * @property {string} name - The user's full name
 * @property {any} [breachData] - Data from breach check services (HaveIBeenPwned, etc.)
 * @property {any} [socialData] - Data from social media footprint analysis
 * @property {"low" | "medium" | "high" | "critical"} riskLevel - Overall risk level assessment
 * @property {string[]} threatVectors - List of identified threat vectors
 * @property {string[]} vulnerabilities - List of identified vulnerabilities
 * @property {string[]} strengths - List of security strengths
 */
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

/**
 * AI-generated security recommendation with priority and action steps.
 * 
 * @interface AIRecommendation
 * @property {"immediate" | "short_term" | "long_term" | "ongoing"} category - Timeframe category
 * @property {"critical" | "high" | "medium" | "low"} priority - Priority level
 * @property {string} title - Short, descriptive title
 * @property {string} description - Detailed description of the recommendation
 * @property {string[]} actionSteps - Step-by-step actions to implement
 * @property {string} timeframe - Expected timeframe for implementation
 * @property {"easy" | "medium" | "hard"} difficulty - Implementation difficulty
 * @property {"low" | "medium" | "high"} impact - Expected security impact
 * @property {string[]} [resources] - Additional resources or links
 */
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

/**
 * Personalized threat model based on user profile and behavior analysis.
 * 
 * @interface PersonalizedThreatModel
 * @property {string[]} primaryThreats - List of primary threats to the user
 * @property {Array} attackScenarios - Detailed attack scenarios
 * @property {Array} riskFactors - Identified risk factors with severity
 */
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

export interface FraudRiskFactors {
  // Personal Information Exposure
  emailBreaches: number
  socialMediaExposure: number
  personalInfoPublic: number
  contactInfoExposed: boolean

  // Financial Risk Indicators
  financialDataExposed: boolean
  creditCardInBreaches: boolean
  bankingInfoPublic: boolean

  // Behavioral Risk Factors
  passwordReuse: boolean
  twoFactorEnabled: boolean
  securityAwareness: number // 1-10 scale

  // Demographic Risk Factors
  ageGroup: "18-25" | "26-35" | "36-50" | "51-65" | "65+"
  location: string
  incomeLevel: "low" | "medium" | "high"

  // Technology Usage
  deviceSecurity: number // 1-10 scale
  internetUsage: "light" | "moderate" | "heavy"
  onlineShoppingFrequency: "rare" | "occasional" | "frequent"

  // Social Engineering Susceptibility
  socialTrust: number // 1-10 scale (higher = more trusting)
  scamAwareness: number // 1-10 scale

  // Recent Activity
  recentBreaches: boolean
  suspiciousActivity: boolean
  newAccountsOpened: number
}

export interface FraudScore {
  overallScore: number // 0-1000 scale
  riskLevel: "very_low" | "low" | "medium" | "high" | "very_high" | "critical"

  categoryScores: {
    identityTheft: number
    financialFraud: number
    socialEngineering: number
    accountTakeover: number
    investmentScams: number
    romanceScams: number
    techSupportScams: number
    phishingAttacks: number
  }

  riskFactors: {
    factor: string
    impact: number
    severity: "low" | "medium" | "high" | "critical"
    explanation: string
  }[]

  protectiveFactors: {
    factor: string
    protection: number
    explanation: string
  }[]

  vulnerabilityProfile: {
    primaryVulnerabilities: string[]
    attackVectors: string[]
    targetValue: number // How attractive you are to fraudsters
  }

  recommendations: {
    immediate: { description: string; items: string[] }
    shortTerm: { description: string; items: string[] }
    longTerm: { description: string; items: string[] }
    monitoring: { description: string; items: string[] }
  }

  trendingThreats: {
    threat: string
    relevance: number
    description: string
    prevention: string[]
  }[]
}