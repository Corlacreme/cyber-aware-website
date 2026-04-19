import { useState, useCallback } from 'react';

/**
 * Handlers for SSE events. 
 * Uses Mapped Types to ensure each 'type' key has a correctly typed payload.
 */
export type SSEHandlers<T> = {
  [K in keyof T]?: (payload: T[K]) => void;
} & {
  'asset-update'?: (payload: any) => void;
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

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split('\n\n');
        buffer = parts.pop() || '';

        for (const part of parts) {
          if (part.startsWith('data: ')) {
            const { type, payload } = JSON.parse(part.substring(6));
            
            // Type-safe dispatching based on the event type
            const handler = (handlers as any)[type];
            if (handler) handler(payload);
          } else if (part.startsWith('event: complete')) {
            if (handlers.onComplete) handlers.onComplete();
          } else if (part.startsWith('event: error')) {
            const errMessage = JSON.parse(part.split('data: ')[1])?.message || "Unknown Error";
            throw new Error(errMessage);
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