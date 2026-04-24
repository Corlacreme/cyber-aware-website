import { NextRequest, NextResponse } from "next/server"
import { llmCache } from "@/src/lib/cache"
import { errorManager, withErrorHandling } from "@/src/lib/security-utils"
import { 
  getRandomTemplate, 
  VOICE_SECURITY_CHECK_TEMPLATES, 
  VOICE_EMERGENCY_TEMPLATES, 
  VOICE_ADVICE_TEMPLATES, 
  VOICE_GENERAL_TEMPLATES 
} from "@/src/lib/chatbot/chat-templates"

interface VoiceQueryContext {
  query: string
  userProfile?: {
    email?: string
    name?: string
    riskLevel?: string
    recentFindings?: any
  }
  conversationHistory?: string[]
  queryType: "security_check" | "advice" | "explanation" | "emergency" | "general"
  urgency: "low" | "medium" | "high" | "critical"
}

interface VoiceResponse {
  response: string
  followUpQuestions?: string[]
  actionItems?: string[]
  resources?: string[]
  shouldEscalate?: boolean
  confidence: number
}

async function analyzeVoiceQuery(query: string): Promise<{
  queryType: VoiceQueryContext["queryType"]
  urgency: VoiceQueryContext["urgency"]
  intent: string
  entities: string[]
}> {
  const queryLower = query.toLowerCase()

  // Determine query type
  let queryType: VoiceQueryContext["queryType"] = "general"
  if (queryLower.includes("check") || queryLower.includes("scan") || queryLower.includes("breach")) {
    queryType = "security_check"
  } else if (queryLower.includes("help") || queryLower.includes("advice") || queryLower.includes("recommend")) {
    queryType = "advice"
  } else if (queryLower.includes("explain") || queryLower.includes("what is") || queryLower.includes("how does")) {
    queryType = "explanation"
  } else if (
    queryLower.includes("emergency") ||
    queryLower.includes("urgent") ||
    queryLower.includes("hacked") ||
    queryLower.includes("compromised")
  ) {
    queryType = "emergency"
  }

  // Determine urgency
  let urgency: VoiceQueryContext["urgency"] = "low"
  if (
    queryLower.includes("urgent") ||
    queryLower.includes("emergency") ||
    queryLower.includes("immediately") ||
    queryLower.includes("asap")
  ) {
    urgency = "critical"
  } else if (
    queryLower.includes("soon") ||
    queryLower.includes("quickly") ||
    queryLower.includes("important") ||
    queryLower.includes("worried")
  ) {
    urgency = "high"
  } else if (queryLower.includes("when you can") || queryLower.includes("sometime")) {
    urgency = "medium"
  }

  // Extract entities
  const entities = []
  if (queryLower.includes("email")) entities.push("email")
  if (queryLower.includes("password")) entities.push("password")
  if (queryLower.includes("social media")) entities.push("social_media")
  if (queryLower.includes("facebook") || queryLower.includes("instagram") || queryLower.includes("twitter"))
    entities.push("social_platform")
  if (queryLower.includes("bank") || queryLower.includes("credit card")) entities.push("financial")
  if (queryLower.includes("phone") || queryLower.includes("mobile")) entities.push("phone")

  return {
    queryType,
    urgency,
    intent: queryLower,
    entities,
  }
}

async function generateVoiceResponse(context: VoiceQueryContext): Promise<VoiceResponse> {
  const analysis = await analyzeVoiceQuery(context.query)

  let response = "";
  const actionItems: string[] = [];
  const followUpQuestions: string[] = [];

  // Select template based on query type
  switch (analysis.queryType) {
    case "security_check":
      response = getRandomTemplate(VOICE_SECURITY_CHECK_TEMPLATES, {});
      actionItems.push("Use main chat for detailed email breach check", "Enable 2FA on important accounts");
      followUpQuestions.push("Would you like to know more about password security?", "Have you checked your email for breaches recently?");
      break;

    case "emergency":
      response = getRandomTemplate(VOICE_EMERGENCY_TEMPLATES, {});
      actionItems.push("Change passwords immediately", "Contact bank if financial accounts affected", "Enable 2FA");
      followUpQuestions.push("Do you need help finding your bank's fraud hotline?", "Have you noticed any other suspicious activity?");
      break;

    case "advice":
    case "explanation":
      response = getRandomTemplate(VOICE_ADVICE_TEMPLATES, {});
      actionItems.push("Use unique passwords", "Enable 2FA", "Be cautious of phishing");
      followUpQuestions.push("What specific service are you concerned about?", "Do you use a password manager?");
      break;

    default:
      response = getRandomTemplate(VOICE_GENERAL_TEMPLATES, {});
      followUpQuestions.push("How can I help you with your security today?", "Would you like to run a security scan?");
      break;
  }

  const shouldEscalate = analysis.urgency === "critical" && analysis.queryType === "emergency";

  return {
    response,
    actionItems,
    followUpQuestions,
    shouldEscalate,
    confidence: 0.9,
  }
}

/**
 * POST /api/security/voice-query
 * Generate enhanced voice response with AI insights
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  const { query, userProfile, conversationHistory } = await request.json()

  if (!query || typeof query !== "string") {
    throw errorManager.createValidationError("query", "Voice query is required")
  }

  const analysis = await analyzeVoiceQuery(query)

  const context: VoiceQueryContext = {
    query,
    userProfile,
    conversationHistory,
    queryType: analysis.queryType,
    urgency: analysis.urgency,
  }

  const voiceResponse = await generateVoiceResponse(context)

  // Cache the response for future use
  const cacheKey = `enhanced-voice-query:${query.substring(0, 50)}:${analysis.queryType}`
  llmCache.set(cacheKey, {
    voiceResponse,
    queryAnalysis: analysis,
    timestamp: new Date().toISOString(),
    queryProcessed: query
  }, { customTTL: 300000 }) // 5 minutes

  return NextResponse.json({
    ...voiceResponse,
    queryAnalysis: analysis,
    timestamp: new Date().toISOString(),
    queryProcessed: query,
    metadata: {
      cacheKey: cacheKey,
      modelUsed: process.env.OPENAI_MODEL || "gpt-4o",
      cacheEnabled: true
    }
  })
}, "enhanced-voice-query")
