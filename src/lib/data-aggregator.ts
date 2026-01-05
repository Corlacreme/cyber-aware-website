// src/lib/data-aggregator.ts
import { checkAllBreachSources } from "@/app/api/security/email-check/route";
import { scanAllSocialPlatforms } from "@/app/api/security/social-platforms-scan/route";
import { generateThreatPersona } from "@/app/api/security/threat-persona/route";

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
    checkAllBreachSources(email),
    scanAllSocialPlatforms({ email, name }),
  ]);

  // Threat personas depend on the initial data, so it's fetched sequentially
  const threatPersonas = await generateThreatPersona({
    email,
    name,
    breaches: breachData.hibpBreaches,
    socialPlatforms: socialData.results,
  });

  return { breachData, socialData, threatPersonas };
}