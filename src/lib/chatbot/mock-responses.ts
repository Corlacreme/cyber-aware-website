// src/lib/chatbot/mock-responses.ts
// Personalized mock response system based on user history

import type { UserContext, ResponseResult, ResponseMechanism } from "@/lib/interfaces/chatbot";

/**
 * Mock response generator for personalized responses based on user history
 */
export class MockResponseGenerator {
  private static readonly RESPONSE_TEMPLATES = {
    beginner: {
      password: [
        "Based on your learning level, let me explain password security in simple terms. Strong passwords should be at least 12 characters long and include a mix of letters, numbers, and symbols. Think of it like creating a secret code that's hard for others to guess but easy for you to remember.",
        "For beginners, the most important thing is to use different passwords for different accounts. This way, if one account gets compromised, your other accounts stay safe. A simple way to remember passwords is to use phrases you like and replace some letters with numbers or symbols.",
        "Let's start with the basics: avoid using personal information like your name or birthdate in passwords. Instead, try using a sentence you can remember and turn it into a password by using the first letters and adding some numbers."
      ],
      phishing: [
        "Phishing is when bad actors try to trick you into giving away personal information. For beginners, the key is to be suspicious of emails that ask for your password, bank details, or other sensitive information.",
        "A simple rule to remember: legitimate companies will never ask for your password or sensitive information via email. If you get such an email, it's likely a phishing attempt.",
        "To spot phishing emails, look for poor grammar, urgent language, and suspicious links. When in doubt, go directly to the company's website instead of clicking links in emails."
      ],
      malware: [
        "Malware is malicious software that can harm your computer. For beginners, the best protection is to only download software from trusted sources and keep your antivirus software updated.",
        "Think of malware like a computer virus. Just like you wash your hands to avoid getting sick, you should be careful about what you download and install on your computer.",
        "If you notice your computer running slowly, showing strange pop-ups, or behaving oddly, it might have malware. The first step is to run a scan with your antivirus software."
      ]
    },
    intermediate: {
      password: [
        "For intermediate users, I recommend using a password manager to generate and store unique, complex passwords for each account. This eliminates the need to remember multiple passwords while maintaining high security.",
        "Consider implementing a password strategy that includes passphrases for important accounts and unique passwords for each service. Password managers can help automate this process while keeping everything secure.",
        "Two-factor authentication adds an extra layer of security beyond just passwords. Even if someone gets your password, they won't be able to access your account without the second factor."
      ],
      phishing: [
        "Intermediate users should be aware of spear phishing, which targets specific individuals using personal information. Always verify the sender's identity before responding to sensitive requests, even if the email appears to come from someone you know.",
        "Consider setting up email filters to help identify potential phishing attempts. Look for signs like mismatched sender addresses, suspicious domains, and requests for urgent action.",
        "For business accounts, implement email authentication protocols like SPF, DKIM, and DMARC to help prevent spoofed emails from reaching your inbox."
      ],
      malware: [
        "For intermediate users, consider using a layered security approach: antivirus software, firewalls, regular system updates, and safe browsing practices. Each layer provides additional protection against different types of malware.",
        "Keep your operating system and all software up to date. Many malware infections exploit known vulnerabilities that have already been patched by software updates.",
        "Consider using a virtual machine or sandbox for testing suspicious files or visiting untrusted websites. This provides an isolated environment that won't affect your main system."
      ]
    },
    advanced: {
      password: [
        "For advanced users, consider implementing a zero-trust password strategy with hardware security keys, biometric authentication, and regular password audits. Password managers with enterprise features can provide additional security controls.",
        "Implement password policies that include regular rotation, complexity requirements, and monitoring for compromised credentials. Consider using breach notification services to stay informed about potential exposures.",
        "For high-security environments, consider implementing multi-factor authentication with hardware tokens, certificate-based authentication, and regular security assessments."
      ],
      phishing: [
        "Advanced users should implement comprehensive email security solutions including advanced threat protection, sandboxing, and user behavior analytics. Regular security awareness training and simulated phishing exercises can help improve detection rates.",
        "Consider implementing DNS filtering and web content filtering to block access to known malicious sites. Monitor network traffic for signs of credential harvesting or data exfiltration.",
        "For organizations, implement security information and event management (SIEM) systems to correlate security events and detect sophisticated phishing campaigns."
      ],
      malware: [
        "Advanced users should implement endpoint detection and response (EDR) solutions, network segmentation, and regular vulnerability assessments. Consider using threat intelligence feeds to stay ahead of emerging malware variants.",
        "Implement application whitelisting to prevent unauthorized software from running. Use network monitoring tools to detect unusual traffic patterns that might indicate malware activity.",
        "For enterprise environments, consider implementing a comprehensive incident response plan that includes malware detection, containment, eradication, and recovery procedures."
      ]
    }
  };

  private static readonly PROGRESSIVE_RESPONSES = [
    "Great question! You've been learning about this topic, so let me build on what you already know.",
    "I see you're interested in this topic again. Let me share some additional insights based on your progress.",
    "Building on our previous conversations, here's a deeper dive into this topic.",
    "Since you've been working on this, let me provide some advanced tips to help you improve further."
  ];

  private static readonly TOPIC_CONNECTIONS = {
    password: ['authentication', 'two-factor', 'security'],
    phishing: ['social engineering', 'email security', 'awareness'],
    malware: ['antivirus', 'firewall', 'network security'],
    authentication: ['password', 'biometrics', 'security keys'],
    'two-factor': ['authentication', 'security', 'protection']
  };

  /**
   * Generate personalized mock response based on user context
   */
  static generateResponse(query: string, userContext: UserContext): ResponseResult | null {
    const startTime = Date.now();
    
    // Analyze user context for personalization
    const learningLevel = userContext.preferences.learningLevel;
    const topicsOfInterest = userContext.preferences.topicsOfInterest;
    const interactionHistory = userContext.interactionHistory;
    const progress = userContext.progress;

    // Extract main topic from query
    const mainTopic = this.extractMainTopic(query);
    if (!mainTopic) {
      return null;
    }

    // Generate response based on learning level and topic
    const responseContent = this.generateTopicResponse(mainTopic, learningLevel, userContext);
    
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
        userSatisfaction: this.calculateUserSatisfaction(userContext, mainTopic)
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
    const topicKeywords = Object.keys(this.RESPONSE_TEMPLATES.beginner);
    
    for (const topic of topicKeywords) {
      if (queryLower.includes(topic)) {
        return topic;
      }
    }
    
    return null;
  }

  /**
   * Generate topic-specific response based on learning level
   */
  private static generateTopicResponse(
    topic: string, 
    learningLevel: string, 
    userContext: UserContext
  ): string {
    const templates = this.RESPONSE_TEMPLATES[learningLevel as keyof typeof this.RESPONSE_TEMPLATES];
    const topicTemplates = templates[topic as keyof typeof templates];
    
    if (!topicTemplates) {
      return this.generateGenericResponse(topic, learningLevel);
    }

    // Check if user has discussed this topic before
    const hasDiscussed = userContext.interactionHistory.topics.includes(topic);
    const templateIndex = hasDiscussed ? 1 : 0; // Use different template for returning users
    
    return topicTemplates[templateIndex % topicTemplates.length];
  }

  /**
   * Generate generic response when specific topic not found
   */
  private static generateGenericResponse(topic: string, learningLevel: string): string {
    const genericResponses = {
      beginner: `I'd be happy to help you learn about ${topic}. Let me provide you with some basic information to get you started.`,
      intermediate: `Based on your experience level, here's some detailed information about ${topic} that should be helpful.`,
      advanced: `For your advanced level, here's comprehensive information about ${topic} including best practices and advanced techniques.`
    };

    return genericResponses[learningLevel as keyof typeof genericResponses];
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

    // Add progressive learning elements
    if (userContext.interactionHistory.topics.includes(mainTopic)) {
      const progressiveResponse = this.PROGRESSIVE_RESPONSES[
        Math.floor(Math.random() * this.PROGRESSIVE_RESPONSES.length)
      ];
      personalizedContent = progressiveResponse + " " + content;
    }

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
    if (userContext.interactionHistory.topics.includes(topic)) {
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
    const historyLength = userContext.interactionHistory.questions.length;
    const topicsCount = userContext.interactionHistory.topics.length;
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
    if (userContext.interactionHistory.topics.includes(topic)) {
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
        if (!userContext.interactionHistory.topics.includes(relatedTopic)) {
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
    if (!userContext.interactionHistory.topics.includes(topic)) {
      userContext.interactionHistory.topics.push(topic);
    }

    // Update last interaction time
    userContext.interactionHistory.lastInteraction = Date.now();

    // Update progress (simplified logic)
    if (!userContext.progress.masteredTopics.includes(topic)) {
      // Simple progress tracking - after 3 interactions, consider topic mastered
      const topicInteractions = userContext.interactionHistory.questions.filter(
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
      recommendations.push("✅ Excellent! No exposures found across 15+ billion records");
      recommendations.push("Continue practicing good password hygiene");
      recommendations.push("Enable 2FA on all important accounts");
      recommendations.push("Use a password manager");
      recommendations.push("Monitor your accounts regularly");
    } else {
      recommendations.push(`🚨 URGENT: ${results.totalExposures} exposures found across multiple databases`);
      recommendations.push("🔐 Change ALL passwords associated with this email immediately");
      recommendations.push("🛡️ Enable two-factor authentication on every account");

      if (results.sensitiveDataExposed) {
        recommendations.push("⚠️ CRITICAL: Sensitive data exposed - consider credit monitoring");
        recommendations.push("🏦 Contact your bank about potential identity theft");
        recommendations.push("🔒 Consider freezing your credit reports");
      }

      if (results.dataTypesExposed.includes("Passwords") || results.dataTypesExposed.includes("password")) {
        recommendations.push("🔑 Your passwords were exposed - assume they're compromised");
      }

      if (results.dataTypesExposed.includes("Phone numbers") || results.dataTypesExposed.includes("phone")) {
        recommendations.push("📱 Your phone number was exposed - beware of SMS phishing");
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
    return `COMPREHENSIVE BREACH ANALYSIS

Your email has been checked against 15+ billion records from major breach databases.

FINDINGS:
• Total exposures: ${results.totalExposures}
• Risk score: ${results.riskScore}/100
• Databases with findings: ${results.breachDatabases.filter((db: any) => db.found).length}
• Data types exposed: ${results.dataTypesExposed.join(", ")}

${results.totalExposures > 0 ? "IMMEDIATE ACTION REQUIRED" : "GOOD NEWS - NO MAJOR EXPOSURES FOUND"}

This comprehensive check covers the largest breach databases including HaveIBeenPwned, DeHashed, LeakCheck, and dark web sources.`;
  }
}