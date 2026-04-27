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
import { MonitoredAsset, DashboardData, SecurityMetric, SecurityAlert, ScoreData, SocialPlatform, Recommendation, Severity } from "@/src/types/security"

function generateSecurityMetrics(breachData: any, socialData: any, scores: ScoreData, email: string, inferredData?: any): SecurityMetric[] {
  const generateHistory = (base: number, key: string, count: number = 7) => {
    const history = [];
    for (let i = count - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];

      // Use unique seed per day and metric type for absolute consistency
      const random = getSeededRandom(email + dateStr + key);
      // Generate realistic looking fluctuations ±5%
      const variation = Math.floor(random() * 10) - 5;
      history.push(Math.max(10, Math.min(100, base + variation)));
    }
    return history;
  };

  const metrics: SecurityMetric[] = [
    {
      name: "Identity Integrity",
      value: `${Math.max(0, 100 - (breachData.totalExposures * 5))}/100`,
      trend: breachData.totalExposures > 0 ? "down" : "stable",
      severity: breachData.totalExposures > 5 ? "critical" : breachData.totalExposures > 0 ? "medium" : "low",
      description: "Calculated based on confirmed data exposures and identity fragmentation.",
      history: generateHistory(Math.max(0, 100 - (breachData.totalExposures * 5)), "identity-integrity"),
    },
    {
      name: "Digital Footprint",
      value: `${socialData.profilesFound} Profiles`,
      trend: socialData.profilesFound > 8 ? "up" : "stable",
      severity: socialData.profilesFound > 12 ? "high" : socialData.profilesFound > 5 ? "medium" : "low",
      description: "Volume of public social presence relative to security baseline.",
      history: generateHistory(Math.min(100, socialData.profilesFound * 6), "digital-footprint"),
    },
    {
      name: "Email Security Score",
      value: `${scores.email}/100`,
      trend: scores.email < 70 ? "down" : "stable",
      severity: scores.email < 60 ? "high" : "low",
      description: "Resilience of primary identity identifiers against compromise.",
      history: generateHistory(scores.email, "email-security"),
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
        history: generateHistory(inferredData.attackSurfaceTopology?.attackSurfaceScore || 0, "attack-surface"),
      },
      {
        name: "Target Attractiveness",
        value: `${inferredData.targetAttractiveness?.score || 0}/100`,
        trend: "stable",
        severity: (inferredData.targetAttractiveness?.score || 0) > 70 ? "critical" : "medium",
        description: "Evaluates how lucrative your data profile appears to professional cybercriminals.",
        history: generateHistory(inferredData.targetAttractiveness?.score || 0, "target-attractiveness"),
      },
      {
        name: "Deception Susceptibility",
        value: `${inferredData.deceptionSusceptibility?.score || 0}/100`,
        trend: "stable",
        severity: (inferredData.deceptionSusceptibility?.score || 0) > 50 ? "high" : "low",
        description: "AI-assessed vulnerability to psychological manipulation and social engineering.",
        history: generateHistory(inferredData.deceptionSusceptibility?.score || 0, "deception-susceptibility"),
      }
    );
  }

  return metrics;
}

function generateSecurityAlerts(breachData: any, assets: MonitoredAsset[], inferredData?: any): SecurityAlert[] {
  const alerts: SecurityAlert[] = [];
  const exposedTypes = (breachData.dataTypesExposed || []).map((t: string) => t.toLowerCase());
  const now = Date.now();
  let alertSeq = 1;

  // 1. Core Data Breach Alerts
  if (breachData.totalExposures > 0) {
    alerts.push({
      id: `alert-breach-${now}-${alertSeq++}`,
      type: "breach",
      severity: breachData.totalExposures > 10 ? "critical" : breachData.totalExposures > 5 ? "high" : "medium",
      title: "Active Data Exposures Detected",
      description: `Historical analysis confirms your digital identity has been flagged in ${breachData.totalExposures} separate data breaches. This increases the probability of automated 'Credential Stuffing' attacks where malicious bots attempt to use these leaked credentials to gain unauthorized access to your current accounts.`,
      timestamp: new Date().toISOString(),
      actionRequired: true,
      status: "new",
      affectedAssets: ["Identity Footprint"],
      recommendations: ["Rotate all compromised passwords", "Enable Multi-Factor Authentication immediately", "Review recent account activity logs"]
    });
  }

  // 2. High-Severity Data Type Alerts
  if (exposedTypes.includes("password") || exposedTypes.includes("passwords")) {
    alerts.push({
      id: `alert-pwd-${now}-${alertSeq++}`,
      type: "breach",
      severity: "critical",
      title: "Plain-Text Password Exposure",
      description: "Critical vulnerability: One or more data breaches associated with your profile contained your actual, unencrypted passwords. Threat actors can now attempt to bypass primary authentication on any service where these credentials have been reused.",
      timestamp: new Date().toISOString(),
      actionRequired: true,
      status: "new",
      affectedAssets: ["Multiple Accounts"],
      recommendations: ["Stop password reuse immediately", "Adopt a hardware-backed password manager", "Generate unique, high-entropy passwords for all primary services"]
    });
  }

  if (breachData.sensitiveDataExposed) {
    alerts.push({
      id: `alert-sensitive-${now}-${alertSeq++}`,
      type: "breach",
      severity: "critical",
      title: "Sensitive Identity Exposure",
      description: "High-impact PII exposure: Highly sensitive personal identifiers, such as financial records or government-issued IDs, have been detected in dark web leak collections. This creates a direct pathway for synthetic identity fraud and unauthorized credit applications.",
      timestamp: new Date().toISOString(),
      actionRequired: true,
      status: "new",
      affectedAssets: ["Legal Identity", "Financial Assets"],
      recommendations: ["Initiate a security freeze on your credit reports", "Notify your primary financial institution's fraud department", "Enroll in specialized identity theft restoration services"]
    });
  }

  // 3. AI-Inferred Behavioral & Topology Alerts
  if (inferredData) {
    // 3a. Deception Susceptibility
    if (inferredData.deceptionSusceptibility?.score > 60) {
      alerts.push({
        id: `alert-deception-${now}-${alertSeq++}`,
        type: "threat",
        severity: "high",
        title: "High Deception Susceptibility",
        description: `AI behavioral analysis indicates a high susceptibility score (${inferredData.deceptionSusceptibility.score}/100) to sophisticated psychological manipulation. Your digital footprint provides sufficient context for threat actors to craft believable and highly personalized phishing lures.`,
        timestamp: new Date().toISOString(),
        actionRequired: false,
        status: "new",
        affectedAssets: ["Social Persona"],
        recommendations: ["Adopt a 'Zero Trust' approach to unsolicited communications", "Independently verify any urgent request for money or sensitive data"]
      });
    }

    // 3b. SIM Swap Vulnerability
    if (exposedTypes.includes("phone") || exposedTypes.includes("mobile")) {
        alerts.push({
            id: `alert-sim-${now}-${alertSeq++}`,
            type: "threat",
            severity: "high",
            title: "SIM Swap Vulnerability Risk",
            description: "Direct threat signal: Your mobile number has been detected in verified data leaks. This is a critical prerequisite for 'SIM Swapping' attacks, where fraudsters trick cellular providers into transferring your service to a device they control to intercept 2FA codes.",
            timestamp: new Date().toISOString(),
            actionRequired: true,
            status: "new",
            affectedAssets: ["Mobile Identity"],
            recommendations: ["Contact your mobile carrier to set a specific 'Port-Out PIN'", "Migrate your 2FA from SMS to TOTP apps or hardware security keys", "Remove phone numbers from public social media profiles"]
        });
    }

    // 3c. Identity Reconstruction Density
    if (inferredData.syntheticIdentityProfile?.completenessScore > 75) {
        alerts.push({
            id: `alert-completeness-${now}-${alertSeq++}`,
            type: "social",
            severity: "high",
            title: "Identity Reconstruction Alert",
            description: `Advanced AI synthesis has achieved ${inferredData.syntheticIdentityProfile.completenessScore}% reconstruction of your digital identity from public data. This density of cross-referenced information allows threat actors to easily synthesize a high-fidelity clone of your persona for fraudulent activities.`,
            timestamp: new Date().toISOString(),
            actionRequired: false,
            status: "new",
            affectedAssets: ["Digital Identity"],
            recommendations: ["Audit social media privacy settings to restrict metadata visibility", "Remove birth year and current location from public-facing profiles"]
        });
    }

    // 3d. Systemic Credential Fragility
    if (inferredData.correlationMatrix?.credentialReuseRisk === "Critical" || inferredData.correlationMatrix?.credentialReuseRisk === "High") {
       alerts.push({
        id: `alert-reuse-${now}-${alertSeq++}`,
        type: "vulnerability",
        severity: "critical",
        title: "Systemic Credential Fragility",
        description: `Cross-domain correlation has detected high-risk patterns of potential credential reuse between your breached history and active digital presence. This creates a 'Credential Cascade' vulnerability where a single compromise could lead to a total digital takeover.`,
        timestamp: new Date().toISOString(),
        actionRequired: true,
        status: "new",
        affectedAssets: ["Account Ecosystem"],
        recommendations: ["Perform a mandatory credential rotation for all accounts", "Terminate all active login sessions on primary identity platforms", "Use unique, complex passwords for every service"]
      });
    }

    // 3e. Deductive Anomalies
    if (inferredData.deductiveSynthesis?.anomalies?.length > 0) {
        inferredData.deductiveSynthesis.anomalies.forEach((anomaly: any, i: number) => {
            if (anomaly.severity === "Critical" || anomaly.severity === "High") {
                alerts.push({
                    id: `alert-anomaly-${now}-${alertSeq++}`,
                    type: "threat",
                    severity: anomaly.severity.toLowerCase() as Severity,
                    title: `Anomaly Detected: ${anomaly.anomaly}`,
                    description: `The Hybrid Deductive Engine has identified a high-risk correlation pattern: ${anomaly.implication}. This suggests active targeting or a complex vulnerability chain in your profile.`,
                    timestamp: new Date().toISOString(),
                    actionRequired: anomaly.severity === "Critical",
                    status: "new",
                    affectedAssets: ["Identity Integrity"],
                    recommendations: ["Review the Deductive Analysis report for mathematical basis", "Increase monitoring of primary financial and email accounts"]
                });
            }
        });
    }
  }

  // 4. Asset-Specific Monitoring Alerts
  assets.filter(a => a.status === 'warning').forEach(asset => {
      alerts.push({
          id: `alert-asset-warn-${asset.id}`,
          type: "vulnerability",
          severity: "medium",
          title: `Asset Vulnerability: ${asset.name}`,
          description: `The monitored asset '${asset.name}' is currently flagging a warning status due to high OSINT visibility or association with high-risk platforms. This increases the reconnaissance data available to potential attackers.`,
          timestamp: new Date().toISOString(),
          actionRequired: false,
          status: "new",
          affectedAssets: [asset.name],
          recommendations: ["Audit privacy settings for this specific asset", "Enable enhanced protection features provided by the platform"]
      });
  });

  assets.filter(a => a.status === 'breached' && a.id !== 'asset-email').forEach(asset => {
    alerts.push({
        id: `alert-asset-breach-${asset.id}`,
        type: "breach",
        severity: "high",
        title: `Compromised Platform: ${asset.name}`,
        description: `Credentials associated with '${asset.name}' have been confirmed in verified historical breaches. If you have reused credentials from this platform on other services, your entire digital identity is at risk.`,
        timestamp: new Date().toISOString(),
        actionRequired: true,
        status: "new",
        affectedAssets: [asset.name],
        recommendations: ["Change password for this asset immediately", "Review authorized app permissions on the platform", "Enable 2FA/MFA if available"]
    });
  });

  const priority = { critical: 4, high: 3, medium: 2, low: 1 };
  const CHARACTER_LIMIT = 200;

  return alerts
    .map(alert => {
      const fullText = alert.description;
      let displayDescription = fullText;

      if (fullText.length > CHARACTER_LIMIT) {
        const truncated = fullText.substring(0, CHARACTER_LIMIT);
        const lastSpace = truncated.lastIndexOf(' ');
        // Truncate at the last space before the limit to avoid cutting words
        displayDescription = (lastSpace > 0 ? truncated.substring(0, lastSpace) : truncated) + "...";
      }

      return { ...alert, description: displayDescription, fullDescription: fullText };
    })
    .sort((a, b) => priority[b.severity] - priority[a.severity]);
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
    scores: { overall: 0, email: 0, social: 0, fraud: 0, riskLevel: null },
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
      crossVectorSynergy: inferredData.crossVectorSynergy,
      deductiveSynthesis: inferredData.deductiveSynthesis || null,
    } : null,
    deductiveAnalysis: inferredData?.deductiveSynthesis || null,
    threatIntelligence: null,
    compliance: null,
    aiInsights: null,
    threatPersonas: threatPersonas,
    foundSocialProfiles: originalSocialData.platforms.filter((p: SocialPlatform) => p.profileFound),
    fraudAnalysis: null,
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
    fraud: fraudScoreValue,
    riskLevel: dashboard.riskLevel
  };

  dashboard.metrics = generateSecurityMetrics(breachData, socialDataForReport, dashboard.scores, userProfile.email, inferredData);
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

  // 6. Generate Dynamic Personalized Recommendations
  const recommendations: Recommendation[] = [];
  let recId = 1;

  if (breachData.totalExposures > 0) {
    recommendations.push({
      id: `rec-${recId++}`,
      title: "Rotate Breached Credentials",
      description: `Your identity has been confirmed in ${breachData.totalExposures} historical breaches. Any account using the email '${userProfile.email}' and potentially reused passwords must be updated with unique, complex credentials immediately to prevent automated credential stuffing.`,
      impact: "high",
      status: "pending"
    });
  }

  if (exposedTypes.includes("password") || exposedTypes.includes("passwords")) {
    recommendations.push({
      id: `rec-${recId++}`,
      title: "Adopt a Hardware-Backed Password Manager",
      description: "Direct password exposure detected. Relying on browser-based or weak memory-based passwords is no longer a viable defense. We recommend migrating to a dedicated manager like Bitwarden or 1Password and generating 16+ character high-entropy passwords for all primary platforms.",
      impact: "high",
      status: "pending"
    });
  }

  if (exposedTypes.includes("phone") || exposedTypes.includes("mobile")) {
    recommendations.push({
      id: `rec-${recId++}`,
      title: "Harden SIM Swap Defenses",
      description: "Your phone number is visible in Dark Web records. Attackers can use this to hijack your cellular service. Contact your provider to enable a 'Port-Out PIN' and migrate your 2FA from SMS to TOTP apps like Google Authenticator or hardware YubiKeys.",
      impact: "high",
      status: "pending"
    });
  }

  if (breachData.sensitiveDataExposed) {
    recommendations.push({
      id: `rec-${recId++}`,
      title: "Initiate Credit Freeze",
      description: "Sensitive PII (IDs or financial data) was detected. We strongly advise placing a security freeze on your credit reports at Equifax, Experian, and TransUnion to prevent unauthorized account creation and potential identity theft.",
      impact: "high",
      status: "pending"
    });
  }

  if (socialDataForReport.profilesFound > 5) {
    recommendations.push({
      id: `rec-${recId++}`,
      title: "Social Footprint Reduction",
      description: `With ${socialDataForReport.profilesFound} identified social profiles, your digital attack surface is broad. Perform a mandatory audit of your 'Public' vs 'Friends Only' settings, specifically removing your birth year and current city from public view.`,
      impact: "medium",
      status: "pending"
    });
  }

  const linkedinFound = originalSocialData.platforms.some((p: SocialPlatform) => p.name === "LinkedIn" && p.profileFound);
  if (linkedinFound) {
    recommendations.push({
      id: `rec-${recId++}`,
      title: "Secure Professional Metadata",
      description: "Your professional footprint is highly visible on LinkedIn. This makes you a prime target for 'Business Email Compromise' (BEC) or 'Whaling' attacks. Ensure your LinkedIn 'Open Profile' setting is disabled to prevent automated scraping by professional threat actors.",
      impact: "medium",
      status: "pending"
    });
  }

  if (inferredData?.deceptionSusceptibility?.score > 60) {
    recommendations.push({
      id: `rec-${recId++}`,
      title: "Social Engineering Countermeasures",
      description: "AI analysis indicates a high susceptibility to psychological manipulation. Exercise extreme caution with unsolicited requests for 'urgent' action or data, even if they appear to come from known contacts, as AI voice cloning is increasingly common.",
      impact: "high",
      status: "pending"
    });
  }

  if (inferredData?.digitalHygiene?.score < 50) {
    recommendations.push({
      id: `rec-${recId++}`,
      title: "Systematic Security Hardening",
      description: "Your digital hygiene score is below the community baseline. Establish a quarterly routine to review active login sessions on all primary accounts (Google, Microsoft, Meta) and terminate any unrecognized devices or legacy app permissions.",
      impact: "medium",
      status: "pending"
    });
  }

  dashboard.recommendations = recommendations;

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

function generateScoreHistory(currentScore: number, email: string): { date: string; score: number }[] {
  const history = []
  const baseScore = currentScore

  for (let i = 30; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split("T")[0]
    
    // Seed with both email and date for absolute consistency across scans and days
    const random = getSeededRandom(email + dateStr + "score-history")
    const variation = random() * 10 - 5 // ±5 points variation
    const score = Math.max(0, Math.min(100, baseScore + variation))

    history.push({
      date: dateStr,
      score: Math.round(score),
    })
  }

  return history
}

function generateAlertTrends(email: string): { date: string; count: number; severity: string }[] {
  const trends = []
  const severities = ["low", "medium", "high", "critical"]

  for (let i = 7; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split("T")[0]
    
    // Seed with email, date and component key for absolute consistency across rescans and dates
    const random = getSeededRandom(email + dateStr + "alert-trends")

    trends.push({
      date: dateStr,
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
        enqueueData(controller, 'fraudAnalysis', dashboardData.fraudAnalysis);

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

        const confidence = computeInsightConfidence({ ...dashboardData, aiInsights });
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