// src/lib/data-aggregator.ts
import { performComprehensiveBreachCheck, ComprehensiveBreachResult } from "@/app/api/security/comprehensive-breach-check/route";
import { scanSocialPlatforms, SocialFootprintResult } from "@/app/api/security/social-platforms-scan/route";
import { generateThreatPersona } from "./threat-persona-generator";
import { DeepInferenceSystem, InferredData } from "./deep-inference-system";
import { llmCache } from "./cache";
import { createHmac } from "crypto";
import { fetchHudsonRock, mapHudsonRockFindings } from "@/src/lib/hudson-rock";
import { AssetStatus, MonitoredAsset, ThreatPersona } from "@/src/types/security";

export type { InferredData };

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

  // 1. Fetch core security data
  const [breachData, socialData] = await Promise.all([
    performComprehensiveBreachCheck(email),
    scanSocialPlatforms(name, email),
  ]);

  // 2. Refresh monitored assets statuses concurrently
  let refreshedAssets = monitoredAssets;
  if (monitoredAssets.length > 0) {
     const assetPromises = monitoredAssets.map(async (asset) => {
         // Optimization: Reuse breachData if the asset is the primary email
         if (asset.type === 'email' && asset.name.toLowerCase() === email.toLowerCase()) {
             return { 
                 ...asset, 
                 status: breachData.totalExposures > 0 ? "breached" : "secure" as AssetStatus, 
                 lastScan: new Date().toLocaleDateString() 
             };
         }
         const result = await scanSingleAsset(asset);
         return { ...asset, status: result.status, lastScan: new Date().toLocaleDateString() };
     });
     refreshedAssets = await Promise.all(assetPromises);
  }

  // 3. Generate personas (depends on breach/social data)
  const threatPersonas = await generateThreatPersona({
    email,
    name,
    breaches: breachData.breachDatabases || [],
    socialPlatforms: socialData.platforms || [],
    monitoredAssets: refreshedAssets
  });

  // 4. Run the deep inference system
  const inferenceEngine = new DeepInferenceSystem(breachData, socialData);
  const inferredData = inferenceEngine.compute();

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

function buildAssetCacheKey(asset: MonitoredAsset) {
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
  asset: MonitoredAsset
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