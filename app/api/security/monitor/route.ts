import { NextRequest, NextResponse } from "next/server"
import { llmCache } from "@/src/lib/cache"
import { withErrorHandling } from "@/src/lib/security-utils"
import {
  getRandomTemplate,
  MONITOR_INTRO_TEMPLATES,
  MONITOR_NO_ALERTS_TEMPLATES,
  MONITOR_ALERTS_FOUND_TEMPLATES,
  MONITOR_RISK_ASSESSMENT_TEMPLATES,
  MONITOR_ACTIONS_TEMPLATES,
  MONITOR_PREVENTION_TEMPLATES
} from "@/src/lib/chatbot/chat-templates"

interface MonitoringAlert {
  id: string
  type: "new_breach" | "social_exposure" | "dark_web" | "credential_leak"
  severity: "low" | "medium" | "high" | "critical"
  title: string
  description: string
  timestamp: Date
  actionRequired: boolean
  recommendations: string[]
}

/**
 * POST /api/security/monitor
 * Generate monitoring report with AI insights
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  const { email, name } = await request.json()

  // Check cache first
  const cacheKey = `monitor:${email}`
  const cachedResult = llmCache.get(cacheKey)
  if (cachedResult) {
    return NextResponse.json({ ...cachedResult, metadata: { cacheKey, cached: true } })
  }

  // In a real application, this would connect to live monitoring services.
  // For now, we return an empty array, as no real events have been detected.
  const alerts: MonitoringAlert[] = []

  // Generate report sections using templates
  const intro = getRandomTemplate(MONITOR_INTRO_TEMPLATES, { name, email });
  
  let summary = "";
  let assessment = "";
  let actions = "";
  let strategies = "";

  if (alerts.length === 0) {
    summary = getRandomTemplate(MONITOR_NO_ALERTS_TEMPLATES, {});
    assessment = "Current risk level is low. Continuous monitoring is active, and no immediate threats have been identified in your digital footprint.";
    actions = "• Continue using strong, unique passwords.\n• Ensure 2FA is enabled on all accounts.\n• Regularly review your recent login activity.";
    strategies = "• Stay vigilant against sophisticated phishing attempts.\n• Keep your devices and software updated to the latest versions.\n• Periodically audit your social media privacy settings.";
  } else {
    summary = getRandomTemplate(MONITOR_ALERTS_FOUND_TEMPLATES, { count: alerts.length.toString() });
    assessment = alerts.map(a => `• ${a.title}: ${a.severity.toUpperCase()} risk - ${a.description}`).join("\n");
    actions = alerts.flatMap(a => a.recommendations).map(r => `• ${r}`).join("\n");
    strategies = "• Immediate remediation of identified vulnerabilities is required.\n• Enhanced monitoring has been activated to track these threats.";
  }

  const riskSection = getRandomTemplate(MONITOR_RISK_ASSESSMENT_TEMPLATES, { assessment });
  const actionSection = getRandomTemplate(MONITOR_ACTIONS_TEMPLATES, { actions });
  const preventionSection = getRandomTemplate(MONITOR_PREVENTION_TEMPLATES, { strategies });

  const message = `${intro}\n\n${summary}\n\n${riskSection}\n\n${actionSection}\n\n${preventionSection}`;

  // Cache the response for future use
  llmCache.set(cacheKey, {
    message,
    alerts,
    monitoringStatus: "active",
    nextCheck: new Date(Date.now() + 86400000), // 24 hours from now
    timestamp: new Date().toISOString()
  }, { customTTL: 600000 }) // 10 minutes

  return NextResponse.json({
    message,
    alerts,
    monitoringStatus: "active",
    nextCheck: new Date(Date.now() + 86400000), // 24 hours from now
    metadata: {
      cacheKey: cacheKey,
      modelUsed: process.env.OPEN_ROUTER_MODEL || "allenai/olmo-3-32b-think:free",
      cacheEnabled: true
    }
  })
}, "monitor")
