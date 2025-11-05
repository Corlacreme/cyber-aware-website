import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

interface SecurityProfile {
  email: string
  name: string
  breachData?: any
  socialData?: any
  riskLevel: "low" | "medium" | "high" | "critical"
  threatVectors: string[]
  vulnerabilities: string[]
  strengths: string[]
}

interface AIRecommendation {
  category: "immediate" | "short_term" | "long_term" | "ongoing"
  priority: "critical" | "high" | "medium" | "low"
  title: string
  description: string
  actionSteps: string[]
  timeframe: string
  difficulty: "easy" | "medium" | "hard"
  impact: "low" | "medium" | "high"
  resources?: string[]
}

interface PersonalizedThreatModel {
  primaryThreats: string[]
  attackScenarios: {
    scenario: string
    likelihood: "low" | "medium" | "high"
    impact: "low" | "medium" | "high"
    description: string
    prevention: string[]
  }[]
  riskFactors: {
    factor: string
    severity: "low" | "medium" | "high" | "critical"
    explanation: string
    mitigation: string[]
  }[]
}

async function generatePersonalizedThreatModel(profile: SecurityProfile): Promise<PersonalizedThreatModel> {
  const threatModel: PersonalizedThreatModel = {
    primaryThreats: [],
    attackScenarios: [],
    riskFactors: [],
  }

  // Analyze breach data for threats
  if (profile.breachData?.totalExposures > 0) {
    threatModel.primaryThreats.push("Credential stuffing attacks", "Targeted phishing", "Identity theft")

    threatModel.attackScenarios.push({
      scenario: "Credential Stuffing Attack",
      likelihood: profile.breachData.totalExposures > 5 ? "high" : "medium",
      impact: "high",
      description: "Attackers use your exposed passwords to try accessing other accounts, banking on password reuse.",
      prevention: [
        "Use unique passwords for every account",
        "Enable 2FA on all important accounts",
        "Use a password manager",
        "Monitor for unauthorized logins",
      ],
    })

    if (profile.breachData.sensitiveDataExposed) {
      threatModel.riskFactors.push({
        factor: "Sensitive Data Exposure",
        severity: "critical",
        explanation: "Your sensitive personal information has been exposed in data breaches.",
        mitigation: [
          "Monitor credit reports regularly",
          "Consider credit freezing",
          "Set up fraud alerts",
          "Be extra vigilant for identity theft",
        ],
      })
    }
  }

  // Analyze social media exposure
  if (profile.socialData?.profilesFound > 10) {
    threatModel.primaryThreats.push("Social engineering", "Spear phishing", "Romance scams")

    threatModel.attackScenarios.push({
      scenario: "Personalized Social Engineering",
      likelihood: "high",
      impact: "medium",
      description:
        "Attackers use your public social media information to create convincing, personalized scam attempts.",
      prevention: [
        "Limit personal information sharing",
        "Review privacy settings regularly",
        "Be suspicious of unsolicited contact",
        "Verify requests through alternative channels",
      ],
    })
  }

  // Add AI-specific threats
  if (profile.socialData?.profilesFound > 0) {
    threatModel.primaryThreats.push("AI voice cloning", "Deepfake impersonation")

    threatModel.attackScenarios.push({
      scenario: "AI Voice Cloning Scam",
      likelihood: "medium",
      impact: "high",
      description: "Criminals use AI to clone your voice from social media videos to scam your family and friends.",
      prevention: [
        "Establish family code words",
        "Verify emergency calls through known numbers",
        "Limit video content with clear voice samples",
        "Educate family about voice cloning scams",
      ],
    })
  }

  return threatModel
}

async function generatePersonalizedRecommendations(
  profile: SecurityProfile,
  threatModel: PersonalizedThreatModel,
): Promise<AIRecommendation[]> {
  const recommendations: AIRecommendation[] = []

  // Critical immediate actions
  if (profile.breachData?.totalExposures > 0) {
    recommendations.push({
      category: "immediate",
      priority: "critical",
      title: "Emergency Password Reset",
      description: `Your email has been found in ${profile.breachData.totalExposures} data breaches. Immediate action required.`, 
      actionSteps: [
        "Change passwords for all accounts associated with this email",
        "Start with banking, email, and social media accounts",
        "Use strong, unique passwords for each account",
        "Enable 2FA immediately on all changed accounts",
      ],
      timeframe: "Next 24 hours",
      difficulty: "medium",
      impact: "high",
      resources: ["Password manager recommendations", "2FA setup guides"],
    })
  }

  // Social media privacy
  if (profile.socialData?.profilesFound > 5) {
    recommendations.push({
      category: "short_term",
      priority: "high",
      title: "Social Media Privacy Audit",
      description: `Found profiles on ${profile.socialData.profilesFound} platforms with varying privacy levels.`, 
      actionSteps: [
        "Review privacy settings on all discovered platforms",
        "Remove or limit personal information visibility",
        "Disable location sharing where possible",
        "Audit friend/connection lists",
      ],
      timeframe: "Next 7 days",
      difficulty: "medium",
      impact: "high",
      resources: ["Platform-specific privacy guides", "Social media security checklist"],
    })
  }

  // Long-term security improvements
  recommendations.push({
    category: "long_term",
    priority: "medium",
    title: "Comprehensive Security Infrastructure",
    description: "Build a robust personal cybersecurity framework.",
    actionSteps: [
      "Implement a password manager across all devices",
      "Set up security monitoring for important accounts",
      "Create a personal incident response plan",
      "Regular security audits and updates",
    ],
    timeframe: "Next 30-90 days",
    difficulty: "hard",
    impact: "high",
    resources: ["Security tool recommendations", "Personal security planning guides"],
  })

  // Ongoing monitoring
  recommendations.push({
    category: "ongoing",
    priority: "medium",
    title: "Continuous Security Monitoring",
    description: "Maintain ongoing awareness of your digital security posture.",
    actionSteps: [
      "Monthly breach monitoring checks",
      "Quarterly social media privacy audits",
      "Annual comprehensive security reviews",
      "Stay informed about emerging threats",
    ],
    timeframe: "Ongoing",
    difficulty: "easy",
    impact: "medium",
    resources: ["Monitoring service recommendations", "Security news sources"],
  })

  return recommendations
}

async function generateAdvancedAIAdvice(
  profile: SecurityProfile,
  threatModel: PersonalizedThreatModel,
  recommendations: AIRecommendation[],
): Promise<string> {
  if (!process.env.OPENAI_API_KEY) {
    return `PERSONALIZED CYBERSECURITY ADVISORY

Based on your comprehensive security assessment, here's your personalized action plan:

THREAT PROFILE:
• Risk Level: ${profile.riskLevel.toUpperCase()}
• Primary Threats: ${threatModel.primaryThreats.join(", ")}
• Key Vulnerabilities: ${profile.vulnerabilities.join(", ")}

IMMEDIATE ACTIONS (Next 24-48 hours):
${recommendations
  .filter((r) => r.category === "immediate")
  .map((r) => `• ${r.title}: ${r.description}`)
  .join("\n")}

SHORT-TERM IMPROVEMENTS (Next 1-2 weeks):
${recommendations
  .filter((r) => r.category === "short_term")
  .map((r) => `• ${r.title}: ${r.description}`)
  .join("\n")}

Your security posture requires immediate attention in key areas. Focus on password security and privacy settings first.`
  }

  const { text } = await generateText({
    model: openai("gpt-4o"),
    system: `You are an elite cybersecurity consultant providing personalized, actionable security advice. You have deep expertise in threat modeling, risk assessment, and practical security implementations. Provide comprehensive, professional advice that's both technical and accessible. IMPORTANT: Return only plain text, no JSON objects or structured data.`,
    prompt: `COMPREHENSIVE SECURITY CONSULTATION for ${profile.name} (${profile.email})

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
    (scenario) => `
- ${scenario.scenario} (${scenario.likelihood} likelihood, ${scenario.impact} impact)
  ${scenario.description}
`,
  )
  .join("")}

Risk Factors:
${threatModel.riskFactors
  .map(
    (factor) => `
- ${factor.factor} (${factor.severity} severity)
  ${factor.explanation}
`,
  )
  .join("")}

PERSONALIZED RECOMMENDATIONS:
Immediate Actions (Next 24-48 hours):
${recommendations
  .filter((rec) => rec.category === "immediate")
  .map((rec) => `• ${rec.title}: ${rec.description}`)
  .join("\n")}

Short-term Improvements (Next 1-2 weeks):
${recommendations
  .filter((rec) => rec.category === "short_term")
  .map((rec) => `• ${rec.title}: ${rec.description}`)
  .join("\n")}

Long-term Strategy (Next 30-90 days):
${recommendations
  .filter((rec) => rec.category === "long_term")
  .map((rec) => `• ${rec.title}: ${rec.description}`)
  .join("\n")}

Ongoing Monitoring:
${recommendations
  .filter((rec) => rec.category === "ongoing")
  .map((rec) => `• ${rec.title}: ${rec.description}`)
  .join("\n")}

Provide a comprehensive, personalized cybersecurity consultation that includes:

1. **EXECUTIVE SUMMARY** - Your overall security posture and key concerns
2. **PERSONALIZED THREAT LANDSCAPE** - Specific threats you face based on your profile
3. **RISK PRIORITIZATION** - Which risks to address first and why
4. **DETAILED ACTION PLAN** - Step-by-step implementation guide
5. **ADVANCED SECURITY STRATEGIES** - Sophisticated protection measures
6. **EMERGING THREAT AWARENESS** - Future risks to monitor
7. **PERSONAL SECURITY PHILOSOPHY** - Long-term mindset and practices
8. **INCIDENT RESPONSE PLANNING** - What to do if you're compromised

Make this feel like a high-end security consultation with specific, actionable advice tailored to their unique risk profile. Include technical details where appropriate but keep it accessible. Return ONLY the consultation text, no JSON or structured objects.`,
  })

  return text
}

export async function POST(request: NextRequest) {
  try {
    const { email, name, breachData, socialData, query } = await request.json()

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    // Build security profile
    const profile: SecurityProfile = {
      email,
      name: name || "User",
      breachData,
      socialData,
      riskLevel: calculateOverallRisk(breachData, socialData),
      threatVectors: identifyThreatVectors(breachData, socialData),
      vulnerabilities: identifyVulnerabilities(breachData, socialData),
      strengths: identifyStrengths(breachData, socialData),
    }

    // Generate personalized threat model
    const threatModel = await generatePersonalizedThreatModel(profile)

    // Generate personalized recommendations
    const recommendations = await generatePersonalizedRecommendations(profile, threatModel)

    // Generate advanced AI advice
    const aiAdvice = await generateAdvancedAIAdvice(profile, threatModel, recommendations)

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
        attackScenarios: threatModel.attackScenarios.map((scenario) => ({
          scenario: scenario.scenario,
          likelihood: scenario.likelihood,
          impact: scenario.impact,
          description: scenario.description,
          prevention: scenario.prevention,
        })),
        riskFactors: threatModel.riskFactors.map((factor) => ({
          factor: factor.factor,
          severity: factor.severity,
          explanation: factor.explanation,
          mitigation: factor.mitigation,
        })),
      },
      recommendations: recommendations.map((rec) => ({
        category: rec.category,
        priority: rec.priority,
        title: rec.title,
        description: rec.description,
        timeframe: rec.timeframe,
        difficulty: rec.difficulty,
        impact: rec.impact,
      })),
      securityScore: calculateSecurityScore(profile),
      nextSteps: recommendations.filter((r) => r.category === "immediate").map((r) => r.title),
      riskLevel: profile.riskLevel,
    })
  } catch (error) {
    console.error("AI advisor error:", error)
    return NextResponse.json({ error: "Failed to generate personalized security advice" }, { status: 500 })
  }
}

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
