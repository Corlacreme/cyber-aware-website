// src/lib/data-aggregator.ts
import { performComprehensiveBreachCheck, ComprehensiveBreachResult } from "@/app/api/security/comprehensive-breach-check/route";
import { scanSocialPlatforms, SocialFootprintResult, SocialPlatform } from "@/app/api/security/social-platforms-scan/route";
import { generateThreatPersona, ThreatPersona } from "./threat-persona-generator";
import { DeepInferenceSystem, InferredData } from "./deep-inference-system";
import { llmCache } from "./cache";
import { createHmac } from "crypto";
import { fetchHudsonRock, mapHudsonRockFindings } from "@/src/lib/hudson-rock";

export type { ThreatPersona };
export type { InferredData };

type AssetType = "email" | "domain" | "social";
type AssetStatus = "secure" | "warning" | "breached" | "scanning";

interface AssetToScan {
  type: AssetType;
  name: string;
  platform?: string;
}

export interface MonitoredAsset {
  id: string;
  name: string;
  type: AssetType;
  platform?: string;
  status: AssetStatus;
  lastScan: string;
  isEditable?: boolean;
}

export interface UserProfile {
  email: string;
  name: string;
  monitoredAssets?: MonitoredAsset[];
}

export interface AggregatedData {
  breachData: ComprehensiveBreachResult;
  socialData: SocialFootprintResult;
  threatPersonas: ThreatPersona[];
  inferredData: InferredData;
  monitoredAssets: MonitoredAsset[];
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
  const { email, name, monitoredAssets = [] } = userProfile;

  if (!email || !name) {
    throw new Error("Email and name are required for data aggregation.");
  }

  const cacheKey = buildAggregatorCacheKey(email, name);
  const cachedData = llmCache.get<AggregatedData>(cacheKey);
  if (cachedData) {
    console.log(`✅ Found cached aggregated data for ${email}`);
    return cachedData;
  }

  // 1. Fetch core security data first to enable reconciled asset lookups
  const [breachData, socialData] = await Promise.all([
    performComprehensiveBreachCheck(email),
    scanSocialPlatforms(name, email),
  ]);

  const platformMap = new Map<string, SocialPlatform>(socialData.platforms.map(p => [p.name.toLowerCase(), p]));

  const refreshedAssets = await Promise.all(monitoredAssets.map(async (asset) => {
    const result = await scanSingleAsset(asset, platformMap);
    return { ...asset, status: result.status, lastScan: new Date().toLocaleDateString() };
  }));

  // 3. Run the deep inference system
  const inferenceEngine = new DeepInferenceSystem(breachData, socialData);
  const inferredData = inferenceEngine.compute();

  // 4. Generate personas (depends on breach/social data and inferred data)
  const threatPersonas = await generateThreatPersona({
    email,
    name,
    breaches: breachData.breachDatabases || [],
    socialPlatforms: socialData.platforms || [],
    monitoredAssets: refreshedAssets,
    inferredData: inferredData
  });

  const aggregatedData = { 
    breachData, 
    socialData, 
    threatPersonas, 
    inferredData, 
    monitoredAssets: refreshedAssets 
  };

  llmCache.set(cacheKey, aggregatedData, { customTTL: 43200000 }); // Cache for 12 hours

  return aggregatedData;
}

function buildAssetCacheKey(asset: AssetToScan) {
  const { type, name, platform } = asset;
  const cacheSecret = process.env.CACHE_SECRET || "asset-scan-cache";
  const value = platform ? `${name}-${platform}` : name;
  const digest = createHmac("sha256", cacheSecret).update(`${type}:${value}`).digest("hex");
  return `single-asset-scan:${digest}`;
}

/**
 * Scans a single asset for security threats and returns its status.
 * Caches the result.
 *
 * @param asset - The asset to scan.
 * @returns A promise that resolves to the asset's status and scan details.
 */
export async function scanSingleAsset(
  asset: AssetToScan,
  platformMap?: Map<string, SocialPlatform>
): Promise<{ status: AssetStatus; scanDetails: any, isScoreImpactful: boolean }> {
  const { type, name, platform } = asset;

  const cacheKey = buildAssetCacheKey(asset);
  const cachedData = llmCache.get<{ status: AssetStatus; scanDetails: any, isScoreImpactful: boolean }>(cacheKey);

  if (cachedData) {
    console.log(`✅ Found cached scan result for asset: ${type} - ${name}`);
    return cachedData;
  }

  console.log(`🔍 Scanning single asset: ${type} - ${name}`);

  let status: AssetStatus = "secure";
  let isScoreImpactful: boolean = false;
  let scanDetails: any = {};

  try {
    switch (type) {
      case "email":
        const breachResult = await performComprehensiveBreachCheck(name);
        if (breachResult.totalExposures > 0) {
          isScoreImpactful = true;
          status = "breached";
        }
        scanDetails = { breaches: breachResult.totalExposures };
        break;

      case "domain":
        const domainResult = await fetchHudsonRock("domain", name);
        if (domainResult.ok && domainResult.data?.length > 0) {
          isScoreImpactful = true;
          const findings = mapHudsonRockFindings(domainResult.data, "domain", name);
          if (findings.length > 0) {
            status = "warning";
          }
        }
        scanDetails = { findings: domainResult.data?.length || 0 };
        break;

      case "social":
        const socialResult = await fetchHudsonRock("username", name);
        isScoreImpactful = true;
        if (socialResult.ok && socialResult.data?.length > 0) {
          const findings = mapHudsonRockFindings(socialResult.data, "username", name);
          if (findings.length > 0) {
            status = "warning";
          }
        }

        // Reconciliation Logic: 
        // If Hudson Rock finds a hit (warning) AND our social scan confirmed this profile exists,
        // we upgrade the status to 'breached' for higher confidence.
        if (platformMap && platform && status === "warning") {
          const reconciled = platformMap.get(platform.toLowerCase());
          if (reconciled?.profileFound) {
            status = "breached";
          }
        }

        scanDetails = { findings: socialResult.data?.length || 0, platform };
        break;
    }
  } catch (error) {
    console.error(`❌ Error scanning asset [${type}: ${name}]:`, error);
    status = "warning";
    scanDetails = { error: "Scan failed, asset added with warning status." };
  }

  const result = { status, scanDetails, isScoreImpactful };
  llmCache.set(cacheKey, result, { customTTL: 3600000 }); // Cache for 1 hour

  console.log(`✅ Finished scanning asset: ${type} - ${name}. Status: ${status}`);
  return result;
}