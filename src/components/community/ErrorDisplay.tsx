import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/alert";

interface ErrorDisplayProps {
  error: {
    type: string;
    message: string;
    retryable: boolean;
    source: string;
  };
  onRetry?: () => void;
  onRefresh?: () => void;
}

export function ErrorDisplay({ error, onRetry, onRefresh }: ErrorDisplayProps) {
  return (
    <Alert variant="destructive" className="my-6">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Error Loading Content</AlertTitle>
      <AlertDescription className="mt-2 flex flex-col gap-4">
        <p>{error.message}</p>
        <div className="flex gap-2">
          {error.retryable && onRetry && (
            <Button variant="outline" size="sm" onClick={onRetry} className="bg-white/10 hover:bg-white/20 border-white/20 text-white">
              <RefreshCw className="h-3 w-3 mr-2" />
              Try Again
            </Button>
          )}
          {onRefresh && (
            <Button variant="ghost" size="sm" onClick={onRefresh} className="text-white hover:bg-white/10">
              Refresh Page
            </Button>
          )}
        </div>
      </AlertDescription>
    </Alert>
  );
}