// src/lib/chatbot/eliza-enhanced.ts
// Enhanced Eliza pattern matching with cybersecurity focus

import { ElizaBot } from "./chatbot";
import type { QueryAnalysis, ResponseResult, ResponseMechanism } from "@/lib/interfaces/chatbot";

/**
 * Enhanced Eliza bot with cybersecurity-specific patterns and responses
 */
export class EnhancedElizaBot extends ElizaBot {
  private static readonly CYBERSECURITY_PATTERNS = [
    // Password security patterns
    {
      pattern: /password/i,
      responses: [
        "Passwords are crucial for your online security. What specific concerns do you have about password security?",
        "Strong passwords are your first line of defense. Are you looking for tips on creating better passwords?",
        "Password security is essential. What would you like to know about protecting your accounts?"
      ]
    },
    {
      pattern: /phishing/i,
      responses: [
        "Phishing attacks are very common. What makes you think you might have encountered a phishing attempt?",
        "Recognizing phishing is important for your safety. Can you tell me more about what you're concerned about?",
        "Phishing can be tricky to spot. What specific situation are you dealing with?"
      ]
    },
    {
      pattern: /malware|virus|trojan/i,
      responses: [
        "Malware can cause serious problems. What makes you think your device might be infected?",
        "Protecting against malware is important. What specific concerns do you have?",
        "Malware infections can be stressful. Can you tell me more about what you're experiencing?"
      ]
    },
    {
      pattern: /network|firewall|router/i,
      responses: [
        "Network security is fundamental to your protection. What specific network concerns do you have?",
        "Firewalls are important for network protection. What would you like to know about them?",
        "Router security affects your entire network. What specific issues are you facing?"
      ]
    },
    {
      pattern: /encryption|ssl|tls/i,
      responses: [
        "Encryption helps protect your data. What would you like to know about encryption?",
        "SSL and TLS are important for secure communication. What specific questions do you have?",
        "Encryption can seem complex, but it's essential for security. What concerns you about encryption?"
      ]
    },
    {
      pattern: /two-factor|2fa|mfa|authentication/i,
      responses: [
        "Two-factor authentication adds important protection. Are you having trouble setting it up?",
        "Multi-factor authentication is a great security practice. What would you like to know about it?",
        "Authentication methods help keep your accounts secure. What specific concerns do you have?"
      ]
    },
    {
      pattern: /vpn|virtual private network/i,
      responses: [
        "VPNs can help protect your privacy online. What would you like to know about VPNs?",
        "VPN usage depends on your specific needs. What concerns do you have about VPNs?",
        "VPN technology can be complex. What specific questions do you have about VPNs?"
      ]
    },
    {
      pattern: /social engineering|pretexting|baiting/i,
      responses: [
        "Social engineering attacks target people rather than technology. What makes you concerned about social engineering?",
        "Recognizing social engineering is important for your protection. Can you tell me more about your concerns?",
        "Social engineering can be subtle. What specific situation are you worried about?"
      ]
    },
    {
      pattern: /ransomware|crypto locker/i,
      responses: [
        "Ransomware is a serious threat. What makes you concerned about ransomware attacks?",
        "Ransomware can be devastating. What would you like to know about protecting yourself?",
        "Recovering from ransomware is difficult. What specific concerns do you have about ransomware?"
      ]
    },
    {
      pattern: /data breach|breach|exposed/i,
      responses: [
        "Data breaches can be concerning. What makes you think you might be affected by a breach?",
        "Protecting yourself after a breach is important. What specific concerns do you have?",
        "Data breaches happen frequently. What would you like to know about protecting yourself?"
      ]
    }
  ];

  private static readonly CONVERSATIONAL_PATTERNS = [
    {
      pattern: /how do i/i,
      responses: [
        "That's a great question. Let me help you understand that better.",
        "I can help you with that. What specifically would you like to know?",
        "Let's explore that together. What aspect interests you most?"
      ]
    },
    {
      pattern: /what is/i,
      responses: [
        "That's an important concept in cybersecurity. Let me explain it in simple terms.",
        "Understanding that concept is key to your security. Let me break it down for you.",
        "That's fundamental to cybersecurity. What specifically would you like to understand?"
      ]
    },
    {
      pattern: /i am worried about|i am concerned about/i,
      responses: [
        "It's good that you're being proactive about your security. What specifically concerns you?",
        "Your concerns are valid. Let's talk about what's worrying you.",
        "Security concerns are important to address. What's causing your worry?"
      ]
    },
    {
      pattern: /can you help me/i,
      responses: [
        "I'm here to help you with cybersecurity questions. What do you need assistance with?",
        "Absolutely, I can help you with that. What specifically do you need help with?",
        "I'm designed to assist with cybersecurity education. What can I help you with today?"
      ]
    }
  ];

  constructor(noRandomFlag?: boolean) {
    super(noRandomFlag);
  }

  /**
   * Transform user input with enhanced cybersecurity patterns
   */
  transform(input: string): string {
    // First check for cybersecurity-specific patterns
    const cyberResponse = this.checkCybersecurityPatterns(input);
    if (cyberResponse) {
      return cyberResponse;
    }

    // Then check for conversational patterns
    const convResponse = this.checkConversationalPatterns(input);
    if (convResponse) {
      return convResponse;
    }

    // Fall back to original Eliza patterns
    return super.transform(input);
  }

  /**
   * Check for cybersecurity-specific patterns
   */
  private checkCybersecurityPatterns(input: string): string | null {
    for (const pattern of EnhancedElizaBot.CYBERSECURITY_PATTERNS) {
      if (pattern.pattern.test(input)) {
        const responses = pattern.responses;
        const index = Math.floor(Math.random() * responses.length);
        return responses[index];
      }
    }
    return null;
  }

  /**
   * Check for conversational patterns
   */
  private checkConversationalPatterns(input: string): string | null {
    for (const pattern of EnhancedElizaBot.CONVERSATIONAL_PATTERNS) {
      if (pattern.pattern.test(input)) {
        const responses = pattern.responses;
        const index = Math.floor(Math.random() * responses.length);
        return responses[index];
      }
    }
    return null;
  }

  /**
   * Generate educational follow-up questions
   */
  generateFollowUpQuestion(topic: string): string {
    const followUpQuestions = {
      'password': [
        "Have you considered using a password manager to help with strong passwords?",
        "Do you know how to create passwords that are both strong and memorable?",
        "Are you aware of the risks of using the same password across multiple sites?"
      ],
      'phishing': [
        "Do you know how to spot suspicious emails?",
        "Have you learned to verify sender addresses before clicking links?",
        "Are you aware of common phishing tactics used today?"
      ],
      'malware': [
        "Do you have antivirus software installed and updated?",
        "Are you careful about downloading files from unknown sources?",
        "Do you keep your operating system and software updated?"
      ],
      'network': [
        "Have you secured your home Wi-Fi network?",
        "Do you know what devices are connected to your network?",
        "Are you using a firewall for protection?"
      ]
    };

    const questions = followUpQuestions[topic as keyof typeof followUpQuestions];
    if (questions) {
      const index = Math.floor(Math.random() * questions.length);
      return questions[index];
    }

    return "Would you like to learn more about this topic?";
  }

  /**
   * Generate educational tips based on topic
   */
  generateEducationalTip(topic: string): string {
    const tips = {
      'password': "Tip: Use a unique, complex password for each account. Consider using a password manager to help you remember them all.",
      'phishing': "Tip: Always verify the sender's email address and be cautious of urgent requests for personal information.",
      'malware': "Tip: Keep your antivirus software updated and avoid downloading files from untrusted sources.",
      'network': "Tip: Change your router's default password and use WPA3 encryption for your Wi-Fi network.",
      'encryption': "Tip: Look for 'https://' in website URLs to ensure your connection is encrypted.",
      'authentication': "Tip: Enable two-factor authentication on all important accounts for extra security.",
      'vpn': "Tip: Use a reputable VPN service when connecting to public Wi-Fi networks.",
      'social': "Tip: Be careful about what personal information you share on social media platforms."
    };

    return tips[topic as keyof typeof tips] || "Tip: Stay informed about the latest security threats and best practices.";
  }
}

/**
 * Enhanced Eliza service with response quality scoring
 */
export class EnhancedElizaService {
  private eliza: EnhancedElizaBot;
  private responseCount = 0;
  private totalConfidence = 0;

  constructor() {
    this.eliza = new EnhancedElizaBot();
  }

  /**
   * Generate response with quality metrics
   */
  async generateResponse(queryAnalysis: QueryAnalysis): Promise<ResponseResult> {
    const startTime = Date.now();
    
    // Generate response using enhanced Eliza
    const content = this.eliza.transform(queryAnalysis.normalizedQuery);
    
    const responseTime = Date.now() - startTime;
    
    // Calculate confidence based on topic match
    const confidence = this.calculateConfidence(queryAnalysis);
    
    // Update statistics
    this.responseCount++;
    this.totalConfidence += confidence;

    const mechanism: ResponseMechanism = {
      type: 'eliza',
      priority: 2,
      confidence,
      responseTime,
      cost: 0, // Eliza responses are free
      metadata: {
        topicsMatched: queryAnalysis.topics,
        entitiesMatched: queryAnalysis.entities.length,
        complexity: queryAnalysis.complexity
      }
    };

    const result: ResponseResult = {
      content,
      mechanism,
      metadata: {
        timestamp: Date.now(),
        qualityScore: confidence * 100,
        educationalValue: this.calculateEducationalValue(queryAnalysis),
        topicRelevance: this.calculateTopicRelevance(queryAnalysis),
        userSatisfaction: this.calculateUserSatisfaction(confidence, responseTime)
      },
      followUp: this.generateFollowUpSuggestions(queryAnalysis),
      resources: this.generateResourceSuggestions(queryAnalysis)
    };

    return result;
  }

  /**
   * Calculate response confidence
   */
  private calculateConfidence(queryAnalysis: QueryAnalysis): number {
    let confidence = 0.5; // Base confidence

    // Boost confidence for cybersecurity topics
    if (queryAnalysis.topics.length > 0) {
      confidence += queryAnalysis.topics.length * 0.1;
    }

    // Boost confidence for detected entities
    if (queryAnalysis.entities.length > 0) {
      confidence += queryAnalysis.entities.length * 0.05;
    }

    // Adjust for complexity
    if (queryAnalysis.complexity === 'simple') {
      confidence += 0.1;
    } else if (queryAnalysis.complexity === 'complex') {
      confidence -= 0.1;
    }

    return Math.max(0.1, Math.min(1.0, confidence));
  }

  /**
   * Calculate educational value
   */
  private calculateEducationalValue(queryAnalysis: QueryAnalysis): number {
    // Higher educational value for cybersecurity topics
    const topicBonus = queryAnalysis.topics.length * 20;
    const entityBonus = queryAnalysis.entities.length * 10;
    
    return Math.min(100, 50 + topicBonus + entityBonus);
  }

  /**
   * Calculate topic relevance
   */
  private calculateTopicRelevance(queryAnalysis: QueryAnalysis): number {
    // High relevance for cybersecurity topics
    if (queryAnalysis.topics.includes('cybersecurity') || queryAnalysis.topics.includes('security')) {
      return 90;
    }
    
    // Medium relevance for related topics
    if (queryAnalysis.topics.length > 0) {
      return 70;
    }
    
    // Lower relevance for general queries
    return 50;
  }

  /**
   * Calculate user satisfaction prediction
   */
  private calculateUserSatisfaction(confidence: number, responseTime: number): number {
    let satisfaction = confidence * 100;
    
    // Penalize slow responses
    if (responseTime > 1000) {
      satisfaction -= 10;
    } else if (responseTime > 2000) {
      satisfaction -= 20;
    }
    
    return Math.max(0, Math.min(100, satisfaction));
  }

  /**
   * Generate follow-up suggestions
   */
  private generateFollowUpSuggestions(queryAnalysis: QueryAnalysis): any[] {
    const suggestions = [];
    
    // Add topic-specific follow-up
    if (queryAnalysis.topics.length > 0) {
      const topic = queryAnalysis.topics[0];
      suggestions.push({
        text: this.eliza.generateFollowUpQuestion(topic),
        nextTopic: topic,
        type: 'topic',
        confidence: 0.8
      });
    }
    
    // Add general educational suggestion
    suggestions.push({
      text: "Would you like to learn more about cybersecurity best practices?",
      type: 'resource',
      confidence: 0.6
    });
    
    return suggestions.slice(0, 2); // Limit to 2 suggestions
  }

  /**
   * Generate resource suggestions
   */
  private generateResourceSuggestions(queryAnalysis: QueryAnalysis): any[] {
    const resources = [];
    
    // Add topic-specific resources
    if (queryAnalysis.topics.includes('password')) {
      resources.push({
        title: "Password Security Guide",
        url: "/learn/password-security",
        type: "article",
        description: "Learn how to create and manage strong passwords",
        relevance: 90
      });
    }
    
    if (queryAnalysis.topics.includes('phishing')) {
      resources.push({
        title: "Phishing Awareness Training",
        url: "/learn/phishing-awareness",
        type: "article", 
        description: "Learn to recognize and avoid phishing attacks",
        relevance: 90
      });
    }
    
    return resources;
  }

  /**
   * Get service statistics
   */
  getStats(): {
    responseCount: number;
    averageConfidence: number;
    lastReset: number;
  } {
    return {
      responseCount: this.responseCount,
      averageConfidence: this.responseCount > 0 ? this.totalConfidence / this.responseCount : 0,
      lastReset: 0 // Would need to track this separately
    };
  }

  /**
   * Reset statistics
   */
  resetStats(): void {
    this.responseCount = 0;
    this.totalConfidence = 0;
  }
}

// Export default instance
export const enhancedEliza = new EnhancedElizaService();