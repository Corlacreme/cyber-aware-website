/* src/lib/threat-persona-generator.ts */
import { PERSONA_TEMPLATES, getRandomTemplate } from "./chatbot/chat-templates"
import { MonitoredAsset } from "./data-aggregator"
import { InferredData } from "./deep-inference-system"

export interface ThreatPersona {
  attackerType: "cybercriminal" | "scammer" | "identity_thief" | "stalker" | "social_engineer"
  likelihood: "low" | "medium" | "high" | "critical"
  attackVector: string
  exploitableData: string[]
  attackScenario: string
  preventionSteps: string[]
}

/**
 * Layer 1 & 2: Signal Extraction and Normalization
 * Analyzes raw data to find specific vulnerability signals.
 */
class ThreatSignalAnalyzer {
  constructor(private breaches: any[], private socialPlatforms: any[], private monitoredAssets: MonitoredAsset[]) {}

  getSignals() {
    const breachDetails = this.breaches.flatMap(b => b.details || []);
    const exposedDataTypes = new Set<string>();
    
    breachDetails.forEach(d => {
      const classes = d.DataClasses || d.fields || d.types || [];
      classes.forEach((c: string) => exposedDataTypes.add(c.toLowerCase()));
    });

    const socialProfiles = this.socialPlatforms.filter(p => p.profileFound);

    // New signals from monitored assets
    const breachedAssets = this.monitoredAssets.filter(a => a.status === 'breached');
    const warningAssets = this.monitoredAssets.filter(a => a.status === 'warning');
    const monitoredDomains = this.monitoredAssets.filter(a => a.type === 'domain');
    
    return {
      hasPasswordLeak: Array.from(exposedDataTypes).some(t => t.includes('password') || t.includes('pwd')),
      hasFinancialLeak: Array.from(exposedDataTypes).some(t => t.includes('credit') || t.includes('bank') || t.includes('finance')),
      hasPhoneLeak: Array.from(exposedDataTypes).some(t => t.includes('phone') || t.includes('mobile')),
      hasPhysicalAddress: Array.from(exposedDataTypes).some(t => t.includes('address') || t.includes('residence')),
      hasProfessionalExposure: socialProfiles.some(p => p.category === 'Professional' || p.name === 'LinkedIn'),
      hasLocationExposure: socialProfiles.some(p => p.exposureDetails?.locationData?.length > 0),
      hasHighSocialVisibility: socialProfiles.length > 5 || this.monitoredAssets.filter(a => a.type === 'social').length > 3,
      hasDatingExposure: socialProfiles.some(p => p.category === 'Dating'),
      breachCount: this.breaches.reduce((acc, b) => acc + (b.exposures || 0), 0) + breachedAssets.length,
      exposedDataTypes: Array.from(exposedDataTypes),
      hasMonitoredDomain: monitoredDomains.length > 0,
      hasWarningAsset: warningAssets.length > 0,
    };
  }
}

/**
 * Layer 3: Vector Scoring Engine
 * Calculates risk scores for different attack vectors based on signals.
 */
class VectorScoringEngine {
  calculateScores(signals: ReturnType<ThreatSignalAnalyzer['getSignals']>, inferredData: InferredData) {
    // Incorporating Bayesian Risk and Entropy into scoring logic
    const mathBoost = (inferredData.deductiveSynthesis.bayesianRiskProbability > 0.7 ? 20 : 0) + (inferredData.deductiveSynthesis.digitalEntropy > 2.0 ? 10 : 0);

    return {
      credentialStuffing: (inferredData.digitalHygiene.breakdown.passwordStrength < 50 ? 50 : 0) + (signals.breachCount > 3 ? 30 : 0) + (inferredData.correlationMatrix.credentialReuseRisk === 'Critical' ? 40 : 0),
      socialEngineering: (inferredData.socioTechnicalGraph.influencePotential > 50 ? 40 : 0) + (inferredData.deceptionSusceptibility.score > 60 ? 40 : 0) + (signals.hasPhoneLeak ? 20 : 0) + mathBoost,
      identityTheft: (inferredData.syntheticIdentityProfile.completenessScore > 60 ? 50 : 0) + (signals.hasFinancialLeak ? 40 : 0) + (signals.hasPhysicalAddress ? 30 : 0) + (mathBoost / 2),
      doxing: (signals.hasLocationExposure ? 50 : 0) + (inferredData.socioTechnicalGraph.socialGraphDensity > 40 ? 40 : 0) + (signals.hasDatingExposure ? 20 : 0),
      scamming: (inferredData.deceptionSusceptibility.profile === 'Vulnerable' ? 50 : 0) + (signals.hasDatingExposure ? 30 : 0) + (signals.hasPhoneLeak ? 20 : 0) + (mathBoost / 2),
      ransomwareTarget: (inferredData.targetAttractiveness.archetype === 'High-Value Individual' ? 40 : 0) + (inferredData.digitalHygiene.score < 50 ? 40 : 0) + (signals.hasMonitoredDomain ? 20 : 0) + mathBoost
    };
  }
}

function getRandomItems<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

/**
 * Layer 4 & 5: Archetype Matching and Narrative Synthesis
 * Generates detailed personas based on high scores.
 */
class PersonaGenerator {
  generate(userData: { email: string, name: string }, signals: ReturnType<ThreatSignalAnalyzer['getSignals']>, scores: ReturnType<VectorScoringEngine['calculateScores']>, inferredData: InferredData): ThreatPersona[] {
    const personas: ThreatPersona[] = [];

    const context = {
      email: userData.email,
      name: userData.name,
      breachCount: signals.breachCount.toString(),
      professionalContext: signals.hasProfessionalExposure ? ' on LinkedIn' : '',
      socialCount: signals.hasHighSocialVisibility ? 'numerous' : 'your',
      addressContext: signals.hasPhysicalAddress ? ' including your home address' : '',
      socialVisibility: signals.hasHighSocialVisibility ? 'multiple social platforms' : 'social media'
    };

    // 1. The Credential Broker (Cybercriminal)
    if (scores.credentialStuffing > 40) {
      personas.push({
        attackerType: "cybercriminal",
        likelihood: scores.credentialStuffing > 70 ? "critical" : "high",
        attackVector: "Credential Stuffing & Account Takeover",
        exploitableData: ["Email", "Passwords", ...(signals.hasPhoneLeak ? ["Phone Number"] : [])],
        attackScenario: getRandomTemplate(PERSONA_TEMPLATES.credentialStuffing.scenarios, context),
        preventionSteps: getRandomItems(PERSONA_TEMPLATES.credentialStuffing.prevention, 3)
      });
    }

    // 2. The Corporate Spy / Spear Phisher (Social Engineer)
    if (scores.socialEngineering > 50) {
      personas.push({
        attackerType: "social_engineer",
        likelihood: scores.socialEngineering > 70 ? "high" : "medium",
        attackVector: "Spear Phishing (Whaling/BEC)",
        exploitableData: ["Full Name", "Professional History", "Email", "Social Connections"],
        attackScenario: getRandomTemplate(PERSONA_TEMPLATES.socialEngineering.scenarios, context),
        preventionSteps: getRandomItems(PERSONA_TEMPLATES.socialEngineering.prevention, 3)
      });
    }

    // 3. The Synthetic Identity Fraudster (Identity Thief)
    if (scores.identityTheft > 40) {
      personas.push({
        attackerType: "identity_thief",
        likelihood: scores.identityTheft > 70 ? "critical" : "medium",
        attackVector: "Synthetic Identity Fraud",
        exploitableData: ["Address", "Financial Data", "Phone", "Email"],
        attackScenario: getRandomTemplate(PERSONA_TEMPLATES.identityTheft.scenarios, context),
        preventionSteps: getRandomItems(PERSONA_TEMPLATES.identityTheft.prevention, 3)
      });
    }

    // 4. The Digital Stalker (Stalker)
    if (scores.doxing > 50) {
      personas.push({
        attackerType: "stalker",
        likelihood: "medium",
        attackVector: "Doxing & Physical Reconnaissance",
        exploitableData: ["Location Data", "Photos", "Check-ins"],
        attackScenario: getRandomTemplate(PERSONA_TEMPLATES.doxing.scenarios, context),
        preventionSteps: getRandomItems(PERSONA_TEMPLATES.doxing.prevention, 3)
      });
    }

    // 5. The Romance/Confidence Scammer (Scammer)
    if (scores.scamming > 50 && signals.hasDatingExposure) {
      personas.push({
        attackerType: "scammer",
        likelihood: "high",
        attackVector: "Catfishing / Romance Scam",
        exploitableData: ["Dating Profile", "Personal Interests", "Phone Number"],
        attackScenario: getRandomTemplate(PERSONA_TEMPLATES.scamming.scenarios, context),
        preventionSteps: getRandomItems(PERSONA_TEMPLATES.scamming.prevention, 3)
      });
    }

    // 6. The Ransomware Target
    if (scores.ransomwareTarget > 60) {
      personas.push({
        attackerType: "cybercriminal",
        likelihood: scores.ransomwareTarget > 80 ? "critical" : "high",
        attackVector: "Targeted Ransomware Deployment",
        exploitableData: ["Email", "Professional Role", "Weak Passwords", "Unpatched Software"],
        attackScenario: getRandomTemplate(PERSONA_TEMPLATES.ransomwareTarget.scenarios, context),
        preventionSteps: getRandomItems(PERSONA_TEMPLATES.ransomwareTarget.prevention, 3)
      });
    }

    // Fallback Persona if no specific high risks found
    if (personas.length === 0) {
      personas.push({
        attackerType: "cybercriminal",
        likelihood: "low",
        attackVector: "Opportunistic Phishing",
        exploitableData: ["Email"],
        attackScenario: getRandomTemplate(PERSONA_TEMPLATES.fallback.scenarios, context),
        preventionSteps: getRandomItems(PERSONA_TEMPLATES.fallback.prevention, 3)
      });
    }

    // Sort by likelihood (Critical > High > Medium > Low)
    const severityMap = { critical: 4, high: 3, medium: 2, low: 1 };
    return personas.sort((a, b) => severityMap[b.likelihood] - severityMap[a.likelihood]).slice(0, 3);
  }
}

export async function generateThreatPersona(userData: {
  email: string
  name: string
  breaches: any[]
  socialPlatforms: any[]
  monitoredAssets: MonitoredAsset[]
  inferredData: InferredData
}): Promise<ThreatPersona[]> {
  try {
    // Layer 1 & 2: Signal Extraction and Normalization
    const analyzer = new ThreatSignalAnalyzer(userData.breaches, userData.socialPlatforms, userData.monitoredAssets);
    const signals = analyzer.getSignals();

    // Layer 3: Vector Scoring Engine (now enhanced with inferred data)
    const scoringEngine = new VectorScoringEngine();
    const scores = scoringEngine.calculateScores(signals, userData.inferredData);

    // Layer 4 & 5: Archetype Matching and Narrative Synthesis
    const generator = new PersonaGenerator();
    const personas = generator.generate(userData, signals, scores, userData.inferredData);

    return personas;
  } catch (error) {
    console.error("Algorithmic threat analysis failed:", error);
    // Fallback safe response
    return [{
      attackerType: "cybercriminal",
      likelihood: "low",
      attackVector: "General Data Exposure",
      exploitableData: ["Email"],
      attackScenario: "Standard automated attempts to access accounts using publicly available email lists.",
      preventionSteps: ["Maintain good password hygiene", "Enable 2FA"]
    }];
  }
}