// src/lib/chatbot/cache-manager.ts
// Intelligent caching system with query fingerprinting for chatbot responses

import type { ChatbotCacheEntry, ResponseResult } from "@/lib/interfaces/chatbot";

/**
 * Intelligent caching system for chatbot responses
 */
export class ChatbotCacheManager {
  private cache = new Map<string, ChatbotCacheEntry>();
  private maxSize: number;
  private defaultTTL: number;

  constructor(options: { maxSize?: number; defaultTTL?: number } = {}) {
    this.maxSize = options.maxSize || 1000;
    this.defaultTTL = options.defaultTTL || 60 * 60 * 1000; // 1 hour default
  }

  /**
   * Store a response in cache
   */
  set(fingerprint: string, response: ResponseResult, customTTL?: number): void {
    const entry: ChatbotCacheEntry = {
      fingerprint,
      response,
      timestamp: Date.now(),
      ttl: customTTL || this.defaultTTL,
      accessCount: 1,
      lastAccess: Date.now()
    };

    // Check if cache is full and evict least recently used
    if (this.cache.size >= this.maxSize) {
      this.evictLRU();
    }

    this.cache.set(fingerprint, entry);
  }

  /**
   * Retrieve a response from cache
   */
  get(fingerprint: string): ResponseResult | null {
    const entry = this.cache.get(fingerprint);
    
    if (!entry) {
      return null;
    }

    // Check if entry has expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(fingerprint);
      return null;
    }

    // Update access statistics
    entry.accessCount++;
    entry.lastAccess = Date.now();

    return entry.response;
  }

  /**
   * Check if a fingerprint exists in cache
   */
  has(fingerprint: string): boolean {
    const entry = this.cache.get(fingerprint);
    
    if (!entry) {
      return false;
    }

    // Check if entry has expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(fingerprint);
      return false;
    }

    return true;
  }

  /**
   * Delete a specific entry from cache
   */
  delete(fingerprint: string): boolean {
    return this.cache.delete(fingerprint);
  }

  /**
   * Clear all entries from cache
   */
  clear(): void {
    this.cache.clear();
  }

  /**
   * Get cache statistics
   */
  getStats(): {
    size: number;
    maxSize: number;
    hitRate: number;
    totalAccesses: number;
  } {
    const entries = Array.from(this.cache.values());
    const totalAccesses = entries.reduce((sum, entry) => sum + entry.accessCount, 0);
    
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      hitRate: this.calculateHitRate(),
      totalAccesses
    };
  }

  /**
   * Get cache entries sorted by access count (most popular first)
   */
  getPopularEntries(limit?: number): ChatbotCacheEntry[] {
    const entries = Array.from(this.cache.values())
      .sort((a, b) => b.accessCount - a.accessCount);
    
    return limit ? entries.slice(0, limit) : entries;
  }

  /**
   * Get cache entries sorted by last access time (most recent first)
   */
  getRecentEntries(limit?: number): ChatbotCacheEntry[] {
    const entries = Array.from(this.cache.values())
      .sort((a, b) => b.lastAccess - a.lastAccess);
    
    return limit ? entries.slice(0, limit) : entries;
  }

  /**
   * Clean up expired entries
   */
  cleanup(): number {
    const now = Date.now();
    let cleanedCount = 0;

    for (const [fingerprint, entry] of this.cache.entries()) {
      if (now - entry.timestamp > entry.ttl) {
        this.cache.delete(fingerprint);
        cleanedCount++;
      }
    }

    return cleanedCount;
  }

  /**
   * Evict least recently used entry
   */
  private evictLRU(): void {
    let oldestEntry: ChatbotCacheEntry | null = null;
    let oldestFingerprint = '';

    for (const [fingerprint, entry] of this.cache.entries()) {
      if (!oldestEntry || entry.lastAccess < oldestEntry.lastAccess) {
        oldestEntry = entry;
        oldestFingerprint = fingerprint;
      }
    }

    if (oldestFingerprint) {
      this.cache.delete(oldestFingerprint);
    }
  }

  /**
   * Calculate cache hit rate
   */
  private calculateHitRate(): number {
    const entries = Array.from(this.cache.values());
    if (entries.length === 0) return 0;

    const totalAccesses = entries.reduce((sum, entry) => sum + entry.accessCount, 0);
    // Assuming 1 access per entry as base, calculate hit rate
    const hits = totalAccesses - entries.length;
    return entries.length > 0 ? hits / totalAccesses : 0;
  }

  /**
   * Get memory usage estimate
   */
  getMemoryUsage(): {
    approximateSizeKB: number;
    entryCount: number;
  } {
    // Rough estimate: each entry is approximately 1KB
    const entryCount = this.cache.size;
    const approximateSizeKB = entryCount * 1;

    return {
      approximateSizeKB,
      entryCount
    };
  }

  /**
   * Export cache for backup or debugging
   */
  exportCache(): {
    entries: ChatbotCacheEntry[];
    metadata: {
      size: number;
      maxSize: number;
      exportTime: number;
    };
  } {
    return {
      entries: Array.from(this.cache.values()),
      metadata: {
        size: this.cache.size,
        maxSize: this.maxSize,
        exportTime: Date.now()
      }
    };
  }

  /**
   * Import cache from backup
   */
  importCache(data: {
    entries: ChatbotCacheEntry[];
    metadata: {
      size: number;
      maxSize: number;
      exportTime: number;
    };
  }): void {
    this.cache.clear();
    this.maxSize = data.metadata.maxSize;

    for (const entry of data.entries) {
      // Adjust TTL to account for time elapsed since export
      const timeElapsed = Date.now() - data.metadata.exportTime;
      const adjustedTTL = Math.max(0, entry.ttl - timeElapsed);
      
      if (adjustedTTL > 0) {
        this.cache.set(entry.fingerprint, {
          ...entry,
          ttl: adjustedTTL,
          timestamp: Date.now() - (entry.timestamp - data.metadata.exportTime)
        });
      }
    }
  }
}

/**
 * Semantic similarity calculator for query fingerprinting
 */
export class SemanticSimilarity {
  /**
   * Calculate similarity between two strings using Jaccard similarity
   */
  static calculateSimilarity(text1: string, text2: string): number {
    const set1 = this.getWordSet(text1);
    const set2 = this.getWordSet(text2);

    const intersection = new Set([...set1].filter(x => set2.has(x)));
    const union = new Set([...set1, ...set2]);

    return intersection.size / union.size;
  }

  /**
   * Get word set from text
   */
  private static getWordSet(text: string): Set<string> {
    return new Set(
      text.toLowerCase()
        .replace(/[^\w\s]/g, ' ')
        .split(/\s+/)
        .filter(word => word.length > 2)
    );
  }

  /**
   * Find similar fingerprints in cache
   */
  static findSimilarFingerprints(
    query: string,
    cacheEntries: Map<string, ChatbotCacheEntry>,
    threshold: number = 0.7
  ): ChatbotCacheEntry[] {
    const similarEntries: ChatbotCacheEntry[] = [];

    for (const entry of cacheEntries.values()) {
      const similarity = this.calculateSimilarity(query, entry.response.content);
      
      if (similarity >= threshold) {
        similarEntries.push(entry);
      }
    }

    // Sort by similarity score (highest first)
    return similarEntries.sort((a, b) => {
      const simA = this.calculateSimilarity(query, a.response.content);
      const simB = this.calculateSimilarity(query, b.response.content);
      return simB - simA;
    });
  }
}

/**
 * Default cache instance
 */
export const chatbotCache = new ChatbotCacheManager({
  maxSize: 1000,
  defaultTTL: 60 * 60 * 1000 // 1 hour
});