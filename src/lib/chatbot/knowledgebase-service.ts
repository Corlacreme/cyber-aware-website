// src/lib/chatbot/knowledgebase-service.ts
// Knowledgebase service with semantic search for RAG-like functionality

import type { KnowledgebaseArticle, SearchResults, SemanticSearch } from "@/lib/interfaces/chatbot";

/**
 * Knowledgebase service for managing and searching educational content
 */
export class KnowledgebaseService {
  private articles: KnowledgebaseArticle[] = [];
  private isInitialized = false;

  /**
   * Initialize the knowledgebase with sample data
   */
  async initialize(): Promise<void> {
    if (this.isInitialized) {
      return;
    }

    // Load sample articles
    this.articles = this.getSampleArticles();
    this.isInitialized = true;
  }

  /**
   * Search for articles based on query
   */
  async search(query: string, options?: {
    limit?: number;
    topics?: string[];
    level?: 'beginner' | 'intermediate' | 'advanced';
  }): Promise<SearchResults> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const limit = options?.limit || 10;
    const topics = options?.topics || [];
    const level = options?.level;

    // Calculate similarity scores for all articles
    const scoredArticles = this.articles
      .map(article => ({
        article,
        score: this.calculateSimilarity(query, article)
      }))
      .filter(({ score }) => score > 0.1) // Filter out very low similarity
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    // Apply filters
    const filteredArticles = scoredArticles
      .filter(({ article }) => {
        if (topics.length > 0 && !topics.some(topic => 
          article.metadata.tags.includes(topic) || 
          article.metadata.relatedTopics.includes(topic)
        )) {
          return false;
        }
        
        if (level && article.metadata.level !== level) {
          return false;
        }
        
        return true;
      })
      .map(({ article, score }) => ({
        ...article,
        relevance: score
      }));

    // Calculate facets
    const facets = this.calculateFacets(filteredArticles);

    return {
      query,
      results: filteredArticles,
      total: filteredArticles.length,
      facets,
      suggestions: this.generateSuggestions(query, filteredArticles)
    };
  }

  /**
   * Get a specific article by ID
   */
  async getArticle(id: string): Promise<KnowledgebaseArticle | null> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    return this.articles.find(article => article.id === id) || null;
  }

  /**
   * Get related articles for a given topic
   */
  async getRelatedArticles(topic: string, limit: number = 5): Promise<KnowledgebaseArticle[]> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const relatedArticles = this.articles
      .filter(article => 
        article.metadata.tags.includes(topic) || 
        article.metadata.relatedTopics.includes(topic)
      )
      .map(article => ({
        article,
        score: this.calculateTopicRelevance(topic, article)
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(({ article }) => article);

    return relatedArticles;
  }

  /**
   * Get articles for a specific learning path
   */
  async getLearningPath(level: 'beginner' | 'intermediate' | 'advanced'): Promise<KnowledgebaseArticle[]> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    return this.articles
      .filter(article => article.metadata.level === level)
      .sort((a, b) => a.metadata.title.localeCompare(b.metadata.title))
      .slice(0, 10);
  }

  /**
   * Add a new article to the knowledgebase
   */
  async addArticle(article: Omit<KnowledgebaseArticle, 'id' | 'statistics' | 'contentStructure'>): Promise<KnowledgebaseArticle> {
    const newArticle: KnowledgebaseArticle = {
      ...article,
      id: this.generateId(),
      statistics: {
        views: 0,
        likes: 0,
        shares: 0,
        lastAccessed: new Date().toISOString()
      },
      contentStructure: {
        sections: this.extractSections(article.content),
        wordCount: this.countWords(article.content),
        readingLevel: this.calculateReadingLevel(article.content)
      }
    };

    this.articles.push(newArticle);
    return newArticle;
  }

  /**
   * Update an existing article
   */
  async updateArticle(id: string, updates: Partial<KnowledgebaseArticle>): Promise<KnowledgebaseArticle | null> {
    const index = this.articles.findIndex(article => article.id === id);
    if (index === -1) {
      return null;
    }

    const article = { ...this.articles[index], ...updates };
    this.articles[index] = article;
    return article;
  }

  /**
   * Delete an article from the knowledgebase
   */
  async deleteArticle(id: string): Promise<boolean> {
    const index = this.articles.findIndex(article => article.id === id);
    if (index === -1) {
      return false;
    }

    this.articles.splice(index, 1);
    return true;
  }

  /**
   * Get knowledgebase statistics
   */
  getStats(): {
    totalArticles: number;
    totalWords: number;
    averageReadingTime: number;
    topicsDistribution: Record<string, number>;
    levelsDistribution: Record<string, number>;
  } {
    const totalArticles = this.articles.length;
    const totalWords = this.articles.reduce((sum, article) => sum + article.contentStructure.wordCount, 0);
    const averageReadingTime = Math.round(totalWords / 200); // Average reading speed

    const topicsDistribution: Record<string, number> = {};
    const levelsDistribution: Record<string, number> = {};

    for (const article of this.articles) {
      // Count topics
      for (const tag of article.metadata.tags) {
        topicsDistribution[tag] = (topicsDistribution[tag] || 0) + 1;
      }

      // Count levels
      levelsDistribution[article.metadata.level] = (levelsDistribution[article.metadata.level] || 0) + 1;
    }

    return {
      totalArticles,
      totalWords,
      averageReadingTime,
      topicsDistribution,
      levelsDistribution
    };
  }

  // Private methods

  /**
   * Calculate similarity between query and article
   */
  private calculateSimilarity(query: string, article: KnowledgebaseArticle): number {
    const queryText = query.toLowerCase();
    const articleText = `${article.metadata.title} ${article.metadata.description} ${article.content}`.toLowerCase();

    // Simple Jaccard similarity on words
    const queryWords = new Set(queryText.split(/\s+/).filter(word => word.length > 2));
    const articleWords = new Set(articleText.split(/\s+/).filter(word => word.length > 2));

    const intersection = new Set([...queryWords].filter(word => articleWords.has(word)));
    const union = new Set([...queryWords, ...articleWords]);

    let similarity = intersection.size / union.size;

    // Boost score for exact title matches
    if (article.metadata.title.toLowerCase().includes(queryText)) {
      similarity += 0.3;
    }

    // Boost score for tag matches
    for (const tag of article.metadata.tags) {
      if (queryText.includes(tag)) {
        similarity += 0.1;
      }
    }

    // Boost score for related topic matches
    for (const topic of article.metadata.relatedTopics) {
      if (queryText.includes(topic)) {
        similarity += 0.05;
      }
    }

    return Math.min(1.0, similarity);
  }

  /**
   * Calculate topic relevance
   */
  private calculateTopicRelevance(topic: string, article: KnowledgebaseArticle): number {
    let score = 0;

    if (article.metadata.tags.includes(topic)) {
      score += 0.5;
    }

    if (article.metadata.relatedTopics.includes(topic)) {
      score += 0.3;
    }

    if (article.content.toLowerCase().includes(topic)) {
      score += 0.2;
    }

    return score;
  }

  /**
   * Calculate facets for search results
   */
  private calculateFacets(articles: any[]): any {
    const topics: Record<string, number> = {};
    const levels: Record<string, number> = {};
    const categories: Record<string, number> = {};

    for (const article of articles) {
      // Count topics
      for (const tag of article.metadata.tags) {
        topics[tag] = (topics[tag] || 0) + 1;
      }

      // Count levels
      levels[article.metadata.level] = (levels[article.metadata.level] || 0) + 1;

      // Count categories
      categories[article.metadata.category] = (categories[article.metadata.category] || 0) + 1;
    }

    return { topics, levels, categories };
  }

  /**
   * Generate search suggestions
   */
  private generateSuggestions(query: string, articles: any[]): string[] {
    const suggestions: string[] = [];

    // Add topic-based suggestions
    const topics = new Set<string>();
    for (const article of articles) {
      for (const tag of article.metadata.tags) {
        topics.add(tag);
      }
    }

    for (const topic of topics) {
      if (!query.toLowerCase().includes(topic)) {
        suggestions.push(`Learn more about ${topic}`);
      }
    }

    // Add level-based suggestions
    const levels = new Set(articles.map(article => article.metadata.level));
    for (const level of levels) {
      suggestions.push(`View ${level} level content`);
    }

    return suggestions.slice(0, 3);
  }

  /**
   * Extract sections from article content
   */
  private extractSections(content: string): string[] {
    const sectionRegex = /^#{1,3}\s+(.+)$/gm;
    const sections: string[] = [];
    let match;

    while ((match = sectionRegex.exec(content)) !== null) {
      sections.push(match[1].trim());
    }

    return sections;
  }

  /**
   * Count words in content
   */
  private countWords(content: string): number {
    return content.split(/\s+/).length;
  }

  /**
   * Calculate reading level (simplified)
   */
  private calculateReadingLevel(content: string): number {
    const words = content.split(/\s+/);
    const sentences = content.split(/[.!?]+/).length;
    const syllables = words.reduce((count, word) => count + this.countSyllables(word), 0);

    // Simplified Flesch-Kincaid reading ease calculation
    const wordsPerSentence = words.length / Math.max(1, sentences);
    const syllablesPerWord = syllables / Math.max(1, words.length);

    const score = 206.835 - (1.015 * wordsPerSentence) - (84.6 * syllablesPerWord);

    // Map to reading level (1-10)
    return Math.max(1, Math.min(10, Math.round((100 - score) / 10)));
  }

  /**
   * Count syllables in a word (simplified)
   */
  private countSyllables(word: string): number {
    word = word.toLowerCase();
    if (word.length <= 3) return 1;
    
    const vowels = 'aeiouy';
    let count = 0;
    let prevCharVowel = false;

    for (let i = 0; i < word.length; i++) {
      const isVowel = vowels.includes(word[i]);
      if (isVowel && !prevCharVowel) {
        count++;
      }
      prevCharVowel = isVowel;
    }

    // Subtract silent 'e' at the end
    if (word.endsWith('e') && count > 1) {
      count--;
    }

    return Math.max(1, count);
  }

  /**
   * Generate unique ID for articles
   */
  private generateId(): string {
    return 'kb_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Get sample articles for demonstration
   */
  private getSampleArticles(): KnowledgebaseArticle[] {
    return [
      {
        id: 'kb_001',
        title: 'Password Security Basics',
        description: 'Learn how to create and manage strong passwords',
        content: '# Password Security Basics\n\n## What are Strong Passwords?\n\nStrong passwords are essential for protecting your online accounts. A strong password should be:\n\n- At least 12 characters long\n- Include uppercase and lowercase letters\n- Contain numbers and special characters\n- Be unique for each account\n\n## Creating Memorable Passwords\n\nInstead of using complex random strings, try using passphrases:\n\n- Use a sentence you can remember\n- Replace some letters with numbers and symbols\n- Example: "I love hiking in the mountains!" becomes "1L0v3H!k1ng1nTh3M0unt@!ns!"\n\n## Password Managers\n\nPassword managers can help you:\n\n- Generate strong, unique passwords\n- Store them securely\n- Auto-fill login forms\n- Sync across devices\n\nPopular options include 1Password, LastPass, and Bitwarden.',
        metadata: {
          author: 'CyberAware Team',
          date: '2024-01-01',
          lastUpdated: '2024-01-01',
          level: 'beginner',
          estimatedReadingTime: 3,
          tags: ['password', 'security', 'basics'],
          relatedTopics: ['authentication', 'two-factor'],
          category: 'fundamentals'
        },
        statistics: {
          views: 1500,
          likes: 120,
          shares: 45,
          lastAccessed: '2024-01-01T00:00:00Z'
        },
        contentStructure: {
          sections: ['What are Strong Passwords?', 'Creating Memorable Passwords', 'Password Managers'],
          wordCount: 245,
          readingLevel: 3
        }
      },
      {
        id: 'kb_002',
        title: 'Understanding Phishing Attacks',
        description: 'Learn to recognize and avoid phishing attempts',
        content: '# Understanding Phishing Attacks\n\n## What is Phishing?\n\nPhishing is a type of social engineering attack where cybercriminals try to trick you into:\n\n- Revealing personal information\n- Clicking malicious links\n- Downloading harmful attachments\n- Providing login credentials\n\n## Common Phishing Tactics\n\n### Email Phishing\n\n- Fake emails from banks, social media, or delivery services\n- Urgent requests for account verification\n- Threats of account suspension\n\n### Spear Phishing\n\n- Targeted attacks using personal information\n- Emails that appear to come from colleagues or friends\n- More sophisticated and harder to detect\n\n## How to Spot Phishing\n\n### Check the Sender\n\n- Look for misspelled email addresses\n- Be suspicious of generic greetings\n- Verify the domain name\n\n### Examine the Content\n\n- Watch for urgent language\n- Check for poor grammar and spelling\n- Be wary of unexpected attachments\n\n### Verify Links\n\n- Hover over links to see the actual URL\n- Look for HTTPS in the address\n- Be cautious of shortened URLs',
        metadata: {
          author: 'CyberAware Team',
          date: '2024-01-01',
          lastUpdated: '2024-01-01',
          level: 'beginner',
          estimatedReadingTime: 4,
          tags: ['phishing', 'social engineering', 'email security'],
          relatedTopics: ['social engineering', 'email security'],
          category: 'threats'
        },
        statistics: {
          views: 2100,
          likes: 180,
          shares: 67,
          lastAccessed: '2024-01-01T00:00:00Z'
        },
        contentStructure: {
          sections: ['What is Phishing?', 'Common Phishing Tactics', 'How to Spot Phishing', 'Check the Sender', 'Examine the Content', 'Verify Links'],
          wordCount: 320,
          readingLevel: 4
        }
      }
    ];
  }
}

// Export default instance
export const knowledgebaseService = new KnowledgebaseService();