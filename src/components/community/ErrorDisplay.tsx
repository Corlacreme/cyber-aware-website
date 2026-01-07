// src/components/community/ErrorDisplay.tsx

import { Button } from '@/src/components/ui/button';
import { AlertTriangle, Wifi, WifiOff, RefreshCw, ExternalLink } from 'lucide-react';

interface AppError {
  type: string;
  message: string;
  details?: any;
  retryable: boolean;
  source?: string;
}

interface ErrorDisplayProps {
  error: AppError;
  onRetry?: () => void;
  onRefresh?: () => void;
  className?: string;
}

export function ErrorDisplay({ error, onRetry, onRefresh, className }: ErrorDisplayProps) {
  const getErrorIcon = () => {
    switch (error.type) {
      case 'NETWORK_ERROR':
        return navigator.onLine ? <WifiOff className="h-6 w-6" /> : <Wifi className="h-6 w-6" />;
      case 'TIMEOUT_ERROR':
        return <AlertTriangle className="h-6 w-6" />;
      case 'RATE_LIMIT_ERROR':
        return <AlertTriangle className="h-6 w-6" />;
      default:
        return <AlertTriangle className="h-6 w-6" />;
    }
  };

  const getErrorMessage = () => {
    switch (error.type) {
      case 'NETWORK_ERROR':
        return navigator.onLine 
          ? "Unable to connect to the server. Please check your internet connection."
          : "You appear to be offline. Please check your internet connection.";
      case 'TIMEOUT_ERROR':
        return "The request is taking too long to complete. Please try again.";
      case 'RATE_LIMIT_ERROR':
        return "Too many requests. Please wait a moment before trying again.";
      default:
        return error.message || "An unexpected error occurred.";
    }
  };

  const canRetry = onRetry && error.retryable;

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