// src/lib/security-utils.ts
import type {
  SecurityProfile,
  PersonalizedThreatModel,
  AIRecommendation,
  FraudRiskFactors, 
  FraudScore, 
} from "@/src/lib/interfaces";
import { errorManager, withErrorHandling } from "./error-handler";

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
    const riskFactors: FraudScore["riskFactors"] = [];
    const protectiveFactors: FraudScore["protectiveFactors"] = [];

    // Email breach risk (0-30 points)
    const breachScore = Math.min(factors.emailBreaches * 5, 30);
    score += breachScore;
    if (factors.emailBreaches > 0) {
      riskFactors.push({
        factor: "Data Breach Exposure",
        impact: breachScore,
        severity: factors.emailBreaches > 5 ? "high" : "medium",
        explanation: `${factors.emailBreaches} data breach(es) found associated with your identity.`
      });
    } else {
      protectiveFactors.push({
        factor: "No Data Breaches",
        protection: 30,
        explanation: "No known data breaches were found for your email address."
      });
    }

    // Social exposure (0-25 points)
    const socialScore = Math.min(factors.socialMediaExposure * 3, 25);
    score += socialScore;
    if (factors.socialMediaExposure > 5) {
      riskFactors.push({
        factor: "Social Media Footprint",
        impact: socialScore,
        severity: "medium",
        explanation: "Extensive social media presence increases your digital attack surface."
      });
    }

    // Password security (0-20 points)
    if (factors.passwordReuse) {
      score += 20;
      riskFactors.push({
        factor: "Password Reuse",
        impact: 20,
        severity: "high",
        explanation: "Using the same password across multiple services leads to cascading account takeovers."
      });
    } else {
      protectiveFactors.push({
        factor: "Unique Passwords",
        protection: 20,
        explanation: "You appear to follow good password hygiene by using unique credentials."
      });
    }

    // Two-factor authentication (-10 points if enabled)
    if (factors.twoFactorEnabled) {
      score -= 10;
      protectiveFactors.push({
        factor: "2FA Protection",
        protection: 10,
        explanation: "Two-factor authentication provides a critical second layer of defense."
      });
    } else {
      score += 10;
      riskFactors.push({
        factor: "Missing 2FA",
        impact: 10,
        severity: "high",
        explanation: "Accounts without 2FA are significantly more vulnerable to unauthorized access."
      });
    }

    // Public personal information (0-15 points)
    const personalInfoScore = Math.min(factors.personalInfoPublic * 2, 15);
    score += personalInfoScore;
    if (factors.personalInfoPublic > 5) {
      riskFactors.push({
        factor: "Public PII",
        impact: personalInfoScore,
        severity: "medium",
        explanation: "A high volume of personal information is publicly accessible."
      });
    }

    // Overall score normalized to 0-1000 scale as per FraudScore interface
    let finalScore = Math.max(0, Math.min(100, score)) * 10;

    // Calculate risk level
    let riskLevel: FraudScore["riskLevel"];
    if (finalScore < 200) riskLevel = "very_low";
    else if (finalScore < 400) riskLevel = "low";
    else if (finalScore < 600) riskLevel = "medium";
    else if (finalScore < 800) riskLevel = "high";
    else if (finalScore < 900) riskLevel = "very_high";
    else riskLevel = "critical";

    // Calculate breakdown scores
    const categoryScores = {
      identityTheft: Math.min(1000, finalScore + factors.personalInfoPublic * 30),
      financialFraud: Math.min(1000, finalScore + factors.emailBreaches * 40),
      socialEngineering: Math.min(1000, finalScore + factors.socialMediaExposure * 40),
      accountTakeover: Math.min(1000, finalScore + (factors.passwordReuse ? 200 : 0)),
      investmentScams: Math.round(finalScore * 0.8),
      romanceScams: Math.round(finalScore * 0.7),
      techSupportScams: Math.round(finalScore * 0.6),
      phishingAttacks: Math.round(finalScore * 0.9),
    };

    const immediateItems: string[] = [];
    const shortTermItems: string[] = [];
    const longTermItems: string[] = [];
    const monitoringItems: string[] = [];

    // Populate Immediate Actions
    if (factors.passwordReuse) immediateItems.push("Change reused passwords immediately and adopt a unique password strategy.");
    if (!factors.twoFactorEnabled) immediateItems.push("Enable Two-Factor Authentication (2FA) on all financial and identity-critical accounts.");
    if (factors.financialDataExposed || factors.creditCardInBreaches) immediateItems.push("Contact credit bureaus to freeze your credit reports and prevent identity theft.");
    if (factors.recentBreaches) immediateItems.push("Review unauthorized access logs for recently breached services associated with your email.");
    if (factors.suspiciousActivity) immediateItems.push("Terminate all active sessions on your primary email and social media accounts to force re-authentication.");
    if (factors.bankingInfoPublic) immediateItems.push("Contact your bank to request new account identifiers and enable 'verbal passcodes' for phone interactions.");
    if (immediateItems.length === 0) immediateItems.push("Review your general security baseline and verify existing account recovery options.");

    // Populate Short-Term Actions
    if (factors.socialMediaExposure > 5 || factors.personalInfoPublic > 3) shortTermItems.push("Audit social media privacy settings to restrict public visibility of personal identifiers.");
    shortTermItems.push("Investigate the specific nature of your exposures on haveibeenpwned.com to understand what data was leaked.");
    if (factors.deviceSecurity < 7) shortTermItems.push("Audit your device security settings, enable full-disk encryption, and verify all OS updates are applied.");
    if (factors.onlineShoppingFrequency === "frequent") shortTermItems.push("Use virtual card numbers (offered by many banks) for online purchases to isolate merchant data leaks.");
    if (factors.ageGroup === '65+') shortTermItems.push("Enable 'Silence Unknown Callers' and appoint a trusted family member to review technical support requests.");

    // Populate Long-Term Strategy
    longTermItems.push("Establish a routine to monitor your credit reports and financial statements at least quarterly.");
    if (factors.securityAwareness < 7 || factors.scamAwareness < 7) longTermItems.push("Complete a Cybersecurity Awareness training module to recognize sophisticated social engineering.");
    if (factors.incomeLevel === "high") longTermItems.push("Consider investing in a dedicated identity theft monitoring and restoration service.");
    longTermItems.push("Develop a 'family safe-word' protocol to defend against AI-driven voice cloning and emergency scams.");
    if (factors.socialTrust > 7) longTermItems.push("Practice 'Zero Trust' for all digital interactions—independently verify any request for money or data.");

    // Populate Ongoing Monitoring
    monitoringItems.push("Enable real-time transaction alerts for all bank accounts and credit cards to detect unauthorized charges.");
    if (factors.creditCardInBreaches) monitoringItems.push("Activate dark web monitoring services specifically for your sensitive financial identifiers.");
    if (factors.internetUsage === "heavy" || factors.onlineShoppingFrequency === "frequent") monitoringItems.push("Regularly review third-party app permissions and active login sessions across your primary platforms.");
    if (factors.newAccountsOpened > 2) monitoringItems.push("Set up monthly recurring calendar alerts to review the 'New Inquiries' section of your credit report.");

    const recommendations = {
      immediate: { description: "High-priority actions to halt active exploitation and secure compromised credentials.", items: immediateItems },
      shortTerm: { description: "Tactical configuration changes to minimize your attack surface and enhance digital hygiene.", items: shortTermItems },
      longTerm: { description: "Strategic behavioral shifts designed to provide defense-in-depth against evolving threats.", items: longTermItems },
      monitoring: { description: "Automated oversight and recurring audits to maintain long-term security visibility.", items: monitoringItems }
    };

    const trendingThreats = [
      {
        threat: "AI Voice Cloning",
        relevance: 80,
        description: "Scammers using AI to impersonate loved ones.",
        prevention: ["Establish a family safe-word"]
      }
    ];

    return {
      overallScore: Math.round(finalScore),
      riskLevel,
      categoryScores,
      riskFactors,
      protectiveFactors,
      vulnerabilityProfile: {
        primaryVulnerabilities: ["Data Exposure", "Identity Fragmentation"],
        attackVectors: ["Credential Stuffing", "Social Engineering"],
        targetValue: factors.emailBreaches * 5
      },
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
        description: `Your identity has been flagged in ${profile.breachData.totalExposures} historical breaches. We detected high-risk credential leaks that could lead to cascading account takeovers.`,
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

    // Specific PII triggers
    const exposedTypes = (profile.breachData?.dataTypesExposed || []).map((t: string) => t.toLowerCase());
    if (exposedTypes.includes("phone") || exposedTypes.includes("mobile")) {
      recommendations.push({
        category: "immediate",
        priority: "high",
        title: "Enable Port-Out Protection",
        description: "Your phone number is exposed in public data leaks, making you vulnerable to SIM-swapping. Attackers can hijack your SMS-based 2FA tokens.",
        actionSteps: [
          "Contact your mobile carrier to set a specific 'Transfer PIN'",
          "Migrate SMS-based 2FA to an app like Google Authenticator",
          "Consider a hardware security key for primary identity accounts"
        ],
        timeframe: "48 hours",
        difficulty: "medium",
        impact: "high"
      });
    }

    // Short-term improvements
    recommendations.push({
      category: "short_term",
      priority: "high",
      title: "Implement Password Manager",
      description: "Stop relying on memory for credentials. Modern attack patterns use automated scraping of breached databases to guess reused passwords across your digital footprint.",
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
    if (profile.socialData?.profilesFound > 5) {
      recommendations.push({
      category: "long_term",
      priority: "medium",
      title: "Aggressive Digital Footprint Reduction",
      description: `With ${profile.socialData.profilesFound} social profiles found, your digital identity is highly reconstructible. This provides attackers with context for personalized phishing lures.`,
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
    }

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
    const scenarios: PersonalizedThreatModel["attackScenarios"] = [];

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
    const factors: PersonalizedThreatModel["riskFactors"] = [];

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
 * Utilities for normalizing and standardizing raw security data for UI display
 */
export class SecurityDataNormalizer {
  private static DATA_TYPE_PATTERNS = [
    { pattern: /email/i, label: "Email" },
    { pattern: /pass|pwd/i, label: "Password" },
    { pattern: /username/i, label: "Username" },
    { pattern: /name/i, label: "Name" },
    { pattern: /phone|mobile/i, label: "Phone Number" },
    { pattern: /^ip$|ip[_ ]?address|ip\d/i, label: "IP Address" },
    { pattern: /geo|location|zip|postal|state|city|country|address/i, label: "Location" },
    { pattern: /^id$|account[ _]id/i, label: "Account ID" },
    { pattern: /gender/i, label: "Gender" },
    { pattern: /dob|birth/i, label: "Date of Birth" },
    { pattern: /social/i, label: "Social Media Profile" },
    { pattern: /token/i, label: "Auth Token" },
    { pattern: /job/i, label: "Job Title" },
    { pattern: /employ/i, label: "Employer" },
    { pattern: /browser|agent/i, label: "Browser Info" },
    { pattern: /salutation/i, label: "Salutation" },
    { pattern: /skill|proficiency/i, label: "Skills" },
    { pattern: /interest|hobby|favorite/i, label: "Interests" },
    { pattern: /credit card|ssn|social security/i, label: "Sensitive PII" },
  ];

  /**
   * Maps raw data field names to clean, user-friendly labels
   */
  static standardizeDataType(type: string): string {
    const cleaned = type.trim();
    for (const { pattern, label } of this.DATA_TYPE_PATTERNS) {
      if (pattern.test(cleaned)) return label;
    }
    // Fallback: Title case and replace underscores
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).replace(/_/g, " ");
  }

  /**
   * Standardizes various date formats (YYYY, YYYY-MM, ISO) into "MMM YYYY"
   */
  static standardizeDate(dateStr: any): string {
    if (!dateStr || dateStr === "Recently detected") return "Recently detected";
    const str = String(dateStr);
    
    // Handle YYYY-MM
    if (/^\d{4}-\d{2}$/.test(str)) {
      const [year, month] = str.split('-');
      const d = new Date(parseInt(year), parseInt(month) - 1);
      return d.toLocaleString('en-US', { month: 'short', year: 'numeric' });
    }
    // Handle YYYY
    if (/^\d{4}$/.test(str)) return str;

    const date = new Date(str);
    return isNaN(date.getTime()) ? str : date.toLocaleString('en-US', { month: 'short', year: 'numeric' });
  }
}

export { errorManager, withErrorHandling };