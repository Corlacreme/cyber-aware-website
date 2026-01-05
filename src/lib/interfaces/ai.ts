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