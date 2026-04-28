/* src/lib/threat-persona-generator.ts */
import { PERSONA_TEMPLATES, getRandomTemplate } from "./chatbot/chat-templates"
import { MonitoredAsset, ThreatPersona } from "@/src/types/security"
import { InferredData } from "./deep-inference-system"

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
  calculateScores(signals: ReturnType<ThreatSignalAnalyzer['getSignals']>, inferredData?: InferredData) {
    // 1. Dynamic Synergy Boost (Multiplicative Impact)
    const synergy = inferredData?.crossVectorSynergy?.highestSynergy?.score || 0;
    const synergyBoost = synergy > 70 ? 20 : synergy > 40 ? 10 : 0;

    // 2. Behavioral Vulnerability (Psychological Factor)
    const deceptionBoost = (inferredData?.deceptionSusceptibility?.score || 0) > 65 ? 15 : 0;

    // 3. Trajectory Momentum (Escalation Factor)
    const trajectoryBoost = inferredData?.threatTrajectory?.vectorEvolution === "Escalating Complexity" ? 10 : 0;

    // 4. Base Cross-Domain Risk (Historical Factor)
    const correlationBoost = (inferredData?.correlationMatrix?.crosscontaminationScore || 0) > 50 ? 10 : 0;

    const globalBoost = synergyBoost + trajectoryBoost + correlationBoost;

    return {
      credentialStuffing: (signals.hasPasswordLeak ? 50 : 0) + (signals.breachCount > 3 ? 30 : 0) + (signals.hasPhoneLeak ? 20 : 0) + (signals.hasWarningAsset ? 10 : 0) + globalBoost,
      socialEngineering: (signals.hasProfessionalExposure ? 40 : 0) + (signals.hasHighSocialVisibility ? 30 : 0) + (signals.hasPhoneLeak ? 30 : 0) + (signals.hasMonitoredDomain ? 15 : 0) + globalBoost + deceptionBoost,
      identityTheft: (signals.hasPhysicalAddress ? 40 : 0) + (signals.hasFinancialLeak ? 40 : 0) + (signals.hasPhoneLeak ? 20 : 0) + (signals.hasMonitoredDomain ? 20 : 0) + globalBoost,
      doxing: (signals.hasLocationExposure ? 50 : 0) + (signals.hasHighSocialVisibility ? 30 : 0) + (signals.hasDatingExposure ? 20 : 0) + globalBoost,
      scamming: (signals.hasPhoneLeak ? 40 : 0) + (signals.hasDatingExposure ? 40 : 0) + (signals.breachCount > 0 ? 20 : 0) + (signals.hasWarningAsset ? 10 : 0) + globalBoost + deceptionBoost,
      ransomwareTarget: (signals.breachCount > 2 ? 30 : 0) + (signals.hasMonitoredDomain ? 30 : 0) + (signals.hasPasswordLeak ? 20 : 0) + globalBoost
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
  generate(userData: { email: string, name: string }, signals: ReturnType<ThreatSignalAnalyzer['getSignals']>, scores: ReturnType<VectorScoringEngine['calculateScores']>, inferredData?: InferredData): ThreatPersona[] {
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
      const isVisible = signals.hasHighSocialVisibility || signals.hasProfessionalExposure;
      personas.push({
        attackerType: isVisible ? "social_engineer" : "cybercriminal",
        likelihood: "low",
        attackVector: isVisible ? "Social Discovery & Phishing" : "Opportunistic Phishing",
        exploitableData: ["Email", ...(isVisible ? ["Social Identifiers"] : [])],
        attackScenario: isVisible 
          ? "Attackers utilize your public social identifiers to craft low-complexity but personalized phishing lures."
          : "Standard automated attempts to access accounts using publicly available email lists and common password combinations.",
        preventionSteps: ["Maintain good password hygiene", "Enable 2FA", "Review privacy settings"]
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
  inferredData?: InferredData
}): Promise<ThreatPersona[]> {
  try {
    // 1. Initialize the Signal Analyzer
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