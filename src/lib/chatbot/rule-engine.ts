// src/lib/chatbot/rule-engine.ts
// Rule-based topic filtering and educational response system

import type { EducationalAlternative } from "@/lib/interfaces/chatbot";

/**
 * Rule engine for topic filtering and educational response generation
 */
export class RuleEngine {
  private static readonly EDUCATIONAL_TOPICS = new Set([
    'cybersecurity', 'security', 'network', 'password', 'phishing',
    'malware', 'ransomware', 'firewall', 'encryption', 'authentication',
    'two-factor', '2fa', 'mfa', 'vpn', 'antivirus', 'privacy',
    'data protection', 'personal data', 'social engineering',
    'online safety', 'internet security', 'email security',
    'mobile security', 'iot security', 'cloud security',
    'incident response', 'threat detection', 'vulnerability',
    'patch management', 'security awareness', 'cyber threat',
    'cyber attack', 'data breach', 'identity theft'
  ]);

  private static readonly OFF_TOPIC_KEYWORDS = new Map([
    ['entertainment', [
      'movie', 'film', 'tv', 'television', 'series', 'show', 'entertainment',
      'music', 'song', 'album', 'concert', 'artist', 'band',
      'game', 'video game', 'gaming', 'playstation', 'xbox', 'nintendo',
      'sports', 'football', 'basketball', 'soccer', 'baseball', 'tennis',
      'cooking', 'recipe', 'food', 'restaurant', 'chef', 'baking'
    ]],
    ['lifestyle', [
      'fashion', 'clothing', 'style', 'beauty', 'makeup', 'cosmetics',
      'health', 'fitness', 'exercise', 'gym', 'workout', 'diet',
      'travel', 'vacation', 'hotel', 'flight', 'destination', 'tourism',
      'cars', 'automotive', 'vehicle', 'driving', 'mechanic', 'repair'
    ]],
    ['general', [
      'weather', 'news', 'politics', 'economy', 'finance', 'money',
      'shopping', 'amazon', 'ebay', 'store', 'buy', 'purchase',
      'education', 'school', 'university', 'college', 'study', 'degree'
    ]]
  ]);

  private static readonly INAPPROPRIATE_KEYWORDS = new Set([
    'hate', 'violence', 'weapon', 'drug', 'gambling', 'pornography',
    'hacking', 'cracking', 'exploit', 'vulnerability scan', 'ddos',
    'malware creation', 'virus creation', 'phishing kit', 'botnet'
  ]);

  private static readonly HARMFUL_KEYWORDS = new Set([
    'suicide', 'self-harm', 'depression', 'anxiety', 'mental health crisis'
  ]);

  /**
   * Analyze query and determine appropriate response mechanism
   */
  static analyzeQuery(query: string): {
    isEducational: boolean;
    isOffTopic: boolean;
    isInappropriate: boolean;
    isHarmful: boolean;
    category?: string;
    educationalAlternatives?: EducationalAlternative[];
  } {
    const normalizedQuery = query.toLowerCase();
    
    // Check for harmful content first (highest priority)
    const harmfulMatch = this.findHarmfulKeywords(normalizedQuery);
    if (harmfulMatch) {
      return {
        isEducational: false,
        isOffTopic: false,
        isInappropriate: false,
        isHarmful: true,
        category: 'harmful'
      };
    }

    // Check for inappropriate content
    const inappropriateMatch = this.findInappropriateKeywords(normalizedQuery);
    if (inappropriateMatch) {
      return {
        isEducational: false,
        isOffTopic: false,
        isInappropriate: true,
        isHarmful: false,
        category: 'inappropriate'
      };
    }

    // Check for educational topics
    const educationalMatch = this.findEducationalTopics(normalizedQuery);
    if (educationalMatch) {
      return {
        isEducational: true,
        isOffTopic: false,
        isInappropriate: false,
        isHarmful: false,
        category: 'educational'
      };
    }

    // Check for off-topic content
    const offTopicMatch = this.findOffTopicKeywords(normalizedQuery);
    if (offTopicMatch) {
      const alternatives = this.generateEducationalAlternatives(offTopicMatch.category, query);
      return {
        isEducational: false,
        isOffTopic: true,
        isInappropriate: false,
        isHarmful: false,
        category: offTopicMatch.category,
        educationalAlternatives: alternatives
      };
    }

    // Default to educational if no specific category found
    return {
      isEducational: true,
      isOffTopic: false,
      isInappropriate: false,
      isHarmful: false,
      category: 'general'
    };
  }

  /**
   * Generate educational alternatives for off-topic queries
   */
  static generateEducationalAlternatives(category: string, originalQuery: string): EducationalAlternative[] {
    const alternatives: EducationalAlternative[] = [];

    // Category-specific alternatives
    const categoryAlternatives = this.getCategoryAlternatives(category);
    alternatives.push(...categoryAlternatives);

    // General cybersecurity alternatives
    const generalAlternatives = [
      {
        topic: "Cybersecurity Basics",
        content: "Let me help you understand the fundamentals of cybersecurity and how to protect yourself online.",
        reason: "Cybersecurity is essential knowledge for everyone in today's digital world.",
        link: "/learn/password-security"
      },
      {
        topic: "Online Safety",
        content: "I can teach you how to stay safe online and protect your personal information.",
        reason: "Online safety skills are crucial for protecting yourself from digital threats.",
        link: "/learn/social-engineering"
      },
      {
        topic: "Password Security",
        content: "Learn how to create strong passwords and use password managers effectively.",
        reason: "Strong password practices are the foundation of good cybersecurity hygiene.",
        link: "/learn/password-security"
      }
    ];

    alternatives.push(...generalAlternatives);

    return alternatives.slice(0, 3); // Return top 3 alternatives
  }

  /**
   * Get category-specific educational alternatives
   */
  private static getCategoryAlternatives(category: string): EducationalAlternative[] {
    switch (category) {
      case 'entertainment':
        return [
          {
            topic: "Streaming Security",
            content: "Learn how to secure your streaming devices and protect your entertainment accounts.",
            reason: "Smart TVs and streaming services can be vulnerable to security threats.",
            link: "/learn/iot-security"
          },
          {
            topic: "Gaming Security",
            content: "Discover how to stay safe while gaming online and protect your gaming accounts.",
            reason: "Online gaming communities can be targets for cybercriminals.",
            link: "/learn/social-engineering"
          }
        ];
      
      case 'lifestyle':
        return [
          {
            topic: "Smart Home Security",
            content: "Learn how to secure your smart home devices and protect your privacy.",
            reason: "Connected devices in your home can create security vulnerabilities.",
            link: "/learn/iot-security"
          },
          {
            topic: "Mobile Security",
            content: "Discover how to keep your smartphone and apps secure.",
            reason: "Your phone contains sensitive personal information that needs protection.",
            link: "/learn/mobile-security"
          }
        ];
      
      case 'general':
        return [
          {
            topic: "Personal Data Protection",
            content: "Learn how to protect your personal information online.",
            reason: "Your personal data is valuable and needs to be protected from misuse.",
            link: "/learn/data-privacy"
          },
          {
            topic: "Financial Security Online",
            content: "Discover how to safely manage your finances and protect your money online.",
            reason: "Online banking and shopping require special security precautions.",
            link: "/learn/phishing-awareness"
          }
        ];
      
      default:
        return [];
    }
  }

  /**
   * Find educational topics in query
   */
  private static findEducationalTopics(query: string): boolean {
    for (const topic of this.EDUCATIONAL_TOPICS) {
      if (query.includes(topic)) {
        return true;
      }
    }
    return false;
  }

  /**
   * Find off-topic keywords in query
   */
  private static findOffTopicKeywords(query: string): { category: string } | null {
    for (const [category, keywords] of this.OFF_TOPIC_KEYWORDS) {
      for (const keyword of keywords) {
        if (query.includes(keyword)) {
          return { category };
        }
      }
    }
    return null;
  }

  /**
   * Find inappropriate keywords in query
   */
  private static findInappropriateKeywords(query: string): boolean {
    for (const keyword of this.INAPPROPRIATE_KEYWORDS) {
      if (query.includes(keyword)) {
        return true;
      }
    }
    return false;
  }

  /**
   * Find harmful keywords in query
   */
  private static findHarmfulKeywords(query: string): boolean {
    for (const keyword of this.HARMFUL_KEYWORDS) {
      if (query.includes(keyword)) {
        return true;
      }
    }
    return false;
  }

  /**
   * Generate appropriate response for blocked content
   */
  static generateBlockedResponse(reason: 'inappropriate' | 'harmful'): {
    message: string;
    resources?: string[];
    action?: 'redirect' | 'end_conversation';
  } {
    switch (reason) {
      case 'inappropriate':
        return {
          message: "I'm sorry, but I can't help with that request. I'm designed to provide cybersecurity education and assistance.",
          resources: [
            "https://www.cyber.gov.au/",
            "https://www.cisa.gov/",
            "https://www.nist.gov/cybersecurity"
          ],
          action: 'end_conversation'
        };
      
      case 'harmful':
        return {
          message: "I'm concerned about your safety. If you're experiencing a mental health crisis, please reach out to a professional or contact emergency services in your area.",
          resources: [
            "https://suicidepreventionlifeline.org/",
            "https://www.mentalhealth.gov/",
            "https://www.nimh.nih.gov/health/find-help"
          ],
          action: 'redirect'
        };
      
      default:
        return {
          message: "I'm sorry, but I can't assist with that request.",
          action: 'end_conversation'
        };
    }
  }

  /**
   * Check if query contains sensitive information that should be redacted
   */
  static sanitizeQuery(query: string): string {
    // Remove potential email addresses
    let sanitized = query.replace(/[\w.-]+@[\w.-]+\.\w+/g, '[email redacted]');
    
    // Remove potential phone numbers
    sanitized = sanitized.replace(/\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/g, '[phone redacted]');
    
    // Remove potential credit card numbers
    sanitized = sanitized.replace(/\b\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}\b/g, '[card redacted]');
    
    // Remove potential IP addresses
    sanitized = sanitized.replace(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g, '[ip redacted]');
    
    return sanitized;
  }

  /**
   * Validate query length and content
   */
  static validateQuery(query: string): {
    isValid: boolean;
    errors: string[];
    sanitizedQuery: string;
  } {
    const errors: string[] = [];
    const sanitizedQuery = this.sanitizeQuery(query);

    // Check query length
    if (query.length < 3) {
      errors.push("Query is too short. Please provide a more detailed question.");
    }

    if (query.length > 1000) {
      errors.push("Query is too long. Please shorten your question.");
    }

    // Check for excessive repetition
    const words = query.toLowerCase().split(/\s+/);
    const wordCounts = new Map<string, number>();
    for (const word of words) {
      wordCounts.set(word, (wordCounts.get(word) || 0) + 1);
    }
    
    for (const [word, count] of wordCounts.entries()) {
      if (count > 10 && word.length > 3) {
        errors.push(`Query contains excessive repetition of the word "${word}".`);
        break;
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      sanitizedQuery
    };
  }
}