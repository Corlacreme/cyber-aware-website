// Simple LRU Cache implementation without external dependencies
class LRUCache<K, V> {
  private cache = new Map<K, V>();
  private maxSize: number;
  private ttl: number;

  constructor(options: { max: number; ttl: number }) {
    this.maxSize = options.max;
    this.ttl = options.ttl;
  }

  get(key: K): V | undefined {
    const item = this.cache.get(key);
    if (item !== undefined) {
      // Move to end (mark as recently used)
      this.cache.delete(key);
      this.cache.set(key, item);
    }
    return item;
  }

  set(key: K, value: V, options?: { ttl?: number }): void {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.maxSize) {
      // Remove oldest item
      const firstKey = this.cache.keys().next().value;
      if (firstKey !== undefined) {
        this.cache.delete(firstKey);
      }
    }
    this.cache.set(key, value);
  }

  has(key: K): boolean {
    return this.cache.has(key);
  }

  delete(key: K): boolean {
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  get size(): number {
    return this.cache.size;
  }

  get max(): number {
    return this.maxSize;
  }

  prune(): void {
    // No-op for simple implementation
  }
}

/**
 * Cache Configuration Interface
 */
export interface CacheConfig {
  max: number;
  ttl: number;
  updateAgeOnGet: boolean;
  updateAgeOnHas: boolean;
}

/**
 * Default cache configuration
 */
const defaultCacheConfig: CacheConfig = {
  max: 1000, // Maximum number of items to store
  ttl: 1000 * 60 * 60 * 24, // 24 hours in milliseconds
  updateAgeOnGet: true,
  updateAgeOnHas: true
};

/**
 * Cache statistics interface
 */
export interface CacheStats {
  hits: number;
  misses: number;
  hitRate: number;
  size: number;
  maxSize: number;
}

/**
 * LLM Response Cache Manager
 * Provides intelligent caching for LLM responses to reduce costs and improve performance
 */
export class LLMCachingService {
  private cache: LRUCache<string, any>;
  private stats: CacheStats;
  private config: CacheConfig;

  constructor(config?: Partial<CacheConfig>) {
    this.config = { ...defaultCacheConfig, ...config };
    this.stats = {
      hits: 0,
      misses: 0,
      hitRate: 0,
      size: 0,
      maxSize: this.config.max
    };

    this.cache = new LRUCache<string, any>({
      max: this.config.max,
      ttl: this.config.ttl
    });
  }

  /**
   * Generate cache key from prompt and options
   */
  private generateCacheKey(
    prompt: string,
    options?: {
      systemPrompt?: string;
      model?: string;
      temperature?: number;
    }
  ): string {
    const keyData = {
      prompt: prompt.trim(),
      systemPrompt: options?.systemPrompt?.trim() || '',
      model: options?.model || 'default',
      temperature: options?.temperature || 0.7
    };

    // Create a deterministic hash of the key data
    const keyString = JSON.stringify(keyData);
    const hash = this.hashString(keyString);
    
    return `llm:${hash}:${this.config.ttl}`;
  }

  /**
   * Simple string hashing function
   */
  private hashString(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return hash.toString(36);
  }

  /**
   * Check if a response is cached
   */
  has(
    prompt: string,
    options?: {
      systemPrompt?: string;
      model?: string;
      temperature?: number;
    }
  ): boolean {
    const key = this.generateCacheKey(prompt, options);
    const has = this.cache.has(key);
    
    if (has) {
      this.stats.hits++;
    } else {
      this.stats.misses++;
    }
    
    this.updateHitRate();
    return has;
  }

  /**
   * Get cached response
   */
  get(
    prompt: string,
    options?: {
      systemPrompt?: string;
      model?: string;
      temperature?: number;
    }
  ): any | undefined {
    const key = this.generateCacheKey(prompt, options);
    const value = this.cache.get(key);
    
    if (value !== undefined) {
      this.stats.hits++;
      this.updateHitRate();
    } else {
      this.stats.misses++;
      this.updateHitRate();
    }
    
    return value;
  }

  /**
   * Set cached response
   */
  set(
    prompt: string,
    response: any,
    options?: {
      systemPrompt?: string;
      model?: string;
      temperature?: number;
      customTTL?: number;
    }
  ): void {
    const key = this.generateCacheKey(prompt, options);
    const ttl = options?.customTTL || this.config.ttl;
    
    this.cache.set(key, response, { ttl });
  }

  /**
   * Delete cached response
   */
  delete(
    prompt: string,
    options?: {
      systemPrompt?: string;
      model?: string;
      temperature?: number;
    }
  ): boolean {
    const key = this.generateCacheKey(prompt, options);
    return this.cache.delete(key);
  }

  /**
   * Clear all cached responses
   */
  clear(): void {
    this.cache.clear();
    this.stats.hits = 0;
    this.stats.misses = 0;
    this.updateHitRate();
  }

  /**
   * Get cache statistics
   */
  getStats(): CacheStats {
    this.stats.size = this.cache.size;
    return { ...this.stats };
  }

  /**
   * Update hit rate calculation
   */
  private updateHitRate(): void {
    const total = this.stats.hits + this.stats.misses;
    this.stats.hitRate = total > 0 ? this.stats.hits / total : 0;
  }

  /**
   * Handle cache eviction
   */
  private onCacheEviction(key: string, value: any): void {
    // Log eviction for monitoring purposes
    console.debug(`Cache eviction: Key ${key} was evicted from cache`);
  }

  /**
   * Get cache size
   */
  size(): number {
    return this.cache.size;
  }

  /**
   * Get cache capacity
   */
  capacity(): number {
    return this.cache.max;
  }

  /**
   * Prune expired items
   */
  prune(): void {
    this.cache.prune();
  }
}

/**
 * Global cache instance
 */
export const llmCache = new LLMCachingService();

/**
 * Cache-aware LLM wrapper
 * Automatically caches LLM responses and provides cost optimization
 */
export class CachedLLMService {
  private llmService: any;
  private cacheService: LLMCachingService;

  constructor(llmService: any, cacheConfig?: Partial<CacheConfig>) {
    this.llmService = llmService;
    this.cacheService = new LLMCachingService(cacheConfig);
  }

  /**
   * Generate text with caching
   */
  async generateText(
    prompt: string,
    options?: {
      systemPrompt?: string;
      maxTokens?: number;
      temperature?: number;
      model?: string;
      useCache?: boolean;
      customTTL?: number;
    }
  ): Promise<string> {
    const useCache = options?.useCache !== false;
    
    if (useCache) {
      // Check cache first
      const cachedResponse = this.cacheService.get(prompt, options);
      if (cachedResponse !== undefined) {
        console.debug('Cache hit for prompt');
        return cachedResponse;
      }
    }

    try {
      // Generate response from LLM
      const response = await this.llmService.generateText(prompt, options);
      
      if (useCache) {
        // Cache the response
        this.cacheService.set(prompt, response, { ...options, customTTL: options?.customTTL });
        console.debug('Response cached successfully');
      }
      
      return response;
    } catch (error) {
      console.error('LLM generation failed:', error);
      throw error;
    }
  }

  /**
   * Generate text with streaming and caching
   */
  async generateTextStream(
    prompt: string,
    options?: {
      systemPrompt?: string;
      maxTokens?: number;
      temperature?: number;
      model?: string;
      onToken?: (token: string) => void;
      useCache?: boolean;
      customTTL?: number;
    }
  ): Promise<string> {
    const useCache = options?.useCache !== false;
    
    if (useCache) {
      // Check cache first
      const cachedResponse = this.cacheService.get(prompt, options);
      if (cachedResponse !== undefined) {
        console.debug('Cache hit for streaming prompt');
        // Call onToken for the entire cached response if provided
        if (options?.onToken) {
          options.onToken(cachedResponse);
        }
        return cachedResponse;
      }
    }

    try {
      // Generate response from LLM with streaming
      const response = await this.llmService.generateTextStream(prompt, options);
      
      if (useCache) {
        // Cache the response
        this.cacheService.set(prompt, response, { ...options, customTTL: options?.customTTL });
        console.debug('Streaming response cached successfully');
      }
      
      return response;
    } catch (error) {
      console.error('LLM streaming generation failed:', error);
      throw error;
    }
  }

  /**
   * Get cache statistics
   */
  getCacheStats(): any {
    return this.cacheService.getStats();
  }

  /**
   * Clear cache
   */
  clearCache(): void {
    this.cacheService.clear();
  }
}

/**
 * Cost optimization utilities
 */
export class CostOptimizer {
  /**
   * Estimate token count for a given text
   */
  static estimateTokenCount(text: string): number {
    // Rough estimation: 1 token ≈ 4 characters for English text
    return Math.ceil(text.length / 4);
  }

  /**
   * Calculate potential cost savings from caching
   */
  static calculateSavings(
    prompt: string,
    cachedResponses: number,
    costPerThousandTokens: number = 0.0001 // Default cost estimate
  ): {
    tokensSaved: number;
    costSaved: number;
    percentageSaved: number;
  } {
    const tokensPerResponse = this.estimateTokenCount(prompt);
    const tokensSaved = tokensPerResponse * cachedResponses;
    const costSaved = (tokensSaved / 1000) * costPerThousandTokens;
    const totalCostWithoutCache = (tokensPerResponse / 1000) * costPerThousandTokens * cachedResponses;
    const percentageSaved = totalCostWithoutCache > 0 ? (costSaved / totalCostWithoutCache) * 100 : 0;

    return {
      tokensSaved,
      costSaved,
      percentageSaved
    };
  }
}

/**
 * Cache middleware for Express/Next.js API routes
 */
export function cacheMiddleware(cacheService: LLMCachingService) {
  return (req: any, res: any, next: any) => {
    const originalSend = res.send;
    
    res.send = function(body: any) {
      // Cache the response if it's successful
      if (res.statusCode === 200 && body) {
        const cacheKey = `${req.method}:${req.path}:${JSON.stringify(req.body || {})}`;
        cacheService.set(cacheKey, body, { customTTL: 1000 * 60 * 60 }); // 1 hour default
      }
      
      return originalSend.call(this, body);
    };
    
    next();
  };
}