// src/lib/data-aggregator.ts
import { performComprehensiveBreachCheck, ComprehensiveBreachResult } from "@/app/api/security/comprehensive-breach-check/route";
import { scanSocialPlatforms, SocialFootprintResult } from "@/app/api/security/social-platforms-scan/route";
import { generateThreatPersona, ThreatPersona } from "./threat-persona-generator";
import { DeepInferenceSystem, InferredData } from "./deep-inference-system";
import { llmCache } from "./cache";
import { createHmac } from "crypto";

export type { ThreatPersona };
export type { InferredData };

export interface UserProfile {
  email: string;
  name: string;
}

export interface AggregatedData {
  breachData: ComprehensiveBreachResult;
  socialData: SocialFootprintResult;
  threatPersonas: ThreatPersona[];
  inferredData: InferredData;
}

function buildAggregatorCacheKey(email: string, name: string) {
  const cacheSecret = process.env.CACHE_SECRET || "aggregator-cache";
  const digest = createHmac("sha256", cacheSecret).update(email + name).digest("hex");
  return `aggregated-data:${digest}`;
}

/**
 * Aggregates all necessary security data for a user from various sources.
 * This service acts as a single point of data collection for other APIs.
 *
 * @param userProfile - The user's profile containing email and name.
 * @param options - Options for the aggregation, such as forcing a refresh.
 * @returns A promise that resolves to the aggregated security data.
 */
export async function aggregateUserData(
  userProfile: UserProfile
): Promise<AggregatedData> {
  const { email, name } = userProfile;

  if (!email || !name) {
    throw new Error("Email and name are required for data aggregation.");
  }

  const cacheKey = buildAggregatorCacheKey(email, name);
  const cachedData = llmCache.get<AggregatedData>(cacheKey);
  if (cachedData) {
    console.log(`✅ Found cached aggregated data for ${email}`);
    return cachedData;
  }

  // Use Promise.all to fetch data concurrently for better performance
  const [breachData, socialData] = await Promise.all([
    performComprehensiveBreachCheck(email),
    scanSocialPlatforms(name, email),
  ]);

  // Threat personas depend on the initial data, so it's fetched sequentially
  const threatPersonas = await generateThreatPersona({
    email,
    name,
    breaches: breachData.breachDatabases || [],
    socialPlatforms: socialData.platforms || []
  });

  // Run the deep inference system
  const inferenceEngine = new DeepInferenceSystem(breachData, socialData);
  const inferredData = inferenceEngine.compute();

  const aggregatedData = { breachData, socialData, threatPersonas, inferredData };

  llmCache.set(cacheKey, aggregatedData, { customTTL: 43200000 }); // Cache for 12 hours

  return aggregatedData;
}