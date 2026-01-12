// src/lib/data-aggregator.ts
import { performComprehensiveBreachCheck, ComprehensiveBreachResult } from "@/app/api/security/comprehensive-breach-check/route";
import { scanSocialPlatforms, SocialFootprintResult } from "@/app/api/security/social-platforms-scan/route";
import { generateThreatPersona, ThreatPersona } from "./threat-persona-generator";
export type { ThreatPersona };

export interface UserProfile {
  email: string;
  name: string;
}

export interface InferredData {
  // Layer 1: Identity Synthesis
  syntheticIdentityProfile: {
    completenessScore: number; // 0-100
    exposedAttributes: string[]; // e.g. ["Email", "Phone", "DOB"]
    inferredAttributes: string[]; // e.g. ["Likely Location", "Probable Employer"]
  };
  
  // Layer 2: Cross-Domain Correlation
  correlationMatrix: {
    platformOverlap: number; // Count of platforms appearing in both breaches and social
    credentialReuseRisk: "Low" | "Medium" | "High" | "Critical";
    crosscontaminationScore: number; // 0-100
  };

  // Layer 3: Behavioral Psychographics
  digitalPsychometrics: {
    riskAppetite: number; // 0-100
    privacyConsciousness: number; // 0-100
    technicalSophistication: "Novice" | "Average" | "Advanced";
  };

  // Layer 4: Predictive Threat Vectors
  forecastedVectors: {
    vector: string;
    probability: number;
    severity: string;
    reasoning: string;
  }[];

  // Layer 5: Temporal Dynamics
  temporalDynamics: {
    breachVelocity: number; // Breaches per year
    exposureWindowYears: number;
    dormancyStatus: "Active" | "Dormant" | "Sporadic";
  };

  // Layer 6: Attack Surface Topology
  attackSurfaceTopology: {
    attackSurfaceScore: number; // 0-100
    criticalPathways: string[];
    vectorDiversity: number; // 0-100
  };

  // Layer 7: Socio-Technical Graph
  socioTechnicalGraph: {
    influencePotential: number; // 0-100
    targetValue: "Low" | "Medium" | "High" | "Critical";
    socialGraphDensity: number; // 0-100
  };
}

export interface AggregatedData {
  breachData: ComprehensiveBreachResult;
  socialData: SocialFootprintResult;
  threatPersonas: ThreatPersona[];
  inferredData: InferredData;
}

/**
 * A complex algorithmic system to infer new datasets from retrieved data points.
 * Operates on 7 layers: Normalization, Correlation, Synthesis, Prediction, Temporal, Topology, and Socio-Graph.
 */
class DeepInferenceSystem {
  constructor(
    private breachData: ComprehensiveBreachResult,
    private socialData: SocialFootprintResult
  ) {}

  public compute(): InferredData {
    const identityProfile = this.synthesizeIdentity();
    const correlation = this.correlateDomains();
    const psychometrics = this.derivePsychometrics(correlation);
    const temporal = this.analyzeTemporalDynamics();
    const topology = this.mapAttackSurface();
    const socioGraph = this.constructSocioGraph();
    const forecasts = this.predictVectors(identityProfile, psychometrics, temporal, topology);

    return {
      syntheticIdentityProfile: identityProfile,
      correlationMatrix: correlation,
      digitalPsychometrics: psychometrics,
      forecastedVectors: forecasts,
      temporalDynamics: temporal,
      attackSurfaceTopology: topology,
      socioTechnicalGraph: socioGraph
    };
  }

  private synthesizeIdentity() {
    const attributes = new Set<string>(["Email"]); // Base attribute
    const inferred = new Set<string>();

    // Extract from breaches
    this.breachData.dataTypesExposed.forEach(type => {
      if (type.match(/phone|mobile/i)) attributes.add("Phone");
      if (type.match(/password|pwd/i)) attributes.add("Credentials");
      if (type.match(/address|location|city/i)) attributes.add("Physical Location");
      if (type.match(/dob|birth/i)) attributes.add("Date of Birth");
      if (type.match(/ip/i)) inferred.add("Network Provider");
    });

    // Extract from social
    this.socialData.platforms.filter(p => p.profileFound).forEach(p => {
      if (p.category === "Professional") inferred.add("Employer");
      if (p.category === "Dating") inferred.add("Relationship Status");
      if (p.exposureDetails.locationData.length > 0) attributes.add("Physical Location");
    });

    const score = Math.min(100, (attributes.size * 15) + (inferred.size * 10));

    return {
      completenessScore: score,
      exposedAttributes: Array.from(attributes),
      inferredAttributes: Array.from(inferred)
    };
  }

  private correlateDomains() {
    // Check if breached services match found social platforms
    let overlap = 0;
    const breachSources = this.breachData.breachDatabases.filter(db => db.found).map(db => db.name.toLowerCase());
    
    this.socialData.platforms.filter(p => p.profileFound).forEach(p => {
      if (breachSources.some(source => source.includes(p.name.toLowerCase()))) {
        overlap++;
      }
    });

    const hasPasswordLeak = this.breachData.dataTypesExposed.some(t => t.toLowerCase().includes("password"));
    const reuseRisk = overlap > 0 && hasPasswordLeak ? "Critical" : hasPasswordLeak ? "High" : overlap > 0 ? "Medium" : "Low";

    return {
      platformOverlap: overlap,
      credentialReuseRisk: reuseRisk as "Low" | "Medium" | "High" | "Critical",
      crosscontaminationScore: Math.min(100, overlap * 20 + (hasPasswordLeak ? 40 : 0))
    };
  }

  private derivePsychometrics(correlation: any) {
    const socialCount = this.socialData.profilesFound;
    const breachCount = this.breachData.totalExposures;
    
    // Risk Appetite: High social footprint + High breaches = High Risk Appetite
    const riskAppetite = Math.min(100, (socialCount * 3) + (breachCount * 2));
    
    // Privacy Consciousness: Inverse of exposure vs expected baseline
    const privacyConsciousness = Math.max(0, 100 - (this.socialData.overallRiskScore * 0.8) - (breachCount * 2));

    return {
      riskAppetite,
      privacyConsciousness,
      technicalSophistication: breachCount > 10 ? "Novice" : socialCount > 15 ? "Average" : "Advanced" as any
    };
  }

  private analyzeTemporalDynamics() {
    const now = new Date().getFullYear();
    const oldest = this.breachData.oldestBreach ? new Date(this.breachData.oldestBreach).getFullYear() : now;
    const newest = this.breachData.newestBreach ? new Date(this.breachData.newestBreach).getFullYear() : now;
    
    const window = Math.max(1, newest - oldest);
    const velocity = this.breachData.totalExposures / window;
    
    let status: "Active" | "Dormant" | "Sporadic" = "Dormant";
    if (newest === now || newest === now - 1) status = "Active";
    else if (velocity > 2) status = "Sporadic";

    return {
      breachVelocity: parseFloat(velocity.toFixed(2)),
      exposureWindowYears: window,
      dormancyStatus: status
    };
  }

  private mapAttackSurface() {
    const pathways = [];
    const types = new Set(this.breachData.dataTypesExposed.map(t => t.toLowerCase()));
    
    if (types.has("email") && (types.has("password") || types.has("passwords"))) pathways.push("Credential-based Account Takeover");
    if ((types.has("phone") || types.has("mobile")) && this.socialData.profilesFound > 0) pathways.push("MFA Bypass via Social Engineering");
    if (this.breachData.sensitiveDataExposed) pathways.push("Direct Financial Exploitation");
    if (types.has("ip address") || types.has("location")) pathways.push("Physical/Network Reconnaissance");
    
    const diversity = (types.size / 15) * 100; // Normalized score based on ~15 common data types

    return {
      attackSurfaceScore: Math.min(100, (this.breachData.totalExposures * 2) + (pathways.length * 15)),
      criticalPathways: pathways,
      vectorDiversity: Math.min(100, diversity)
    };
  }

  private constructSocioGraph() {
    let followers = 0;
    let professional = false;

    this.socialData.platforms.forEach(p => {
      if (p.profileFound) {
        followers += (p.followers || 0);
        if (p.category === "Professional") professional = true;
      }
    });

    const influence = Math.min(100, (followers / 500) * 10 + (this.socialData.profilesFound * 3));
    
    let value: "Low" | "Medium" | "High" | "Critical" = "Low";
    if (professional && influence > 60) value = "High";
    if (this.breachData.sensitiveDataExposed && influence > 40) value = "Critical";
    else if (influence > 30) value = "Medium";

    return {
      influencePotential: Math.round(influence),
      targetValue: value,
      socialGraphDensity: Math.min(100, this.socialData.profilesFound * 5)
    };
  }

  private predictVectors(identity: any, psycho: any, temporal: any, topology: any) {
    const vectors = [];

    if (identity.exposedAttributes.includes("Phone") && identity.exposedAttributes.includes("Email")) {
      vectors.push({
        vector: "SIM Swapping",
        probability: 0.85,
        severity: "Critical",
        reasoning: "Combination of exposed phone number and email allows for 2FA bypass attempts."
      });
    }

    if (psycho.riskAppetite > 70 && this.socialData.platforms.some(p => p.name === "LinkedIn" && p.profileFound)) {
      vectors.push({
        vector: "Spear Phishing (Whaling)",
        probability: 0.75,
        severity: "High",
        reasoning: "High visibility professional profile combined with high risk appetite makes for a prime target."
      });
    }

    if (this.breachData.sensitiveDataExposed) {
      vectors.push({
        vector: "Financial Identity Theft",
        probability: 0.9,
        severity: "Critical",
        reasoning: "Confirmed exposure of sensitive PII in breaches."
      });
    }

    // New vectors based on expanded layers
    if (temporal.breachVelocity > 2 && temporal.dormancyStatus === "Active") {
      vectors.push({
        vector: "Cascade Failure",
        probability: 0.8,
        severity: "High",
        reasoning: "High velocity of recent breaches indicates active targeting or systemic credential reuse failure."
      });
    }

    if (topology.criticalPathways.includes("MFA Bypass via Social Engineering")) {
      vectors.push({
        vector: "SIM Swapping",
        probability: 0.9,
        severity: "Critical",
        reasoning: "Combination of exposed phone number and social footprint makes SIM swapping highly viable."
      });
    }

    return vectors;
  }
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
  const threatPersonas = await generateThreatPersona({
    email,
    name,
    breaches: breachData.breachDatabases || [],
    socialPlatforms: socialData.platforms || []
  });

  // Run the deep inference system
  const inferenceEngine = new DeepInferenceSystem(breachData, socialData);
  const inferredData = inferenceEngine.compute();

  return { breachData, socialData, threatPersonas, inferredData };
}