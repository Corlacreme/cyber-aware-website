import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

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

export async function POST(request: NextRequest) {
  try {
    const { email, name, monitoringType } = await request.json()

    // Simulate monitoring alerts (in production, this would connect to real monitoring services)
    const alerts: MonitoringAlert[] = [
      {
        id: "1",
        type: "new_breach",
        severity: "high",
        title: "New Data Breach Detected",
        description: "Your email was found in a recent breach of TechCorp database affecting 2.3M users",
        timestamp: new Date(),
        actionRequired: true,
        recommendations: [
          "Change your TechCorp account password immediately",
          "Enable 2FA if not already active",
          "Monitor accounts for suspicious activity",
        ],
      },
      {
        id: "2",
        type: "social_exposure",
        severity: "medium",
        title: "Increased Social Media Exposure",
        description: "New public posts detected that may reveal personal information",
        timestamp: new Date(Date.now() - 86400000), // 1 day ago
        actionRequired: false,
        recommendations: [
          "Review recent social media posts",
          "Adjust privacy settings",
          "Consider limiting personal information sharing",
        ],
      },
    ]

    const { text } = await generateText({
      model: openai("gpt-4o"),
      system: `You are a cybersecurity monitoring system providing real-time security alerts and recommendations.`,
      prompt: `Security monitoring update for ${name} (${email}):

Recent alerts: ${JSON.stringify(alerts, null, 2)}

Provide a clear monitoring report that includes:
1. Summary of new security events
2. Risk assessment of each alert
3. Prioritized action items
4. Prevention strategies for future

Keep the tone professional and urgent where appropriate.`,
    })

    return NextResponse.json({
      message: text,
      alerts,
      monitoringStatus: "active",
      nextCheck: new Date(Date.now() + 86400000), // 24 hours from now
    })
  } catch (error) {
    console.error("Monitoring error:", error)
    return NextResponse.json({ error: "Failed to retrieve monitoring data" }, { status: 500 })
  }
}
