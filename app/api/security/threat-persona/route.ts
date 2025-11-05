import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

interface ThreatPersona {
  attackerType: "cybercriminal" | "scammer" | "identity_thief" | "stalker" | "social_engineer"
  likelihood: "low" | "medium" | "high" | "critical"
  attackVector: string
  exploitableData: string[]
  attackScenario: string
  preventionSteps: string[]
}

async function generateThreatPersona(userData: {
  email: string
  name: string
  breaches: any[]
  socialPlatforms: any[]
}): Promise<ThreatPersona[]> {
  if (!process.env.OPENAI_API_KEY) {
    // Return mock threat personas
    return [
      {
        attackerType: "scammer",
        likelihood: "high",
        attackVector: "Email Phishing",
        exploitableData: ["Email address", "Name", "Breach history"],
        attackScenario:
          "An attacker could send convincing phishing emails pretending to be from breached services, asking you to 'verify' your account.",
        preventionSteps: [
          "Never click links in unexpected emails",
          "Always verify requests by contacting the company directly",
          "Use two-factor authentication",
        ],
      },
    ]
  }

  const { text } = await generateText({
    model: openai("gpt-4o"),
    system: `You are a cybersecurity threat analyst. Analyze user data to predict how different types of attackers would exploit their digital footprint. Be specific and realistic about attack scenarios.`,
    prompt: `Analyze this user's digital footprint for potential attack vectors:

User Data:
- Email: ${userData.email}
- Name: ${userData.name}
- Breaches: ${JSON.stringify(userData.breaches)}
- Social Platforms: ${JSON.stringify(userData.socialPlatforms)}

Generate 2-3 realistic threat personas showing:
1. What type of attacker would target this user
2. How they would exploit the available data
3. Specific attack scenarios
4. Prevention steps

Format as JSON array with fields: attackerType, likelihood, attackVector, exploitableData, attackScenario, preventionSteps`,
  })

  try {
    return JSON.parse(text)
  } catch {
    return [
      {
        attackerType: "cybercriminal",
        likelihood: "medium",
        attackVector: "Data Analysis",
        exploitableData: ["Available user data"],
        attackScenario: "Based on your digital footprint, attackers could target you through various methods.",
        preventionSteps: ["Enable strong security measures", "Monitor your accounts regularly"],
      },
    ]
  }
}

export async function POST(request: NextRequest) {
  try {
    const userData = await request.json()
    const threatPersonas = await generateThreatPersona(userData)

    return NextResponse.json({
      threatPersonas,
      riskSummary: `Identified ${threatPersonas.length} potential attack vectors`,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Threat persona error:", error)
    return NextResponse.json({ error: "Failed to generate threat analysis" }, { status: 500 })
  }
}
