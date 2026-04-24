import { NextRequest } from "next/server"
import { createHmac } from "crypto"
import { llmCache } from "@/src/lib/cache"
import { scanSingleAsset } from "@/src/lib/data-aggregator"
import { performComprehensiveBreachCheck } from "@/app/api/security/comprehensive-breach-check/route"
import { scanSocialPlatforms } from "@/app/api/security/social-platforms-scan/route"
import { generateThreatPersona } from "@/src/lib/threat-persona-generator"
import { DeepInferenceSystem } from "@/src/lib/deep-inference-system"
import { computeInsightConfidence } from "@/src/lib/dashboard-utils"
import { SecurityDataNormalizer } from "@/src/lib/security-utils"
import { 
  getRandomTemplate,
  DASHBOARD_INTRO_TEMPLATES,
  DASHBOARD_SUMMARY_TEMPLATES,
  DASHBOARD_METRICS_TEMPLATES,
  DASHBOARD_THREATS_TEMPLATES,
  DASHBOARD_RECOMMENDATIONS_TEMPLATES,
  DASHBOARD_OUTRO_TEMPLATES 
} from "@/src/lib/chatbot/chat-templates"
import { MonitoredAsset, DashboardData, SecurityMetric, SecurityAlert, ScoreData, SocialPlatform } from "@/src/types/security"

function generateSecurityMetrics(breachData: any, socialData: any, scores: ScoreData, inferredData?: any): SecurityMetric[] {
  const metrics: SecurityMetric[] = [
    {
      name: "Identity Integrity",
      value: `${Math.max(0, 100 - (breachData.totalExposures * 5))}/100`,
      trend: breachData.totalExposures > 0 ? "down" : "stable",
      severity: breachData.totalExposures > 5 ? "critical" : breachData.totalExposures > 0 ? "medium" : "low",
      description: "Calculated based on confirmed data exposures and identity fragmentation.",
    },
    {
      name: "Digital Footprint",
      value: `${socialData.profilesFound} Profiles`,
      trend: socialData.profilesFound > 8 ? "up" : "stable",
      severity: socialData.profilesFound > 12 ? "high" : socialData.profilesFound > 5 ? "medium" : "low",
      description: "Volume of public social presence relative to security baseline.",
    },
    {
      name: "Email Security Score",
      value: `${scores.email}/100`,
      trend: scores.email < 70 ? "down" : "stable",
      severity: scores.email < 60 ? "high" : "low",
      description: "Resilience of primary identity identifiers against compromise.",
    },
  ];

  if (inferredData) {
    metrics.push(
      {
        name: "Attack Surface Index",
        value: `${inferredData.attackSurfaceTopology?.attackSurfaceScore || 0}/100`,
        trend: "stable",
        severity: (inferredData.attackSurfaceTopology?.attackSurfaceScore || 0) > 60 ? "high" : "low",
        description: "Measures the breadth of pathways an attacker could use to compromise your accounts.",
      },
      {
        name: "Target Attractiveness",
        value: `${inferredData.targetAttractiveness?.score || 0}/100`,
        trend: "stable",
        severity: (inferredData.targetAttractiveness?.score || 0) > 70 ? "critical" : "medium",
        description: "Evaluates how lucrative your data profile appears to professional cybercriminals.",
      },
      {
        name: "Deception Susceptibility",
        value: `${inferredData.deceptionSusceptibility?.score || 0}/100`,
        trend: "stable",
        severity: (inferredData.deceptionSusceptibility?.score || 0) > 50 ? "high" : "low",
        description: "AI-assessed vulnerability to psychological manipulation and social engineering.",
      }
    );
  }

  return metrics;
}

function generateSecurityAlerts(breachData: any, assets: MonitoredAsset[], inferredData?: any): SecurityAlert[] {
  const alerts: SecurityAlert[] = [];
  const exposedTypes = (breachData.dataTypesExposed || []).map((t: string) => t.toLowerCase());

  if (breachData.totalExposures > 0) {
    alerts.push({
      id: `alert-breach-${Date.now()}`,
      type: "breach",
      severity: breachData.totalExposures > 5 ? "critical" : "high",
      title: "Active Data Exposures Detected",
      description: `Your identity was found in ${breachData.totalExposures} breaches. High risk of credential stuffing.`,
      timestamp: new Date().toISOString(),
      actionRequired: true,
      status: "new",
      affectedAssets: ["Email"],
      recommendations: ["Change passwords", "Audit recent logins"]
    });
  }

  if (exposedTypes.includes("password") || exposedTypes.includes("passwords")) {
    alerts.push({
      id: `alert-pwd-${Date.now()}`,
      type: "breach",
      severity: "critical",
      title: "Plain-Text Password Exposure",
      description: "One or more breaches contained your actual password. Your accounts are at immediate risk of takeover.",
      timestamp: new Date().toISOString(),
      actionRequired: true,
      status: "new",
      affectedAssets: ["Multiple Accounts"],
      recommendations: ["Change passwords immediately", "Use a password manager"]
    });
  }

  if (breachData.sensitiveDataExposed) {
    alerts.push({
      id: `alert-sensitive-${Date.now()}`,
      type: "breach",
      severity: "critical",
      title: "Sensitive Identity Exposure",
      description: "Critical PII (financial data or IDs) found in dark web leaks. High risk of identity theft.",
      timestamp: new Date().toISOString(),
      actionRequired: true,
      status: "new",
      affectedAssets: ["Legal Identity"],
      recommendations: ["Freeze credit reports", "Enable fraud alerts"]
    });
  }

  if (inferredData?.deceptionSusceptibility?.score > 60) {
    alerts.push({
      id: `alert-deception-${Date.now()}`,
      type: "threat",
      severity: "high",
      title: "High Deception Susceptibility",
      description: "AI analysis suggests your digital footprint makes you a prime target for social engineering and phishing.",
      timestamp: new Date().toISOString(),
      actionRequired: false,
      status: "new",
      affectedAssets: ["Social Persona"],
      recommendations: ["Set profiles to private", "Enable 2FA on social media"]
    });
  }

  assets.filter(a => a.status === 'warning').forEach(asset => {
      alerts.push({
          id: `alert-asset-${asset.id}`,
          type: "vulnerability",
          severity: "medium",
          title: `Security Warning: ${asset.name}`,
          description: "This asset is linked to high-risk platforms or contains OSINT hits.",
          timestamp: new Date().toISOString(),
          actionRequired: false,
          status: "new",
          affectedAssets: [asset.name],
          recommendations: ["Review privacy settings"]
      });
  });
  return alerts;
}

async function generateComprehensiveDashboard(userProfile: any): Promise<DashboardData> {
  const breachData = userProfile.breachData || { totalExposures: 0, dataTypesExposed: [], riskScore: 0, sensitiveDataExposed: false };
  const originalSocialData = userProfile.socialData || { profilesFound: 0, riskFactors: [], privacyGrade: "A", overallRiskScore: 0, platforms: [] };
  const inferredData = userProfile.inferredData;
  const confirmedSocialProfiles = userProfile.confirmedSocialProfiles || [];
  const threatPersonas = userProfile.threatPersonas || [];
  const clientMonitoredAssets = userProfile.monitoredAssets || [];

  const hasConfirmedProfiles = confirmedSocialProfiles.length > 0;

  // If user has confirmed profiles, the report should only reflect those.
  // Otherwise, use all found profiles.
  const socialDataForReport = hasConfirmedProfiles
    ? (() => {
        const confirmedPlatforms = originalSocialData.platforms.filter((p: SocialPlatform) => 
            p.profileFound && confirmedSocialProfiles.some((cp: any) => cp.url === p.profileUrl)
        );
        const highRiskConfirmed = confirmedPlatforms.filter(
            (p: SocialPlatform) => (p.riskLevel === "high" || p.riskLevel === "critical")
        ).length;
        const totalExposureConfirmed = confirmedPlatforms.reduce((sum: number, p: SocialPlatform) => sum + p.publicInfo.length, 0);

        return {
            ...originalSocialData,
            platforms: confirmedPlatforms,
            profilesFound: confirmedPlatforms.length,
            overallRiskScore: Math.min(100, confirmedPlatforms.length * 5 + highRiskConfirmed * 15 + totalExposureConfirmed),
        };
    })()
    : originalSocialData;

  const mappedDarkWebHits = (breachData.breachDatabases || [])
    .filter((db: any) => db.found)
    .map((db: any, index: number) => ({
      id: `hit-${index}-${Date.now()}`,
      source: db.name,
      dataType: Array.from(new Set(
        (db.details?.[0]?.DataClasses || db.details?.[0]?.fields || ["Email", "PII"])
          .slice(0, 5)
          .map((t: string) => SecurityDataNormalizer.standardizeDataType(t))
      )).join(", "),
      date: SecurityDataNormalizer.standardizeDate(db.details?.[0]?.BreachDate || db.details?.[0]?.date || db.details?.[0]?.AddedDate),
      severity: (db.details?.[0]?.IsSensitive || breachData.sensitiveDataExposed) ? "critical" : "high"
    }));

  const dashboard: DashboardData = {
    overallSecurityScore: 0,
    riskLevel: "medium",
    metrics: [],
    alerts: [],
    threatIntelligence: {
      emergingThreats: [],
      industryTrends: [],
      geographicRisks: [],
    },
    compliance: {
      frameworks: [],
    },
    recommendations: [],
    trends: {
      securityScoreHistory: [],
      alertTrends: [],
      threatLandscape: [],
    },
    peerComparison: {
      category: "General User",
      userScore: 0,
      averageScore: 65,
      topPerformerScore: 95,
      percentile: 0
    },
    interactivePrompts: [],
    assets: [],
    activities: [],
    scores: { overall: 0, email: 0, social: 0, fraud: 0 },
    darkWebHits: mappedDarkWebHits,
    inferredAnalysis: inferredData ? {
      identityCompleteness: inferredData.syntheticIdentityProfile.completenessScore,
      riskAppetite: inferredData.digitalPsychometrics.riskAppetite,
      privacyConsciousness: inferredData.digitalPsychometrics.privacyConsciousness,
      technicalSophistication: inferredData.digitalPsychometrics.technicalSophistication,
      riskLevel: inferredData.riskLevel,
      syntheticIdentityProfile: inferredData.syntheticIdentityProfile,
      correlationMatrix: inferredData.correlationMatrix,
      digitalPsychometrics: inferredData.digitalPsychometrics,
      digitalHygiene: inferredData.digitalHygiene,
      targetAttractiveness: inferredData.targetAttractiveness,
      forecastedVectors: inferredData.forecastedVectors,
      temporalDynamics: inferredData.temporalDynamics,
      attackSurfaceTopology: inferredData.attackSurfaceTopology,
      socioTechnicalGraph: inferredData.socioTechnicalGraph,
      deceptionSusceptibility: inferredData.deceptionSusceptibility,
      recoveryPotential: inferredData.recoveryPotential,
      threatTrajectory: inferredData.threatTrajectory,
      crossVectorSynergy: inferredData.crossVectorSynergy
    } : undefined,
    deductiveAnalysis: inferredData?.deductiveSynthesis as any,
    threatPersonas: threatPersonas,
    foundSocialProfiles: originalSocialData.platforms.filter((p: SocialPlatform) => p.profileFound),
  }

  // 10. Assets & Activities (Build assets list first for scoring)
  dashboard.assets = [
    {
      id: "asset-email",
      name: userProfile.email,
      type: "email",
      status: breachData.totalExposures > 0 ? "breached" : "secure",
      lastScan: new Date().toLocaleDateString(),
      isEditable: false
    }
  ];

  // Add confirmed social profiles to assets
  confirmedSocialProfiles.forEach((profile: any, index: number) => {
    const platformData = originalSocialData.platforms.find((p: SocialPlatform) => p.profileUrl === profile.url);
    let status: MonitoredAsset["status"] = "secure";
    if (platformData) {
        if (platformData.riskLevel === 'high' || platformData.riskLevel === 'critical') {
            status = 'warning';
        }
        if (breachData.breachDatabases.some((db: any) => db.found && db.name.toLowerCase().includes(platformData.name.toLowerCase()))) {
            status = 'breached';
        }
    }
    dashboard.assets.push({
      id: `asset-social-${index}`,
      name: profile.platform,
      type: "social",
      status: status,
      lastScan: new Date().toLocaleDateString(),
      isEditable: false
    });
  });

  if (confirmedSocialProfiles.length === 0 && originalSocialData.profilesFound > 0) {
    dashboard.assets.push({
      id: "asset-social",
      name: "Social Identity",
      type: "social",
      status: originalSocialData.profilesFound > 10 ? "warning" : "secure",
      lastScan: new Date().toLocaleDateString(),
      isEditable: false
    });
  }

  // Append user-defined monitored assets that are not duplicates of system-generated ones
  const systemAssetNames = new Set(dashboard.assets.map(a => a.name.toLowerCase()));
  const userAssets = clientMonitoredAssets.filter((a: MonitoredAsset) => a.isEditable !== false && !systemAssetNames.has(a.name.toLowerCase()));
  dashboard.assets.push(...userAssets);

  // 1. Advanced Score Calculation
  let baseScore = 100;
  const breachImpact = Math.min(45, (breachData.totalExposures * 3) + (breachData.riskScore / 4));
  baseScore -= breachImpact;
  if (breachData.sensitiveDataExposed) baseScore -= 15;

  const exposedTypes = (breachData.dataTypesExposed || []).map((t: string) => t.toLowerCase());
  if (exposedTypes.includes("password") || exposedTypes.includes("passwords")) baseScore -= 10;

  // Social footprint impact
  // If profiles are confirmed, unconfirmed profiles have no impact.
  const confirmedImpact = socialDataForReport.profilesFound * 2.0;
  const unconfirmedImpact = hasConfirmedProfiles ? 0 : originalSocialData.profilesFound * 0.5;

  const socialImpact = Math.min(
    25, 
    confirmedImpact +
    unconfirmedImpact +
    (socialDataForReport.overallRiskScore / 10)
  );
  baseScore -= socialImpact;

  // Monitored asset impact
  let assetImpact = 0;
  dashboard.assets.forEach(asset => {
      if (asset.status === 'breached') {
          assetImpact += 5; // 5 points per breached asset
      } else if (asset.status === 'warning') {
          assetImpact += 2; // 2 points per warning asset
      }
  });
  baseScore -= assetImpact;

  dashboard.overallSecurityScore = Math.max(0, Math.round(baseScore));
  dashboard.riskLevel = baseScore < 50 ? "critical" : baseScore < 70 ? "high" : baseScore < 85 ? "medium" : "low";
  
  const fraudRisk = Math.min(100, (breachData.totalExposures * 4) + (socialDataForReport.profilesFound * 2) + (breachData.sensitiveDataExposed ? 20 : 0));
  const fraudScoreValue = Math.max(0, 100 - fraudRisk);

  dashboard.scores = {
    overall: dashboard.overallSecurityScore,
    email: Math.max(0, 100 - (breachData.totalExposures * 6)),
    social: Math.max(0, 100 - (socialDataForReport.profilesFound * 8)),
    fraud: fraudScoreValue
  };

  dashboard.metrics = generateSecurityMetrics(breachData, socialDataForReport, dashboard.scores, inferredData);
  dashboard.alerts = generateSecurityAlerts(breachData, dashboard.assets, inferredData);
  
  // 4. Personalized Threat Intelligence
  // Dynamic threats based on exposed data
  const dynamicThreats = [];

  if (exposedTypes.includes("phone") || exposedTypes.includes("mobile")) {
    dynamicThreats.push({
      name: "SIM Swapping Attacks",
      description: "Attackers may use your exposed phone number to hijack your cellular service and bypass SMS 2FA.",
      riskLevel: "high" as const,
      affectsUser: true,
      mitigation: ["Contact carrier to set PIN", "Switch to App-based 2FA", "Remove phone number from public profiles"]
    });
  }

  if (exposedTypes.includes("password")) {
    dynamicThreats.push({
      name: "Credential Stuffing",
      description: "Bots may use your exposed email/password combinations to attempt login on thousands of other services.",
      riskLevel: "critical" as const,
      affectsUser: true,
      mitigation: ["Enable 2FA everywhere", "Use unique passwords", "Monitor login logs"]
    });
  }

  if (socialDataForReport.profilesFound > 5) {
    dynamicThreats.push({
      name: "Targeted Social Engineering",
      description: "Your broad social footprint makes it easier for attackers to craft convincing personalized phishing lures.",
      riskLevel: "medium" as const,
      affectsUser: true,
      mitigation: ["Make profiles private", "Remove birthdate/location info", "Be skeptical of unsolicited messages"]
    });
  }

  // Default threats if none specific found
  if (dynamicThreats.length === 0) {
    dynamicThreats.push({
        name: "AI Voice Cloning Scams",
        description: "Criminals using AI to clone voices for family emergency scams",
        riskLevel: "high" as const,
        affectsUser: socialDataForReport.profilesFound > 0,
        mitigation: ["Establish family code words", "Verify emergency calls", "Limit voice samples online"],
    });
  }

  // Add standard threats
  dynamicThreats.push({
    name: "Deepfake Business Email Compromise",
    description: "AI-generated video calls impersonating executives for wire fraud",
    riskLevel: "critical" as const,
    affectsUser: true,
    mitigation: [
      "Verify large financial requests",
      "Use multi-channel verification",
      "Establish verification protocols",
    ],
  });

  dashboard.threatIntelligence = {
    emergingThreats: dynamicThreats,
    industryTrends: [
      {
        trend: "50% increase in AI-powered phishing attacks",
        impact: "Higher success rates due to personalization",
        relevance: "high",
      },
      {
        trend: "Rise in cryptocurrency-related scams",
        impact: "Significant financial losses for victims",
        relevance: "medium",
      },
      {
        trend: "Increased targeting of remote workers",
        impact: "Home network vulnerabilities exploited",
        relevance: "high",
      },
    ],
    geographicRisks: [
      {
        region: "United Kingdom",
        riskFactors: ["High fraud rates", "Sophisticated scam operations", "Regulatory compliance requirements"],
        recommendations: ["Report to Action Fraud", "Follow FCA guidelines", "Use UK-specific security resources"],
      },
    ],
  }

  // 5. Compliance Status
  dashboard.compliance = {
    frameworks: [
      {
        name: "Personal Data Protection",
        compliance: Math.round(dashboard.overallSecurityScore * 0.9),
        requirements: [
          {
            requirement: "Data Minimization",
            status: socialDataForReport.profilesFound < 5 ? "compliant" : "partial",
            description: "Limit personal information sharing on social media",
          },
          {
            requirement: "Access Control",
            status: exposedTypes.includes("password") ? "non_compliant" : "partial",
            description: "Enable 2FA on all accounts",
          },
          {
            requirement: "Data Monitoring",
            status: "compliant",
            description: "Regular breach monitoring in place",
          },
        ],
      },
      {
        name: "Financial Security Standards",
        compliance: Math.round(dashboard.overallSecurityScore * 0.8),
        requirements: [
          {
            requirement: "Strong Authentication",
            status: "partial",
            description: "2FA enabled on some financial accounts",
          },
          {
            requirement: "Regular Monitoring",
            status: "compliant",
            description: "Account monitoring alerts configured",
          },
          {
            requirement: "Incident Response",
            status: "non_compliant",
            description: "No formal incident response plan",
          },
        ],
      },
    ],
  }

  if (breachData.totalExposures > 0) {
    dashboard.recommendations.push({
      id: "rec-1",
      title: "Change Compromised Passwords",
      description: `Your email was found in ${breachData.totalExposures} breaches. Change passwords immediately.`,
      impact: "high",
      status: "pending"
    });
  }
  dashboard.recommendations.push({
    id: "rec-2",
    title: "Enable Two-Factor Authentication",
    description: "Add 2FA to your email and banking accounts to prevent unauthorized access.",
    impact: "high",
    status: "pending"
  });

  if (breachData.sensitiveDataExposed) {
    dashboard.recommendations.push({
      id: "rec-3",
      title: "Freeze Credit Reports",
      description: "Sensitive data was exposed. Prevent unauthorized accounts by freezing your credit with major bureaus.",
      impact: "high",
      status: "pending"
    });
  }

  // 7. Trend Data
  dashboard.trends = {
    securityScoreHistory: generateScoreHistory(dashboard.overallSecurityScore, userProfile.email),
    alertTrends: generateAlertTrends(userProfile.email),
    threatLandscape: [
      { category: "Phishing", count: 45 },
      { category: "Social Engineering", count: 32 },
      { category: "Malware", count: 28 },
      { category: "Identity Theft", count: 23 },
      { category: "Financial Fraud", count: 19 },
    ],
  }

  // 8. Peer Comparison
  dashboard.peerComparison = {
    category: "Technology Sector", // Dynamic based on profile in real app
    userScore: dashboard.overallSecurityScore,
    averageScore: 68,
    topPerformerScore: 96,
    percentile: Math.min(99, Math.floor((dashboard.overallSecurityScore / 100) * 100)) // Simplified percentile
  }

  // 9. Interactive Prompts
  dashboard.interactivePrompts = [
    "How can I improve my Email Security Score?",
    "Tell me more about the AI Voice Cloning threat.",
    "What are the immediate steps to fix my critical issues?",
    "Show me details about the recent data breaches."
  ]

  dashboard.activities = [
    {
      id: `act-${Date.now()}`,
      action: "Comprehensive Security Scan",
      timestamp: new Date().toISOString(),
      status: "completed"
    },
    {
      id: `act-${Date.now()-1000}`,
      action: "Dark Web Database Check",
      timestamp: new Date().toISOString(),
      status: "completed"
    }
  ];

  return dashboard;
}

// Simple pseudo-random number generator seeded by a string (email)
function getSeededRandom(seedStr: string) {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    const char = seedStr.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return () => {
    const x = Math.sin(hash++) * 10000;
    return x - Math.floor(x);
  };
}

function generateScoreHistory(currentScore: number, seed: string): { date: string; score: number }[] {
  const history = []
  const baseScore = currentScore
  const random = getSeededRandom(seed);

  for (let i = 30; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const variation = random() * 10 - 5 // ±5 points variation
    const score = Math.max(0, Math.min(100, baseScore + variation))

    history.push({
      date: date.toISOString().split("T")[0],
      score: Math.round(score),
    })
  }

  return history
}

function generateAlertTrends(seed: string): { date: string; count: number; severity: string }[] {
  const trends = []
  const severities = ["low", "medium", "high", "critical"]
  const random = getSeededRandom(seed);

  for (let i = 7; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)

    trends.push({
      date: date.toISOString().split("T")[0],
      count: Math.floor(random() * 10) + 1,
      severity: severities[Math.floor(random() * severities.length)],
    })
  }

  return trends
}

async function getCachedBreachData(email: string) {
  const cacheSecret = process.env.CACHE_SECRET || "breach-cache"
  const digest = createHmac("sha256", cacheSecret).update(email).digest("hex")
  // Use a distinct key prefix for raw data to avoid conflicts with the response-object cache in the breach route
  const key = `raw-breach-data:${digest}`
  
  const cached = llmCache.get<any>(key)
  if (cached) return cached

  const data = await performComprehensiveBreachCheck(email)
  llmCache.set(key, data, { customTTL: 600000 }) // 10 minutes cache
  return data
}

async function getCachedSocialData(name: string, email: string) {
  // Use a distinct key prefix for raw data
  const key = `raw-social-data:${email}`
  
  const cached = llmCache.get<any>(key)
  if (cached) return cached

  const data = await scanSocialPlatforms(name, email)
  llmCache.set(key, data, { customTTL: 600000 }) // 10 minutes cache
  return data
}

/**
 * POST /api/security/comprehensive-dashboard
 * Generate comprehensive security dashboard with AI insights
 */
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email, name, monitoredAssets = [], confirmedSocialProfiles = [] } = body;

  if (!email || !name) {
    return new Response(JSON.stringify({ error: "A user profile with email and name is required." }), { status: 400 });
  }

  // Helper to enqueue data in SSE format
  const enqueueData = (controller: ReadableStreamDefaultController, type: string, payload: any) => {
    controller.enqueue(`data: ${JSON.stringify({ type, payload })}\n\n`);
  };

  const stream = new ReadableStream({
    async start(controller) {
      try {
        // 1. Fetch core data while streaming initial asset state
        const initialAssets = monitoredAssets.map((asset: any) => ({ ...asset, status: 'scanning' }));
        enqueueData(controller, 'assets', initialAssets);

        const [breachData, socialData] = await Promise.all([
          getCachedBreachData(email),
          getCachedSocialData(name, email),
        ]);

        // 2. Concurrently scan assets and stream updates
        const assetPromises = initialAssets.map(async (asset: MonitoredAsset) => {
          // Optimization: If the asset is the primary email, reuse the breach data already fetched
          if (asset.type === 'email' && asset.name.toLowerCase() === email.toLowerCase()) {
            const status = breachData.totalExposures > 0 ? 'breached' : 'secure';
            const updatedAsset = { 
              ...asset, 
              status, 
              lastScan: new Date().toLocaleDateString(), 
              isScoreImpactful: breachData.totalExposures > 0 
            };
            enqueueData(controller, 'asset-update', updatedAsset);
            return updatedAsset;
          }
          const result = await scanSingleAsset(asset);
          const updatedAsset = { ...asset, status: result.status, lastScan: new Date().toLocaleDateString(), isScoreImpactful: result.isScoreImpactful };
          enqueueData(controller, 'asset-update', updatedAsset);
          return updatedAsset;
        });

        const refreshedAssets = await Promise.all(assetPromises);

        // 3. Generate remaining data that depends on refreshed assets
        const inferenceEngine = new DeepInferenceSystem(breachData, socialData);
        const inferredData = inferenceEngine.compute();

        const threatPersonas = await generateThreatPersona({
          email,
          name,
          breaches: breachData.breachDatabases || [],
          socialPlatforms: socialData.platforms || [],
          monitoredAssets: refreshedAssets,
          inferredData
        });

        // 4. Generate the final dashboard object
        const dashboardData = await generateComprehensiveDashboard({
          ...body,
          breachData,
          socialData,
          inferredData,
          threatPersonas,
          monitoredAssets: refreshedAssets,
        });

        // 5. Stream the final data chunks
        enqueueData(controller, 'scores', dashboardData.scores);
        // Assets have been streamed individually, but we send the final list to ensure consistency
        enqueueData(controller, 'assets', dashboardData.assets); 
        enqueueData(controller, 'metrics', dashboardData.metrics);
        enqueueData(controller, 'alerts', dashboardData.alerts);
        enqueueData(controller, 'recommendations', dashboardData.recommendations);
        enqueueData(controller, 'darkWebHits', dashboardData.darkWebHits);
        enqueueData(controller, 'inferredAnalysis', dashboardData.inferredAnalysis);
        enqueueData(controller, 'deductiveAnalysis', dashboardData.deductiveAnalysis);
        enqueueData(controller, 'threatIntelligence', dashboardData.threatIntelligence);
        enqueueData(controller, 'compliance', dashboardData.compliance);
        enqueueData(controller, 'peerComparison', dashboardData.peerComparison);
        enqueueData(controller, 'trends', dashboardData.trends);
        enqueueData(controller, 'threatPersonas', dashboardData.threatPersonas);
        enqueueData(controller, 'foundSocialProfiles', dashboardData.foundSocialProfiles);
        enqueueData(controller, 'activities', dashboardData.activities);

        // 6. Generate and stream AI insights
        const intro = getRandomTemplate(DASHBOARD_INTRO_TEMPLATES, {});
        const summary = getRandomTemplate(DASHBOARD_SUMMARY_TEMPLATES, {
          score: dashboardData.overallSecurityScore.toString(),
          riskLevel: dashboardData.riskLevel.toUpperCase(),
          activeAlerts: dashboardData.alerts.filter(a => a.status === 'new').length.toString(),
          criticalIssues: dashboardData.alerts.filter(a => a.severity === 'critical').length.toString()
        });
        const metricsList = dashboardData.metrics.slice(0, 4).map((m: SecurityMetric) => `- **${m.name}:** ${m.value} (${m.trend === 'up' ? 'Improving' : m.trend === 'down' ? 'Declining' : 'Stable'})`).join('\n');
        const metricsSection = getRandomTemplate(DASHBOARD_METRICS_TEMPLATES, { metrics: metricsList });
        const threatsList = (dashboardData.threatIntelligence?.emergingThreats || []).slice(0, 3).map((t: any) => `- **${t.name}:** ${t.riskLevel.toUpperCase()} risk`).join('\n');
        const threatsSection = getRandomTemplate(DASHBOARD_THREATS_TEMPLATES, { threats: threatsList });
        const recsList = dashboardData.recommendations.slice(0, 3).map((r: any) => `- ${r.title}`).join('\n');
        const recsSection = getRandomTemplate(DASHBOARD_RECOMMENDATIONS_TEMPLATES, { recommendations: recsList });
        const outro = getRandomTemplate(DASHBOARD_OUTRO_TEMPLATES, {});
        const aiInsights = `${intro}\n\n${summary}\n\n${metricsSection}\n\n${threatsSection}\n\n${recsSection}\n\n${outro}`;

        const confidence = computeInsightConfidence(dashboardData);
        enqueueData(controller, 'aiInsights', { insights: aiInsights, confidence });

        // 7. Signal completion
        controller.enqueue(`event: complete\ndata: ${JSON.stringify({ message: "Stream complete" })}\n\n`);

      } catch (error) {
        console.error("Streaming error in comprehensive-dashboard:", error);
        controller.enqueue(`event: error\ndata: ${JSON.stringify({ message: "An error occurred during data streaming." })}\n\n`);
      } finally {
        controller.close();
      }
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}