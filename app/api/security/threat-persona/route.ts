import { NextRequest, NextResponse } from "next/server"
import { llmCache } from "@/src/lib/cache"
import { errorManager, withErrorHandling } from "@/src/lib/security-utils"
import { generateThreatPersona } from "@/src/lib/threat-persona-generator"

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

  // Check cache first
  const cacheKey = `threat-persona:${userData.email}:${userData.name}`
  const cachedResult = llmCache.get(cacheKey);
  if (cachedResult) {
    return NextResponse.json({ ...cachedResult, metadata: { cacheKey, cached: true } });
  }

  const threatPersonas = await generateThreatPersona(userData)

  // Cache the response for future use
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