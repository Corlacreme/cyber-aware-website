// src/lib/data-aggregator.ts
import { performComprehensiveBreachCheck } from "@/app/api/security/comprehensive-breach-check/route";
import { scanSocialPlatforms } from "@/app/api/security/social-platforms-scan/route";

export interface UserProfile {
  email: string;
  name: string;
}

export interface AggregatedData {
  breachData: any;
  socialData: any;
  threatPersonas: any[];
}

/**
 * Aggregates all necessary security data for a user from various sources.
 * This service acts as a single point of data collection for other APIs.
 *
 * @param userProfile - The user's profile containing email and name.
 * @returns A promise that resolves to the aggregated security data.
 */
export async function aggregateUserData(userProfile: UserProfile): Promise<AggregatedData> {
  const { email, name } = userProfile;

  if (!email || !name) {
    throw new Error("Email and name are required for data aggregation.");
  }

  // Use Promise.all to fetch data concurrently for better performance
  const [breachData, socialData] = await Promise.all([
    performComprehensiveBreachCheck(email),
    scanSocialPlatforms(name, email),
  ]);

  // Threat personas depend on the initial data, so it's fetched sequentially
  // Note: generateThreatPersona function is not exported from threat-persona route
  // For now, we'll create a mock threat persona analysis
  const threatPersonas: any[] = [];

  return { breachData, socialData, threatPersonas };
}