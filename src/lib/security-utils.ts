// src/lib/security-utils.ts
import type {
  SecurityProfile,
  PersonalizedThreatModel,
  AIRecommendation,
  FraudRiskFactors,
  FraudScore,
} from "@/types/security";

/**
 * Security calculation utilities with optimized performance
 */
export class SecurityCalculator {
  /**
   * Calculate overall risk level based on breach and social data
   */
  static calculateOverallRisk(breachData: any, socialData: any): "low" | "medium" | "high" | "critical" {
    const riskScore = this.calculateRiskScore(breachData, socialData);
    
    if (riskScore > 75) return "critical";
    if (riskScore > 50) return "high";
    if (riskScore > 25) return "medium";
    return "low";
  }

  /**
   * Calculate numeric risk score (0-100)
   */
  static calculateRiskScore(breachData: any, socialData: any): number {
    let riskScore = 0;

    // Breach data scoring
    if (breachData?.totalExposures) {
      riskScore += breachData.totalExposures * 10;
      if (breachData.sensitiveDataExposed) riskScore += 20;
    }

    // Social data scoring
    if (socialData?.profilesFound) {
      riskScore += socialData.profilesFound * 2;
      if (socialData.highRiskPlatforms) riskScore += socialData.highRiskPlatforms * 5;
    }

    return Math.min(100, riskScore);
  }

  /**
   * Calculate security score (0-100, higher is better)
   */
  static calculateSecurityScore(profile: SecurityProfile): number {
    let score = 100;

    // Deduct for breaches
    if (profile.breachData?.totalExposures) {
      score -= profile.breachData.totalExposures * 5;
      if (profile.breachData.sensitiveDataExposed) score -= 20;
    }

    // Deduct for social exposure
    if (profile.socialData?.profilesFound) {
      score -= profile.socialData.profilesFound * 2;
      if (profile.socialData.highRiskPlatforms) score -= profile.socialData.highRiskPlatforms * 5;
    }

    return Math.max(0, score);
  }

  /**
   * Identify threat vectors from breach and social data
   */
  static identifyThreatVectors(breachData: any, socialData: any): string[] {
    const vectors = new Set<string>();

    if (breachData?.totalExposures > 0) {
      vectors.add("Email-based attacks");
      vectors.add("Credential stuffing");
      vectors.add("Password spraying");
    }

    if (socialData?.profilesFound > 5) {
      vectors.add("Social engineering");
      vectors.add("Spear phishing");
      vectors.add("OSINT reconnaissance");
    }

    if (socialData?.profilesFound > 0) {
      vectors.add("AI-powered impersonation");
      vectors.add("Deepfake attacks");
    }

    return Array.from(vectors);
  }

  /**
   * Identify vulnerabilities from breach and social data
   */
  static identifyVulnerabilities(breachData: any, socialData: any): string[] {
    const vulnerabilities = [];

    if (breachData?.totalExposures > 3) {
      vulnerabilities.push("High breach exposure");
    }

    if (breachData?.sensitiveDataExposed) {
      vulnerabilities.push("Sensitive data compromised");
    }

    if (socialData?.profilesFound > 10) {
      vulnerabilities.push("Extensive digital footprint");
    }

    if (socialData?.highRiskPlatforms > 2) {
      vulnerabilities.push("High-risk platform exposure");
    }

    return vulnerabilities;
  }

  /**
   * Identify security strengths from breach and social data
   */
  static identifyStrengths(breachData: any, socialData: any): string[] {
    const strengths = [];

    if (!breachData?.totalExposures) {
      strengths.push("No known breach exposures");
    }

    if (socialData?.profilesFound < 5) {
      strengths.push("Limited digital footprint");
    }

    if (!socialData?.highRiskPlatforms) {
      strengths.push("No high-risk platform exposure");
    }

    return strengths;
  }

  /**
   * Calculate fraud score with detailed breakdown
   */
  static calculateFraudScore(factors: FraudRiskFactors): FraudScore {
    let score = 0;
    const riskFactors: string[] = [];
    const protectiveFactors: string[] = [];

    // Email breach risk (0-30 points)
    const breachScore = Math.min(factors.emailBreaches * 5, 30);
    score += breachScore;
    if (factors.emailBreaches > 0) {
      riskFactors.push(`${factors.emailBreaches} data breach(es) found`);
    } else {
      protectiveFactors.push("No known data breaches");
    }

    // Social exposure (0-25 points)
    const socialScore = Math.min(factors.socialExposure * 3, 25);
    score += socialScore;
    if (factors.socialExposure > 5) {
      riskFactors.push("High social media exposure");
    }

    // Password security (0-20 points)
    if (factors.passwordReuse) {
      score += 20;
      riskFactors.push("Password reuse detected");
    } else {
      protectiveFactors.push("Unique passwords used");
    }

    // Two-factor authentication (-10 points if enabled)
    if (factors.twoFactorEnabled) {
      score -= 10;
      protectiveFactors.push("Two-factor authentication enabled");
    } else {
      score += 10;
      riskFactors.push("Two-factor authentication not enabled");
    }

    // Public personal information (0-15 points)
    const personalInfoScore = Math.min(factors.publicPersonalInfo * 2, 15);
    score += personalInfoScore;
    if (factors.publicPersonalInfo > 5) {
      riskFactors.push("Extensive personal information publicly available");
    }

    // Demographic and location risk (0-10 points each)
    const demographicPoints = factors.demographicRisk === "high" ? 10 : factors.demographicRisk === "medium" ? 5 : 0;
    const locationPoints = factors.locationRisk === "high" ? 10 : factors.locationRisk === "medium" ? 5 : 0;
    score += demographicPoints + locationPoints;

    // Ensure score is between 0-100
    score = Math.max(0, Math.min(100, score));

    // Calculate risk level
    let riskLevel: "low" | "medium" | "high" | "critical";
    if (score < 25) riskLevel = "low";
    else if (score < 50) riskLevel = "medium";
    else if (score < 75) riskLevel = "high";
    else riskLevel = "critical";

    // Calculate breakdown scores
    const breakdown = {
      identityTheft: Math.min(100, score + factors.publicPersonalInfo * 3),
      financialFraud: Math.min(100, score + factors.emailBreaches * 4),
      socialEngineering: Math.min(100, score + factors.socialExposure * 4),
      accountTakeover: Math.min(100, score + (factors.passwordReuse ? 20 : 0)),
    };

    const recommendations = [
      "Enable two-factor authentication on all important accounts",
      "Use a password manager with unique passwords",
      "Review and tighten social media privacy settings",
      "Monitor your credit report regularly",
      "Be cautious of unsolicited communications",
      "Keep personal information private online",
    ];

    const trendingThreats = factors.recentScamTrends;

    return {
      overallScore: Math.round(score),
      riskLevel,
      breakdown,
      riskFactors,
      protectiveFactors,
      recommendations,
      trendingThreats,
    };
  }

  /**
   * Generate personalized threat model
   */
  static async generatePersonalizedThreatModel(profile: SecurityProfile): Promise<PersonalizedThreatModel> {
    const primaryThreats = this.identifyPrimaryThreats(profile);
    const attackScenarios = this.generateAttackScenarios(profile);
    const riskFactors = this.identifyRiskFactors(profile);

    return {
      primaryThreats,
      attackScenarios,
      riskFactors,
    };
  }

  /**
   * Generate personalized recommendations
   */
  static async generatePersonalizedRecommendations(
    profile: SecurityProfile,
    threatModel: PersonalizedThreatModel
  ): Promise<AIRecommendation[]> {
    const recommendations: AIRecommendation[] = [];

    // Immediate actions
    if (profile.breachData?.totalExposures > 0) {
      recommendations.push({
        category: "immediate",
        priority: "critical",
        title: "Change Compromised Passwords",
        description: "Immediately change passwords for all accounts using exposed credentials",
        actionSteps: [
          "Identify all accounts using exposed email/password combinations",
          "Generate unique, strong passwords for each account",
          "Enable two-factor authentication where available",
        ],
        timeframe: "24-48 hours",
        difficulty: "medium",
        impact: "high",
        resources: ["Password manager", "Two-factor authentication apps"],
      });
    }

    // Short-term improvements
    recommendations.push({
      category: "short_term",
      priority: "high",
      title: "Implement Password Manager",
      description: "Use a password manager to generate and store unique passwords",
      actionSteps: [
        "Choose a reputable password manager",
        "Import existing passwords",
        "Generate new unique passwords for all accounts",
      ],
      timeframe: "1-2 weeks",
      difficulty: "easy",
      impact: "high",
      resources: ["1Password", "LastPass", "Bitwarden"],
    });

    // Long-term strategy
    recommendations.push({
      category: "long_term",
      priority: "medium",
      title: "Enhance Social Media Privacy",
      description: "Reduce digital footprint and improve privacy settings",
      actionSteps: [
        "Review and update privacy settings on all social platforms",
        "Remove or limit personal information visible to public",
        "Consider deactivating unused accounts",
      ],
      timeframe: "30-90 days",
      difficulty: "medium",
      impact: "medium",
      resources: ["Platform privacy guides", "Privacy checkup tools"],
    });

    // Ongoing monitoring
    recommendations.push({
      category: "ongoing",
      priority: "medium",
      title: "Regular Security Monitoring",
      description: "Monitor accounts and implement ongoing security practices",
      actionSteps: [
        "Set up account alerts for suspicious activity",
        "Regularly review account statements and credit reports",
        "Stay informed about new security threats",
      ],
      timeframe: "Ongoing",
      difficulty: "easy",
      impact: "medium",
      resources: ["Credit monitoring services", "Security news sources"],
    });

    return recommendations;
  }

  // Private helper methods

  private static identifyPrimaryThreats(profile: SecurityProfile): string[] {
    const threats = new Set<string>();

    if (profile.breachData?.totalExposures > 0) {
      threats.add("Credential-based attacks");
      threats.add("Account takeover");
    }

    if (profile.socialData?.profilesFound > 5) {
      threats.add("Social engineering");
      threats.add("Identity theft");
    }

    if (profile.vulnerabilities.includes("Sensitive data compromised")) {
      threats.add("Financial fraud");
      threats.add("Identity impersonation");
    }

    return Array.from(threats);
  }

  private static generateAttackScenarios(profile: SecurityProfile): PersonalizedThreatModel["attackScenarios"] {
    const scenarios = [];

    if (profile.breachData?.totalExposures > 0) {
      scenarios.push({
        scenario: "Credential stuffing attack",
        likelihood: profile.breachData.totalExposures > 3 ? "high" : "medium",
        impact: profile.breachData.sensitiveDataExposed ? "high" : "medium",
        description: "Attackers use exposed credentials to attempt access to other accounts",
        prevention: ["Use unique passwords", "Enable two-factor authentication", "Monitor for suspicious login attempts"],
      });
    }

    if (profile.socialData?.profilesFound > 5) {
      scenarios.push({
        scenario: "Social engineering attack",
        likelihood: "medium",
        impact: "high",
        description: "Attackers use publicly available information to manipulate or deceive",
        prevention: ["Limit personal information sharing", "Be cautious of unsolicited requests", "Verify identities before sharing information"],
      });
    }

    return scenarios;
  }

  private static identifyRiskFactors(profile: SecurityProfile): PersonalizedThreatModel["riskFactors"] {
    const factors = [];

    if (profile.vulnerabilities.length > 0) {
      factors.push({
        factor: "Multiple vulnerabilities present",
        severity: profile.riskLevel === "critical" ? "critical" : "high",
        explanation: `Found ${profile.vulnerabilities.length} security vulnerabilities`,
        mitigation: ["Address immediate vulnerabilities first", "Implement layered security controls"],
      });
    }

    if (profile.breachData?.totalExposures > 3) {
      factors.push({
        factor: "High breach exposure",
        severity: "high",
        explanation: "Multiple data breaches increase attack surface",
        mitigation: ["Change all exposed passwords", "Monitor accounts for suspicious activity"],
      });
    }

    return factors;
  }
}

/**
 * Data validation utilities
 */
export class DataValidator {
  /**
   * Validate email format
   */
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate security profile data
   */
  static validateSecurityProfile(profile: any): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!profile.email || !this.isValidEmail(profile.email)) {
      errors.push("Valid email is required");
    }

    if (!profile.name || profile.name.trim().length === 0) {
      errors.push("Name is required");
    }

    if (typeof profile.riskLevel !== "string" || ["low", "medium", "high", "critical"].indexOf(profile.riskLevel) === -1) {
      errors.push("Valid risk level is required");
    }

    if (!Array.isArray(profile.threatVectors)) {
      errors.push("Threat vectors must be an array");
    }

    if (!Array.isArray(profile.vulnerabilities)) {
      errors.push("Vulnerabilities must be an array");
    }

    if (!Array.isArray(profile.strengths)) {
      errors.push("Strengths must be an array");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Sanitize user input
   */
  static sanitizeInput(input: string): string {
    return input.trim().replace(/[<>\"'&]/g, "");
  }
}

/**
 * Performance monitoring utilities
 */
export class PerformanceMonitor {
  private static timers = new Map<string, number>();

  /**
   * Start timing an operation
   */
  static startTimer(operation: string): void {
    this.timers.set(operation, Date.now());
  }

  /**
   * End timing and return duration
   */
  static endTimer(operation: string): number {
    const startTime = this.timers.get(operation);
    if (!startTime) return 0;

    const duration = Date.now() - startTime;
    this.timers.delete(operation);
    return duration;
  }

  /**
   * Measure async operation performance
   */
  static async measureAsync<T>(operation: string, fn: () => Promise<T>): Promise<T> {
    this.startTimer(operation);
    try {
      const result = await fn();
      const duration = this.endTimer(operation);
      console.log(`Performance: ${operation} completed in ${duration}ms`);
      return result;
    } catch (error) {
      const duration = this.endTimer(operation);
      console.error(`Performance: ${operation} failed after ${duration}ms`);
      throw error;
    }
  }
}

/**
 * Error handling utilities
 * Provides standardized error logging and formatting
 */
export const errorManager = {
  handleError(error: unknown, context: string): void {
    console.error(`[${context}] Error:`, error);
  },
  
  formatError(error: unknown): { message: string } {
    if (error instanceof Error) {
      return { message: error.message };
    }
    return { message: "An unexpected error occurred" };
  }
};

export async function withErrorHandling<T>(
  fn: () => Promise<T>,
  context: string
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    errorManager.handleError(error, context);
    throw error;
  }
}