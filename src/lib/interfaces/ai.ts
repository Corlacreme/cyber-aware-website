/**
 * AI and LLM-related interfaces for the CyberAware application.
 *
 * This module defines interfaces for LLM configuration, caching,
 * and AI service management.
 *
 * @module interfaces/ai
 */

/**
 * LLM Configuration interface for language model setup and initialization.
 *
 * @interface LLMConfig
 * @property {string} apiKey - API key for the LLM service
 * @property {string} [baseURL] - Base URL for the LLM API
 * @property {string} model - Model identifier (default: 'allenai/olmo-3-32b-think:free')
 * @property {number} maxTokens - Maximum tokens for responses (default: 4000)
 * @property {number} temperature - Creativity/variability parameter (0-1, default: 0.7)
 * @property {number} timeout - Request timeout in milliseconds (default: 30000)
 * @property {number} retryAttempts - Number of retry attempts (default: 3)
 * @property {number} retryDelay - Delay between retries in milliseconds (default: 1000)
 */
export interface LLMConfig {
  apiKey: string;
  baseURL?: string;
  model: string;
  maxTokens: number;
  temperature: number;
  timeout: number;
  retryAttempts: number;
  retryDelay: number;
}

/**
 * Cache configuration for LLM response caching to optimize performance and costs.
 * 
 * @interface CacheConfig
 * @property {number} max - Maximum number of items to store in cache
 * @property {number} ttl - Time to live in milliseconds for cached items
 * @property {boolean} updateAgeOnGet - Whether to update item age on get operations
 * @property {boolean} updateAgeOnHas - Whether to update item age on has operations
 */
export interface CacheConfig {
  max: number;
  ttl: number;
  updateAgeOnGet: boolean;
  updateAgeOnHas: boolean;
}

/**
 * Cache statistics for monitoring cache performance and effectiveness.
 * 
 * @interface CacheStats
 * @property {number} hits - Number of successful cache hits
 * @property {number} misses - Number of cache misses
 * @property {number} hitRate - Cache hit rate as a percentage
 * @property {number} size - Current number of items in cache
 * @property {number} maxSize - Maximum capacity of the cache
 */
export interface CacheStats {
  hits: number;
  misses: number;
  hitRate: number;
  size: number;
  maxSize: number;
}

/**
 * Chatbot-specific cache configuration with semantic hashing and multi-tier storage.
 * 
 * @interface ChatbotCacheConfig
 * @property {number} max - Maximum number of items to store in cache
 * @property {number} ttl - Time to live in milliseconds for cached items
 * @property {boolean} updateAgeOnGet - Whether to update item age on get operations
 * @property {boolean} updateAgeOnHas - Whether to update item age on has operations
 * @property {number} semanticThreshold - Threshold for semantic similarity matching (0-1)
 * @property {boolean} enableMultiTier - Whether to enable multi-tier caching (memory + Redis)
 * @property {string} [redisUrl] - Redis connection URL for multi-tier caching
 * @property {number} [redisTTL] - TTL for Redis cache tier
 */
export interface ChatbotCacheConfig extends CacheConfig {
  semanticThreshold: number;
  enableMultiTier: boolean;
  redisUrl?: string;
  redisTTL?: number;
}

/**
 * Semantic cache entry with fingerprinting and similarity matching.
 * 
 * @interface SemanticCacheEntry
 * @property {string} fingerprint - Unique fingerprint of the query
 * @property {string[]} semanticFingerprints - Array of semantic fingerprints for similarity matching
 * @property {any} response - Cached response data
 * @property {number} timestamp - Timestamp when cached
 * @property {number} accessCount - Number of times this entry has been accessed
 * @property {number} lastAccessed - Last access timestamp
 * @property {number} qualityScore - Quality score of the cached response (0-100)
 * @property {string[]} relatedQueries - Array of related query fingerprints
 */
export interface SemanticCacheEntry {
  fingerprint: string;
  semanticFingerprints: string[];
  response: any;
  timestamp: number;
  accessCount: number;
  lastAccessed: number;
  qualityScore: number;
  relatedQueries: string[];
}

/**
 * Cache performance metrics for monitoring and optimization.
 * 
 * @interface CacheMetrics
 * @property {number} totalRequests - Total number of cache requests
 * @property {number} semanticHits - Number of semantic similarity hits
 * @property {number} exactHits - Number of exact fingerprint matches
 * @property {number} cacheMisses - Number of cache misses
 * @property {number} averageResponseTime - Average response time in milliseconds
 * @property {number} memoryUsage - Current memory usage in bytes
 * @property {number} redisUsage - Current Redis usage in bytes (if enabled)
 * @property {number} evictionRate - Rate of cache evictions per minute
 */
export interface CacheMetrics {
  totalRequests: number;
  semanticHits: number;
  exactHits: number;
  cacheMisses: number;
  averageResponseTime: number;
  memoryUsage: number;
  redisUsage: number;
  evictionRate: number;
}