import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

async function processVoiceQuery(query: string): Promise<string> {
  if (!process.env.OPENAI_API_KEY) {
    return "I'm sorry, but I need to be properly configured to help you. Please contact support for assistance with voice queries."
  }

  const { text } = await generateText({
    model: openai("gpt-4o"),
    system: `You are a helpful cybersecurity voice assistant. Provide clear, concise responses that are easy to understand when spoken aloud. Keep responses under 200 words and use simple language. Always be supportive and encouraging about security practices.

Key capabilities:
- Email breach checking
- Social media security advice
- Password security guidance
- Two-factor authentication help
- Scam prevention tips
- General cybersecurity education

If asked about specific technical implementations, provide step-by-step guidance that's easy to follow.`,
    prompt: `User voice query: "${query}"

Provide a helpful, conversational response that addresses their security concern. If they're asking about checking their email or social media, explain that they can use the main chat interface for detailed scans. Focus on providing immediate, actionable advice they can understand and implement.`,
  })

  return text
}

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json()

    if (!query || typeof query !== "string") {
      return NextResponse.json({ error: "Voice query is required" }, { status: 400 })
    }

    const response = await processVoiceQuery(query)

    return NextResponse.json({
      response,
      timestamp: new Date().toISOString(),
      queryProcessed: query,
    })
  } catch (error) {
    console.error("Voice query error:", error)
    return NextResponse.json(
      {
        response:
          "I'm sorry, I'm having trouble processing your request right now. Please try again or use the text chat interface.",
        error: "Processing failed",
      },
      { status: 500 },
    )
  }
}
