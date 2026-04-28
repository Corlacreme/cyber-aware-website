/**
 * Standardized response for all Server Actions and API registrations.
 */
export type ActionResponse<T = void> = 
  | { 
      success: true; 
      message?: string; 
      data?: T; 
    }
  | { 
      success: false; 
      message: string; 
      errors?: Record<string, string[]>; 
    };