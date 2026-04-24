import { openai } from '@ai-sdk/openai';
import { ModelMessage, streamText, Output } from 'ai';
import { z } from 'zod';

export const runtime = 'edge';

const responseSchema = z.object({
  response: z.string().describe("The chatbot's response to the user's query."),
  recommendations: z.array(z.string()).optional().describe('A list of actionable security recommendations.'),
  riskLevel: z.enum(['low', 'medium', 'high', 'critical']).optional().describe('The assessed risk level of the query.'),
});

export async function POST(req: Request) {
  const { messages }: { messages: ModelMessage[] } = await req.json();

  const result = await streamText({
    model: openai(process.env.OPENAI_MODEL || 'gpt-4o'),
    system: `You are an expert cybersecurity advisor named AI Shield Sentinel.
             Your goal is to provide helpful and accurate cybersecurity advice.
             Analyze the user's query and provide a response, along with optional recommendations and a risk level.
             Always respond in a structured JSON format.`,
    messages,
    experimental_output: Output.object({ schema: responseSchema }),
  });

  return result.toUIMessageStreamResponse();
}