import { createOpenRouter } from '@ai-sdk/openrouter';
import { z } from 'zod';

/**
 * LLM Configuration Module
 * Centralizes all language model setup, including API keys, model specifications,
 * and initialization logic. Provides a clean interface for importing and using
 * LLM functionality across the application.
 */

// Configuration schema for validation
const LLMConfigSchema = z.object({
  apiKey: z.string().min(1, 'API key is required'),
  baseURL: z.string().optional(),
  model: z.string().default(process.env.OPEN_ROUTER_MODEL || 'allenai/olmo-3-32b-think:free'),
  maxTokens: z.number().default(4000),
  temperature: z.number().min(0).max(1).default(0.7),
  timeout: z.number().default(30000),
  retryAttempts: z.number().default(3),
  retryDelay: z.number().default(1000),
  safetyLevel: z.enum(['none', 'low', 'medium', 'high']).default('high')
});

export type LLMConfig = z.infer<typeof LLMConfigSchema>;

// Default configuration
const defaultConfig: LLMConfig = {
  apiKey: process.env.OPENROUTER_API_KEY || '',
  baseURL: process.env.OPENROUTER_BASE_URL,
  model: process.env.OPEN_ROUTER_MODEL || 'allenai/olmo-3-32b-think:free',
  maxTokens: 4000,
  temperature: 0.7,
  timeout: 30000,
  retryAttempts: 3,
  retryDelay: 1000,
  safetyLevel: 'high'
};

// Validate environment configuration
function validateConfig(config: Partial<LLMConfig>): LLMConfig {
  try {
    return LLMConfigSchema.parse(config);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const issues = error.issues.map((issue: any) =>
        `${issue.path.join('.')}: ${issue.message}`
      ).join('; ');
      throw new Error(`LLM Configuration validation failed: ${issues}`);
    }
    throw new Error('Invalid LLM configuration');
  }
}

// Create OpenRouter client with proper configuration
function createOpenRouterClient(config: LLMConfig): any {
  const openrouter = createOpenRouter({
    apiKey: config.apiKey,
    baseURL: config.baseURL,
    timeout: config.timeout,
    maxRetries: config.retryAttempts
  });
  
  return openrouter;
}

// PII Sanitization Utility
function sanitizePrompt(prompt: string): string {
  // Replace email addresses
  let sanitized = prompt.replace(/[\w.-]+@[\w.-]+\.\w+/g, '[email_redacted]');
  // Replace names (simple version, can be expanded)
  sanitized = sanitized.replace(/for\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/g, 'for [user_name_redacted]');
  return sanitized;
}

interface GenerateTextOptions {
  systemPrompt?: string;
  maxTokens?: number;
  temperature?: number;
  model?: string;
}
// LLM Service Class
export class LLMService {
  private client: any;
  private config: LLMConfig;

  constructor(config?: Partial<LLMConfig>) {
    this.config = validateConfig({ ...defaultConfig, ...config });
    this.client = createOpenRouterClient(this.config);
  }

  /**
   * Generate text using the configured LLM
   */
  async generateText(
    prompt: string,
    options?: GenerateTextOptions
  ): Promise<string> {
    try {
      const sanitizedPrompt = sanitizePrompt(prompt);
      const response = await this.client.chat.completions.create({
        model: options?.model || this.config.model,
        messages: [
          ...(options?.systemPrompt ? [{ 
            role: 'system' as const, 
            content: options.systemPrompt 
          }] : []),
          {
            role: 'user' as const,
            content: sanitizedPrompt
          }
        ],
        max_tokens: options?.maxTokens || this.config.maxTokens,
        temperature: options?.temperature ?? this.config.temperature,
        stream: false
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error('No content received from LLM');
      }

      return content;
    } catch (error) {
      console.error('LLM generation error:', error);
      throw new Error(`Failed to generate text: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Generate text with streaming support
   */
  async generateTextStream(
    prompt: string,
    options?: GenerateTextOptions & { onToken?: (token: string) => void }
  ): Promise<string> {
    try {
      const sanitizedPrompt = sanitizePrompt(prompt);
      const stream = await this.client.chat.completions.create({
        model: options?.model || this.config.model,
        messages: [
          ...(options?.systemPrompt ? [{ 
            role: 'system' as const, 
            content: options.systemPrompt 
          }] : []),
          {
            role: 'user' as const,
            content: sanitizedPrompt
          }
        ],
        max_tokens: options?.maxTokens || this.config.maxTokens,
        temperature: options?.temperature ?? this.config.temperature,
        stream: true
      });

      let fullContent = '';
      
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        fullContent += content;
        
        if (options?.onToken && content) {
          options.onToken(content);
        }
      }

      if (!fullContent) {
        throw new Error('No content received from LLM stream');
      }

      return fullContent;
    } catch (error) {
      console.error('LLM streaming error:', error);
      throw new Error(`Failed to generate text stream: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Get current configuration (without sensitive data)
   */
  getConfig(): Omit<LLMConfig, 'apiKey'> {
    return {
      ...this.config,
      apiKey: '***' // Hide API key for security
    };
  }

  /**
   * Update configuration
   */
  updateConfig(newConfig: Partial<LLMConfig>): void {
    this.config = validateConfig({ ...this.config, ...newConfig });
    this.client = createOpenRouterClient(this.config);
  }

  /**
   * Test connection to the LLM service
   */
  async testConnection(): Promise<boolean> {
    try {
      await this.generateText('Test connection', {
        maxTokens: 10,
        temperature: 0
      });
      return true;
    } catch (error) {
      console.error('LLM connection test failed:', error);
      return false;
    }
  }
}

// Default LLM service instance
export const llmService = new LLMService();

// Export types and utilities for backward compatibility
export { LLMConfigSchema, defaultConfig, validateConfig, createOpenRouterClient };

// Utility function for quick LLM calls
export async function quickLLM(
  prompt: string,
  options?: {
    systemPrompt?: string;
    maxTokens?: number;
    temperature?: number;
    model?: string;
  }
): Promise<string> {
  return llmService.generateText(prompt, options);
}

// Utility function for streaming LLM calls
export async function streamLLM(
  prompt: string,
  options?: {
    systemPrompt?: string;
    maxTokens?: number;
    temperature?: number;
    model?: string;
    onToken?: (token: string) => void;
  }
): Promise<string> {
  return llmService.generateTextStream(prompt, options);
}