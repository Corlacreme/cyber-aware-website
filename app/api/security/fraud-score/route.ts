import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { createHmac } from "crypto"
import { llmCache } from "@/src/lib/cache"
import { FraudRiskFactors, FraudScore } from "@/src/lib/interfaces/security"
import { withErrorHandling } from "@/src/lib/security-utils"
import { 
  getRandomTemplate,
  FRAUD_SCORE_INTRO_TEMPLATES,
  FRAUD_SCORE_SUMMARY_TEMPLATES,
  FRAUD_RISK_FACTORS_TEMPLATES,
  FRAUD_PROTECTIVE_FACTORS_TEMPLATES,
  FRAUD_RECOMMENDATIONS_TEMPLATES,
  FRAUD_OUTRO_TEMPLATES
} from "@/src/lib/chatbot/chat-templates"

const fraudRiskFactorsSchema = z.object({
  emailBreaches: z.number().min(0),
  socialMediaExposure: z.number().min(0),
  personalInfoPublic: z.number().min(0),
  contactInfoExposed: z.boolean(),
  financialDataExposed: z.boolean(),
  creditCardInBreaches: z.boolean(),
  bankingInfoPublic: z.boolean(),
  passwordReuse: z.boolean(),
  twoFactorEnabled: z.boolean(),
  securityAwareness: z.number().min(1).max(10),
  ageGroup: z.enum(["18-25", "26-35", "36-50", "51-65", "65+"]),
  location: z.string(),
  incomeLevel: z.enum(["low", "medium", "high"]),
  deviceSecurity: z.number().min(1).max(10),
  internetUsage: z.enum(["light", "moderate", "heavy"]),
  onlineShoppingFrequency: z.enum(["rare", "occasional", "frequent"]),
  socialTrust: z.number().min(1).max(10),
  scamAwareness: z.number().min(1).max(10),
  recentBreaches: z.boolean(),
  suspiciousActivity: z.boolean(),
  newAccountsOpened: z.number().min(0),
});

function calculateAdvancedFraudScore(factors: FraudRiskFactors): FraudScore {
  // 1. Vector Analysis
  
  // Exposure Vector: How much info is out there?
  let exposureScore = 0;
  exposureScore += Math.min(100, factors.emailBreaches * 15);
  exposureScore += factors.socialMediaExposure * 5;
  if (factors.personalInfoPublic > 5) exposureScore += 20;
  if (factors.contactInfoExposed) exposureScore += 15;
  exposureScore = Math.min(100, exposureScore);

  // Vulnerability Vector: How weak are the defenses?
  let vulnerabilityScore = 40; // Baseline
  if (factors.passwordReuse) vulnerabilityScore += 35;
  if (!factors.twoFactorEnabled) vulnerabilityScore += 30;
  vulnerabilityScore -= (factors.securityAwareness * 4); // Awareness reduces vulnerability
  vulnerabilityScore -= (factors.deviceSecurity * 2); // Good device security reduces vulnerability
  vulnerabilityScore = Math.max(0, Math.min(100, vulnerabilityScore));

  // Target Vector: How valuable/accessible are the assets?
  let targetScore = 20;
  if (factors.financialDataExposed) targetScore += 40;
  if (factors.creditCardInBreaches) targetScore += 30;
  if (factors.incomeLevel === 'high') targetScore += 15;
  if (factors.incomeLevel === 'medium') targetScore += 5;
  targetScore += factors.newAccountsOpened * 10;
  targetScore = Math.min(100, targetScore);

  // Behavioral Vector: Human factor risks
  let behavioralScore = 40;
  behavioralScore += (factors.socialTrust * 3); // Trusting nature increases risk
  behavioralScore -= (factors.scamAwareness * 4); // Scam awareness decreases risk
  if (factors.onlineShoppingFrequency === 'frequent') behavioralScore += 10;
  if (factors.internetUsage === 'heavy') behavioralScore += 10;
  behavioralScore = Math.max(0, Math.min(100, behavioralScore));

  // 2. Synergistic Scoring (The "Revolutionary" Part)
  // Instead of linear addition, we look for dangerous combinations.

  let rawScore = (exposureScore * 0.30) + (vulnerabilityScore * 0.35) + (targetScore * 0.20) + (behavioralScore * 0.15);
  let multiplier = 1.0;
  const riskFactors: FraudScore["riskFactors"] = []
  const protectiveFactors: FraudScore["protectiveFactors"] = []

  // Multiplier: The "Credential Cascade"
  if (factors.emailBreaches > 0 && factors.passwordReuse) {
    multiplier += 0.3;
    riskFactors.push({
      factor: "Credential Cascade Risk",
      impact: 300,
      severity: "critical",
      explanation: "Combination of breached emails and password reuse creates a critical vulnerability to credential stuffing attacks."
    });
  }

  // Multiplier: The "Digital Exhaust"
  if (factors.socialMediaExposure > 7 && factors.personalInfoPublic > 5) {
    multiplier += 0.2;
    riskFactors.push({
      factor: "Digital Exhaust Overload",
      impact: 200,
      severity: "high",
      explanation: "High social media activity combined with public personal info makes you an easy target for sophisticated social engineering."
    });
  }

  // Multiplier: The "Trust Gap"
  if (factors.socialTrust > 7 && factors.scamAwareness < 4) {
    multiplier += 0.25;
    riskFactors.push({
      factor: "Social Trust Disparity",
      impact: 250,
      severity: "high",
      explanation: "High trust levels combined with low scam awareness significantly increases susceptibility to manipulation."
    });
  }

  // Multiplier: The "High Value Exposure"
  if (factors.incomeLevel === 'high' && (factors.financialDataExposed || factors.creditCardInBreaches)) {
    multiplier += 0.2;
    riskFactors.push({
      factor: "High-Value Target Exposure",
      impact: 200,
      severity: "critical",
      explanation: "High income level combined with exposed financial data attracts persistent, targeted fraud attempts."
    });
  }

  // Calculate Final Score
  let finalScore = rawScore * multiplier * 10;
  finalScore = Math.min(1000, Math.round(finalScore));

  // Calculate risk level
  let riskLevel: FraudScore["riskLevel"]
  if (finalScore < 200) riskLevel = "very_low"
  else if (finalScore < 400) riskLevel = "low"
  else if (finalScore < 600) riskLevel = "medium"
  else if (finalScore < 800) riskLevel = "high"
  else if (finalScore < 900) riskLevel = "very_high"
  else riskLevel = "critical"

  // Calculate category scores
  const categoryScores = {
    identityTheft: Math.min(1000, (exposureScore * 6 + targetScore * 4) * multiplier),
    financialFraud: Math.min(1000, (targetScore * 7 + vulnerabilityScore * 3) * multiplier),
    socialEngineering: Math.min(1000, (behavioralScore * 6 + exposureScore * 4) * multiplier),
    accountTakeover: Math.min(1000, (vulnerabilityScore * 8 + exposureScore * 2) * multiplier),
    investmentScams: Math.min(1000, (behavioralScore * 5 + targetScore * 5) * multiplier),
    romanceScams: Math.min(1000, (behavioralScore * 7 + exposureScore * 3) * multiplier),
    techSupportScams: Math.min(1000, (behavioralScore * 4 + vulnerabilityScore * 4 + (factors.ageGroup === '65+' ? 200 : 0)) * multiplier),
    phishingAttacks: Math.min(1000, (exposureScore * 5 + behavioralScore * 5) * multiplier),
  }

  // Populate Standard Factors (if not covered by multipliers)
  if (factors.emailBreaches > 0 && !riskFactors.some(r => r.factor === "Credential Cascade Risk")) {
    riskFactors.push({
      factor: "Data Breach Exposure",
      impact: factors.emailBreaches * 20,
      severity: factors.emailBreaches > 5 ? "high" : "medium",
      explanation: `Your email appears in ${factors.emailBreaches} known data breaches.`
    });
  }

  if (!factors.twoFactorEnabled) {
    riskFactors.push({
      factor: "Missing 2FA Protection",
      impact: 150,
      severity: "high",
      explanation: "Lack of Two-Factor Authentication is a primary failure point for account security."
    });
  } else {
    protectiveFactors.push({
      factor: "2FA Enabled",
      protection: 100,
      explanation: "Two-Factor Authentication provides a strong barrier against unauthorized access."
    });
  }

  if (factors.securityAwareness > 7) {
    protectiveFactors.push({
      factor: "Security Conscious",
      protection: 80,
      explanation: "High security awareness score indicates strong mental defense against scams."
    });
  }

  if (factors.deviceSecurity > 7) {
    protectiveFactors.push({
      factor: "Hardened Device Security",
      protection: 60,
      explanation: "Strong device security practices reduce the risk of malware and unauthorized access."
    });
  }

  // Generate vulnerability profile
  const vulnerabilityProfile = {
    primaryVulnerabilities: [] as string[],
    attackVectors: [] as string[],
    targetValue: Math.round(targetScore),
  }

  if (vulnerabilityScore > 60) vulnerabilityProfile.primaryVulnerabilities.push("Weak Technical Defenses");
  if (exposureScore > 60) vulnerabilityProfile.primaryVulnerabilities.push("High Digital Footprint");
  if (behavioralScore > 60) vulnerabilityProfile.primaryVulnerabilities.push("Susceptibility to Manipulation");

  // Determine likely attack vectors based on highest category scores
  const sortedCategories = Object.entries(categoryScores).sort(([,a], [,b]) => b - a);
  vulnerabilityProfile.attackVectors = sortedCategories.slice(0, 3).map(([cat]) => 
    cat.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()) // CamelCase to Title Case
  );

  const immediateItems: string[] = [];
  const shortTermItems: string[] = [];
  const longTermItems: string[] = [];
  const monitoringItems: string[] = [];

  if (factors.passwordReuse) immediateItems.push("Stop reusing passwords immediately. Use a password manager.");
  if (!factors.twoFactorEnabled) immediateItems.push("Enable 2FA on email, banking, and social media.");
  if (factors.financialDataExposed) immediateItems.push("Freeze your credit reports to prevent unauthorized accounts.");
  if (factors.suspiciousActivity) immediateItems.push("Force a logout of all active sessions across your primary identity platforms.");
  if (factors.bankingInfoPublic) immediateItems.push("Directly notify your bank of public PII exposure and request enhanced account verification.");

  shortTermItems.push("Audit your social media privacy settings.");
  shortTermItems.push("Check haveibeenpwned.com for specific breach details.");
  if (factors.deviceSecurity < 7) shortTermItems.push("Perform a specialized audit of device permissions and remove unused legacy applications.");
  if (factors.onlineShoppingFrequency === "frequent") shortTermItems.push("Transition to single-use virtual cards for all non-recurring online purchases.");

  longTermItems.push("Build a habit of verifying urgent requests via a second channel.");
  longTermItems.push("Regularly review bank statements for small, unauthorized charges.");
  if (factors.scamAwareness < 5) longTermItems.push("Schedule a quarterly review of new phishing techniques and AI-based social engineering trends.");
  if (factors.incomeLevel === "high") longTermItems.push("Consult with a financial advisor about setting up an irrevocable trust for sensitive assets to obscure ownership.");

  monitoringItems.push("Set up transaction alerts on all bank cards.");
  if (factors.creditCardInBreaches) monitoringItems.push("Subscribe to active dark web alerting that triggers on matches of your full name combined with Zip code.");
  if (factors.newAccountsOpened > 0) monitoringItems.push("Set up a credit monitoring trigger that notifies you via phone call for any new inquiry.");

  const recommendations = {
    immediate: {
      description: "Critical emergency responses to active compromise signals.",
      items: immediateItems
    },
    shortTerm: {
      description: "Tactical adjustments to your digital footprint and device hygiene.",
      items: shortTermItems
    },
    longTerm: {
      description: "Behavioral planning and strategic defense to provide multi-year resilience.",
      items: longTermItems
    },
    monitoring: {
      description: "Ongoing habits and systems to maintain situational awareness.",
      items: monitoringItems
    }
  };

  // Trending threats relevant to user
  const trendingThreats = [
    {
      threat: "Deepfake Voice Scams",
      relevance: factors.socialMediaExposure > 5 ? 90 : 50,
      description: "Attackers using AI to clone voices from social media videos to call relatives claiming emergencies.",
      prevention: ["Establish a family 'safe word' for emergencies.", "Verify caller identity by calling them back."]
    },
    {
      threat: "Quishing (QR Phishing)",
      relevance: 70, // General threat
      description: "Malicious QR codes in public places or emails directing to fake login sites.",
      prevention: ["Inspect URLs after scanning QR codes.", "Don't scan codes in unexpected emails."]
    }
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
  const body = await request.json()
  const { userProfile, additionalFactors } = body

  // Create stable cache key based on inputs
  const email = userProfile?.email || 'anonymous'
  const cacheSecret = process.env.CACHE_SECRET || "fraud-score-cache"
  const payloadString = JSON.stringify({ email, additionalFactors })
  const digest = createHmac("sha256", cacheSecret).update(payloadString).digest("hex")
  const cacheKey = `advanced-fraud-score:${digest}`

  const cachedResult = llmCache.get(cacheKey)
  if (cachedResult) {
    return NextResponse.json({ ...cachedResult, metadata: { cacheKey, cached: true } })
  }

  // Build comprehensive risk factors from user profile
  const riskFactors: FraudRiskFactors = {
    emailBreaches: userProfile?.breachData?.totalExposures || 0,
    socialMediaExposure: userProfile?.socialData?.profilesFound || 0,
    personalInfoPublic: userProfile?.socialData?.publicInfoCount || 0,
    contactInfoExposed: userProfile?.socialData?.contactInfoExposed || false,

    financialDataExposed: userProfile?.breachData?.sensitiveDataExposed || false,
    creditCardInBreaches: userProfile?.breachData?.dataTypesExposed?.includes("Credit cards") || false,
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

    recentBreaches: userProfile?.breachData?.totalExposures > 0 || false,
    suspiciousActivity: additionalFactors?.suspiciousActivity || false,
    newAccountsOpened: additionalFactors?.newAccountsOpened || 0,
  }

  // Validate the risk factors using the schema
  const validatedRiskFactors = fraudRiskFactorsSchema.parse(riskFactors);

  const fraudScore = calculateAdvancedFraudScore(validatedRiskFactors)

  // Prepare data for templates
  const primaryConcern = fraudScore.vulnerabilityProfile.primaryVulnerabilities.length > 0 
    ? fraudScore.vulnerabilityProfile.primaryVulnerabilities[0] 
    : "General exposure";

  const riskFactorsList = fraudScore.riskFactors.length > 0
    ? fraudScore.riskFactors.map(f => `• **${f.factor}:** ${f.explanation}`).join("\n")
    : "• No significant risk factors identified based on current data.";

  const protectiveFactorsList = fraudScore.protectiveFactors.length > 0
    ? fraudScore.protectiveFactors.map(f => `• **${f.factor}:** ${f.explanation}`).join("\n")
    : "• No specific protective factors identified.";

  const recommendationsList = [
    ...fraudScore.recommendations.immediate.items.map(r => `• [Immediate] ${r}`),
    ...fraudScore.recommendations.shortTerm.items.map(r => `• [Short Term] ${r}`)
  ].slice(0, 5).join("\n");

  // Generate message using templates
  const intro = getRandomTemplate(FRAUD_SCORE_INTRO_TEMPLATES, {});
  const summary = getRandomTemplate(FRAUD_SCORE_SUMMARY_TEMPLATES, {
    score: fraudScore.overallScore.toString(),
    riskLevel: fraudScore.riskLevel.toUpperCase().replace("_", " "),
    primaryConcern
  });
  const risks = getRandomTemplate(FRAUD_RISK_FACTORS_TEMPLATES, { factors: riskFactorsList });
  const protective = getRandomTemplate(FRAUD_PROTECTIVE_FACTORS_TEMPLATES, { factors: protectiveFactorsList });
  const recs = getRandomTemplate(FRAUD_RECOMMENDATIONS_TEMPLATES, { recommendations: recommendationsList });
  const outro = getRandomTemplate(FRAUD_OUTRO_TEMPLATES, {});

  const aiAnalysis = `${intro}\n\n${summary}\n\n${risks}\n\n${protective}\n\n${recs}\n\n${outro}`;

  // Cache the response for future use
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
      modelUsed: process.env.OPENAI_MODEL || "gpt-4o",
      cacheEnabled: true
    }
  })
}, "advanced-fraud-score")
