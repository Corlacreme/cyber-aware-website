import { NextRequest } from "next/server"
import { createHmac } from "crypto"
import { llmCache } from "@/src/lib/cache"
import { scanSingleAsset } from "@/src/lib/data-aggregator"
import { performComprehensiveBreachCheck } from "@/app/api/security/comprehensive-breach-check/route"
import { scanSocialPlatforms } from "@/app/api/security/social-platforms-scan/route"
import { generateThreatPersona } from "@/src/lib/threat-persona-generator"
import { DeepInferenceSystem } from "@/src/lib/deep-inference-system"
import { computeInsightConfidence } from "@/src/lib/dashboard-utils"
import { 
  SocialPlatform, 
  MonitoredAsset, 
  SecurityMetric, 
  SecurityAlert, 
  ActivityLog, 
  ScoreData, 
  Recommendation, 
  DarkWebHit, 
  DashboardData,
  PostureSummary,
  OperationalStatus,
  IdentityFootprint,
  IntelligenceInsights
} from "@/src/types/security"
import {
  getRandomTemplate,
  DASHBOARD_INTRO_TEMPLATES,
  DASHBOARD_SUMMARY_TEMPLATES,
  DASHBOARD_METRICS_TEMPLATES,
  DASHBOARD_THREATS_TEMPLATES,
  DASHBOARD_RECOMMENDATIONS_TEMPLATES,
  DASHBOARD_OUTRO_TEMPLATES
} from "@/src/lib/chatbot/chat-templates"


// --- Incremental Specialized Generators ---
function calculateSocialDataForReport(originalSocialData: any, confirmedSocialProfiles: any[]) {
  const hasConfirmedProfiles = confirmedSocialProfiles.length > 0;
  if (!hasConfirmedProfiles) return originalSocialData;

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
}

function buildDashboardAssets(email: string, breachData?: any, socialData?: any, confirmedProfiles: any[] = [], userAssets: any[] = []): MonitoredAsset[] {
  const isMetadataPhase = !breachData || !socialData;
  
  const assets: MonitoredAsset[] = [
    {
      id: "asset-email",
      name: email,
      type: "email",
      status: isMetadataPhase ? "scanning" : (breachData.totalExposures > 0 ? "breached" : "secure"),
      lastScan: new Date().toLocaleDateString(),
      isEditable: false
    }
  ];

  const platformMap = !isMetadataPhase && socialData?.platforms
    ? new Map<string, SocialPlatform>(
        socialData.platforms
          .filter((p: SocialPlatform) => !!p.profileUrl)
          .map((p: SocialPlatform) => [p.profileUrl as string, p])
      )
    : null;

  confirmedProfiles.forEach((profile: any, index: number) => {
    let status: MonitoredAsset["status"] = isMetadataPhase ? "scanning" : "secure";
    
    if (platformMap && profile.url) {
      const platformData = platformMap.get(profile.url);
      if (platformData) {
        if (platformData.riskLevel === 'high' || platformData.riskLevel === 'critical') status = 'warning';
        if (breachData.breachDatabases?.some((db: any) => db.found && db.name.toLowerCase().includes(platformData.name.toLowerCase()))) {
          status = 'breached';
        }
      }
    }

    assets.push({
      id: `asset-social-${index}`,
      name: profile.platform,
      type: "social",
      status,
      lastScan: new Date().toLocaleDateString(),
      isEditable: false
    });
  });

  const systemAssetNames = new Set(assets.map(a => a.name.toLowerCase()));
  const filteredUserAssets = userAssets
    .filter((a: MonitoredAsset) => a.isEditable !== false && !systemAssetNames.has(a.name.toLowerCase()))
    .map(a => isMetadataPhase ? { ...a, status: 'scanning' as const } : a);

  assets.push(...filteredUserAssets);
  
  return assets;
}

function calculateDetailedScores(email: string, breachData: any, socialDataForReport: any, assets: MonitoredAsset[]): ScoreData {
  let baseScore = 100;
  const breachImpact = Math.min(45, (breachData.totalExposures * 3) + (breachData.riskScore / 4));
  baseScore -= breachImpact;
  if (breachData.sensitiveDataExposed) baseScore -= 15;

  const exposedTypes = (breachData.dataTypesExposed || []).map((t: string) => t.toLowerCase());
  if (exposedTypes.includes("password") || exposedTypes.includes("passwords")) baseScore -= 10;

  const socialImpact = Math.min(25, (socialDataForReport.profilesFound * 2.0) + (socialDataForReport.overallRiskScore / 10));
  baseScore -= socialImpact;

  let assetImpact = 0;
  assets.forEach(asset => {
    if (asset.status === 'breached') assetImpact += 5;
    else if (asset.status === 'warning') assetImpact += 2;
  });
  baseScore -= assetImpact;

  return {
    overall: Math.max(0, Math.round(baseScore)),
    email: Math.max(0, 100 - (breachData.totalExposures * 5) - (breachData.sensitiveDataExposed ? 15 : 0)),
    social: Math.max(0, 100 - socialDataForReport.overallRiskScore),
    riskLevel: baseScore < 50 ? "high" : baseScore < 75 ? "medium" : "low"
  };
}

function generateSecurityMetrics(breachData: any, socialDataForReport: any, scores: ScoreData): SecurityMetric[] {
  return [
    {
      name: "Identity Integrity",
      value: `${Math.max(0, 100 - (breachData.totalExposures * 5))}/100`,
      trend: breachData.totalExposures > 0 ? "down" : "stable",
      severity: breachData.totalExposures > 5 ? "critical" : breachData.totalExposures > 0 ? "medium" : "low",
      description: `Integrity calculated based on ${breachData.totalExposures} confirmed data exposures.`,
      lastUpdated: new Date().toISOString(),
    },
    {
      name: "Digital Footprint",
      value: socialDataForReport.profilesFound > 0 ? `${socialDataForReport.profilesFound} Profiles` : "Minimal",
      trend: "stable",
      severity: socialDataForReport.profilesFound > 15 ? "high" : "low",
      description: `${socialDataForReport.profilesFound} profiles found. Privacy Grade: ${socialDataForReport.privacyGrade}.`,
      lastUpdated: new Date().toISOString(),
    },
    {
      name: "Fraud Risk Score",
      value: Math.round(1000 - (scores.overall * 8)),
      trend: "stable",
      severity: scores.overall < 50 ? "high" : "medium",
      description: "Calculated probability of becoming a fraud victim based on exposure.",
      lastUpdated: new Date().toISOString(),
    }
  ];
}

function generateSecurityAlerts(breachData: any, socialDataForReport: any, assets: MonitoredAsset[]): SecurityAlert[] {
  const alerts: SecurityAlert[] = [];
  const exposedTypes = (breachData.dataTypesExposed || []).map((t: string) => t.toLowerCase());

  if (breachData.totalExposures > 0) {
    alerts.push({
      id: `alert-breach-${Math.random().toString(36).substr(2, 9)}`,
      type: "breach",
      severity: breachData.totalExposures > 5 ? "critical" : "high",
      title: "Compromised Credentials Detected",
      description: `Your email address was identified in ${breachData.totalExposures} separate data breaches. Exposed data includes: ${breachData.dataTypesExposed?.slice(0, 3).join(", ")}${breachData.dataTypesExposed?.length > 3 ? "..." : "."}`,
      timestamp: new Date().toISOString(),
      actionRequired: true,
      status: "new",
      affectedAssets: ["Email Identity", ...breachData.dataTypesExposed?.slice(0, 2) || []],
      recommendations: ["Initiate password reset cycle", "Check HaveIBeenPwned for specifics", "Enable 2FA on linked accounts"]
    });
  } else {
    alerts.push({
      id: `alert-clean-${Math.random().toString(36).substr(2, 9)}`,
      type: "monitoring",
      severity: "low",
      title: "No Active Breaches Detected",
      description: "Your email address does not appear in our current breach database records.",
      timestamp: new Date().toISOString(),
      actionRequired: false,
      status: "resolved",
      affectedAssets: ["Email"],
      recommendations: ["Continue monitoring", "Maintain good password hygiene"]
    });
  }

  if (exposedTypes.includes("password")) {
    alerts.push({
      id: `alert-pwd-${Math.random().toString(36).substr(2, 9)}`,
      type: "vulnerability",
      severity: "critical",
      title: "Password Exposure Confirmed",
      description: "One or more of your passwords have been exposed in plain text or hash. This is a critical vulnerability.",
      timestamp: new Date().toISOString(),
      actionRequired: true,
      status: "new",
      affectedAssets: ["Account Access"],
      recommendations: ["Use a password manager to generate unique passwords", "Change passwords on all high-value accounts"]
    });
  }

  if (socialDataForReport.profilesFound > 0) {
    alerts.push({
      id: `alert-social-${Math.random().toString(36).substr(2, 9)}`,
      type: "social",
      severity:
        socialDataForReport.profilesFound > 15
          ? "high"
          : socialDataForReport.profilesFound > 5
            ? "medium"
            : "low",
      title: "Social Media Exposure Analysis",
      description: `Found ${socialDataForReport.profilesFound} social media profiles. High visibility increases risk of social engineering.`,
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      actionRequired: socialDataForReport.profilesFound > 10,
      status: "acknowledged",
      affectedAssets: ["Social Media Profiles", "Personal Information", "Location Data"],
      recommendations: ["Review privacy settings", "Limit personal information sharing", "Audit friend lists"],
    });
  }
  return alerts;
}

function generateRecommendations(breachData: any, socialDataForReport: any): Recommendation[] {
  const recommendations: Recommendation[] = [];
  if (breachData.totalExposures > 0) {
    recommendations.push({
      id: "rec-1",
      title: "Change Compromised Passwords",
      description: `Your email was found in ${breachData.totalExposures} breaches. Change passwords immediately.`,
      impact: "high",
      status: "pending"
    });
  }
  recommendations.push({
    id: "rec-2",
    title: "Enable Two-Factor Authentication",
    description: "Add 2FA to your email and banking accounts to prevent unauthorized access.",
    impact: "high",
    status: "pending"
  });
  if (socialDataForReport.profilesFound > 5) {
    recommendations.push({
      id: "rec-3",
      title: "Reduce Social Footprint",
      description: `You have ${socialDataForReport.profilesFound} public profiles.`,
      impact: "medium",
      status: "pending"
    });
  }
  return recommendations;
}

function generateDarkWebHits(breachData: any): DarkWebHit[] {
  if (!breachData.breachDatabases) return [];
  return breachData.breachDatabases
    .filter((db: any) => db.found)
    .map((db: any, index: number) => ({
      id: `hit-${index}`,
      source: db.name,
      dataType: "Credentials/PII",
      date: new Date().toLocaleDateString(),
      severity: "high"
    }));
}

function generateActivityLog(): ActivityLog[] {
  return [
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
}

async function generateComprehensiveDashboard(params: any): Promise<DashboardData> {
  const { email, breachData, socialData, inferredData, threatPersonas, monitoredAssets, confirmedSocialProfiles = [] } = params;

  const socialDataForReport = calculateSocialDataForReport(socialData, confirmedSocialProfiles);
  const assets = buildDashboardAssets(email, breachData, socialData, confirmedSocialProfiles, monitoredAssets);
  const scores = calculateDetailedScores(email, breachData, socialDataForReport, assets);

  return {
    overallSecurityScore: scores.overall,
    riskLevel: scores.overall < 50 ? "high" : scores.overall < 75 ? "medium" : "low",
    metrics: generateSecurityMetrics(breachData, socialDataForReport, scores),
    alerts: generateSecurityAlerts(breachData, socialDataForReport, assets),
    recommendations: generateRecommendations(breachData, socialDataForReport),
    assets,
    activities: generateActivityLog(),
    scores,
    darkWebHits: generateDarkWebHits(breachData),
    inferredAnalysis: inferredData,
    threatPersonas,
    foundSocialProfiles: socialData.platforms,
    deductiveAnalysis: inferredData.deductiveSynthesis,
    threatIntelligence: { emergingThreats: [], industryTrends: [], geographicRisks: [] },
    compliance: { frameworks: [] },
    trends: {
      securityScoreHistory: generateScoreHistory(scores.overall, email),
      alertTrends: generateAlertTrends(email),
      threatLandscape: [],
    },
    peerComparison: {
      category: "Technology Sector",
      userScore: scores.overall,
      averageScore: 68,
      topPerformerScore: 96,
      percentile: Math.min(99, Math.floor((scores.overall / 100) * 100))
    },
    interactivePrompts: [
      "How can I improve my Email Security Score?",
      "What are the immediate steps to fix my critical issues?"
    ]
  };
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
  const enqueueData = <K extends keyof DashboardData | 'asset-update'>(
    controller: ReadableStreamDefaultController, 
    type: K, 
    payload: K extends keyof DashboardData ? DashboardData[K] : any
  ) => {
    controller.enqueue(`data: ${JSON.stringify({ type, payload })}\n\n`);
  };

  const stream = new ReadableStream({
    async start(controller) {
      try {
        // 1. PHASE 1: Full Asset Skeleton (Zero Latency)
        // Provide the complete list of system and user assets immediately with scanning status
        const initialAssets = buildDashboardAssets(email, undefined, undefined, confirmedSocialProfiles, monitoredAssets);
        enqueueData(controller, 'assets', initialAssets);
        enqueueData(controller, 'activities', generateActivityLog());

        // 2. Start high-latency tasks in parallel
        // These individual asset scans hit Hudson Rock and run in background
        const assetPromises = initialAssets.map(async (asset: MonitoredAsset) => {
          const result = await scanSingleAsset(asset);
          // Use Pick-like structure for the update payload
          const updatedAsset: MonitoredAsset = { 
            ...asset, 
            status: result.status, 
            lastScan: new Date().toLocaleDateString(), 
            isScoreImpactful: result.isScoreImpactful 
          };
          enqueueData(controller, 'asset-update', updatedAsset);
          return updatedAsset;
        });

        // 3. PHASE 2: Identity Data (Medium Latency)
        // Fetch primary breach and social data
        const [breachData, socialData] = await Promise.all([
            getCachedBreachData(email),
            getCachedSocialData(name, email),
        ]);

        const platformMap = new Map<string, SocialPlatform>(socialData.platforms.map((p: SocialPlatform) => [p.name.toLowerCase(), p]));
        const inferenceEngine = new DeepInferenceSystem(breachData, socialData);
        const inferredData = inferenceEngine.compute();
        
        enqueueData(controller, 'inferredAnalysis', inferredData);
        enqueueData(controller, 'deductiveAnalysis', inferredData.deductiveSynthesis);
        enqueueData(controller, 'foundSocialProfiles', socialData.platforms);
        enqueueData(controller, 'darkWebHits', generateDarkWebHits(breachData));
        const socialDataForReport = calculateSocialDataForReport(socialData, confirmedSocialProfiles);
        enqueueData(controller, 'recommendations', generateRecommendations(breachData, socialDataForReport));

        // 4. PHASE 3: Complete Synthesis (High Latency)
        // Wait for external domain/IP asset scans to finish
        const rawAssetResults = await Promise.all(assetPromises);
        
        // Perform final reconciliation using the platformMap
        const refreshedAssets = await Promise.all(rawAssetResults.map(async (asset) => {
          if (asset.type === 'social') {
             const reconciled = await scanSingleAsset(asset, platformMap);
             return { ...asset, status: reconciled.status };
          }
          return asset;
        }));

        const threatPersonas = await generateThreatPersona({
          email,
          name,
          breaches: breachData.breachDatabases || [],
          socialPlatforms: socialData.platforms || [],
          monitoredAssets: refreshedAssets,
          inferredData: inferredData
        });

        const dashboardData = await generateComprehensiveDashboard({
          ...body,
          breachData,
          socialData,
          inferredData,
          threatPersonas,
          monitoredAssets: refreshedAssets,
        });

        // 6. Stream the final data chunks
        enqueueData(controller, 'scores', dashboardData.scores);
        // Assets have been streamed individually, but we send the final list to ensure consistency
        enqueueData(controller, 'assets', dashboardData.assets); 
        enqueueData(controller, 'metrics', dashboardData.metrics);
        enqueueData(controller, 'alerts', dashboardData.alerts);
        enqueueData(controller, 'recommendations', dashboardData.recommendations);
        enqueueData(controller, 'darkWebHits', dashboardData.darkWebHits);
        enqueueData(controller, 'threatPersonas', dashboardData.threatPersonas);
        enqueueData(controller, 'foundSocialProfiles', dashboardData.foundSocialProfiles);
        enqueueData(controller, 'activities', dashboardData.activities);

        // 7. Generate and stream AI insights
        const intro = getRandomTemplate(DASHBOARD_INTRO_TEMPLATES, {});
        const summary = getRandomTemplate(DASHBOARD_SUMMARY_TEMPLATES, {
          score: dashboardData.overallSecurityScore.toString(),
          riskLevel: dashboardData.riskLevel.toUpperCase(),
          activeAlerts: dashboardData.alerts.filter(a => a.status === 'new').length.toString(),
          criticalIssues: dashboardData.alerts.filter(a => a.severity === 'critical').length.toString()
        });
        const metricsList = dashboardData.metrics.slice(0, 4).map(m => `- **${m.name}:** ${m.value} (${m.trend === 'up' ? 'Improving' : m.trend === 'down' ? 'Declining' : 'Stable'})`).join('\n');
        const metricsSection = getRandomTemplate(DASHBOARD_METRICS_TEMPLATES, { metrics: metricsList });
        const threatsList = (dashboardData.threatIntelligence?.emergingThreats || []).slice(0, 3).map(t => `- **${t.name}:** ${t.riskLevel.toUpperCase()} risk`).join('\n');
        const threatsSection = getRandomTemplate(DASHBOARD_THREATS_TEMPLATES, { threats: threatsList });
        const recsList = dashboardData.recommendations.slice(0, 3).map(r => `- ${r.title}`).join('\n');
        const recsSection = getRandomTemplate(DASHBOARD_RECOMMENDATIONS_TEMPLATES, { recommendations: recsList });
        const outro = getRandomTemplate(DASHBOARD_OUTRO_TEMPLATES, {});
        const aiInsights = `${intro}\n\n${summary}\n\n${metricsSection}\n\n${threatsSection}\n\n${recsSection}\n\n${outro}`;

        const confidence = computeInsightConfidence(dashboardData);
        enqueueData(controller, 'aiInsights', { insights: aiInsights, confidence });

        // 8. Signal completion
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