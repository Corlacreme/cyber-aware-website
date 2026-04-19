import { ComprehensiveBreachResult } from "@/app/api/security/comprehensive-breach-check/route"
import { SocialFootprintResult } from "@/app/api/security/social-platforms-scan/route"

// prettier-ignore
export interface InferredData {
  // Flat properties for UI compatibility
  identityCompleteness: number;
  riskAppetite: number;
  technicalSophistication: string;
  riskLevel: "low" | "medium" | "high" | "critical";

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

  // Layer 8: Digital Hygiene Score
  digitalHygiene: {
    score: number; // 0-100
    breakdown: {
      passwordStrength: number; // 0-100
      mfaAdoption: number; // 0-100
      platformDiversity: number; // 0-100
    };
    primaryWeakness: string;
  };

  // Layer 9: Target Attractiveness Profile
  targetAttractiveness: {
    score: number; // 0-100
    factors: {
      financialValue: number; // 0-100
      influenceValue: number; // 0-100
      dataRichness: number; // 0-100
    };
    archetype: "High-Value Individual" | "Influencer" | "Data-Rich Consumer" | "Standard User";
  };

  // Layer 10: Deception Susceptibility Index
  deceptionSusceptibility: {
    score: number; // 0-100
    factors: {
      psychologicalTrust: number; // 0-100
      technicalAwareness: number; // 0-100
      urgencyResponse: number; // Inferred
    };
    profile: "Skeptical" | "Cautious" | "Trusting" | "Vulnerable";
  };

  // Layer 11: Recovery Potential Score
  recoveryPotential: {
    score: number; // 0-100
    factors: {
      technicalSkill: number; // 0-100
      mfaPresence: number; // 0-100
      accountRedundancy: number; // 0-100
    };
    outlook: "Resilient" | "Challenged" | "Difficult";
  };

  // Layer 12: Threat Trajectory Analysis
  threatTrajectory: {
    primaryVector: string;
    emergingVectors: { vector: string; confidence: number }[];
    vectorEvolution: "Static" | "Expanding" | "Shifting";
  };

  // Layer 13: Cross-Vector Risk Synergy
  crossVectorSynergy: {
    synergyScores: {
      vectorA: string;
      vectorB: string;
      synergyScore: number; // 0-100
    }[];
    highestSynergy: {
      vectors: string[];
      score: number;
      implication: string;
    } | null;
  };

  // Layer 14: Deductive Synthesis & Anomaly Detection (Hybrid Engine)
  deductiveSynthesis: {
    anomalies: {
      anomaly: string;
      severity: "High" | "Critical";
      implication: string;
      mathematicalBasis?: string;
    }[];
    confidenceScore: number; // 0-100
    bayesianRiskProbability: number; // 0-1
    digitalEntropy: number; // bits
  };
}

/**
 * A complex algorithmic system to infer new datasets from retrieved data points.
 * Operates on 7 layers: Normalization, Correlation, Synthesis, Prediction, Temporal, Topology, and Socio-Graph.
 */
class MathCore {
  /**
   * Bayesian Inference for Risk Probability
   * P(Risk|Evidence) = (P(Evidence|Risk) * P(Risk)) / P(Evidence)
   */
  static bayesianUpdate(priorRisk: number, evidenceLikelihood: number, marginalEvidence: number): number {
    // Preventing division by zero and capping probabilities
    const marginal = Math.max(0.0001, Math.min(1, marginalEvidence));
    return (evidenceLikelihood * priorRisk) / marginal;
  }

  /**
   * Shannon Entropy to measure Digital Footprint Disorder/Predictability
   * H(X) = -sum(p(x) * log2(p(x)))
   */
  static shannonEntropy(distribution: number[]): number {
    return -distribution.reduce((sum, p) => {
      return sum + (p > 0 ? p * Math.log2(p) : 0);
    }, 0);
  }
}

class HybridDeductionEngine {
  static analyze(
    layers: Pick<InferredData, "targetAttractiveness" | "temporalDynamics">,
    breachData: ComprehensiveBreachResult
  ): { probability: number; entropy: number } {
    // 1. Calculate Digital Entropy (Diversity of exposed data types)
    // Normalize data types count to a distribution
    const totalPoints = breachData.dataTypesExposed.length || 1;
    const typeDistribution = breachData.dataTypesExposed.map(() => 1 / totalPoints);
    const entropy = MathCore.shannonEntropy(typeDistribution);

    // 2. Bayesian Risk Calculation
    // Prior: Base risk from simple scoring. Evidence: Anomaly severity.
    const prior = layers.targetAttractiveness.score / 100;
    const likelihood = layers.temporalDynamics.dormancyStatus === "Active" ? 0.8 : 0.4;
    const marginal = 0.5; // Assumed average evidence probability

    const probability = MathCore.bayesianUpdate(prior, likelihood, marginal);

    return {
      probability: Math.min(0.99, probability), // Cap at 99%
      entropy: parseFloat(entropy.toFixed(3))
    };
  }
}

type DeductionInput = Pick<InferredData, 
  | "targetAttractiveness" 
  | "digitalHygiene" 
  | "deceptionSusceptibility" 
  | "temporalDynamics" 
  | "recoveryPotential" 
  | "crossVectorSynergy"
>;

export class DeepInferenceSystem {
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
    const forecasts = this.predictVectors(identityProfile, psychometrics, temporal, topology, socioGraph);
    const hygiene = this.calculateDigitalHygiene(correlation);
    const attractiveness = this.assessTargetAttractiveness(socioGraph);
    const susceptibility = this.calculateDeceptionSusceptibility(psychometrics);
    const recovery = this.calculateRecoveryPotential(psychometrics, correlation);
    const trajectory = this.analyzeThreatTrajectory(forecasts, temporal);
    const synergy = this.calculateCrossVectorSynergy(forecasts, topology);
    
    const riskLevel = attractiveness.score > 75 ? "critical" : attractiveness.score > 50 ? "high" : attractiveness.score > 25 ? "medium" : "low";

    const deduction = this.performDeductiveSynthesis({
      targetAttractiveness: attractiveness,
      digitalHygiene: hygiene,
      deceptionSusceptibility: susceptibility,
      temporalDynamics: temporal,
      recoveryPotential: recovery,
      crossVectorSynergy: synergy
    });

    return {
      identityCompleteness: identityProfile.completenessScore,
      riskAppetite: psychometrics.riskAppetite,
      technicalSophistication: psychometrics.technicalSophistication,
      riskLevel,
      syntheticIdentityProfile: identityProfile,
      correlationMatrix: correlation,
      digitalPsychometrics: psychometrics,
      forecastedVectors: forecasts,
      temporalDynamics: temporal,
      attackSurfaceTopology: topology,
      socioTechnicalGraph: socioGraph,
      digitalHygiene: hygiene,
      targetAttractiveness: attractiveness,
      deceptionSusceptibility: susceptibility,
      recoveryPotential: recovery,
      threatTrajectory: trajectory,
      crossVectorSynergy: synergy,
      deductiveSynthesis: deduction,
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

  private predictVectors(identity: any, psycho: any, temporal: any, topology: any, socio: any) {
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
  
  private calculateDigitalHygiene(correlation: InferredData["correlationMatrix"]) {
    const passwordStrength = correlation.credentialReuseRisk === "Critical" ? 10 : correlation.credentialReuseRisk === "High" ? 30 : 70;
    const mfaAdoption = 50; // Placeholder - would need real 2FA data
    const platformDiversity = Math.max(0, 100 - correlation.platformOverlap * 15);

    const score = Math.round((passwordStrength * 0.5) + (mfaAdoption * 0.3) + (platformDiversity * 0.2));
    
    let primaryWeakness = "Platform Overlap";
    if (passwordStrength < 50) primaryWeakness = "Password Reuse";
    if (mfaAdoption < 50) primaryWeakness = "MFA Adoption";

    return {
      score,
      breakdown: { passwordStrength, mfaAdoption, platformDiversity },
      primaryWeakness,
    };
  }

  private assessTargetAttractiveness(socioGraph: InferredData["socioTechnicalGraph"]) {
    const financialValue = this.breachData.sensitiveDataExposed ? 90 : this.breachData.dataTypesExposed.some(t => t.includes('Financial')) ? 60 : 20;
    const influenceValue = socioGraph.influencePotential;
    const dataRichness = this.breachData.dataTypesExposed.length * 5 + this.socialData.profilesFound * 3;

    // Use a weighted geometric mean for a more nuanced score
    const score = Math.min(100, Math.round(Math.pow((financialValue**0.4) * (influenceValue**0.4) * (dataRichness**0.2), 1)));

    let archetype: InferredData["targetAttractiveness"]["archetype"] = "Standard User";
    if (score > 75 && financialValue > 60) archetype = "High-Value Individual";
    else if (score > 70 && influenceValue > 60) archetype = "Influencer";
    else if (score > 60) archetype = "Data-Rich Consumer";

    return {
      score,
      factors: { financialValue, influenceValue, dataRichness },
      archetype,
    };
  }

  private calculateDeceptionSusceptibility(psychometrics: InferredData["digitalPsychometrics"]) {
    // Sigmoid function to model non-linear response to trust
    const psychologicalTrust = 100 / (1 + Math.exp(-0.1 * (psychometrics.riskAppetite - 50)));
    const technicalAwareness = 100 - (psychometrics.technicalSophistication === "Novice" ? 70 : psychometrics.technicalSophistication === "Average" ? 40 : 10);
    const urgencyResponse = psychologicalTrust * 0.6 + technicalAwareness * 0.4; // Inferred

    const score = Math.round((psychologicalTrust + technicalAwareness) / 2);

    let profile: InferredData["deceptionSusceptibility"]["profile"] = "Cautious";
    if (score > 75) profile = "Vulnerable";
    else if (score > 50) profile = "Trusting";
    else if (score < 25) profile = "Skeptical";

    return {
      score,
      factors: { psychologicalTrust, technicalAwareness, urgencyResponse },
      profile,
    };
  }

  private calculateRecoveryPotential(psychometrics: InferredData["digitalPsychometrics"], correlation: InferredData["correlationMatrix"]) {
    const technicalSkill = psychometrics.technicalSophistication === "Advanced" ? 90 : psychometrics.technicalSophistication === "Average" ? 60 : 20;
    const mfaPresence = 50; // Placeholder
    const accountRedundancy = Math.max(0, 100 - correlation.platformOverlap * 20);

    const score = Math.round((technicalSkill * 0.5) + (mfaPresence * 0.3) + (accountRedundancy * 0.2));

    let outlook: InferredData["recoveryPotential"]["outlook"] = "Challenged";
    if (score > 70) outlook = "Resilient";
    else if (score < 40) outlook = "Difficult";

    return {
      score,
      factors: { technicalSkill, mfaPresence, accountRedundancy },
      outlook,
    };
  }

  private analyzeThreatTrajectory(forecasts: InferredData["forecastedVectors"], temporal: InferredData["temporalDynamics"]) {
    const primaryVector = forecasts.length > 0 ? forecasts[0].vector : "Generic Phishing";
    const emergingVectors = forecasts.slice(1, 3).map(v => ({ vector: v.vector, confidence: v.probability }));

    let vectorEvolution: InferredData["threatTrajectory"]["vectorEvolution"] = "Static";
    if (temporal.breachVelocity > 1.5 && forecasts.length > 2) vectorEvolution = "Expanding";
    else if (temporal.dormancyStatus === "Active" && forecasts.length > 1) vectorEvolution = "Shifting";

    return { primaryVector, emergingVectors, vectorEvolution };
  }

  private calculateCrossVectorSynergy(forecasts: InferredData["forecastedVectors"], topology: InferredData["attackSurfaceTopology"]) {
    const synergyScores: InferredData["crossVectorSynergy"]["synergyScores"] = [];
    let highestSynergy: InferredData["crossVectorSynergy"]["highestSynergy"] = null;

    if (forecasts.length >= 2) {
      for (let i = 0; i < forecasts.length; i++) {
        for (let j = i + 1; j < forecasts.length; j++) {
          const vectorA = forecasts[i];
          const vectorB = forecasts[j];
          // Synergy is higher if vectors share pathways or if one enables the other
          const pathwayOverlap = topology.criticalPathways.filter(p => 
            p.toLowerCase().includes(vectorA.vector.split(' ')[0].toLowerCase()) && 
            p.toLowerCase().includes(vectorB.vector.split(' ')[0].toLowerCase())
          ).length;

          const synergyScore = Math.min(100, Math.round(
            (vectorA.probability * vectorB.probability * 100) + (pathwayOverlap * 25)
          ));

          synergyScores.push({ vectorA: vectorA.vector, vectorB: vectorB.vector, synergyScore });

          if (!highestSynergy || synergyScore > highestSynergy.score) {
            highestSynergy = {
              vectors: [vectorA.vector, vectorB.vector],
              score: synergyScore,
              implication: `The combination of these threats creates a significantly higher risk of a multi-stage, complex attack.`
            };
          }
        }
      }
    }
    return { synergyScores, highestSynergy };
  }

  private performDeductiveSynthesis(input: DeductionInput) {
    const anomalies: InferredData["deductiveSynthesis"]["anomalies"] = [];

    // Hybrid Deduction: combining logical rules with probabilistic thresholds
    // Anomaly 1: High-Value Target with Poor Hygiene
    if (input.targetAttractiveness.score > 70 && input.digitalHygiene.score < 40) {
      anomalies.push({
        anomaly: "Asymmetric Value/Defense Ratio",
        severity: "Critical",
        implication: "You are an attractive target for attackers but your defenses are weak, making a successful attack highly probable.",
        mathematicalBasis: `Target Score (${input.targetAttractiveness.score}) vs Hygiene (${input.digitalHygiene.score}) variance > 30`
      });
    }

    // Anomaly 2: High Susceptibility & Active Threats
    if (input.deceptionSusceptibility.score > 65 && input.temporalDynamics.dormancyStatus === "Active") {
      anomalies.push({
        anomaly: "Psychometric Vulnerability Cluster",
        severity: "Critical",
        implication: "Your profile suggests a vulnerability to manipulation at a time when your data is actively being used by attackers.",
        mathematicalBasis: "Deception Index > 65 AND Temporal State = Active"
      });
    }

    // Anomaly 3: Low Recovery Potential & High Synergy
    if (input.recoveryPotential.score < 40 && (input.crossVectorSynergy.highestSynergy?.score ?? 0) > 60) {
      anomalies.push({
        anomaly: "Resilience Collapse Scenario",
        severity: "High",
        implication: "You are facing complex, combined threats and would find it very difficult to recover from a successful attack.",
        mathematicalBasis: `Recovery (${input.recoveryPotential.score}) < Synergy Load (${input.crossVectorSynergy.highestSynergy?.score})`
      });
    }

    // Run Hybrid Math Engine
    const mathMetrics = HybridDeductionEngine.analyze(input, this.breachData);

    // Confidence is based on the number of layers with high-risk signals
    const confidenceScore = Math.min(95, 40 + anomalies.length * 20 + (this.breachData.totalExposures > 5 ? 10 : 0) + (this.socialData.profilesFound > 10 ? 5 : 0));

    return { 
      anomalies, 
      confidenceScore,
      bayesianRiskProbability: mathMetrics.probability,
      digitalEntropy: mathMetrics.entropy
    };
  }
}