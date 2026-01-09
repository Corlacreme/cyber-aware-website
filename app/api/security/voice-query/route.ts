import { NextRequest, NextResponse } from "next/server"
import { llmService } from "@/src/lib/chatbot/llm-config"
import { llmCache } from "@/src/lib/cache"
import { errorManager, withErrorHandling } from "@/src/lib/security-utils"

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

  // Generate voice response using new LLM service with caching
  const prompt = `
    User voice query: "${context.query}"

    ${ 
      context.userProfile
        ? `User Profile:
- Email: ${context.userProfile.email || "Not provided"}
- Name: ${context.userProfile.name || "Not provided"}
- Risk Level: ${context.userProfile.riskLevel || "Unknown"}
- Recent Findings: ${JSON.stringify(context.userProfile.recentFindings || {})}`
        : ""
    }

    ${ 
      context.conversationHistory
        ? `Previous conversation:
${context.conversationHistory.join("\n")}`
        : ""
    }

    Provide a helpful, conversational response that addresses their security concern. If they're asking about specific checks, guide them to use the main interface for detailed analysis. Focus on immediate, actionable advice they can understand and implement.

    Structure your response for voice delivery with clear pauses and simple language.

    Query Type: ${analysis.queryType}
    Urgency: ${analysis.urgency}
    Entities: ${analysis.entities.join(", ")}

    Based on all the context, generate a JSON object with the following structure:
    {
      "response": "A conversational, helpful response to the user's query, optimized for voice.",
      "followUpQuestions": ["A few relevant follow-up questions to keep the conversation going."],
      "actionItems": ["A short list of clear, actionable steps the user should take."]
    }
  `

  try {
    const text = await llmService.generateText(prompt, {
      systemPrompt: `You are an expert cybersecurity voice assistant. Provide clear, conversational responses optimized for voice interaction. Keep responses under 200 words, use simple language, and structure information in easily digestible chunks.

Key guidelines:
- Speak naturally and conversationally
- Use pauses (indicated by periods) for clarity
- Provide specific, actionable advice
- Ask follow-up questions when appropriate
- Escalate to human support for complex issues
- Be reassuring but honest about risks

Query Type: ${analysis.queryType}
Urgency: ${analysis.urgency}
Entities: ${analysis.entities.join(", ")}`,
      model: "allenai/olmo-3-32b-think:free",
      maxTokens: 800,
      temperature: 0.7
    })

    const parsedResponse = JSON.parse(text);
    const shouldEscalate = analysis.urgency === "critical" && analysis.queryType === "emergency"

    return {
      response: parsedResponse.response || "I'm sorry, I couldn't generate a response.",
      followUpQuestions: parsedResponse.followUpQuestions || [],
      actionItems: parsedResponse.actionItems || [],
      shouldEscalate,
      confidence: 0.9,
    }
  } catch (error) {
    console.error("LLM voice response generation failed:", error)
    return generateFallbackResponse(context)
  }
}

function generateFallbackResponse(context: VoiceQueryContext): VoiceResponse {
  const analysis = analyzeVoiceQuery(context.query)

  let response = ""
  const actionItems: string[] = []

  switch (analysis.queryType) {
    case "security_check":
      response =
        "I can help you check your security. For a comprehensive email breach check, please use the main chat interface where I can scan your email against 15 billion records. For immediate concerns, make sure you're using unique passwords and have two-factor authentication enabled."
      actionItems.push("Use main chat for detailed email breach check", "Enable 2FA on important accounts")
      break

    case "emergency":
      response =
        "If you believe your accounts have been compromised, take immediate action. First, change your passwords starting with email and banking. Enable two-factor authentication. If this involves financial accounts, contact your bank immediately. For detailed help, use our main security assessment tool."
      actionItems.push("Change passwords immediately", "Contact bank if financial accounts affected", "Enable 2FA")
      break

    case "advice":
      response =
        "I'm here to help with your cybersecurity concerns. The most important steps are using unique passwords, enabling two-factor authentication, and being cautious of phishing attempts. For personalized advice based on your specific situation, please use the main chat interface."
      actionItems.push("Use unique passwords", "Enable 2FA", "Be cautious of phishing")
      break

    default:
      response =
        "I'm your cybersecurity assistant. I can help you check for email breaches, analyze your social media privacy, and provide personalized security advice. What specific security concern would you like help with today?"
      break
  }

  return {
    response,
    actionItems,
    shouldEscalate: analysis.urgency === "critical",
    confidence: 0.7,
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
      modelUsed: "allenai/olmo-3-32b-think:free",
      cacheEnabled: true
    }
  })
}, "enhanced-voice-query")
