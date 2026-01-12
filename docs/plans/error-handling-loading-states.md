# Error Handling and Loading States

## Comprehensive Error Handling Strategy

### 1. Error Types and Classification
```typescript
// src/lib/interfaces/errors.ts
export enum ErrorType {
  NETWORK_ERROR = 'NETWORK_ERROR',
  API_ERROR = 'API_ERROR',
  PARSING_ERROR = 'PARSING_ERROR',
  CACHE_ERROR = 'CACHE_ERROR',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  TIMEOUT_ERROR = 'TIMEOUT_ERROR',
  RATE_LIMIT_ERROR = 'RATE_LIMIT_ERROR'
}

export interface AppError {
  type: ErrorType;
  message: string;
  details?: any;
  timestamp: Date;
  retryable: boolean;
  source?: string;
}

export class CommunityError extends Error {
  constructor(
    public type: ErrorType,
    message: string,
    public details?: any,
    public retryable: boolean = true,
    public source?: string
  ) {
    super(message);
    this.name = 'CommunityError';
  }
}
```

### 2. Error Boundary Component
```typescript
// src/components/community/ErrorBoundary.tsx
import { Component, ErrorInfo, ReactNode } from 'react';
import { Button } from '@/src/components/ui/button';
import { AlertCircle, RefreshCw, WifiOff } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error, errorInfo: null };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ error, errorInfo });
    this.props.onError?.(error, errorInfo);
    
    // Log error to monitoring service
    console.error('Community page error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-96 flex items-center justify-center">
          <div className="max-w-md w-full bg-card rounded-lg p-6 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="h-6 w-6 text-red-500" />
              <h2 className="text-lg font-semibold">Something went wrong</h2>
            </div>
            
            <p className="text-sm text-muted-foreground mb-4">
              We encountered an error while loading the community content. This might be due to a network issue or temporary server problem.
            </p>

            <div className="flex gap-2">
              <Button onClick={this.handleRetry} className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Try Again
              </Button>
              <Button variant="outline" onClick={() => window.location.reload()}>
                Refresh Page
              </Button>
            </div>

            {this.state.error && (
              <details className="mt-4 text-xs text-muted-foreground">
                <summary>Error details</summary>
                <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-auto">
                  {this.state.error.toString()}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
```

### 3. API Error Handler
```typescript
// src/lib/services/api-error-handler.ts
export class APIErrorHandler {
  static handle(error: any): AppError {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return new CommunityError(
        ErrorType.NETWORK_ERROR,
        'Unable to connect to the server. Please check your internet connection.',
        error,
        true,
        'API'
      );
    }

    if (error.name === 'AbortError') {
      return new CommunityError(
        ErrorType.TIMEOUT_ERROR,
        'Request timed out. Please try again.',
        error,
        true,
        'API'
      );
    }

    if (error.status === 429) {
      return new CommunityError(
        ErrorType.RATE_LIMIT_ERROR,
        'Too many requests. Please wait a moment before trying again.',
        error,
        true,
        'API'
      );
    }

    if (error.status >= 400 && error.status < 500) {
      return new CommunityError(
        ErrorType.API_ERROR,
        `Client error: ${error.message || 'Bad request'}`,
        error,
        false,
        'API'
      );
    }

    if (error.status >= 500) {
      return new CommunityError(
        ErrorType.API_ERROR,
        'Server error. Please try again later.',
        error,
        true,
        'API'
      );
    }

    return new CommunityError(
      ErrorType.API_ERROR,
      error.message || 'An unexpected error occurred.',
      error,
      true,
      'API'
    );
  }

  static isRetryable(error: AppError): boolean {
    return error.retryable && [
      ErrorType.NETWORK_ERROR,
      ErrorType.TIMEOUT_ERROR,
      ErrorType.RATE_LIMIT_ERROR,
      ErrorType.CACHE_ERROR
    ].includes(error.type);
  }
}
```

## Loading States Implementation

### 1. Skeleton Loading Components
```typescript
// src/components/community/SkeletonLoader.tsx
import { Skeleton } from '@/src/components/ui/skeleton';

interface SkeletonLoaderProps {
  type: 'news-feed' | 'news-card' | 'filters' | 'sidebar';
  count?: number;
  className?: string;
}

export function SkeletonLoader({ type, count = 6, className }: SkeletonLoaderProps) {
  const getLoader = () => {
    switch (type) {
      case 'news-feed':
        return (
          <div className={`space-y-6 ${className}`}>
            {/* Featured Article Skeleton */}
            <div className="bg-card rounded-lg overflow-hidden">
              <Skeleton className="h-48 sm:h-56 md:h-64 w-full rounded-t-lg" />
              <div className="p-4 sm:p-6 space-y-3">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <div className="flex justify-between items-center mt-4">
                  <Skeleton className="h-8 w-24" />
                  <Skeleton className="h-10 w-28" />
                </div>
              </div>
            </div>

            {/* Grid Skeletons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {Array.from({ length: count }, (_, i) => (
                <div key={i} className="bg-card rounded-lg overflow-hidden">
                  <Skeleton className="h-32 sm:h-40 md:h-48 w-full rounded-t-lg" />
                  <div className="p-3 sm:p-4 space-y-3">
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-4/6" />
                    <div className="flex justify-between items-center mt-3">
                      <Skeleton className="h-7 w-20" />
                      <Skeleton className="h-9 w-24" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'news-card':
        return (
          <div className={`bg-card rounded-lg overflow-hidden ${className}`}>
            <Skeleton className="h-32 sm:h-40 md:h-48 w-full rounded-t-lg" />
            <div className="p-3 sm:p-4 space-y-3">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
              <div className="flex justify-between items-center mt-3">
                <Skeleton className="h-7 w-20" />
                <Skeleton className="h-9 w-24" />
              </div>
            </div>
          </div>
        );

      case 'filters':
        return (
          <div className={`bg-card rounded-lg p-4 sm:p-6 border border-border mb-6 ${className}`}>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="flex-1 flex flex-col sm:flex-row gap-3">
                <Skeleton className="flex-1 h-10" />
                <Skeleton className="w-48 h-10" />
                <Skeleton className="w-48 h-10" />
              </div>
              <div className="flex gap-2">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-20" />
              </div>
            </div>
          </div>
        );

      case 'sidebar':
        return (
          <div className={`space-y-4 ${className}`}>
            <Skeleton className="h-8 w-32" />
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-start gap-3">
                  <Skeleton className="h-8 w-8 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return getLoader();
}
```

### 2. Loading State Hook
```typescript
// src/hooks/useLoadingState.ts
import { useState, useCallback } from 'react';

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
  retryCount: number;
  maxRetries: number;
}

export function useLoadingState(maxRetries: number = 3) {
  const [state, setState] = useState<LoadingState>({
    isLoading: false,
    error: null,
    retryCount: 0,
    maxRetries
  });

  const setLoading = useCallback((isLoading: boolean) => {
    setState(prev => ({ ...prev, isLoading, error: null }));
  }, []);

  const setError = useCallback((error: string) => {
    setState(prev => ({ ...prev, error, isLoading: false }));
  }, []);

  const incrementRetry = useCallback(() => {
    setState(prev => ({ ...prev, retryCount: prev.retryCount + 1 }));
  }, []);

  const reset = useCallback(() => {
    setState({
      isLoading: false,
      error: null,
      retryCount: 0,
      maxRetries
    });
  }, [maxRetries]);

  const canRetry = state.retryCount < state.maxRetries;

  return {
    ...state,
    setLoading,
    setError,
    incrementRetry,
    reset,
    canRetry
  };
}
```

### 3. Error Display Components
```typescript
// src/components/community/ErrorDisplay.tsx
import { Button } from '@/src/components/ui/button';
import { AlertTriangle, Wifi, WifiOff, RefreshCw, ExternalLink } from 'lucide-react';

interface ErrorDisplayProps {
  error: AppError;
  onRetry?: () => void;
  onRefresh?: () => void;
  className?: string;
}

export function ErrorDisplay({ error, onRetry, onRefresh, className }: ErrorDisplayProps) {
  const getErrorIcon = () => {
    switch (error.type) {
      case ErrorType.NETWORK_ERROR:
        return navigator.onLine ? <WifiOff className="h-6 w-6" /> : <Wifi className="h-6 w-6" />;
      case ErrorType.TIMEOUT_ERROR:
        return <AlertTriangle className="h-6 w-6" />;
      default:
        return <AlertTriangle className="h-6 w-6" />;
    }
  };

  const getErrorMessage = () => {
    switch (error.type) {
      case ErrorType.NETWORK_ERROR:
        return navigator.onLine 
          ? "Unable to connect to the server. Please check your internet connection."
          : "You appear to be offline. Please check your internet connection.";
      case ErrorType.TIMEOUT_ERROR:
        return "The request is taking too long to complete. Please try again.";
      case ErrorType.RATE_LIMIT_ERROR:
        return "Too many requests. Please wait a moment before trying again.";
      default:
        return error.message || "An unexpected error occurred.";
    }
  };

  const canRetry = onRetry && APIErrorHandler.isRetryable(error);

  return (
    <div className={`bg-card rounded-lg p-6 border border-border shadow-sm ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-full text-red-600">
          {getErrorIcon()}
        </div>
        <h3 className="text-lg font-semibold">Unable to Load Content</h3>
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        {getErrorMessage()}
      </p>

      <div className="flex flex-wrap gap-2">
        {canRetry && (
          <Button onClick={onRetry} className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        )}
        
        {onRefresh && (
          <Button variant="outline" onClick={onRefresh}>
            Refresh Page
          </Button>
        )}

        <Button variant="ghost" onClick={() => window.open('/resources', '_blank')} className="flex items-center gap-2">
          <ExternalLink className="h-4 w-4" />
          View Resources
        </Button>
      </div>

      {error.details && (
        <details className="mt-4 text-xs text-muted-foreground">
          <summary className="cursor-pointer hover:text-foreground">Technical details</summary>
          <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-auto max-h-32">
            {JSON.stringify(error.details, null, 2)}
          </pre>
        </details>
      )}
    </div>
  );
}
```

### 4. Network Status Indicator
```typescript
// src/components/community/NetworkStatus.tsx
import { useState, useEffect } from 'react';
import { Wifi, WifiOff, WifiIcon } from 'lucide-react';

export function NetworkStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) {
    return (
      <div className="flex items-center gap-2 text-green-600 bg-green-100 dark:bg-green-900/20 px-3 py-1 rounded-full text-sm">
        <Wifi className="h-4 w-4" />
        Online
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-red-600 bg-red-100 dark:bg-red-900/20 px-3 py-1 rounded-full text-sm">
      <WifiOff className="h-4 w-4" />
      Offline
    </div>
  );
}
```

## Error Recovery Strategies

### 1. Graceful Degradation
```typescript
// src/lib/services/graceful-degradation.ts
export class GracefulDegradation {
  static async withFallback<T>(
    primaryAction: () => Promise<T>,
    fallbackAction: () => Promise<T>,
    errorTypes: ErrorType[] = [ErrorType.NETWORK_ERROR, ErrorType.API_ERROR]
  ): Promise<T> {
    try {
      return await primaryAction();
    } catch (error) {
      const appError = APIErrorHandler.handle(error);
      
      if (errorTypes.includes(appError.type)) {
        console.warn(`Primary action failed (${appError.type}), using fallback:`, appError.message);
        try {
          return await fallbackAction();
        } catch (fallbackError) {
          console.error('Fallback action also failed:', fallbackError);
          throw new CommunityError(
            ErrorType.CACHE_ERROR,
            'Unable to load content from any source.',
            { primaryError: appError, fallbackError },
            false,
            'GracefulDegradation'
          );
        }
      }
      
      throw appError;
    }
  }

  static getCachedData<T>(key: string): T | null {
    try {
      const cached = localStorage.getItem(key);
      return cached ? JSON.parse(cached) : null;
    } catch (error) {
      console.warn('Failed to retrieve cached data:', error);
      return null;
    }
  }

  static setCachedData<T>(key: string, data: T, ttl: number = 3600000): void {
    try {
      const payload = {
        data,
        timestamp: Date.now(),
        ttl
      };
      localStorage.setItem(key, JSON.stringify(payload));
    } catch (error) {
      console.warn('Failed to cache data:', error);
    }
  }

  static getCachedNews(): NewsAggregationResponse | null {
    const cached = this.getCachedData<NewsAggregationResponse>('community_news_cache');
    if (!cached) return null;

    const age = Date.now() - cached.timestamp;
    if (age > cached.ttl) {
      localStorage.removeItem('community_news_cache');
      return null;
    }

    return cached;
  }
}
```

### 2. Retry Logic
```typescript
// src/lib/services/retry-logic.ts
export class RetryLogic {
  static async withRetry<T>(
    action: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000,
    backoff: number = 2
  ): Promise<T> {
    let lastError: Error;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await action();
      } catch (error) {
        lastError = error;

        if (attempt === maxRetries) {
          throw new CommunityError(
            ErrorType.API_ERROR,
            `Failed after ${maxRetries + 1} attempts: ${error.message}`,
            error,
            false,
            'RetryLogic'
          );
        }

        // Exponential backoff
        const delayMs = delay * Math.pow(backoff, attempt);
        console.warn(`Attempt ${attempt + 1} failed, retrying in ${delayMs}ms:`, error);
        
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }

    throw lastError;
  }

  static async withJitteredRetry<T>(
    action: () => Promise<T>,
    maxRetries: number = 3,
    baseDelay: number = 1000
  ): Promise<T> {
    return this.withRetry(
      action,
      maxRetries,
      baseDelay,
      2 // Standard exponential backoff
    );
  }
}
```

This comprehensive error handling and loading states system ensures the community page provides a smooth user experience even when things go wrong, with appropriate fallbacks and recovery mechanisms.