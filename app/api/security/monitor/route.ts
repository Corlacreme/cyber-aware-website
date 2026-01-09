import { NextRequest, NextResponse } from "next/server"
import { llmService } from "@/src/lib/chatbot/llm-config"
import { llmCache } from "@/src/lib/cache"
import { errorManager, withErrorHandling } from "@/src/lib/security-utils"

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
  const { email, name, monitoringType } = await request.json()

  // In a real application, this would connect to live monitoring services.
  // For now, we return an empty array, as no real events have been detected.
  const alerts: MonitoringAlert[] = []

  // Generate AI analysis using new LLM service with caching
  const prompt = `
    Security monitoring update for ${name} (${email}):

    Recent alerts: ${JSON.stringify(alerts, null, 2)}

    Provide a clear monitoring report that includes:
    1. Summary of new security events
    2. Risk assessment of each alert
    3. Prioritized action items
    4. Prevention strategies for future

    Keep the tone professional and urgent where appropriate.
  `

  const message = await llmService.generateText(prompt, {
    systemPrompt: "You are a cybersecurity monitoring system providing real-time security alerts and recommendations.",
    model: "allenai/olmo-3-32b-think:free",
    maxTokens: 800,
    temperature: 0.7
  })

  // Cache the response for future use
  const cacheKey = `monitor:${email}:${alerts.length}`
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
      modelUsed: "allenai/olmo-3-32b-think:free",
      cacheEnabled: true
    }
  })
}, "monitor")
