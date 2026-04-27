import { useState, useCallback } from 'react';
import { Recommendation, MonitoredAsset } from '@/src/types/security';

/**
 * Handlers for SSE events. 
 * Uses Mapped Types to ensure each 'type' key has a correctly typed payload.
 */
export type SSEHandlers<T> = {
  [K in keyof T]?: (payload: T[K]) => void;
} & {
  onComplete?: () => void;
  onError?: (error: string) => void;
};

export function useSSE<T extends Record<string, any>>() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connect = useCallback(async (
    url: string,
    body: any,
    handlers: SSEHandlers<T>
  ) => {
    setIsStreaming(true);
    setError(null);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json', 
          'Accept': 'text/event-stream' 
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`Connection failed: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("Failed to get stream reader.");

      const decoder = new TextDecoder();
      let buffer = '';
      let eventName = 'message';
      let dataBuffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          
          if (trimmed.startsWith('event: ')) {
            eventName = trimmed.substring(7);
          } else if (trimmed.startsWith('data: ')) {
            // Accumulate data lines (concatenated with \n as per SSE spec)
            dataBuffer += (dataBuffer ? '\n' : '') + trimmed.substring(6);
          } else if (trimmed === '' && (dataBuffer || eventName !== 'message')) {
            // Empty line signals end of an event block - process the data
            let parsedData: any;
            try {
              parsedData = JSON.parse(dataBuffer);
            } catch {
              parsedData = dataBuffer;
            }

            if (eventName === 'complete') {
              handlers.onComplete?.();
            } else if (eventName === 'error') {
              throw new Error(parsedData?.message || parsedData || "Unknown Error");
            } else {
              // Protocol Support: Check for { type, payload } wrapper in data field
              // or fallback to the event name as the type
              const type = (parsedData?.type || eventName) as keyof T;
              const payload = parsedData?.payload !== undefined ? parsedData.payload : parsedData;
              
              const handler = (handlers as any)[type];
              if (handler) handler(payload);
            }

            // Reset for next event block
            eventName = 'message';
            dataBuffer = '';
          }
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Streaming error';
      setError(msg);
      if (handlers.onError) handlers.onError(msg);
    } finally {
      setIsStreaming(false);
    }
  }, []);

  return { connect, isStreaming, error };
}