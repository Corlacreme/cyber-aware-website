import { NextRequest, NextResponse } from "next/server"
import { llmService } from "@/src/lib/chatbot/llm-config"
import { llmCache } from "@/src/lib/cache"
import { errorManager, withErrorHandling } from "@/src/lib/security-utils"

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
  // Generate threat analysis using new LLM service with caching
  const prompt = `
    Analyze this user's digital footprint for potential attack vectors:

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

    Your response MUST be a valid JSON array of objects. Each object should have the following fields: 
    "attackerType" (string, enum: "cybercriminal", "scammer", "identity_thief", "stalker", "social_engineer"), 
    "likelihood" (string, enum: "low", "medium", "high", "critical"), "attackVector" (string), "exploitableData" (array of strings), "attackScenario" (string), "preventionSteps" (array of strings).
  `

  try {
    const text = await llmService.generateText(prompt, {
      systemPrompt: "You are a cybersecurity threat analyst. Analyze user data to predict how different types of attackers would exploit their digital footprint. Be specific and realistic about attack scenarios.",
      model: process.env.OPEN_ROUTER_MODEL || "allenai/olmo-3-32b-think:free",
      maxTokens: 1000,
      temperature: 0.7
    })

    // Try to parse the JSON response
    try {
      return JSON.parse(text)
    } catch {
      console.warn("Failed to parse LLM response as JSON, returning empty array")
      return []
    }
  } catch (error) {
    console.error("LLM threat analysis failed:", error)
    return []
  }
}

/**
 * POST /api/security/threat-persona
 * Generate threat persona analysis based on user data
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  const userData = await request.json()

  // Validate input
  if (!userData.email || !userData.name) {
    throw errorManager.createValidationError("userData", "Email and name are required")
  }

  const threatPersonas = await generateThreatPersona(userData)

  // Cache the response for future use
  const cacheKey = `threat-persona:${userData.email}:${userData.name}`
  llmCache.set(cacheKey, {
    threatPersonas,
    riskSummary: `Identified ${threatPersonas.length} potential attack vectors`,
    timestamp: new Date().toISOString()
  }, { customTTL: 600000 }) // 10 minutes

  return NextResponse.json({
    threatPersonas,
    riskSummary: `Identified ${threatPersonas.length} potential attack vectors`,
    timestamp: new Date().toISOString(),
    metadata: {
      cacheKey: cacheKey,
      modelUsed: process.env.OPEN_ROUTER_MODEL || "allenai/olmo-3-32b-think:free",
      cacheEnabled: true
    }
  })
}, "threat-persona")