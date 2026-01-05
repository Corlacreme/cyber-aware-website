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