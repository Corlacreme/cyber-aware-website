import { NextRequest, NextResponse } from "next/server"
import { llmCache } from "@/src/lib/cache"
import { aggregateUserData } from "@/src/lib/data-aggregator"
import { SecurityCalculator, DataValidator, errorManager, withErrorHandling } from "@/src/lib/security-utils"
import type { SecurityProfile } from "@/src/lib/interfaces"
import { 
  getRandomTemplate,
  ADVISOR_INTRO_TEMPLATES,
  ADVISOR_SUMMARY_TEMPLATES,
  ADVISOR_THREATS_TEMPLATES,
  ADVISOR_RECOMMENDATIONS_TEMPLATES,
  ADVISOR_OUTRO_TEMPLATES
} from "@/src/lib/chatbot/chat-templates"

/**
 * POST /api/security/ai-advisor
 * Generate personalized AI security advice based on user profile and threat model
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  // Parse and validate request
  const userProfile = await request.json()
  const { email, name, breachData: providedBreachData, socialData: providedSocialData } = userProfile;

  // Validate input
  if (!email || !DataValidator.isValidEmail(email)) {
    throw errorManager.createValidationError("email", "Valid email is required")
  }

  // 1. Aggregate user data (use provided data or fetch if missing)
  let breachData = providedBreachData;
  let socialData = providedSocialData;

  if (!breachData || !socialData) {
    const aggregated = await aggregateUserData({ email, name });
    if (!breachData) breachData = aggregated.breachData;
    if (!socialData) socialData = aggregated.socialData;
  }

  // Build security profile using optimized calculator
  const profile: SecurityProfile = {
    email,
    name: name || "User",
    breachData: breachData,
    socialData: socialData,
    riskLevel: SecurityCalculator.calculateOverallRisk(breachData, socialData),
    threatVectors: SecurityCalculator.identifyThreatVectors(breachData, socialData),
    vulnerabilities: SecurityCalculator.identifyVulnerabilities(breachData, socialData),
    strengths: SecurityCalculator.identifyStrengths(breachData, socialData),
  }

  // Generate personalized threat model and recommendations
  const threatModel = await SecurityCalculator.generatePersonalizedThreatModel(profile);
  const recommendations = await SecurityCalculator.generatePersonalizedRecommendations(profile, threatModel);

  // Prepare data for templates
  const riskLevel = profile.riskLevel.toUpperCase();
  const vulnerabilities = profile.vulnerabilities.length > 0 ? profile.vulnerabilities.join(", ") : "None detected";
  const strengths = profile.strengths.length > 0 ? profile.strengths.join(", ") : "None detected";
  
  const threatsList = threatModel.primaryThreats && threatModel.primaryThreats.length > 0 
    ? threatModel.primaryThreats.map((t: any) => `• ${t}`).join("\n") 
    : "• No specific threats identified based on current data.";

  const recommendationsList = recommendations.slice(0, 3).map((r: any) => `• **${r.title}:** ${r.description}`).join("\n");

  // Generate AI advice using randomized templates
  const intro = getRandomTemplate(ADVISOR_INTRO_TEMPLATES, {});
  const summary = getRandomTemplate(ADVISOR_SUMMARY_TEMPLATES, { riskLevel, vulnerabilities, strengths });
  const threats = getRandomTemplate(ADVISOR_THREATS_TEMPLATES, { threats: threatsList });
  const recs = getRandomTemplate(ADVISOR_RECOMMENDATIONS_TEMPLATES, { recommendations: recommendationsList });
  const outro = getRandomTemplate(ADVISOR_OUTRO_TEMPLATES, {});

  const aiAdvice = `${intro}\n\n${summary}\n\n${threats}\n\n${recs}\n\n${outro}`;

  // Calculate security score
  const securityScore = SecurityCalculator.calculateSecurityScore(profile)

  // Cache the response for future use
  const cacheKey = `ai-advisor:${email}:${profile.riskLevel}`
  llmCache.set(cacheKey, {
    aiAdvice,
    profile,
    threatModel,
    recommendations,
    securityScore,
    timestamp: new Date().toISOString()
  }, { customTTL: 600000 }) // 10 minutes

  // Prepare response
  return NextResponse.json({
    message: aiAdvice,
    profile: {
      email: profile.email,
      name: profile.name,
      riskLevel: profile.riskLevel,
      threatVectors: profile.threatVectors,
      vulnerabilities: profile.vulnerabilities,
      strengths: profile.strengths,
    },
    threatModel: {
      primaryThreats: threatModel.primaryThreats,
      attackScenarios: threatModel.attackScenarios.map((scenario: any) => ({
        scenario: scenario.scenario,
        likelihood: scenario.likelihood,
        impact: scenario.impact,
        description: scenario.description,
        prevention: scenario.prevention,
      })),
      riskFactors: threatModel.riskFactors.map((factor: any) => ({
        factor: factor.factor,
        severity: factor.severity,
        explanation: factor.explanation,
        mitigation: factor.mitigation,
      })),
    },
    recommendations: recommendations.map((rec: any) => ({
      category: rec.category,
      priority: rec.priority,
      title: rec.title,
      description: rec.description,
      timeframe: rec.timeframe,
      difficulty: rec.difficulty,
      impact: rec.impact,
    })),
    securityScore,
    nextSteps: recommendations.filter((r: any) => r.category === "immediate").map((r: any) => r.title),
    riskLevel: profile.riskLevel,
    metadata: {
      timestamp: new Date().toISOString(),
      cacheEnabled: true,
      modelUsed: process.env.OPEN_ROUTER_MODEL || "allenai/olmo-3-32b-think:free",
      cacheKey: cacheKey
    },
  })
}, "ai-advisor")

function calculateOverallRisk(breachData: any, socialData: any): "low" | "medium" | "high" | "critical" {
  let riskScore = 0

  if (breachData?.totalExposures) {
    riskScore += breachData.totalExposures * 10
    if (breachData.sensitiveDataExposed) riskScore += 20
  }

  if (socialData?.profilesFound) {
    riskScore += socialData.profilesFound * 2
    if (socialData.highRiskPlatforms) riskScore += socialData.highRiskPlatforms * 5
  }

  if (riskScore > 75) return "critical"
  if (riskScore > 50) return "high"
  if (riskScore > 25) return "medium"
  return "low"
}

function identifyThreatVectors(breachData: any, socialData: any): string[] {
  const vectors = []

  if (breachData?.totalExposures > 0) {
    vectors.push("Email-based attacks", "Credential stuffing", "Password spraying")
  }

  if (socialData?.profilesFound > 5) {
    vectors.push("Social engineering", "Spear phishing", "OSINT reconnaissance")
  }

  if (socialData?.profilesFound > 0) {
    vectors.push("AI-powered impersonation", "Deepfake attacks")
  }

  return vectors
}

function identifyVulnerabilities(breachData: any, socialData: any): string[] {
  const vulnerabilities = []

  if (breachData?.totalExposures > 3) {
    vulnerabilities.push("High breach exposure")
  }

  if (breachData?.sensitiveDataExposed) {
    vulnerabilities.push("Sensitive data compromised")
  }

  if (socialData?.profilesFound > 10) {
    vulnerabilities.push("Extensive digital footprint")
  }

  if (socialData?.highRiskPlatforms > 2) {
    vulnerabilities.push("High-risk platform exposure")
  }

  return vulnerabilities
}

function identifyStrengths(breachData: any, socialData: any): string[] {
  const strengths = []

  if (!breachData?.totalExposures) {
    strengths.push("No known breach exposures")
  }

  if (socialData?.profilesFound < 5) {
    strengths.push("Limited digital footprint")
  }

  if (!socialData?.highRiskPlatforms) {
    strengths.push("No high-risk platform exposure")
  }

  return strengths
}

function calculateSecurityScore(profile: SecurityProfile): number {
  let score = 100

  // Deduct for breaches
  if (profile.breachData?.totalExposures) {
    score -= profile.breachData.totalExposures * 5
    if (profile.breachData.sensitiveDataExposed) score -= 20
  }

  // Deduct for social exposure
  if (profile.socialData?.profilesFound) {
    score -= profile.socialData.profilesFound * 2
    if (profile.socialData.highRiskPlatforms) score -= profile.socialData.highRiskPlatforms * 5
  }

  return Math.max(0, score)
}
