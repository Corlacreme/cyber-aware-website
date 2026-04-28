// src/lib/chatbot/mock-responses.ts
// Personalized mock response system based on user history

import type { ResponseResult, ResponseMechanism, ChatbotSession as UserContext } from "@/src/lib/interfaces/chatbot";
import { communityResources } from "@/src/lib/data/community-resources";
import { 
  getRandomTemplate,
  INTRO_TEMPLATES,
  OUTRO_TEMPLATES,
  CONTENT_TEMPLATES,
  GENERIC_TEMPLATES,
  BREACH_NO_EXPOSURES_TEMPLATES,
  BREACH_EXPOSURES_FOUND_TEMPLATES,
  BREACH_SENSITIVE_DATA_TEMPLATES,
  BREACH_PASSWORD_TEMPLATES,
  BREACH_PHONE_TEMPLATES,
  SOCIAL_SCAN_INTRO_TEMPLATES, 
  SOCIAL_SCAN_SUMMARY_TEMPLATES, 
  SOCIAL_SCAN_RISK_TEMPLATES, 
  SOCIAL_SCAN_FACTORS_TEMPLATES, 
  SOCIAL_SCAN_OUTRO_TEMPLATES
} from "./chat-templates";

/**
 * Mock response generator for personalized responses based on user history
 */
export class MockResponseGenerator {
  private static readonly TOPIC_CONNECTIONS = {
    password: ['authentication', 'two-factor', 'security'],
    phishing: ['social engineering', 'email security', 'awareness'],
    malware: ['antivirus', 'firewall', 'network security'],
    authentication: ['password', 'biometrics', 'security keys'],
    'two-factor': ['authentication', 'security', 'protection']
  };

  private static readonly TOPIC_RESOURCES: Record<string, string[]> = {
    password: ["Secure Password Generator", "2FA Directory", "Have I Been Pwned?"],
    phishing: ["Phishing Prevention Checklist", "NCSC Incident Management", "Action Fraud (UK)"],
    malware: ["VirusTotal", "No More Ransom"],
    network: ["Get Safe Online", "CISA Cybersecurity Awareness"],
    privacy: ["Cybersecurity Basics Guide", "PrivacyTools.io", "Electronic Frontier Foundation"]
  };

  private static readonly TOPIC_ALIASES: Record<string, string[]> = {
    password: ['pwd', 'pass', 'credentials', 'login', 'passphrase'],
    phishing: ['scam', 'fake', 'fraud', 'spoof', 'suspicious'],
    malware: ['virus', 'trojan', 'ransomware', 'spyware', 'infection'],
    network: ['wifi', 'wi-fi', 'router', 'internet', 'connection'],
    privacy: ['data', 'personal info', 'tracking', 'footprint', 'gdpr']
  };

  /**
   * Generate personalized mock response based on user context
   */
  static generateResponse(query: string, userContext: UserContext): ResponseResult | null {
    const startTime = Date.now();
    
    // Analyze user context for personalization
    const learningLevel = userContext.preferences.learningLevel;

    // Extract main topic from query
    const mainTopic = this.extractMainTopic(query);
    if (!mainTopic) {
      return null;
    }

    // Generate response based on learning level and topic
    const responseContent = this.generateTopicResponse(mainTopic, learningLevel as 'beginner' | 'intermediate' | 'advanced', userContext);
    
    // Add personalization elements
    const personalizedContent = this.addPersonalization(responseContent, userContext, mainTopic);

    const responseTime = Date.now() - startTime;

    const mechanism: ResponseMechanism = {
      type: 'mock',
      priority: 3,
      confidence: this.calculateConfidence(userContext, mainTopic),
      responseTime,
      cost: 0, // Mock responses are free
      metadata: {
        learningLevel,
        mainTopic,
        personalizationLevel: this.calculatePersonalizationLevel(userContext)
      }
    };

    const result: ResponseResult = {
      content: personalizedContent,
      mechanism,
      metadata: {
        timestamp: Date.now(),
        qualityScore: 85, // High quality for personalized responses
        educationalValue: 90,
        topicRelevance: 95,
        userSatisfaction: this.calculateUserSatisfaction(userContext, mainTopic),
        relatedTopics: this.TOPIC_CONNECTIONS[mainTopic as keyof typeof this.TOPIC_CONNECTIONS] || [],
        recommendations: [],
        sources: this.generateSources(mainTopic)
      },
      followUp: this.generateFollowUpSuggestions(mainTopic, userContext),
      resources: this.generateResourceSuggestions(mainTopic, learningLevel)
    };

    return result;
  }

  /**
   * Extract main topic from query
   */
  private static extractMainTopic(query: string): string | null {
    const queryLower = query.toLowerCase();
    const topicKeywords = Object.keys(CONTENT_TEMPLATES.beginner);
    
    // 1. Check for direct topic matches
    for (const topic of topicKeywords) {
      if (queryLower.includes(topic)) {
        return topic;
      }
    }

    // 2. Check for alias/fuzzy matches (e.g., 'pwd' for 'password')
    for (const [topic, aliases] of Object.entries(this.TOPIC_ALIASES)) {
      const matchFound = aliases.some(alias => {
        // Use word boundaries for short aliases to avoid false positives (e.g. 'pass' in 'compass')
        if (alias.length <= 3) {
          const escapedAlias = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          return new RegExp(`\\b${escapedAlias}\\b`, 'i').test(queryLower);
        }
        return queryLower.includes(alias);
      });

      if (matchFound) return topic;
    }
    
    return null;
  }

  /**
   * Generate topic-specific response based on learning level
   */
  private static generateTopicResponse(
    topic: string, 
    learningLevel: 'beginner' | 'intermediate' | 'advanced', 
    userContext: UserContext
  ): string {
    const contentTemplates = CONTENT_TEMPLATES[learningLevel];
    const topicContent = contentTemplates[topic as keyof typeof contentTemplates];
    
    if (!topicContent) {
      return this.generateGenericResponse(topic, learningLevel);
    }

    // Check if user has discussed this topic before
    const hasDiscussed = userContext.conversationHistory.topics.includes(topic);
    
    // Select Intro
    const introPool = hasDiscussed ? INTRO_TEMPLATES[learningLevel].returning : INTRO_TEMPLATES[learningLevel].new;
    
    // Select Outro
    const outroPool = OUTRO_TEMPLATES[learningLevel];

    // Variables for replacement
    const variables = {
      name: userContext.userProfile?.name || "there",
      topic: topic,
      level: learningLevel
    };
    
    const intro = getRandomTemplate(introPool, variables);
    const content = getRandomTemplate(topicContent, variables);
    const outro = getRandomTemplate(outroPool, variables);

    return `${intro} ${content} ${outro}`;
  }

  /**
   * Generate generic response when specific topic not found
   */
  private static generateGenericResponse(topic: string, learningLevel: string): string {
    const templates = GENERIC_TEMPLATES[learningLevel as keyof typeof GENERIC_TEMPLATES];
    const variables = {
      topic: topic,
      name: "there", // Default fallback
      level: learningLevel
    };

    return getRandomTemplate(templates, variables);
  }

  /**
   * Add personalization elements to response
   */
  private static addPersonalization(
    content: string, 
    userContext: UserContext, 
    mainTopic: string
  ): string {
    let personalizedContent = content;

    // Add topic connections
    const relatedTopics = this.TOPIC_CONNECTIONS[mainTopic as keyof typeof this.TOPIC_CONNECTIONS];
    if (relatedTopics && relatedTopics.length > 0) {
      const relatedTopic = relatedTopics[Math.floor(Math.random() * relatedTopics.length)];
      if (userContext.preferences.topicsOfInterest.includes(relatedTopic)) {
        personalizedContent += ` You might also be interested in learning about ${relatedTopic}, which is closely related to ${mainTopic}.`;
      }
    }

    // Add progress-based encouragement
    if (userContext.progress.masteredTopics.includes(mainTopic)) {
      personalizedContent += " You're already familiar with this topic, which shows great progress in your cybersecurity journey!";
    } else if (userContext.progress.improvementAreas.includes(mainTopic)) {
      personalizedContent += " This is one of your focus areas, so keep practicing and you'll master it soon!";
    }

    return personalizedContent;
  }

  /**
   * Calculate response confidence based on user context
   */
  private static calculateConfidence(userContext: UserContext, topic: string): number {
    let confidence = 0.7; // Base confidence

    // Boost confidence for topics of interest
    if (userContext.preferences.topicsOfInterest.includes(topic)) {
      confidence += 0.1;
    }

    // Boost confidence for returning users
    if (userContext.conversationHistory.topics.includes(topic)) {
      confidence += 0.1;
    }

    // Boost confidence for higher learning levels
    if (userContext.preferences.learningLevel === 'advanced') {
      confidence += 0.1;
    } else if (userContext.preferences.learningLevel === 'beginner') {
      confidence -= 0.05;
    }

    return Math.max(0.5, Math.min(1.0, confidence));
  }

  /**
   * Calculate personalization level
   */
  private static calculatePersonalizationLevel(userContext: UserContext): number {
    const historyLength = userContext.conversationHistory.questions.length;
    const topicsCount = userContext.conversationHistory.topics.length;
    const masteredCount = userContext.progress.masteredTopics.length;

    // Simple calculation based on user engagement
    return Math.min(10, historyLength * 0.1 + topicsCount * 0.2 + masteredCount * 0.3);
  }

  /**
   * Calculate user satisfaction prediction
   */
  private static calculateUserSatisfaction(userContext: UserContext, topic: string): number {
    let satisfaction = 75; // Base satisfaction

    // Boost satisfaction for topics of interest
    if (userContext.preferences.topicsOfInterest.includes(topic)) {
      satisfaction += 15;
    }

    // Boost satisfaction for returning users
    if (userContext.conversationHistory.topics.includes(topic)) {
      satisfaction += 10;
    }

    // Boost satisfaction for progress made
    if (userContext.progress.masteredTopics.length > 0) {
      satisfaction += userContext.progress.masteredTopics.length * 2;
    }

    return Math.min(100, satisfaction);
  }

  /**
   * Generate follow-up suggestions
   */
  private static generateFollowUpSuggestions(topic: string, userContext: UserContext): any[] {
    const suggestions = [];

    // Add topic-specific follow-up
    const relatedTopics = this.TOPIC_CONNECTIONS[topic as keyof typeof this.TOPIC_CONNECTIONS];
    if (relatedTopics) {
      for (const relatedTopic of relatedTopics) {
        if (!userContext.conversationHistory.topics.includes(relatedTopic)) {
          suggestions.push({
            text: `Learn more about ${relatedTopic}`,
            nextTopic: relatedTopic,
            type: 'topic',
            confidence: 0.8
          });
          break; // Only add one related topic suggestion
        }
      }
    }

    // Add progress-based suggestion
    if (userContext.progress.improvementAreas.length > 0) {
      const improvementTopic = userContext.progress.improvementAreas[0];
      suggestions.push({
        text: `Work on improving your knowledge of ${improvementTopic}`,
        nextTopic: improvementTopic,
        type: 'action',
        confidence: 0.7
      });
    }

    return suggestions.slice(0, 2); // Limit to 2 suggestions
  }

  /**
   * Generate external citations from community resources based on topic
   */
  private static generateSources(topic: string): string[] {
    const resourceTitles = this.TOPIC_RESOURCES[topic as keyof typeof this.TOPIC_RESOURCES] || [];
    
    return communityResources
      .filter(res => resourceTitles.includes(res.title))
      .map(res => `${res.title}: ${res.link}`);
  }

  /**
   * Generate resource suggestions
   */
  private static generateResourceSuggestions(topic: string, learningLevel: string): any[] {
    const resources = [];

    // Add level-appropriate resources
    resources.push({
      title: `${topic.charAt(0).toUpperCase() + topic.slice(1)} Guide for ${learningLevel} Users`,
      url: `/learn/${topic}`,
      type: 'article',
      description: `Comprehensive guide tailored for ${learningLevel} level users`,
      relevance: 90
    });

    // Add interactive resources
    resources.push({
      title: `Interactive ${topic} Quiz`,
      url: `/quiz/${topic}`,
      type: 'quiz',
      description: `Test your knowledge with our interactive quiz`,
      relevance: 80
    });

    return resources;
  }

  /**
   * Update user progress based on interaction
   */
  static updateProgress(userContext: UserContext, topic: string): void {
    // Add topic to interaction history
    if (!userContext.conversationHistory.topics.includes(topic)) {
      userContext.conversationHistory.topics.push(topic);
    }

    // Update last interaction time
    userContext.conversationHistory.lastInteraction = Date.now();

    // Update progress (simplified logic)
    if (!userContext.progress.masteredTopics.includes(topic)) {
      // Simple progress tracking - after 3 interactions, consider topic mastered
      const topicInteractions = userContext.conversationHistory.questions.filter(
        (q: string) => q.toLowerCase().includes(topic)
      ).length;

      if (topicInteractions >= 3 && !userContext.progress.improvementAreas.includes(topic)) {
        userContext.progress.masteredTopics.push(topic);
      } else if (!userContext.progress.improvementAreas.includes(topic)) {
        userContext.progress.improvementAreas.push(topic);
      }
    }
  }

  /**
   * Generate breach analysis recommendations
   */
  static generateBreachRecommendations(results: any): string[] {
    const recommendations = [];

    if (results.totalExposures === 0) {
      recommendations.push(getRandomTemplate(BREACH_NO_EXPOSURES_TEMPLATES, {}));
      recommendations.push("Continue practicing good password hygiene");
      recommendations.push("Enable 2FA on all important accounts");
      recommendations.push("Use a password manager");
      recommendations.push("Monitor your accounts regularly");
    } else {
      recommendations.push(getRandomTemplate(BREACH_EXPOSURES_FOUND_TEMPLATES, { count: results.totalExposures.toString() }));
      recommendations.push("🔐 Change ALL passwords associated with this email immediately");
      recommendations.push("🛡️ Enable two-factor authentication on every account");

      if (results.sensitiveDataExposed) {
        recommendations.push(getRandomTemplate(BREACH_SENSITIVE_DATA_TEMPLATES, {}));
        recommendations.push("🏦 Contact your bank about potential identity theft");
        recommendations.push("🔒 Consider freezing your credit reports");
      }

      if (results.dataTypesExposed.includes("Passwords") || results.dataTypesExposed.includes("password")) {
        recommendations.push(getRandomTemplate(BREACH_PASSWORD_TEMPLATES, {}));
      }

      if (results.dataTypesExposed.includes("Phone numbers") || results.dataTypesExposed.includes("phone")) {
        recommendations.push(getRandomTemplate(BREACH_PHONE_TEMPLATES, {}));
      }

      recommendations.push("🔍 Use a password manager to generate unique passwords");
      recommendations.push("📧 Consider using email aliases for different services");
      recommendations.push("🚨 Set up account alerts for suspicious activity");
      recommendations.push("💰 Monitor financial accounts more frequently");
      recommendations.push("🎯 Be extra vigilant against targeted phishing attacks");
    }

    return recommendations;
  }

  /**
   * Generate fallback breach analysis text
   */
  static generateBreachAnalysis(results: any): string {
    let analysis = `\n• **Total exposures:** ${results.totalExposures}\n`
    analysis += `• **Risk score:** ${results.riskScore}/100\n`
    analysis += `• **Oldest breach:** ${results.oldestBreach}\n`
    analysis += `• **Newest breach:** ${results.newestBreach}\n`

    if (results.dataTypesExposed && results.dataTypesExposed.length > 0) {
      analysis += `• **Data types exposed:** ${results.dataTypesExposed.join(", ")}\n`
    }

    analysis += `\n`
    analysis += results.totalExposures > 0 ? "I found your email in the above records. Please review the recommendations below." : "I didn't find your email in the checked databases. However, always remain vigilant."

    if (results.recommendations && results.recommendations.length > 0) {
      analysis += "\n\n**Recommendations:**\n"
      analysis += results.recommendations.map((rec: string) => `• ${rec}`).join("\n")
    }

    const databasesList = results.breachDatabases?.map((db: any) => db.name).join(", ") || "HaveIBeenPwned, DeHashed, LeakCheck";
    analysis += "\n\n" + `This comprehensive check covers the largest breach databases including ${databasesList}, and dark web sources.`;
    return analysis
  }

  /**
   * Generate social footprint analysis text
   */
  static generateSocialScanAnalysis(results: any, name: string, email: string): string {
    const highRiskList = results.platforms
      .filter((p: any) => p.profileFound && (p.riskLevel === "high" || p.riskLevel === "critical"))
      .map((p: any) => `- ${p.name} (${p.category}): ${p.publicInfo.length} data points exposed`)
      .join("\n");

    const riskFactorsList = results.riskFactors.join("\n- ");

    const intro = getRandomTemplate(SOCIAL_SCAN_INTRO_TEMPLATES, { name, email });
    const summary = getRandomTemplate(SOCIAL_SCAN_SUMMARY_TEMPLATES, {
      platformsChecked: results.totalPlatformsChecked.toString(),
      profilesFound: results.profilesFound.toString(),
      riskScore: results.overallRiskScore.toString(),
      privacyGrade: results.privacyGrade
    });
    const risks = getRandomTemplate(SOCIAL_SCAN_RISK_TEMPLATES, { highRiskPlatforms: highRiskList || "None detected." });
    const factors = getRandomTemplate(SOCIAL_SCAN_FACTORS_TEMPLATES, { riskFactors: riskFactorsList || "None detected." });
    const outro = getRandomTemplate(SOCIAL_SCAN_OUTRO_TEMPLATES, {});

    return `${intro}\n\n${summary}\n\n${risks}\n\n${factors}\n\n${outro}`;
  }
}