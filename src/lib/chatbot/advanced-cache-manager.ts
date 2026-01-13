// src/lib/chatbot/advanced-cache-manager.ts
// Advanced caching system with semantic hashing and multi-tier storage

import { createHash } from 'crypto';
import { SemanticCacheEntry, ChatbotCacheConfig, CacheMetrics } from '@/src/lib/interfaces/ai';
import { QueryAnalysis } from '@/src/lib/interfaces/chatbot';

export class AdvancedCacheManager {
  private memoryCache: Map<string, SemanticCacheEntry>;
  private config: ChatbotCacheConfig;
  private metrics: CacheMetrics;
  private redisClient: any; // Redis client for multi-tier caching
  private isRedisEnabled: boolean;

  constructor(config: ChatbotCacheConfig) {
    this.config = config;
    this.memoryCache = new Map();
    this.metrics = this.initializeMetrics();
    this.isRedisEnabled = config.enableMultiTier && !!config.redisUrl;
    
    if (this.isRedisEnabled) {
      this.initializeRedis();
    }
  }

  /**
   * Initialize cache metrics
   */
  private initializeMetrics(): CacheMetrics {
    return {
      totalRequests: 0,
      semanticHits: 0,
      exactHits: 0,
      cacheMisses: 0,
      averageResponseTime: 0,
      memoryUsage: 0,
      redisUsage: 0,
      evictionRate: 0
    };
  }

  /**
   * Initialize Redis connection for multi-tier caching
   */
  private async initializeRedis(): Promise<void> {
    try {
      // Import Redis client dynamically to avoid dependency issues
      const Redis = (await import('redis')).default;
      this.redisClient = Redis.createClient({
        url: this.config.redisUrl
      });
      
      await this.redisClient.connect();
      console.log('Redis cache initialized successfully');
    } catch (error) {
      console.warn('Redis initialization failed, falling back to memory cache:', error);
      this.isRedisEnabled = false;
    }
  }

  /**
   * Generate semantic fingerprints for a query using multiple hashing techniques
   */
  private generateSemanticFingerprints(query: string): string[] {
    const fingerprints: string[] = [];
    
    // 1. Exact fingerprint
    fingerprints.push(this.generateFingerprint(query));
    
    // 2. Normalized fingerprint (lowercase, remove punctuation)
    const normalized = query.toLowerCase().replace(/[^\w\s]/g, '');
    fingerprints.push(this.generateFingerprint(normalized));
    
    // 3. Word-based fingerprint (sorted words)
    const words = normalized.split(/\s+/).sort();
    fingerprints.push(this.generateFingerprint(words.join(' ')));
    
    // 4. N-gram fingerprints
    for (let n = 2; n <= 4; n++) {
      const ngrams = this.generateNgrams(query.toLowerCase(), n);
      const ngramFingerprint = this.generateFingerprint(ngrams.join(' '));
      fingerprints.push(ngramFingerprint);
    }
    
    // 5. Topic-based fingerprint
    const topicFingerprint = this.generateTopicFingerprint(query);
    fingerprints.push(topicFingerprint);
    
    return [...new Set(fingerprints)]; // Remove duplicates
  }

  /**
   * Generate N-grams for semantic analysis
   */
  private generateNgrams(text: string, n: number): string[] {
    const words = text.split(/\s+/);
    const ngrams: string[] = [];
    
    for (let i = 0; i <= words.length - n; i++) {
      ngrams.push(words.slice(i, i + n).join(' '));
    }
    
    return ngrams;
  }

  /**
   * Generate topic-based fingerprint
   */
  private generateTopicFingerprint(query: string): string {
    const cybersecurityTopics = [
      'password', 'security', 'breach', 'phishing', 'malware', 'virus', 'ransomware',
      'firewall', 'vpn', 'encryption', 'authentication', 'authorization', 'network',
      'incident', 'response', 'threat', 'vulnerability', 'exploit', 'attack'
    ];
    
    const topics = cybersecurityTopics.filter(topic => 
      query.toLowerCase().includes(topic)
    );
    
    return this.generateFingerprint(topics.join(' '));
  }

  /**
   * Generate a unique fingerprint for a string
   */
  private generateFingerprint(text: string): string {
    return createHash('sha256').update(text).digest('hex').substring(0, 16);
  }

  /**
   * Set a value in the cache with semantic fingerprints
   */
  async set(key: string, value: any, qualityScore: number = 80): Promise<void> {
    const startTime = Date.now();
    
    try {
      const entry: SemanticCacheEntry = {
        fingerprint: this.generateFingerprint(key),
        semanticFingerprints: this.generateSemanticFingerprints(key),
        response: value,
        timestamp: Date.now(),
        accessCount: 0,
        lastAccessed: Date.now(),
        qualityScore,
        relatedQueries: []
      };

      // Store in memory cache
      this.memoryCache.set(entry.fingerprint, entry);
      this.updateMemoryUsage();

      // Store in Redis if enabled
      if (this.isRedisEnabled) {
        await this.setRedis(entry.fingerprint, entry);
      }

      // Evict old entries if cache is full
      this.evictIfNeeded();

      this.metrics.totalRequests++;
      this.updateAverageResponseTime(startTime);

    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  /**
   * Get a value from the cache using semantic similarity
   */
  async get(key: string): Promise<any | null> {
    const startTime = Date.now();
    this.metrics.totalRequests++;

    try {
      const queryFingerprints = this.generateSemanticFingerprints(key);
      let bestMatch: SemanticCacheEntry | null = null;
      let bestSimilarity = 0;

      // Search memory cache first
      for (const [fingerprint, entry] of this.memoryCache.entries()) {
        const similarity = this.calculateSimilarity(queryFingerprints, entry.semanticFingerprints);
        
        if (similarity >= this.config.semanticThreshold && similarity > bestSimilarity) {
          bestSimilarity = similarity;
          bestMatch = entry;
        }
      }

      // If not found in memory and Redis is enabled, search Redis
      if (!bestMatch && this.isRedisEnabled) {
        bestMatch = await this.searchRedis(queryFingerprints);
      }

      if (bestMatch) {
        // Update access statistics
        bestMatch.accessCount++;
        bestMatch.lastAccessed = Date.now();
        
        if (bestSimilarity === 1.0) {
          this.metrics.exactHits++;
        } else {
          this.metrics.semanticHits++;
        }

        this.updateMemoryUsage();
        this.updateAverageResponseTime(startTime);
        
        return bestMatch.response;
      }

      this.metrics.cacheMisses++;
      this.updateAverageResponseTime(startTime);
      return null;

    } catch (error) {
      console.error('Cache get error:', error);
      this.metrics.cacheMisses++;
      this.updateAverageResponseTime(startTime);
      return null;
    }
  }

  /**
   * Calculate similarity between two sets of fingerprints
   */
  private calculateSimilarity(fingerprints1: string[], fingerprints2: string[]): number {
    const set1 = new Set(fingerprints1);
    const set2 = new Set(fingerprints2);
    
    const intersection = new Set([...set1].filter(f => set2.has(f)));
    const union = new Set([...set1, ...set2]);
    
    return intersection.size / union.size;
  }

  /**
   * Check if a key exists in the cache
   */
  async has(key: string): Promise<boolean> {
    const fingerprints = this.generateSemanticFingerprints(key);
    
    // Check memory cache
    for (const fingerprint of fingerprints) {
      if (this.memoryCache.has(fingerprint)) {
        return true;
      }
    }

    // Check Redis if enabled
    if (this.isRedisEnabled) {
      return await this.hasRedis(fingerprints);
    }

    return false;
  }

  /**
   * Delete a key from the cache
   */
  async delete(key: string): Promise<boolean> {
    const fingerprints = this.generateSemanticFingerprints(key);
    let deleted = false;

    // Delete from memory cache
    for (const fingerprint of fingerprints) {
      if (this.memoryCache.delete(fingerprint)) {
        deleted = true;
      }
    }

    // Delete from Redis if enabled
    if (this.isRedisEnabled) {
      await this.deleteRedis(fingerprints);
    }

    if (deleted) {
      this.updateMemoryUsage();
    }

    return deleted;
  }

  /**
   * Clear the entire cache
   */
  async clear(): Promise<void> {
    this.memoryCache.clear();
    
    if (this.isRedisEnabled) {
      await this.clearRedis();
    }

    this.updateMemoryUsage();
  }

  /**
   * Get cache statistics
   */
  getStats(): CacheMetrics {
    return { ...this.metrics };
  }

  /**
   * Get cache size
   */
  size(): number {
    return this.memoryCache.size;
  }

  /**
   * Evict old entries based on LRU and TTL
   */
  private evictIfNeeded(): void {
    const now = Date.now();
    let evictedCount = 0;

    // Remove expired entries
    for (const [fingerprint, entry] of this.memoryCache.entries()) {
      if (now - entry.timestamp > this.config.ttl) {
        this.memoryCache.delete(fingerprint);
        evictedCount++;
      }
    }

    // Remove least recently used entries if cache is full
    if (this.memoryCache.size > this.config.max) {
      const entries = Array.from(this.memoryCache.entries())
        .sort((a, b) => a[1].lastAccessed - b[1].lastAccessed);
      
      const toDelete = entries.slice(0, this.memoryCache.size - this.config.max);
      toDelete.forEach(([fingerprint]) => {
        this.memoryCache.delete(fingerprint);
        evictedCount++;
      });
    }

    if (evictedCount > 0) {
      this.metrics.evictionRate = evictedCount;
      this.updateMemoryUsage();
    }
  }

  /**
   * Update memory usage statistics
   */
  private updateMemoryUsage(): void {
    const usage = this.calculateMemoryUsage();
    this.metrics.memoryUsage = usage.memory;
    this.metrics.redisUsage = usage.redis;
  }

  /**
   * Calculate current memory usage
   */
  private calculateMemoryUsage(): { memory: number; redis: number } {
    let memoryUsage = 0;
    
    for (const entry of this.memoryCache.values()) {
      memoryUsage += JSON.stringify(entry).length;
    }

    return {
      memory: memoryUsage,
      redis: 0 // Would need Redis-specific calculation
    };
  }

  /**
   * Update average response time
   */
  private updateAverageResponseTime(startTime: number): void {
    const responseTime = Date.now() - startTime;
    const totalRequests = this.metrics.totalRequests;
    
    if (totalRequests === 1) {
      this.metrics.averageResponseTime = responseTime;
    } else {
      this.metrics.averageResponseTime = 
        (this.metrics.averageResponseTime * (totalRequests - 1) + responseTime) / totalRequests;
    }
  }

  // Redis-specific methods (would need actual Redis implementation)
  
  private async setRedis(key: string, value: any): Promise<void> {
    if (!this.redisClient) return;
    
    try {
      await this.redisClient.setEx(
        `chatbot:${key}`, 
        this.config.redisTTL || this.config.ttl, 
        JSON.stringify(value)
      );
    } catch (error) {
      console.error('Redis set error:', error);
    }
  }

  private async getRedis(key: string): Promise<any | null> {
    if (!this.redisClient) return null;
    
    try {
      const value = await this.redisClient.get(`chatbot:${key}`);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('Redis get error:', error);
      return null;
    }
  }

  private async searchRedis(queryFingerprints: string[]): Promise<SemanticCacheEntry | null> {
    if (!this.redisClient) return null;
    
    try {
      for (const fingerprint of queryFingerprints) {
        const entry = await this.getRedis(fingerprint);
        if (entry) {
          return entry;
        }
      }
      return null;
    } catch (error) {
      console.error('Redis search error:', error);
      return null;
    }
  }

  private async hasRedis(fingerprints: string[]): Promise<boolean> {
    if (!this.redisClient) return false;
    
    try {
      for (const fingerprint of fingerprints) {
        const exists = await this.redisClient.exists(`chatbot:${fingerprint}`);
        if (exists) return true;
      }
      return false;
    } catch (error) {
      console.error('Redis has error:', error);
      return false;
    }
  }

  private async deleteRedis(fingerprints: string[]): Promise<void> {
    if (!this.redisClient) return;
    
    try {
      for (const fingerprint of fingerprints) {
        await this.redisClient.del(`chatbot:${fingerprint}`);
      }
    } catch (error) {
      console.error('Redis delete error:', error);
    }
  }

  private async clearRedis(): Promise<void> {
    if (!this.redisClient) return;
    
    try {
      await this.redisClient.flushDb();
    } catch (error) {
      console.error('Redis clear error:', error);
    }
  }
}

// Export singleton instance with default configuration
export const advancedCacheManager = new AdvancedCacheManager({
  max: 1000,
  ttl: 3600000, // 1 hour
  updateAgeOnGet: true,
  updateAgeOnHas: false,
  semanticThreshold: 0.7,
  enableMultiTier: false,
  redisUrl: process.env.REDIS_URL,
  redisTTL: 7200000 // 2 hours
});
