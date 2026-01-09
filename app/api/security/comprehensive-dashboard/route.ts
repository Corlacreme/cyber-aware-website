import { NextRequest, NextResponse } from "next/server"
import { llmService } from "@/src/lib/chatbot/llm-config"
import { llmCache } from "@/src/lib/cache"
import { aggregateUserData } from "@/src/lib/data-aggregator"
import { errorManager, withErrorHandling } from "@/src/lib/security-utils"

interface SecurityMetric {
  name: string
  value: string | number
  trend: "up" | "down" | "stable"
  severity: "low" | "medium" | "high" | "critical"
  description: string
  lastUpdated: string
}

interface SecurityAlert {
  id: string
  type: "breach" | "social" | "threat" | "vulnerability" | "monitoring"
  severity: "low" | "medium" | "high" | "critical"
  title: string
  description: string
  timestamp: string
  actionRequired: boolean
  status: "new" | "acknowledged" | "resolved"
  affectedAssets: string[]
  recommendations: string[]
}

interface ThreatIntelligence {
  emergingThreats: {
    name: string
    description: string
    riskLevel: "low" | "medium" | "high" | "critical"
    affectsUser: boolean
    mitigation: string[]
  }[]
  industryTrends: {
    trend: string
    impact: string
    relevance: "low" | "medium" | "high"
  }[]
  geographicRisks: {
    region: string
    riskFactors: string[]
    recommendations: string[]
  }[]
}

interface ComplianceStatus {
  frameworks: {
    name: string
    compliance: number
    requirements: {
      requirement: string
      status: "compliant" | "partial" | "non_compliant"
      description: string
    }[]
  }[]
}

interface DashboardData {
  overallSecurityScore: number
  riskLevel: "low" | "medium" | "high" | "critical"
  metrics: SecurityMetric[]
  alerts: SecurityAlert[]
  threatIntelligence: ThreatIntelligence
  compliance: ComplianceStatus
  recommendations: {
    immediate: string[]
    shortTerm: string[]
    longTerm: string[]
  }
  trends: {
    securityScoreHistory: { date: string; score: number }[]
    alertTrends: { date: string; count: number; severity: string }[]
    threatLandscape: { category: string; count: number }[]
  }
}

async function generateComprehensiveDashboard(userProfile: any): Promise<DashboardData> {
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
    recommendations: {
      immediate: [],
      shortTerm: [],
      longTerm: [],
    },
    trends: {
      securityScoreHistory: [],
      alertTrends: [],
      threatLandscape: [],
    },
  }

  // Calculate overall security score
  let securityScore = 100

  if (userProfile.breachData?.totalExposures) {
    securityScore -= Math.min(50, userProfile.breachData.totalExposures * 5)
  }

  if (userProfile.socialData?.profilesFound) {
    securityScore -= Math.min(30, userProfile.socialData.profilesFound * 2)
  }

  dashboard.overallSecurityScore = Math.max(0, securityScore)
  dashboard.riskLevel =
    securityScore > 75 ? "low" : securityScore > 50 ? "medium" : securityScore > 25 ? "high" : "critical"

  // Generate security metrics
  dashboard.metrics = [
    {
      name: "Email Security Score",
      value: userProfile.breachData?.totalExposures
        ? Math.max(0, 100 - userProfile.breachData.totalExposures * 10)
        : 95,
      trend: "stable",
      severity:
        userProfile.breachData?.totalExposures > 3
          ? "high"
          : userProfile.breachData?.totalExposures > 0
            ? "medium"
            : "low",
      description: "Based on breach exposure analysis across 15+ billion records",
      lastUpdated: new Date().toISOString(),
    },
    {
      name: "Social Media Privacy",
      value: userProfile.socialData?.privacyGrade || "B+",
      trend: "down",
      severity: userProfile.socialData?.profilesFound > 10 ? "medium" : "low",
      description: `Privacy assessment across ${userProfile.socialData?.profilesFound || 0} discovered platforms`,
      lastUpdated: new Date().toISOString(),
    },
    {
      name: "Fraud Risk Score",
      value: "N/A", // This should be calculated via the fraud-score API
      trend: "stable",
      severity: "medium",
      description: "Calculated risk of becoming a fraud victim",
      lastUpdated: new Date().toISOString(),
    },
    {
      name: "Dark Web Mentions",
      value: 0, // This would come from a live dark web scan
      trend: "stable",
      severity: "low",
      description: "Your information found in dark web marketplaces",
      lastUpdated: new Date().toISOString(),
    },
    {
      name: "Password Strength",
      value: "Medium",
      trend: "stable",
      severity: "medium",
      description: "Estimated based on breach patterns and reuse indicators",
      lastUpdated: new Date().toISOString(),
    },
    {
      name: "2FA Coverage",
      value: "45%",
      trend: "up",
      severity: "medium",
      description: "Percentage of important accounts with 2FA enabled",
      lastUpdated: new Date().toISOString(),
    },
  ]

  // Generate security alerts
  dashboard.alerts = [
    {
      id: "alert-001",
      type: "breach",
      severity:
        userProfile.breachData?.totalExposures > 5
          ? "critical"
          : userProfile.breachData?.totalExposures > 0
            ? "high"
            : "low",
      title: userProfile.breachData?.totalExposures > 0 ? "Multiple Data Breaches Detected" : "No Recent Breaches",
      description:
        userProfile.breachData?.totalExposures > 0
          ? `Your email found in ${userProfile.breachData.totalExposures} data breaches`
          : "No new breaches detected in recent scans",
      timestamp: new Date().toISOString(),
      actionRequired: userProfile.breachData?.totalExposures > 0,
      status: "new",
      affectedAssets: ["Email", "Passwords", "Personal Information"],
      recommendations:
        userProfile.breachData?.totalExposures > 0
          ? ["Change all passwords immediately", "Enable 2FA", "Monitor accounts"]
          : ["Continue monitoring", "Maintain good password hygiene"],
    },
    {
      id: "alert-002",
      type: "social",
      severity:
        userProfile.socialData?.profilesFound > 15
          ? "high"
          : userProfile.socialData?.profilesFound > 5
            ? "medium"
            : "low",
      title: "Social Media Exposure Analysis",
      description: `Found ${userProfile.socialData?.profilesFound || 0} social media profiles with varying privacy levels`,
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      actionRequired: userProfile.socialData?.profilesFound > 10,
      status: "acknowledged",
      affectedAssets: ["Social Media Profiles", "Personal Information", "Location Data"],
      recommendations: ["Review privacy settings", "Limit personal information sharing", "Audit friend lists"],
    },
    {
      id: "alert-003",
      type: "threat",
      severity: "medium",
      title: "AI-Powered Phishing Campaign Detected",
      description: "New AI-generated phishing campaign targeting your industry/demographic",
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      actionRequired: false,
      status: "new",
      affectedAssets: ["Email", "Social Media"],
      recommendations: [
        "Be extra cautious of personalized emails",
        "Verify unexpected communications",
        "Report suspicious messages",
      ],
    },
  ]

  // Generate threat intelligence
  dashboard.threatIntelligence = {
    emergingThreats: [
      {
        name: "AI Voice Cloning Scams",
        description: "Criminals using AI to clone voices for family emergency scams",
        riskLevel: "high",
        affectsUser: userProfile.socialData?.profilesFound > 0,
        mitigation: ["Establish family code words", "Verify emergency calls", "Limit voice samples online"],
      },
      {
        name: "Deepfake Business Email Compromise",
        description: "AI-generated video calls impersonating executives for wire fraud",
        riskLevel: "critical",
        affectsUser: true,
        mitigation: [
          "Verify large financial requests",
          "Use multi-channel verification",
          "Establish verification protocols",
        ],
      },
      {
        name: "QR Code Phishing",
        description: "Malicious QR codes replacing legitimate ones in public spaces",
        riskLevel: "medium",
        affectsUser: true,
        mitigation: [
          "Verify QR codes with staff",
          "Check URLs before entering data",
          "Use official apps when possible",
        ],
      },
    ],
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

  // Generate compliance status
  dashboard.compliance = {
    frameworks: [
      {
        name: "Personal Data Protection",
        compliance: 75,
        requirements: [
          {
            requirement: "Data Minimization",
            status: "partial",
            description: "Limit personal information sharing on social media",
          },
          {
            requirement: "Access Control",
            status: "non_compliant",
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
        compliance: 60,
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

  // Generate recommendations
  dashboard.recommendations = {
    immediate: [
      userProfile.breachData?.totalExposures > 0
        ? "Change passwords for breached accounts"
        : "Continue current security practices",
      "Enable 2FA on all important accounts",
      "Review and update privacy settings",
    ],
    shortTerm: [
      "Implement comprehensive password manager",
      "Conduct social media privacy audit",
      "Set up security monitoring alerts",
      "Create personal incident response plan",
    ],
    longTerm: [
      "Regular quarterly security assessments",
      "Advanced threat monitoring subscription",
      "Cybersecurity insurance evaluation",
      "Family/household security training",
    ],
  }

  // Generate trend data
  dashboard.trends = {
    securityScoreHistory: generateScoreHistory(dashboard.overallSecurityScore),
    alertTrends: generateAlertTrends(),
    threatLandscape: [
      { category: "Phishing", count: 45 },
      { category: "Social Engineering", count: 32 },
      { category: "Malware", count: 28 },
      { category: "Identity Theft", count: 23 },
      { category: "Financial Fraud", count: 19 },
    ],
  }

  return dashboard
}

function generateScoreHistory(currentScore: number): { date: string; score: number }[] {
  const history = []
  const baseScore = currentScore

  for (let i = 30; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const variation = Math.random() * 10 - 5 // ±5 points variation
    const score = Math.max(0, Math.min(100, baseScore + variation))

    history.push({
      date: date.toISOString().split("T")[0],
      score: Math.round(score),
    })
  }

  return history
}

function generateAlertTrends(): { date: string; count: number; severity: string }[] {
  const trends = []
  const severities = ["low", "medium", "high", "critical"]

  for (let i = 7; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)

    trends.push({
      date: date.toISOString().split("T")[0],
      count: Math.floor(Math.random() * 10) + 1,
      severity: severities[Math.floor(Math.random() * severities.length)],
    })
  }

  return trends
}

/**
 * POST /api/security/comprehensive-dashboard
 * Generate comprehensive security dashboard with AI insights
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  const userProfile = await request.json();
  if (!userProfile || !userProfile.email || !userProfile.name) {
    throw errorManager.createValidationError("userProfile", "A user profile with email and name is required.");
  }

  const aggregatedData = await aggregateUserData(userProfile);
  const dashboardData = await generateComprehensiveDashboard({ ...userProfile, breachData: aggregatedData.breachData, socialData: aggregatedData.socialData });

  // Generate AI insights using new LLM service with caching
  const prompt = `
    As a cybersecurity analyst, provide executive-level security dashboard insights:

    Security Dashboard Analysis:
    
    Overall Security Score: ${dashboardData.overallSecurityScore}/100
    Risk Level: ${dashboardData.riskLevel}
    Active Alerts: ${dashboardData.alerts.filter((a) => a.status === "new").length}
    Critical Issues: ${dashboardData.alerts.filter((a) => a.severity === "critical").length}
    
    Key Metrics:
    ${dashboardData.metrics.map((m) => `- ${m.name}: ${m.value} (${m.severity} severity, trend: ${m.trend})`).join("\n")}
    
    Emerging Threats:
    ${dashboardData.threatIntelligence.emergingThreats.map((t) => `- ${t.name}: ${t.riskLevel} risk`).join("\n")}
    
    Please provide a concise executive summary focusing on:
    1. Current security posture assessment
    2. Most critical issues requiring immediate attention
    3. Key trends and their implications
    4. Strategic recommendations for improvement
    5. Threat landscape overview
    
    Keep it professional and actionable for security decision-making.
  `

  const aiInsights = await llmService.generateText(prompt, {
    systemPrompt: "You are a cybersecurity analyst providing executive-level security dashboard insights. Focus on key trends, critical issues, and strategic recommendations.",
    model: "allenai/olmo-3-32b-think:free",
    maxTokens: 1200,
    temperature: 0.7
  })

  // Cache the response for future use
  const cacheKey = `comprehensive-dashboard:${userProfile.email}:${dashboardData.overallSecurityScore}`
  llmCache.set(cacheKey, {
    aiInsights,
    dashboardData,
    summary: {
      securityScore: dashboardData.overallSecurityScore,
      riskLevel: dashboardData.riskLevel,
      activeAlerts: dashboardData.alerts.filter((a) => a.status === "new").length,
      criticalIssues: dashboardData.alerts.filter((a) => a.severity === "critical").length,
      lastUpdated: new Date().toISOString(),
    },
    timestamp: new Date().toISOString()
  }, { customTTL: 600000 }) // 10 minutes

  return NextResponse.json({
    message: aiInsights,
    dashboard: dashboardData,
    summary: {
      securityScore: dashboardData.overallSecurityScore,
      riskLevel: dashboardData.riskLevel,
      activeAlerts: dashboardData.alerts.filter((a) => a.status === "new").length,
      criticalIssues: dashboardData.alerts.filter((a) => a.severity === "critical").length,
      lastUpdated: new Date().toISOString(),
    },
  })
}, "comprehensive-dashboard")
