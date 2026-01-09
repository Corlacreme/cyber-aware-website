// src/lib/chatbot/query-analyzer.ts
// Query analysis and intent classification for the chatbot system

import type { QueryAnalysis, QueryIntent, QueryEntity } from "@/lib/interfaces/chatbot";

/**
 * Query analyzer for intelligent routing and response generation
 */
export class QueryAnalyzer {
  private static readonly STOP_WORDS = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were',
    'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'should', 'could', 'can', 'may', 'might', 'must', 'shall'
  ]);

  private static readonly CYBERSECURITY_TOPICS = new Map([
    // Fundamentals
    ['network', ['network security', 'networking', 'firewall', 'router', 'switch']],
    ['password', ['password security', 'password management', 'strong passwords', 'password best practices']],
    ['social', ['social engineering', 'phishing', 'pretexting', 'baiting']],
    ['malware', ['malware', 'virus', 'trojan', 'ransomware', 'spyware']],
    ['phishing', ['phishing', 'email security', 'spear phishing', 'whaling']],
    ['data', ['data protection', 'data privacy', 'data security', 'personal data']],
    ['encryption', ['encryption', 'cryptography', 'ssl', 'tls', 'end-to-end encryption']],
    ['authentication', ['authentication', '2fa', 'two-factor', 'multi-factor', 'mfa']],
    
    // Threats
    ['ransomware', ['ransomware', 'crypto-locker', 'file-encrypting malware']],
    ['ddos', ['ddos', 'distributed denial of service', 'denial of service']],
    ['zero', ['zero-day', 'zero day', 'vulnerability']],
    ['insider', ['insider threat', 'insider attack', 'malicious insider']],
    
    // Best Practices
    ['best practice', ['best practices', 'security best practices', 'cybersecurity best practices']],
    ['home', ['home security', 'home network', 'personal security']],
    ['business', ['business security', 'enterprise security', 'corporate security']],
    ['mobile', ['mobile security', 'smartphone security', 'app security']],
    ['cloud', ['cloud security', 'cloud computing', 'aws security', 'azure security']],
    ['iot', ['iot security', 'internet of things', 'smart devices']],
    
    // Tools
    ['antivirus', ['antivirus', 'anti-malware', 'malware protection']],
    ['firewall', ['firewall', 'network firewall', 'software firewall']],
    ['vpn', ['vpn', 'virtual private network', 'privacy']],
    ['monitoring', ['monitoring', 'security monitoring', 'intrusion detection']]
  ]);

  private static readonly INTENT_PATTERNS = new Map([
    ['informational', [
      /^how\s+to/i,
      /^what\s+is/i,
      /^explain/i,
      /^define/i,
      /^tell\s+me\s+about/i,
      /^what\s+are/i,
      /^what\s+does/i
    ]],
    ['instructional', [
      /^help\s+me/i,
      /^guide\s+me/i,
      /^show\s+me/i,
      /^teach\s+me/i,
      /^steps\s+to/i,
      /^how\s+can\s+i/i
    ]],
    ['conversational', [
      /^hello/i,
      /^hi/i,
      /^hey/i,
      /^good\s+(morning|afternoon|evening)/i,
      /^thanks/i,
      /^thank\s+you/i
    ]],
    ['assessment', [
      /^am\s+i\s+safe/i,
      /^is\s+this\s+safe/i,
      /^can\s+this/i,
      /^should\s+i/i,
      /^would\s+i/i,
      /^do\s+i/i
    ]]
  ]);

  private static readonly ENTITY_PATTERNS = new Map([
    ['topic', [
      { pattern: /\b(network|cyber|security|privacy)\b/gi, type: 'topic' },
      { pattern: /\b(password|credential|login)\b/gi, type: 'topic' },
      { pattern: /\b(phishing|scam|fraud)\b/gi, type: 'topic' },
      { pattern: /\b(malware|virus|trojan)\b/gi, type: 'topic' }
    ]],
    ['tool', [
      { pattern: /\b(vpn|firewall|antivirus)\b/gi, type: 'tool' },
      { pattern: /\b(password\s+manager|1password|lastpass)\b/gi, type: 'tool' }
    ]],
    ['threat', [
      { pattern: /\b(ransomware|ddos|zero-day)\b/gi, type: 'threat' },
      { pattern: /\b(hack|hacker|breach)\b/gi, type: 'threat' }
    ]],
    ['best_practice', [
      { pattern: /\b(best\s+practice|recommendation|guideline)\b/gi, type: 'best_practice' }
    ]],
    ['resource', [
      { pattern: /\b(article|guide|tutorial|video|course)\b/gi, type: 'resource' }
    ]]
  ]);

  /**
   * Analyze a user query and return structured analysis
   */
  static async analyzeQuery(query: string): Promise<QueryAnalysis> {
    const normalizedQuery = this.normalizeQuery(query);
    const fingerprint = this.generateFingerprint(normalizedQuery);
    
    const intent = this.detectIntent(normalizedQuery);
    const topics = this.extractTopics(normalizedQuery);
    const entities = this.extractEntities(normalizedQuery);
    const complexity = this.assessComplexity(normalizedQuery);
    
    // Calculate overall confidence based on multiple factors
    const confidence = this.calculateConfidence(intent, topics, entities, complexity);

    return {
      originalQuery: query,
      normalizedQuery,
      fingerprint,
      intent,
      topics,
      confidence,
      entities,
      complexity
    };
  }

  /**
   * Normalize query by removing stop words and standardizing format
   */
  private static normalizeQuery(query: string): string {
    // Convert to lowercase and remove extra whitespace
    let normalized = query.toLowerCase().trim();
    
    // Remove common punctuation that doesn't affect meaning
    normalized = normalized.replace(/[^\w\s]/g, ' ');
    
    // Split into words and filter stop words
    const words = normalized.split(/\s+/).filter(word => 
      word.length > 2 && !this.STOP_WORDS.has(word)
    );
    
    return words.join(' ');
  }

  /**
   * Generate a fingerprint for caching purposes
   */
  private static generateFingerprint(text: string): string {
    // Simple hash function for fingerprinting
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      const char = text.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return hash.toString(36);
  }

  /**
   * Detect the intent of the query
   */
  private static detectIntent(query: string): QueryIntent {
    for (const [intentType, patterns] of this.INTENT_PATTERNS) {
      for (const pattern of patterns) {
        if (pattern.test(query)) {
          return {
            type: intentType as 'informational' | 'instructional' | 'conversational' | 'assessment' | 'off_topic',
            confidence: 0.8,
            parameters: this.extractIntentParameters(query, intentType)
          };
        }
      }
    }

    // Check if it's off-topic
    if (this.isOffTopic(query)) {
      return {
        type: 'off_topic',
        confidence: 0.9,
        parameters: { reason: 'Query is not related to cybersecurity' }
      };
    }

    // Default to informational if no specific pattern matches
    return {
      type: 'informational',
      confidence: 0.5,
      parameters: {}
    };
  }

  /**
   * Extract intent-specific parameters
   */
  private static extractIntentParameters(query: string, intentType: string): Record<string, any> {
    const params: Record<string, any> = {};
    
    switch (intentType) {
      case 'informational':
        // Extract what is being asked about
        const whatMatch = query.match(/what\s+is\s+(.+)/);
        if (whatMatch) {
          params.topic = whatMatch[1].trim();
        }
        break;
        
      case 'instructional':
        // Extract what action is being requested
        const helpMatch = query.match(/help\s+me\s+(.+)/);
        if (helpMatch) {
          params.action = helpMatch[1].trim();
        }
        break;
    }
    
    return params;
  }

  /**
   * Extract topics from the query
   */
  private static extractTopics(query: string): string[] {
    const topics = new Set<string>();
    
    for (const [topic, keywords] of this.CYBERSECURITY_TOPICS) {
      for (const keyword of keywords) {
        if (query.includes(keyword)) {
          topics.add(topic);
          break;
        }
      }
    }
    
    return Array.from(topics);
  }

  /**
   * Extract entities from the query
   */
  private static extractEntities(query: string): QueryEntity[] {
    const entities: QueryEntity[] = [];
    
    for (const [entityType, patterns] of this.ENTITY_PATTERNS) {
      for (const { pattern, type } of patterns) {
        let match;
        while ((match = pattern.exec(query)) !== null) {
          entities.push({
            type: type as 'topic' | 'tool' | 'threat' | 'best_practice' | 'resource',
            value: match[0],
            confidence: 0.8,
            position: { start: match.index, end: match.index + match[0].length }
          });
        }
      }
    }
    
    return entities;
  }

  /**
   * Assess query complexity
   */
  private static assessComplexity(query: string): 'simple' | 'medium' | 'complex' {
    const wordCount = query.split(/\s+/).length;
    const hasTechnicalTerms = this.hasTechnicalTerms(query);
    const hasMultipleTopics = this.extractTopics(query).length > 1;
    
    if (wordCount < 5 || !hasTechnicalTerms) {
      return 'simple';
    } else if (wordCount < 15 && hasTechnicalTerms && !hasMultipleTopics) {
      return 'medium';
    } else {
      return 'complex';
    }
  }

  /**
   * Check if query contains technical terms
   */
  private static hasTechnicalTerms(query: string): boolean {
    const technicalTerms = [
      'encryption', 'authentication', 'firewall', 'malware', 'phishing',
      'ransomware', 'ddos', 'vpn', 'ssl', 'tls', 'zero-day', 'breach'
    ];
    
    return technicalTerms.some(term => query.includes(term));
  }

  /**
   * Check if query is off-topic
   */
  private static isOffTopic(query: string): boolean {
    const offTopicKeywords = [
      'cooking', 'recipes', 'sports', 'movies', 'music', 'games',
      'shopping', 'fashion', 'travel', 'health', 'fitness', 'cars'
    ];
    
    return offTopicKeywords.some(keyword => query.includes(keyword));
  }

  /**
   * Calculate overall confidence score
   */
  private static calculateConfidence(
    intent: QueryIntent, 
    topics: string[], 
    entities: QueryEntity[], 
    complexity: string
  ): number {
    let confidence = intent.confidence;
    
    // Boost confidence for more topics
    confidence += topics.length * 0.1;
    
    // Boost confidence for more entities
    confidence += entities.length * 0.05;
    
    // Adjust for complexity
    if (complexity === 'complex') {
      confidence += 0.1;
    } else if (complexity === 'simple') {
      confidence -= 0.05;
    }
    
    return Math.min(1.0, Math.max(0.0, confidence));
  }

  /**
   * Get educational alternatives for off-topic queries
   */
  static getEducationalAlternatives(query: string): string[] {
    const alternatives: string[] = [];
    
    // Map off-topic interests to related cybersecurity topics
    const topicMappings = new Map([
      ['cooking', 'How to secure your smart kitchen devices'],
      ['sports', 'Protecting your personal data in fitness apps'],
      ['movies', 'Understanding cybersecurity in film and media'],
      ['music', 'Securing your digital music library'],
      ['games', 'Online gaming security best practices'],
      ['shopping', 'Safe online shopping and payment security'],
      ['fashion', 'Privacy considerations in wearable technology'],
      ['travel', 'Cybersecurity tips for travelers'],
      ['health', 'Protecting your health data online'],
      ['fitness', 'Security for fitness tracking apps'],
      ['cars', 'Connected car security']
    ]);
    
    for (const [offTopic, alternative] of topicMappings) {
      if (query.toLowerCase().includes(offTopic)) {
        alternatives.push(alternative);
      }
    }
    
    // If no specific mapping, provide general cybersecurity topics
    if (alternatives.length === 0) {
      alternatives.push(
        'Basic cybersecurity awareness and best practices',
        'How to create strong, memorable passwords',
        'Understanding and preventing phishing attacks',
        'Protecting your personal information online'
      );
    }
    
    return alternatives.slice(0, 3); // Return top 3 alternatives
  }
}