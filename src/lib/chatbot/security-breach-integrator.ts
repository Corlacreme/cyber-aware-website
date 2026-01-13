// src/lib/chatbot/security-breach-integrator.ts
// Security breach analysis integration with existing services

import { BreachAnalysisRequest, BreachAnalysisResult, BreachDetail } from '@/src/lib/interfaces/chatbot';
import { SecurityProfile, AIRecommendation, PersonalizedThreatModel } from '@/src/lib/interfaces/security';
import { chatbotErrorHandler } from './error-handler';

export class SecurityBreachIntegrator {
  private haveIBeenPwnedApiKey: string;
  private dehashedApiKey: string;
  private leakCheckApiKey: string;
  private rateLimiter: Map<string, number[]>;
  private maxRequestsPerMinute: number;

  constructor() {
    this.haveIBeenPwnedApiKey = process.env.HIBP_API_KEY || '';
    this.dehashedApiKey = process.env.DEHASHED_API_KEY || '';
    this.leakCheckApiKey = process.env.LEAKCHECK_API_KEY || '';
    this.rateLimiter = new Map();
    this.maxRequestsPerMinute = 60; // Conservative rate limiting
  }

  /**
   * Analyze email for security breaches across multiple services
   */
  async analyzeBreach(email: string, analysisType: 'comprehensive' | 'quick' | 'detailed' = 'comprehensive'): Promise<BreachAnalysisResult> {
    const startTime = Date.now();
    
    try {
      // Rate limiting check
      if (!this.checkRateLimit(email)) {
        throw new Error('Rate limit exceeded. Please wait before making another request.');
      }

      // Validate email format
      if (!this.isValidEmail(email)) {
        throw new Error('Invalid email format');
      }

      // Initialize result structure
      const result: BreachAnalysisResult = {
        email,
        hasBreaches: false,
        breachCount: 0,
        breaches: [],
        securityProfile: this.createEmptySecurityProfile(email),
        threatModel: this.createEmptyThreatModel(),
        recommendations: [],
        riskScore: 0,
        affectedServices: []
      };

      // Perform analysis based on type
      switch (analysisType) {
        case 'comprehensive':
          await this.performComprehensiveAnalysis(email, result);
          break;
        case 'quick':
          await this.performQuickAnalysis(email, result);
          break;
        case 'detailed':
          await this.performDetailedAnalysis(email, result);
          break;
      }

      // Generate security profile and recommendations
      this.generateSecurityProfile(result);
      this.generateThreatModel(result);
      this.generateRecommendations(result);

      // Calculate risk score
      result.riskScore = this.calculateRiskScore(result);

      console.log(`Breach analysis completed in ${Date.now() - startTime}ms`);
      return result;

    } catch (error) {
      chatbotErrorHandler.handleError(error, 'security-breach-integrator', 'breach-analysis');
      throw error;
    }
  }

  /**
   * Perform comprehensive breach analysis using all available services
   */
  private async performComprehensiveAnalysis(email: string, result: BreachAnalysisResult): Promise<void> {
    const services = [
      { name: 'HaveIBeenPwned', check: () => this.checkHaveIBeenPwned(email) },
      { name: 'DeHashed', check: () => this.checkDeHashed(email) },
      { name: 'LeakCheck', check: () => this.checkLeakCheck(email) }
    ];

    const promises = services.map(async (service) => {
      try {
        const breaches = await service.check();
        if (breaches && breaches.length > 0) {
          result.breaches.push(...breaches);
          result.affectedServices.push(service.name);
        }
      } catch (error) {
        console.warn(`Failed to check ${service.name}:`, error);
      }
    });

    await Promise.allSettled(promises);
  }

  /**
   * Perform quick breach analysis using only HaveIBeenPwned
   */
  private async performQuickAnalysis(email: string, result: BreachAnalysisResult): Promise<void> {
    try {
      const breaches = await this.checkHaveIBeenPwned(email);
      if (breaches && breaches.length > 0) {
        result.breaches.push(...breaches);
        result.affectedServices.push('HaveIBeenPwned');
      }
    } catch (error) {
      console.warn('Quick analysis failed:', error);
    }
  }

  /**
   * Perform detailed analysis with enhanced data collection
   */
  private async performDetailedAnalysis(email: string, result: BreachAnalysisResult): Promise<void> {
    await this.performComprehensiveAnalysis(email, result);
    
    // Add detailed analysis for each breach
    for (const breach of result.breaches) {
      breach.description = await this.getDetailedBreachInfo(breach.name);
    }
  }

  /**
   * Check HaveIBeenPwned for breaches
   */
  private async checkHaveIBeenPwned(email: string): Promise<BreachDetail[]> {
    if (!this.haveIBeenPwnedApiKey) {
      throw new Error('HaveIBeenPwned API key not configured');
    }

    try {
      const response = await fetch(`https://haveibeenpwned.com/api/v3/breachedaccount/${encodeURIComponent(email)}`, {
        headers: {
          'hibp-api-key': this.haveIBeenPwnedApiKey,
          'User-Agent': 'CyberAware-Chatbot'
        }
      });

      if (!response.ok) {
        if (response.status === 404) {
          return []; // No breaches found
        }
        throw new Error(`HaveIBeenPwned API error: ${response.status}`);
      }

      const data = await response.json();
      return data.map((breach: any) => ({
        name: breach.Name || breach.Title || 'Unknown Breach',
        date: breach.BreachDate || new Date().toISOString(),
        exposedData: breach.DataClasses || [],
        description: breach.Description || 'Data breach detected',
        source: 'HaveIBeenPwned',
        isActive: breach.IsVerified || true,
        recommendedActions: this.getRecommendedActions(breach.DataClasses || [])
      }));

    } catch (error) {
      console.error('HaveIBeenPwned check failed:', error);
      throw error;
    }
  }

  /**
   * Check DeHashed for breaches
   */
  private async checkDeHashed(email: string): Promise<BreachDetail[]> {
    if (!this.dehashedApiKey) {
      throw new Error('DeHashed API key not configured');
    }

    try {
      const response = await fetch('https://api.dehashed.com/search', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.dehashedApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query: `email:${email}`,
          size: 100
        })
      });

      if (!response.ok) {
        throw new Error(`DeHashed API error: ${response.status}`);
      }

      const data = await response.json();
      const breaches = new Map<string, BreachDetail>();

      data.entries?.forEach((entry: any) => {
        const breachName = entry.encrypted_string || 'Unknown Breach';
        if (!breaches.has(breachName)) {
          breaches.set(breachName, {
            name: breachName,
            date: entry.date || new Date().toISOString(),
            exposedData: this.extractExposedData(entry),
            description: `Data found in ${breachName}`,
            source: 'DeHashed',
            isActive: true,
            recommendedActions: this.getRecommendedActions(this.extractExposedData(entry))
          });
        }
      });

      return Array.from(breaches.values());

    } catch (error) {
      console.error('DeHashed check failed:', error);
      throw error;
    }
  }

  /**
   * Check LeakCheck for breaches
   */
  private async checkLeakCheck(email: string): Promise<BreachDetail[]> {
    if (!this.leakCheckApiKey) {
      throw new Error('LeakCheck API key not configured');
    }

    try {
      const response = await fetch('https://leakcheck.io/api/public', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          key: this.leakCheckApiKey
        })
      });

      if (!response.ok) {
        throw new Error(`LeakCheck API error: ${response.status}`);
      }

      const data = await response.json();
      if (!data.found || data.found === 0) {
        return [];
      }

      return data.result.map((result: any) => ({
        name: result.source || 'Unknown Source',
        date: result.date || new Date().toISOString(),
        exposedData: result.fields || [],
        description: `Data leaked from ${result.source}`,
        source: 'LeakCheck',
        isActive: true,
        recommendedActions: this.getRecommendedActions(result.fields || [])
      }));

    } catch (error) {
      console.error('LeakCheck check failed:', error);
      throw error;
    }
  }

  /**
   * Get detailed breach information
   */
  private async getDetailedBreachInfo(breachName: string): Promise<string> {
    try {
      const response = await fetch(`https://haveibeenpwned.com/api/v3/breach/${encodeURIComponent(breachName)}`, {
        headers: {
          'hibp-api-key': this.haveIBeenPwnedApiKey,
          'User-Agent': 'CyberAware-Chatbot'
        }
      });

      if (!response.ok) {
        return 'Detailed information not available';
      }

      const data = await response.json();
      return data.Description || data.description || 'Detailed information not available';

    } catch (error) {
      console.warn(`Failed to get details for ${breachName}:`, error);
      return 'Detailed information not available';
    }
  }

  /**
   * Extract exposed data from DeHashed entry
   */
  private extractExposedData(entry: any): string[] {
    const exposedData: string[] = [];
    
    if (entry.email) exposedData.push('Email');
    if (entry.password) exposedData.push('Password');
    if (entry.name) exposedData.push('Name');
    if (entry.address) exposedData.push('Address');
    if (entry.phone) exposedData.push('Phone');
    if (entry.credit_card) exposedData.push('Credit Card');
    if (entry.ssn) exposedData.push('SSN');
    
    return exposedData.length > 0 ? exposedData : ['Unknown Data'];
  }

  /**
   * Get recommended actions based on exposed data
   */
  private getRecommendedActions(exposedData: string[]): string[] {
    const actions: string[] = [];
    
    if (exposedData.includes('Password')) {
      actions.push('Change your password immediately');
      actions.push('Enable two-factor authentication');
    }
    
    if (exposedData.includes('Email')) {
      actions.push('Monitor for phishing attempts');
      actions.push('Consider using a different email for sensitive accounts');
    }
    
    if (exposedData.includes('Credit Card')) {
      actions.push('Contact your bank to monitor for fraud');
      actions.push('Consider getting a new credit card');
    }
    
    if (exposedData.includes('SSN')) {
      actions.push('Monitor your credit reports');
      actions.push('Consider placing a fraud alert on your credit');
    }
    
    if (exposedData.includes('Phone')) {
      actions.push('Be cautious of suspicious calls');
      actions.push('Consider changing your phone number if necessary');
    }

    return actions.length > 0 ? actions : ['Monitor your accounts for suspicious activity'];
  }

  /**
   * Generate security profile based on breach analysis
   */
  private generateSecurityProfile(result: BreachAnalysisResult): void {
    const profile: SecurityProfile = {
      email: result.email,
      name: result.email.split('@')[0], // Extract name from email
      breachData: {
        totalBreaches: result.breachCount,
        affectedServices: result.affectedServices,
        lastBreachDate: this.getLastBreachDate(result.breaches)
      },
      socialData: null,
      riskLevel: this.calculateRiskLevel(result.riskScore),
      threatVectors: this.identifyThreatVectors(result.breaches),
      vulnerabilities: this.identifyVulnerabilities(result.breaches),
      strengths: this.identifyStrengths(result.breaches)
    };

    result.securityProfile = profile;
  }

  /**
   * Generate personalized threat model
   */
  private generateThreatModel(result: BreachAnalysisResult): void {
    const threatModel: PersonalizedThreatModel = {
      primaryThreats: this.identifyPrimaryThreats(result.breaches),
      attackScenarios: this.generateAttackScenarios(result.breaches),
      riskFactors: this.identifyRiskFactors(result.breaches)
    };

    result.threatModel = threatModel;
  }

  /**
   * Generate security recommendations
   */
  private generateRecommendations(result: BreachAnalysisResult): void {
    const recommendations: AIRecommendation[] = [];
    
    // Immediate recommendations
    if (result.hasBreaches) {
      recommendations.push({
        category: 'immediate',
        priority: 'critical',
        title: 'Secure Your Accounts',
        description: 'Your email has been found in data breaches. Take immediate action to secure your accounts.',
        actionSteps: [
          'Change passwords for all accounts using this email',
          'Enable two-factor authentication where available',
          'Monitor financial accounts for suspicious activity',
          'Consider using a password manager'
        ],
        timeframe: 'Within 24 hours',
        difficulty: 'medium',
        impact: 'high'
      });
    }

    // Long-term recommendations
    recommendations.push({
      category: 'long_term',
      priority: 'medium',
      title: 'Improve Security Posture',
      description: 'Implement long-term security measures to prevent future breaches.',
      actionSteps: [
        'Use unique passwords for each account',
        'Regularly monitor for new breaches',
        'Enable security notifications',
        'Stay informed about security best practices'
      ],
      timeframe: 'Within 1 month',
      difficulty: 'easy',
      impact: 'medium'
    });

    result.recommendations = recommendations;
  }

  /**
   * Calculate overall risk score
   */
  private calculateRiskScore(result: BreachAnalysisResult): number {
    let score = 0;
    
    // Base score for having breaches
    if (result.hasBreaches) {
      score += 30;
    }
    
    // Score based on number of breaches
    score += Math.min(result.breachCount * 10, 40);
    
    // Score based on exposed data sensitivity
    const sensitiveData = result.breaches.flatMap(b => b.exposedData);
    if (sensitiveData.includes('Password')) score += 20;
    if (sensitiveData.includes('Credit Card')) score += 25;
    if (sensitiveData.includes('SSN')) score += 30;
    if (sensitiveData.includes('Phone')) score += 10;

    return Math.min(score, 100);
  }

  /**
   * Calculate risk level from score
   */
  private calculateRiskLevel(score: number): 'low' | 'medium' | 'high' | 'critical' {
    if (score >= 80) return 'critical';
    if (score >= 60) return 'high';
    if (score >= 30) return 'medium';
    return 'low';
  }

  /**
   * Identify threat vectors from breaches
   */
  private identifyThreatVectors(breaches: BreachDetail[]): string[] {
    const vectors = new Set<string>();
    
    for (const breach of breaches) {
      if (breach.exposedData.includes('Password')) {
        vectors.add('Credential Stuffing');
      }
      if (breach.exposedData.includes('Email')) {
        vectors.add('Phishing Attacks');
      }
      if (breach.exposedData.includes('Credit Card')) {
        vectors.add('Financial Fraud');
      }
      if (breach.exposedData.includes('SSN')) {
        vectors.add('Identity Theft');
      }
    }
    
    return Array.from(vectors);
  }

  /**
   * Identify vulnerabilities from breaches
   */
  private identifyVulnerabilities(breaches: BreachDetail[]): string[] {
    const vulnerabilities = new Set<string>();
    
    for (const breach of breaches) {
      if (breach.exposedData.includes('Password')) {
        vulnerabilities.add('Weak Password Security');
      }
      if (breach.exposedData.includes('Email')) {
        vulnerabilities.add('Email Exposure');
      }
      if (breach.exposedData.includes('Credit Card')) {
        vulnerabilities.add('Financial Data Exposure');
      }
      if (breach.exposedData.includes('SSN')) {
        vulnerabilities.add('Identity Information Exposure');
      }
    }
    
    return Array.from(vulnerabilities);
  }

  /**
   * Identify security strengths
   */
  private identifyStrengths(breaches: BreachDetail[]): string[] {
    const strengths: string[] = [];
    
    if (breaches.length === 0) {
      strengths.push('No known breaches detected');
    }
    
    // Check for positive indicators
    strengths.push('Awareness of breach monitoring');
    strengths.push('Proactive security analysis');
    
    return strengths;
  }

  /**
   * Identify primary threats
   */
  private identifyPrimaryThreats(breaches: BreachDetail[]): string[] {
    const threats = new Set<string>();
    
    for (const breach of breaches) {
      if (breach.exposedData.includes('Password')) {
        threats.add('Account Takeover');
      }
      if (breach.exposedData.includes('Email')) {
        threats.add('Phishing and Social Engineering');
      }
      if (breach.exposedData.includes('Credit Card')) {
        threats.add('Financial Fraud');
      }
      if (breach.exposedData.includes('SSN')) {
        threats.add('Identity Theft');
      }
    }
    
    return Array.from(threats);
  }

  /**
   * Generate attack scenarios
   */
  private generateAttackScenarios(breaches: BreachDetail[]): any[] {
    const scenarios: any[] = [];
    
    for (const breach of breaches) {
      if (breach.exposedData.includes('Password')) {
        scenarios.push({
          scenario: 'Credential Stuffing Attack',
          likelihood: 'high',
          impact: 'high',
          description: 'Attackers use leaked credentials to attempt access to other accounts',
          prevention: ['Use unique passwords', 'Enable 2FA', 'Monitor for suspicious login attempts']
        });
      }
      
      if (breach.exposedData.includes('Email')) {
        scenarios.push({
          scenario: 'Targeted Phishing Campaign',
          likelihood: 'medium',
          impact: 'medium',
          description: 'Attackers use email information to craft convincing phishing emails',
          prevention: ['Be cautious of suspicious emails', 'Verify sender identity', 'Use email filtering']
        });
      }
    }
    
    return scenarios;
  }

  /**
   * Identify risk factors
   */
  private identifyRiskFactors(breaches: BreachDetail[]): any[] {
    const factors: any[] = [];
    
    if (breaches.length > 5) {
      factors.push({
        factor: 'Multiple Breaches',
        severity: 'high',
        explanation: 'Multiple breaches increase the likelihood of successful attacks',
        mitigation: ['Prioritize security measures', 'Monitor all affected accounts', 'Consider professional security review']
      });
    }
    
    if (breaches.some(b => b.exposedData.includes('SSN'))) {
      factors.push({
        factor: 'Identity Information Exposed',
        severity: 'critical',
        explanation: 'Social Security Number exposure enables identity theft',
        mitigation: ['Place fraud alerts', 'Monitor credit reports', 'Consider identity theft protection']
      });
    }
    
    return factors;
  }

  /**
   * Get the date of the most recent breach
   */
  private getLastBreachDate(breaches: BreachDetail[]): string {
    if (breaches.length === 0) return '';
    
    const sorted = breaches.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return sorted[0].date;
  }

  /**
   * Validate email format
   */
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Check rate limiting
   */
  private checkRateLimit(email: string): boolean {
    const now = Date.now();
    const requests = this.rateLimiter.get(email) || [];
    
    // Remove requests older than 1 minute
    const recentRequests = requests.filter(timestamp => now - timestamp < 60000);
    
    // Check if under limit
    if (recentRequests.length >= this.maxRequestsPerMinute) {
      return false;
    }
    
    // Add current request
    recentRequests.push(now);
    this.rateLimiter.set(email, recentRequests);
    
    return true;
  }

  /**
   * Create empty security profile
   */
  private createEmptySecurityProfile(email: string): SecurityProfile {
    return {
      email,
      name: email.split('@')[0],
      breachData: null,
      socialData: null,
      riskLevel: 'low',
      threatVectors: [],
      vulnerabilities: [],
      strengths: ['No breaches detected']
    };
  }

  /**
   * Create empty threat model
   */
  private createEmptyThreatModel(): PersonalizedThreatModel {
    return {
      primaryThreats: [],
      attackScenarios: [],
      riskFactors: []
    };
  }
}

// Export singleton instance
export const securityBreachIntegrator = new SecurityBreachIntegrator();
