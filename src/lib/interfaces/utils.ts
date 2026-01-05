/**
 * Utility interfaces for the CyberAware application.
 * 
 * This module defines interfaces for error handling, security utilities,
 * and other utility types used throughout the application.
 * 
 * @module interfaces/utils
 */

/**
 * Security error interface extending the base Error interface.
 * 
 * @interface SecurityError
 * @extends {Error}
 * @property {string} code - Error code for categorization
 * @property {number} statusCode - HTTP status code for the error
 * @property {any} [details] - Additional error details
 * @property {string} timestamp - ISO timestamp when the error occurred
 * @property {string} [requestId] - Unique identifier for the request
 */
export interface SecurityError extends Error {
  code: string;
  statusCode: number;
  details?: any;
  timestamp: string;
  requestId?: string;
}

/**
 * Validation result interface for form and data validation.
 * 
 * @interface ValidationResult
 * @property {boolean} isValid - Whether the validation passed
 * @property {string[]} errors - Array of validation error messages
 * @property {string[]} warnings - Array of validation warning messages
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Rate limiting configuration for API endpoints.
 * 
 * @interface RateLimitConfig
 * @property {number} limit - Maximum number of requests allowed
 * @property {number} windowMs - Time window in milliseconds
 * @property {string} [message] - Custom error message for rate limit exceeded
 * @property {number} [statusCode] - HTTP status code for rate limit exceeded
 */
export interface RateLimitConfig {
  limit: number;
  windowMs: number;
  message?: string;
  statusCode?: number;
}

/**
 * API response wrapper interface for consistent response format.
 * 
 * @interface ApiResponse
 * @template T - Type of the data payload
 * @property {boolean} success - Whether the request was successful
 * @property {T} [data] - Response data payload
 * @property {string} [message] - Success or informational message
 * @property {any} [errors] - Error details if the request failed
 * @property {number} [statusCode] - HTTP status code
 * @property {string} [requestId] - Unique identifier for the request
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: any;
  statusCode?: number;
  requestId?: string;
}

/**
 * Pagination parameters for list endpoints.
 * 
 * @interface PaginationParams
 * @property {number} [page] - Page number (1-based)
 * @property {number} [limit] - Number of items per page
 * @property {string} [sortBy] - Field to sort by
 * @property {"asc" | "desc"} [sortOrder] - Sort direction
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

/**
 * Paginated response interface for list endpoints.
 * 
 * @interface PaginatedResponse
 * @template T - Type of the items in the data array
 * @property {T[]} items - Array of items for the current page
 * @property {number} total - Total number of items
 * @property {number} page - Current page number
 * @property {number} pages - Total number of pages
 * @property {number} limit - Number of items per page
 */
export interface PaginatedResponse<T = any> {
  items: T[];
  total: number;
  page: number;
  pages: number;
  limit: number;
}