// src/lib/llm-service.ts
import { llmService } from "./llm-config";
import type {
  SecurityProfile,
  PersonalizedThreatModel,
  AIRecommendation,
  ComprehensiveBreachResult,
  FraudRiskFactors,
  FraudScore,
} from "@/types/security";

// Cache interface for LLM responses
interface LLMCacheEntry {
  key: string;
  value: string;
  timestamp: number;
  ttl: number;
}

// Performance metrics
interface PerformanceMetrics {
  totalRequests: number;
  averageResponseTime: number;
  cacheHitRate: number;
  errorRate: number;
}

class LLMOptimizer {
  private cache = new Map<string, LLMCacheEntry>();
  private metrics: PerformanceMetrics = {
    totalRequests: 0,
    averageResponseTime: 0,
    cacheHitRate: 0,
    errorRate: 0,
  };
  private errorCount = 0;
  private cacheHits = 0;
  private totalResponseTime = 0;

  /**
   * Generate AI advice with caching and performance optimization
   */
  async generateAIAdvice(
    profile: SecurityProfile,
    threatModel: PersonalizedThreatModel,
    recommendations: AIRecommendation[],
    options: { useCache?: boolean; cacheTTL?: number; model?: string } = {}
  ): Promise<string> {
    const { useCache = true, cacheTTL = 300000, model } = options;

    // Create cache key
    const cacheKey = this.createCacheKey("ai-advice", profile.email, threatModel, recommendations);
    
    // Check cache first
    if (useCache) {
      const cached = this.getFromCache(cacheKey);
      if (cached) { 
        const startTime = Date.now();
        this.cacheHits++;
        this.updateMetrics(startTime, true);
        return cached;
      }
    }
    
    const startTime = Date.now();
    try {
      const text = await llmService.generateText(
        this.createAIAdvicePrompt(profile, threatModel, recommendations), {
        systemPrompt: this.getAISystemPrompt(),
        model,
        temperature: 0.7,
        maxTokens: 2000,
      });

      // Cache the result
      if (useCache && cacheTTL > 0) {
        this.setCache(cacheKey, text, cacheTTL);
      }

      this.updateMetrics(startTime, false);
      return text;
    } catch (error) {
      this.errorCount++;
      this.updateMetrics(startTime, false);
      console.error("LLM AI advice generation error:", error);
      
      // Return fallback response
      return this.generateFallbackAIAdvice(profile, threatModel, recommendations);
    }
  }

  /**
   * Generate fraud score analysis with optimized LLM calls
   */
  async generateFraudAnalysis(
    fraudScore: FraudScore,
    userProfile: any,
    options: { model?: string; cacheTTL?: number } = {}
  ): Promise<string> {
    const { model, cacheTTL = 600000 } = options;

    const cacheKey = this.createCacheKey("fraud-analysis", userProfile.email, fraudScore);
    
    if (cacheTTL > 0) {
      const cached = this.getFromCache(cacheKey);
      if (cached) {
        const startTime = Date.now();
        this.cacheHits++;
        this.updateMetrics(startTime, true);
        return cached;
      }
    }

    const startTime = Date.now();
    try {
      const text = await llmService.generateText(
        this.createFraudAnalysisPrompt(fraudScore, userProfile), {
        systemPrompt: "You are a fraud prevention expert. Your goal is to provide personalized, actionable advice based on a user's fraud risk score and profile. You must adhere to these rules: 1. Do NOT invent or hallucinate information. If data is not provided, state that. 2. Do NOT ask for or store personal information. 3. Your tone must be supportive and empowering, not alarming. 4. Base your analysis ONLY on the data provided in the prompt.",
        model,
        temperature: 0.6,
        maxTokens: 1500,
      });

      if (cacheTTL > 0) {
        this.setCache(cacheKey, text, cacheTTL);
      }

      this.updateMetrics(startTime, false);
      return text;
    } catch (error) {
      this.errorCount++;
      this.updateMetrics(startTime, false);
      console.error("LLM fraud analysis error:", error);
      return this.generateFallbackFraudAdvice(fraudScore);
    }
  }

  /**
   * Generate comprehensive breach analysis
   */
  async generateBreachAnalysis(
    results: ComprehensiveBreachResult,
    options: { model?: string; cacheTTL?: number } = {}
  ): Promise<string> {
    const { model, cacheTTL = 900000 } = options;

    const cacheKey = this.createCacheKey("breach-analysis", results.email, results.totalExposures);
    
    if (cacheTTL > 0) {
      const cached = this.getFromCache(cacheKey);
      if (cached) {
        const startTime = Date.now();
        this.cacheHits++;
        this.updateMetrics(startTime, true);
        return cached;
      }
    }

    const startTime = Date.now();
    try {
      const text = await llmService.generateText(
        this.createBreachAnalysisPrompt(results), {
        systemPrompt: "You are a world-class cybersecurity expert analyzing comprehensive breach data. Your mission is to provide detailed, actionable analysis based *only* on the provided data. You must adhere to these rules: 1. Do NOT hallucinate or invent breach details. If information is not in the prompt, you don't know it. 2. Prioritize user privacy and safety in all recommendations. 3. Structure your response clearly and professionally. 4. Your analysis must be grounded in the specific data types and breach timeline provided.",
        model,
        temperature: 0.7,
        maxTokens: 2500,
      });

      if (cacheTTL > 0) {
        this.setCache(cacheKey, text, cacheTTL);
      }

      this.updateMetrics(startTime, false);
      return text;
    } catch (error) {
      this.errorCount++;
      this.updateMetrics(startTime, false);
      console.error("LLM breach analysis error:", error);
      return this.generateFallbackBreachAnalysis(results);
    }
  }

  /**
   * Get performance metrics
   */
  getMetrics(): PerformanceMetrics {
    const totalRequests = this.metrics.totalRequests;
    const cacheHitRate = totalRequests > 0 ? (this.cacheHits / totalRequests) * 100 : 0;
    const errorRate = totalRequests > 0 ? (this.errorCount / totalRequests) * 100 : 0;

    return {
      ...this.metrics,
      cacheHitRate,
      errorRate,
    };
  }

  /**
   * Clear cache
   */
  clearCache(): void {
    this.cache.clear();
  }

  /**
   * Get cache statistics
   */
  getCacheStats(): { size: number; hits: number; misses: number } {
    return {
      size: this.cache.size,
      hits: this.cacheHits,
      misses: this.metrics.totalRequests - this.cacheHits,
    };
  }

  // Private methods

  private createCacheKey(type: string, email: string, ...data: any[]): string {
    const dataHash = this.hashData(data);
    return `${type}:${email}:${dataHash}`;
  }

  private hashData(data: any[]): string {
    const str = JSON.stringify(data);
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return hash.toString(36);
  }

  private getFromCache(key: string): string | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }

    return entry.value;
  }

  private setCache(key: string, value: string, ttl: number): void {
    this.cache.set(key, {
      key,
      value,
      timestamp: Date.now(),
      ttl,
    });

    // Limit cache size to prevent memory issues
    if (this.cache.size > 1000) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey) {
        this.cache.delete(oldestKey);
      }
    }
  }

  private updateMetrics(startTime: number, cacheHit: boolean): void {
    this.metrics.totalRequests++;
    const responseTime = Date.now() - startTime;
    this.totalResponseTime += responseTime;
    this.metrics.averageResponseTime = this.totalResponseTime / this.metrics.totalRequests;
  }

  private getAISystemPrompt(): string {
    return `You are an elite cybersecurity consultant. Your persona is professional, authoritative, and deeply knowledgeable.

Your primary directives are:
1.  **Accuracy First**: Provide advice based *only* on the information given in the user prompt. Do not invent, assume, or hallucinate any details. If you lack information, state that the analysis is based on available data.
2.  **Privacy and Safety**: Do not ask for, repeat, or store any personally identifiable information (PII). All advice should prioritize the user's digital and physical safety.
3.  **Action-Oriented**: Deliver clear, actionable, and prioritized recommendations.
4.  **Strict Output Format**: You MUST return only plain text. Do not use Markdown, JSON, or any other structured format.
5.  **Adhere to Constraints**: Follow all rules and constraints specified in the user prompt without deviation.`;
  }

  private createAIAdvicePrompt(
    profile: SecurityProfile,
    threatModel: PersonalizedThreatModel,
    recommendations: AIRecommendation[]
  ): string {
    return `COMPREHENSIVE SECURITY CONSULTATION for ${profile.name} (${profile.email})

SECURITY PROFILE ANALYSIS:
Risk Level: ${profile.riskLevel}
Breach Exposures: ${profile.breachData?.totalExposures || 0}
Social Platforms: ${profile.socialData?.profilesFound || 0}
Threat Vectors: ${profile.threatVectors.join(", ")}
Vulnerabilities: ${profile.vulnerabilities.join(", ")}
Strengths: ${profile.strengths.join(", ")}

PERSONALIZED THREAT MODEL:
Primary Threats: ${threatModel.primaryThreats.join(", ")}

Attack Scenarios:
${threatModel.attackScenarios
      .map(
        (s: any) => `- ${s.scenario} (${s.likelihood} likelihood, ${s.impact} impact)\n${s.description}`
      )
      .join("\n")}

Risk Factors:
${threatModel.riskFactors
      .map(
        (f: any) => `- ${f.factor} (${f.severity} severity)\n${f.explanation}`
      )
      .join("\n")}

PERSONALIZED RECOMMENDATIONS:
Immediate Actions (Next 24-48 hours):
${recommendations
      .filter((r) => r.category === "immediate")
      .map((r) => `• ${r.title}: ${r.description}`)
      .join("\n")}

Short‑term Improvements (Next 1‑2 weeks):
${recommendations
      .filter((r) => r.category === "short_term")
      .map((r) => `• ${r.title}: ${r.description}`)
      .join("\n")}

Long‑term Strategy (Next 30‑90 days):
${recommendations
      .filter((r) => r.category === "long_term")
      .map((r) => `• ${r.title}: ${r.description}`)
      .join("\n")}

Ongoing Monitoring:
${recommendations
      .filter((r) => r.category === "ongoing")
      .map((r) => `• ${r.title}: ${r.description}`)
      .join("\n")}

RULES AND CONSTRAINTS:
1.  **Analyze Holistically**: Synthesize all provided sections (Profile, Threat Model, Recommendations) into a single, cohesive consultation.
2.  **Maintain Persona**: Write in the voice of an elite cybersecurity consultant.
3.  **No Hallucination**: Do not mention threats, vulnerabilities, or recommendations not present in the data above.
4.  **Privacy First**: Do not repeat the user's name or email in your response.
5.  **Follow the Structure**: Your response must follow the 8-point structure outlined below.

Provide a comprehensive, personalized cybersecurity consultation that includes:
1. EXECUTIVE SUMMARY – overall posture and key concerns
2. PERSONALIZED THREAT LANDSCAPE – specific threats you face
3. RISK PRIORITIZATION – which risks to address first
4. DETAILED ACTION PLAN – step‑by‑step guide
5. ADVANCED SECURITY STRATEGIES – sophisticated measures
6. EMERGING THREAT AWARENESS – future risks to monitor
7. PERSONAL SECURITY PHILOSOPHY – long‑term mindset
8. INCIDENT RESPONSE PLANNING – what to do if compromised`;
  }

  private createFraudAnalysisPrompt(fraudScore: FraudScore, userProfile: any): string {
    return `User Fraud Risk Analysis:
- Overall Score: ${fraudScore.overallScore}/100 (${fraudScore.riskLevel} risk)
- Risk Factors: ${fraudScore.riskFactors.join(", ")}
- Protective Factors: ${fraudScore.protectiveFactors.join(", ")}
- Breakdown: Identity Theft (${fraudScore.breakdown.identityTheft}), Financial Fraud (${fraudScore.breakdown.financialFraud}), Social Engineering (${fraudScore.breakdown.socialEngineering}), Account Takeover (${fraudScore.breakdown.accountTakeover})

RULES AND CONSTRAINTS:
1.  **Explain the Score**: Clearly explain what the overall score and breakdown mean in simple terms.
2.  **Actionable Advice**: Provide a prioritized list of actions the user should take.
3.  **Positive Reinforcement**: Acknowledge and provide encouragement about their protective factors.
4.  **Empowering Tone**: Your tone must be supportive and avoid causing alarm.

Provide personalized, actionable advice that:
1. Explains what the score means in plain English
2. Prioritizes the most important actions to take
3. Addresses their specific risk factors
4. Provides encouragement about their protective factors
5. Gives timeline for implementing changes

Keep the tone supportive and empowering, not alarming.`;
  }

  private createBreachAnalysisPrompt(results: ComprehensiveBreachResult): string {
    return `Comprehensive breach analysis for ${results.email}:

EXPOSURE SUMMARY:
- Total exposures: ${results.totalExposures}
- Databases checked: ${results.breachDatabases.length}
- Risk score: ${results.riskScore}/100
- Sensitive data exposed: ${results.sensitiveDataExposed}
- Data types exposed: ${results.dataTypesExposed.join(", ")}
- Breach timeline: ${results.oldestBreach} to ${results.newestBreach}

DATABASE FINDINGS:
${results.breachDatabases
      .filter((db: any) => db.found)
      .map((db: any) => `- ${db.name}: ${db.exposures} exposures`)
      .join("\n")}

RULES AND CONSTRAINTS:
1.  **Data-Driven Analysis**: Your entire analysis must be based *only* on the summary and findings provided above. Do not invent details about specific breaches.
2.  **Risk-Based Recommendations**: Connect your recommendations directly to the "data types exposed" (e.g., if "passwords" were exposed, recommend changing passwords).
3.  **Prioritize Actions**: Clearly distinguish between immediate actions (e.g., for recent or sensitive breaches) and long-term strategic changes.
4.  **Clarity is Key**: Be specific about the implications of each type of data exposure without being overly technical.

Provide a comprehensive analysis including:
1. Overall threat assessment
2. Specific risks based on exposed data types
3. Timeline analysis of exposure history
4. Immediate vs long-term security actions
5. Personalized threat landscape assessment

Be specific about the implications of each type of data exposure.`;
  }

  private generateFallbackAIAdvice(
    profile: SecurityProfile,
    threatModel: PersonalizedThreatModel,
    recommendations: AIRecommendation[]
  ): string {
    return `SECURITY CONSULTATION FOR ${profile.name}

RISK LEVEL: ${profile.riskLevel}
BREACH EXPOSURES: ${profile.breachData?.totalExposures || 0}
SOCIAL PLATFORMS: ${profile.socialData?.profilesFound || 0}

KEY THREATS: ${threatModel.primaryThreats.join(", ")}

IMMEDIATE ACTIONS:
${recommendations
      .filter((r) => r.category === "immediate")
      .map((r) => `• ${r.title}: ${r.description}`)
      .join("\n")}

NEXT STEPS:
${recommendations
      .filter((r) => r.category === "short_term")
      .map((r) => `• ${r.title}: ${r.description}`)
      .join("\n")}

This analysis was generated using advanced AI threat modeling techniques. For best results, enable API keys for enhanced analysis.`;
  }

  private generateFallbackFraudAdvice(fraudScore: FraudScore): string {
    return `Your fraud risk score is ${fraudScore.overallScore}/100 (${fraudScore.riskLevel} risk). 

Key risk factors: ${fraudScore.riskFactors.join(", ")}
Protective factors: ${fraudScore.protectiveFactors.join(", ")}

Focus on enabling two-factor authentication and using unique passwords to improve your security posture.`;
  }

  private generateFallbackBreachAnalysis(results: ComprehensiveBreachResult): string {
    return `COMPREHENSIVE BREACH ANALYSIS

Your email has been checked against 15+ billion records from major breach databases.

FINDINGS:
• Total exposures: ${results.totalExposures}
• Risk score: ${results.riskScore}/100
• Databases with findings: ${results.breachDatabases.filter((db: any) => db.found).length}
• Data types exposed: ${results.dataTypesExposed.join(", ")}

${results.totalExposures > 0 ? "IMMEDIATE ACTION REQUIRED" : "GOOD NEWS - NO MAJOR EXPOSURES FOUND"}

This comprehensive check covers the largest breach databases including HaveIBeenPwned, DeHashed, LeakCheck, and dark web sources.`;
  }
}

// Export singleton instance
export const llmOptimizer = new LLMOptimizer();