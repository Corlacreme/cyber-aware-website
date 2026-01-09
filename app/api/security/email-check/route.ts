import { NextRequest, NextResponse } from "next/server"
import { llmService } from "@/src/lib/chatbot/llm-config"
import { llmCache } from "@/src/lib/cache"
import { errorManager, withErrorHandling } from "@/src/lib/security-utils";
import { aggregateUserData } from "@/src/lib/data-aggregator";

interface FraudRiskFactors {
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

interface FraudScoreBreakdown {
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
    immediate: string[]
    shortTerm: string[]
    longTerm: string[]
    monitoring: string[]
  }

  trendingThreats: {
    threat: string
    relevance: number
    description: string
    prevention: string[]
  }[]
}

function calculateAdvancedFraudScore(factors: FraudRiskFactors): FraudScoreBreakdown {
  let baseScore = 0
  const riskFactors = []
  const protectiveFactors = []

  // Email breach risk (0-200 points)
  const breachScore = Math.min(200, factors.emailBreaches * 25)
  baseScore += breachScore
  if (factors.emailBreaches > 0) {
    riskFactors.push({
      factor: `${factors.emailBreaches} data breach exposures`,
      impact: breachScore,
      severity: factors.emailBreaches > 5 ? "critical" : factors.emailBreaches > 2 ? "high" : "medium",
      explanation: "Your personal information has been exposed in data breaches, making you a target for fraud",
    })
  } else {
    protectiveFactors.push({
      factor: "No known data breaches",
      protection: 50,
      explanation: "Your email hasn't been found in major data breaches",
    })
  }

  // Social media exposure (0-150 points)
  const socialScore = Math.min(150, factors.socialMediaExposure * 15)
  baseScore += socialScore
  if (factors.socialMediaExposure > 10) {
    riskFactors.push({
      factor: "High social media exposure",
      impact: socialScore,
      severity: "high",
      explanation: "Extensive social media presence provides fraudsters with personal information for targeted attacks",
    })
  }

  // Personal information exposure (0-100 points)
  const personalInfoScore = factors.personalInfoPublic * 10
  baseScore += personalInfoScore
  if (factors.personalInfoPublic > 5) {
    riskFactors.push({
      factor: "Extensive personal information publicly available",
      impact: personalInfoScore,
      severity: "medium",
      explanation: "Public personal information can be used for identity verification bypass",
    })
  }

  // Financial data exposure (0-250 points)
  if (factors.financialDataExposed) {
    baseScore += 150
    riskFactors.push({
      factor: "Financial data exposed in breaches",
      impact: 150,
      severity: "critical",
      explanation: "Exposed financial information significantly increases fraud risk",
    })
  }

  if (factors.creditCardInBreaches) {
    baseScore += 100
    riskFactors.push({
      factor: "Credit card information in breaches",
      impact: 100,
      severity: "critical",
      explanation: "Credit card data exposure enables direct financial fraud",
    })
  }

  // Security practices (protective factors)
  if (!factors.twoFactorEnabled) {
    baseScore += 75
    riskFactors.push({
      factor: "Two-factor authentication not enabled",
      impact: 75,
      severity: "high",
      explanation: "Lack of 2FA makes accounts vulnerable to takeover",
    })
  } else {
    protectiveFactors.push({
      factor: "Two-factor authentication enabled",
      protection: 75,
      explanation: "2FA significantly reduces account takeover risk",
    })
  }

  if (factors.passwordReuse) {
    baseScore += 100
    riskFactors.push({
      factor: "Password reuse detected",
      impact: 100,
      severity: "high",
      explanation: "Password reuse allows credential stuffing attacks",
    })
  } else {
    protectiveFactors.push({
      factor: "Unique passwords used",
      protection: 50,
      explanation: "Unique passwords prevent credential stuffing attacks",
    })
  }

  // Security awareness (protective factor)
  const awarenessProtection = factors.securityAwareness * 10
  baseScore -= awarenessProtection
  if (factors.securityAwareness > 7) {
    protectiveFactors.push({
      factor: "High security awareness",
      protection: awarenessProtection,
      explanation: "Good security knowledge reduces susceptibility to scams",
    })
  }

  // Age-based risk factors
  let ageRisk = 0
  switch (factors.ageGroup) {
    case "18-25":
      ageRisk = 50 // Higher risk due to inexperience
      break
    case "26-35":
      ageRisk = 30 // Moderate risk
      break
    case "36-50":
      ageRisk = 20 // Lower risk due to experience
      break
    case "51-65":
      ageRisk = 40 // Moderate risk, target for investment scams
      break
    case "65+":
      ageRisk = 80 // Higher risk, frequent target
      break
  }
  baseScore += ageRisk

  // Social trust factor
  const trustRisk = (factors.socialTrust - 5) * 15 // Higher trust = higher risk
  baseScore += Math.max(0, trustRisk)
  if (factors.socialTrust > 7) {
    riskFactors.push({
      factor: "High social trust level",
      impact: trustRisk,
      severity: "medium",
      explanation: "High trust levels increase susceptibility to social engineering",
    })
  }

  // Recent activity risks
  if (factors.recentBreaches) {
    baseScore += 100
    riskFactors.push({
      factor: "Recent data breach exposure",
      impact: 100,
      severity: "high",
      explanation: "Recent breaches increase immediate fraud risk",
    })
  }

  if (factors.suspiciousActivity) {
    baseScore += 150
    riskFactors.push({
      factor: "Suspicious account activity detected",
      impact: 150,
      severity: "critical",
      explanation: "Suspicious activity may indicate ongoing fraud attempts",
    })
  }

  // Ensure score is within bounds
  const finalScore = Math.max(0, Math.min(1000, baseScore))

  // Calculate risk level
  let riskLevel: FraudScoreBreakdown["riskLevel"]
  if (finalScore < 100) riskLevel = "very_low"
  else if (finalScore < 250) riskLevel = "low"
  else if (finalScore < 450) riskLevel = "medium"
  else if (finalScore < 650) riskLevel = "high"
  else if (finalScore < 800) riskLevel = "very_high"
  else riskLevel = "critical"

  // Calculate category scores
  const categoryScores = {
    identityTheft: Math.min(1000, finalScore + factors.personalInfoPublic * 20),
    financialFraud: Math.min(1000, finalScore + (factors.financialDataExposed ? 200 : 0)),
    socialEngineering: Math.min(1000, finalScore + factors.socialTrust * 30),
    accountTakeover: Math.min(1000, finalScore + (factors.passwordReuse ? 150 : 0)),
    investmentScams: Math.min(
      1000,
      finalScore + (factors.ageGroup === "51-65" || factors.ageGroup === "65+" ? 100 : 0),
    ),
    romanceScams: Math.min(1000, finalScore + (factors.socialTrust > 6 ? 100 : 0)),
    techSupportScams: Math.min(1000, finalScore + (factors.ageGroup === "65+" ? 150 : 0)),
    phishingAttacks: Math.min(1000, finalScore + factors.emailBreaches * 20),
  }

  // Generate vulnerability profile
  const vulnerabilityProfile = {
    primaryVulnerabilities: [] as string[],
    attackVectors: [] as string[],
    targetValue: Math.round(finalScore / 10), // 0-100 scale
  }

  if (factors.emailBreaches > 3) vulnerabilityProfile.primaryVulnerabilities.push("High breach exposure")
  if (factors.socialMediaExposure > 10) vulnerabilityProfile.primaryVulnerabilities.push("Extensive digital footprint")
  if (!factors.twoFactorEnabled) vulnerabilityProfile.primaryVulnerabilities.push("Weak authentication")
  if (factors.socialTrust > 7) vulnerabilityProfile.primaryVulnerabilities.push("High social trust")

  vulnerabilityProfile.attackVectors = [
    "Email phishing",
    "Social media reconnaissance",
    "Credential stuffing",
    "Social engineering calls",
    "Romance scams",
    "Investment fraud",
  ]

  // Generate recommendations
  const recommendations = {
    immediate: [
      "Enable two-factor authentication on all important accounts",
      "Change passwords for any breached accounts",
      "Review and secure social media privacy settings",
      "Set up fraud alerts with banks and credit agencies",
    ],
    shortTerm: [
      "Implement comprehensive password manager",
      "Conduct monthly account security reviews",
      "Limit personal information sharing online",
      "Educate yourself about current scam techniques",
    ],
    longTerm: [
      "Consider identity monitoring services",
      "Regular credit report reviews",
      "Cybersecurity insurance evaluation",
      "Advanced privacy protection measures",
    ],
    monitoring: [
      "Monitor bank and credit card statements weekly",
      "Set up account login alerts",
      "Regular dark web monitoring",
      "Social media mention monitoring",
    ],
  }

  // Trending threats relevant to user
  const trendingThreats = [
    {
      threat: "AI-powered voice cloning scams",
      relevance: factors.socialMediaExposure > 5 ? 90 : 50,
      description: "Criminals use AI to clone voices for family emergency scams",
      prevention: ["Establish family code words", "Verify emergency calls", "Limit voice samples online"],
    },
    {
      threat: "Cryptocurrency investment scams",
      relevance: factors.ageGroup === "26-35" || factors.ageGroup === "36-50" ? 80 : 60,
      description: "Fake investment opportunities promising high returns",
      prevention: ["Research investments thoroughly", "Be skeptical of guaranteed returns", "Use regulated platforms"],
    },
    {
      threat: "Romance scams on dating apps",
      relevance: factors.socialTrust > 6 ? 85 : 40,
      description: "Fake profiles designed to build emotional connections for financial gain",
      prevention: ["Video chat before meeting", "Never send money", "Be suspicious of quick emotional attachment"],
    },
  ]

  return {
    overallScore: finalScore,
    riskLevel,
    categoryScores,
    riskFactors,
    protectiveFactors,
    vulnerabilityProfile,
    recommendations,
    trendingThreats,
  }
}

/**
 * POST /api/security/advanced-fraud-score
 * Generate advanced fraud risk analysis with AI insights
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  const { userProfile, additionalFactors } = await request.json();

  if (!userProfile || !userProfile.email || !userProfile.name) {
    throw errorManager.createValidationError("userProfile", "A user profile with email and name is required.");
  }

  // Aggregate fresh data to ensure the score is based on the latest information
  const { breachData, socialData } = await aggregateUserData(userProfile);

  // Build comprehensive risk factors from user profile
  const riskFactors: FraudRiskFactors = {
    emailBreaches: breachData?.totalExposures || 0,
    socialMediaExposure: socialData?.results?.length || 0,
    personalInfoPublic: socialData?.platforms?.reduce((acc: number, p: any) => acc + p.publicInfo.length, 0) || 0,
    contactInfoExposed: socialData?.platforms?.some((p: any) => p.exposureDetails.contactInfo.length > 0) || false,

    financialDataExposed: breachData?.sensitiveDataExposed || false,
    creditCardInBreaches: breachData?.dataTypesExposed?.includes("Credit cards") || false,
    bankingInfoPublic: false,

    passwordReuse: additionalFactors?.passwordReuse || false,
    twoFactorEnabled: additionalFactors?.twoFactorEnabled || false,
    securityAwareness: additionalFactors?.securityAwareness || 5,

    ageGroup: additionalFactors?.ageGroup || "26-35",
    location: additionalFactors?.location || "UK",
    incomeLevel: additionalFactors?.incomeLevel || "medium",

    deviceSecurity: additionalFactors?.deviceSecurity || 6,
    internetUsage: additionalFactors?.internetUsage || "moderate",
    onlineShoppingFrequency: additionalFactors?.onlineShoppingFrequency || "occasional",

    socialTrust: additionalFactors?.socialTrust || 5,
    scamAwareness: additionalFactors?.scamAwareness || 5,

    recentBreaches: breachData?.totalExposures > 0 || false,
    suspiciousActivity: additionalFactors?.suspiciousActivity || false,
    newAccountsOpened: additionalFactors?.newAccountsOpened || 0,
  }

  const fraudScore = calculateAdvancedFraudScore(riskFactors)

  // Generate AI analysis using new LLM service with caching
  const prompt = `
    Advanced Fraud Risk Assessment:

    Overall Score: ${fraudScore.overallScore}/1000 (${fraudScore.riskLevel} risk)

    Category Breakdown:
    - Identity Theft: ${fraudScore.categoryScores.identityTheft}/1000
    - Financial Fraud: ${fraudScore.categoryScores.financialFraud}/1000
    - Social Engineering: ${fraudScore.categoryScores.socialEngineering}/1000
    - Account Takeover: ${fraudScore.categoryScores.accountTakeover}/1000

    Key Risk Factors:
    ${fraudScore.riskFactors.map((rf) => `- ${rf.factor} (${rf.severity} severity): ${rf.explanation}`).join("\n")}

    Protective Factors:
    ${fraudScore.protectiveFactors.map((pf) => `- ${pf.factor}: ${pf.explanation}`).join("\n")}

    Target Value: ${fraudScore.vulnerabilityProfile.targetValue}/100

    Provide a comprehensive fraud risk analysis including:
    1. Overall risk assessment and what it means
    2. Most concerning vulnerabilities
    3. Specific fraud types you're most susceptible to
    4. Prioritized prevention strategies
    5. How your risk compares to average users
    6. Timeline for implementing protections

    Focus on practical, actionable advice that addresses the specific risks identified.
  `

  const aiAnalysis = await llmService.generateText(prompt, {
    systemPrompt: "You are a fraud prevention expert providing comprehensive risk analysis. Focus on practical, actionable advice for fraud prevention.",
    model: process.env.OPEN_ROUTER_MODEL || "google/gemma-3n-e2b-it:free",
    maxTokens: 1200,
    temperature: 0.7
  })

  // Cache the response for future use
  const cacheKey = `advanced-fraud-score:${userProfile?.email || 'anonymous'}:${fraudScore.overallScore}`
  llmCache.set(cacheKey, {
    aiAnalysis,
    fraudScore,
    riskFactors,
    summary: {
      overallScore: fraudScore.overallScore,
      riskLevel: fraudScore.riskLevel,
      targetValue: fraudScore.vulnerabilityProfile.targetValue,
      topRisks: Object.entries(fraudScore.categoryScores)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 3)
        .map(([category, score]) => ({ category, score })),
    },
    timestamp: new Date().toISOString()
  }, { customTTL: 600000 }) // 10 minutes

  return NextResponse.json({
    message: aiAnalysis,
    fraudScore,
    riskFactors,
    summary: {
      overallScore: fraudScore.overallScore,
      riskLevel: fraudScore.riskLevel,
      targetValue: fraudScore.vulnerabilityProfile.targetValue,
      topRisks: Object.entries(fraudScore.categoryScores)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 3)
        .map(([category, score]) => ({ category, score })),
    },
    timestamp: new Date().toISOString(),
    nextReviewDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(), // 90 days
    metadata: {
      cacheKey: cacheKey,
      modelUsed: process.env.OPEN_ROUTER_MODEL || "google/gemma-3n-e2b-it:free",
      cacheEnabled: true
    }
  })
}, "advanced-fraud-score")
