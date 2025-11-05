import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

interface FraudRiskFactors {
  emailBreaches: number
  socialExposure: number
  passwordReuse: boolean
  twoFactorEnabled: boolean
  publicPersonalInfo: number
  recentScamTrends: string[]
  demographicRisk: "low" | "medium" | "high"
  locationRisk: "low" | "medium" | "high"
}

interface FraudScore {
  overallScore: number // 0-100
  riskLevel: "low" | "medium" | "high" | "critical"
  breakdown: {
    identityTheft: number
    financialFraud: number
    socialEngineering: number
    accountTakeover: number
  }
  riskFactors: string[]
  protectiveFactors: string[]
  recommendations: string[]
  trendingThreats: string[]
}

function calculateFraudScore(factors: FraudRiskFactors): FraudScore {
  let score = 0
  const riskFactors: string[] = []
  const protectiveFactors: string[] = []

  // Email breach risk (0-30 points)
  const breachScore = Math.min(factors.emailBreaches * 5, 30)
  score += breachScore
  if (factors.emailBreaches > 0) {
    riskFactors.push(`${factors.emailBreaches} data breach(es) found`)
  } else {
    protectiveFactors.push("No known data breaches")
  }

  // Social exposure (0-25 points)
  const socialScore = Math.min(factors.socialExposure * 3, 25)
  score += socialScore
  if (factors.socialExposure > 5) {
    riskFactors.push("High social media exposure")
  }

  // Password security (0-20 points)
  if (factors.passwordReuse) {
    score += 20
    riskFactors.push("Password reuse detected")
  } else {
    protectiveFactors.push("Unique passwords used")
  }

  // Two-factor authentication (-10 points if enabled)
  if (factors.twoFactorEnabled) {
    score -= 10
    protectiveFactors.push("Two-factor authentication enabled")
  } else {
    score += 10
    riskFactors.push("Two-factor authentication not enabled")
  }

  // Public personal information (0-15 points)
  const personalInfoScore = Math.min(factors.publicPersonalInfo * 2, 15)
  score += personalInfoScore
  if (factors.publicPersonalInfo > 5) {
    riskFactors.push("Extensive personal information publicly available")
  }

  // Demographic and location risk (0-10 points each)
  const demographicPoints = factors.demographicRisk === "high" ? 10 : factors.demographicRisk === "medium" ? 5 : 0
  const locationPoints = factors.locationRisk === "high" ? 10 : factors.locationRisk === "medium" ? 5 : 0
  score += demographicPoints + locationPoints

  // Ensure score is between 0-100
  score = Math.max(0, Math.min(100, score))

  // Calculate risk level
  let riskLevel: "low" | "medium" | "high" | "critical"
  if (score < 25) riskLevel = "low"
  else if (score < 50) riskLevel = "medium"
  else if (score < 75) riskLevel = "high"
  else riskLevel = "critical"

  // Calculate breakdown scores
  const breakdown = {
    identityTheft: Math.min(100, score + factors.publicPersonalInfo * 3),
    financialFraud: Math.min(100, score + factors.emailBreaches * 4),
    socialEngineering: Math.min(100, score + factors.socialExposure * 4),
    accountTakeover: Math.min(100, score + (factors.passwordReuse ? 20 : 0)),
  }

  const recommendations = [
    "Enable two-factor authentication on all important accounts",
    "Use a password manager with unique passwords",
    "Review and tighten social media privacy settings",
    "Monitor your credit report regularly",
    "Be cautious of unsolicited communications",
    "Keep personal information private online",
  ]

  const trendingThreats = factors.recentScamTrends

  return {
    overallScore: Math.round(score),
    riskLevel,
    breakdown,
    riskFactors,
    protectiveFactors,
    recommendations,
    trendingThreats,
  }
}

async function generatePersonalizedAdvice(fraudScore: FraudScore, userProfile: any): Promise<string> {
  if (!process.env.OPENAI_API_KEY) {
    return `Your fraud risk score is ${fraudScore.overallScore}/100 (${fraudScore.riskLevel} risk). 
    
Key risk factors: ${fraudScore.riskFactors.join(", ")}
Protective factors: ${fraudScore.protectiveFactors.join(", ")}

Focus on enabling two-factor authentication and using unique passwords to improve your security posture.`
  }

  const { text } = await generateText({
    model: openai("gpt-4o"),
    system: `You are a fraud prevention expert providing personalized advice based on a user's fraud risk score and profile.`,
    prompt: `User Fraud Risk Analysis:
- Overall Score: ${fraudScore.overallScore}/100 (${fraudScore.riskLevel} risk)
- Risk Factors: ${fraudScore.riskFactors.join(", ")}
- Protective Factors: ${fraudScore.protectiveFactors.join(", ")}
- Breakdown: Identity Theft (${fraudScore.breakdown.identityTheft}), Financial Fraud (${fraudScore.breakdown.financialFraud}), Social Engineering (${fraudScore.breakdown.socialEngineering}), Account Takeover (${fraudScore.breakdown.accountTakeover})

Provide personalized, actionable advice that:
1. Explains what the score means in plain English
2. Prioritizes the most important actions to take
3. Addresses their specific risk factors
4. Provides encouragement about their protective factors
5. Gives timeline for implementing changes

Keep the tone supportive and empowering, not alarming.`,
  })

  return text
}

export async function POST(request: NextRequest) {
  try {
    const { userProfile } = await request.json()

    // Extract risk factors from user profile
    const riskFactors: FraudRiskFactors = {
      emailBreaches: userProfile.breachCount || 0,
      socialExposure: userProfile.socialPlatforms?.length || 0,
      passwordReuse: userProfile.passwordReuse || false,
      twoFactorEnabled: userProfile.twoFactorEnabled || false,
      publicPersonalInfo: userProfile.publicInfoCount || 0,
      recentScamTrends: [
        "WhatsApp account hijacking",
        "Fake delivery notifications",
        "Investment scam messages",
        "HMRC tax refund scams",
      ],
      demographicRisk: "medium", // Would be calculated based on age, location, etc.
      locationRisk: "medium", // Would be based on regional fraud statistics
    }

    const fraudScore = calculateFraudScore(riskFactors)
    const personalizedAdvice = await generatePersonalizedAdvice(fraudScore, userProfile)

    return NextResponse.json({
      fraudScore,
      advice: personalizedAdvice,
      timestamp: new Date().toISOString(),
      nextReviewDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
    })
  } catch (error) {
    console.error("Fraud score error:", error)
    return NextResponse.json({ error: "Failed to calculate fraud score" }, { status: 500 })
  }
}
