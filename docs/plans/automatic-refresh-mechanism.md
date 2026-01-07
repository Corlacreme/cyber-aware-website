# Automatic Content Refresh Mechanism

## Overview
Implement an automatic content refresh system that ensures the community page displays up-to-date cybersecurity news without requiring manual page refreshes. This system will balance real-time updates with performance optimization and user experience.

## Refresh Strategy

### 1. Multi-Level Refresh Architecture
```typescript
// src/lib/services/refresh-manager.ts
export class RefreshManager {
  private refreshInterval: NodeJS.Timeout | null = null;
  private refreshIntervalMs: number = 10 * 60 * 1000; // 10 minutes
  private isRefreshing: boolean = false;
  private lastRefreshTime: Date | null = null;
  private refreshCallbacks: Array<() => Promise<void>> = [];

  constructor() {
    this.initializeRefresh();
  }

  private initializeRefresh() {
    // Initial refresh on page load
    this.performRefresh();
    
    // Set up periodic refresh
    this.refreshInterval = setInterval(() => {
      this.performRefresh();
    }, this.refreshIntervalMs);
  }

  async performRefresh() {
    if (this.isRefreshing) return;
    
    this.isRefreshing = true;
    this.lastRefreshTime = new Date();

    try {
      await Promise.all(this.refreshCallbacks.map(callback => callback()));
    } catch (error) {
      console.error('Refresh failed:', error);
    } finally {
      this.isRefreshing = false;
    }
  }

  registerRefreshCallback(callback: () => Promise<void>) {
    this.refreshCallbacks.push(callback);
  }

  unregisterRefreshCallback(callback: () => Promise<void>) {
    this.refreshCallbacks = this.refreshCallbacks.filter(cb => cb !== callback);
  }

  manualRefresh() {
    return this.performRefresh();
  }

  getRefreshStatus() {
    return {
      isRefreshing: this.isRefreshing,
      lastRefreshTime: this.lastRefreshTime,
      nextRefreshTime: this.lastRefreshTime 
        ? new Date(this.lastRefreshTime.getTime() + this.refreshIntervalMs)
        : null
    };
  }

  cleanup() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
      this.refreshInterval = null;
    }
  }
}

// Global instance
export const refreshManager = new RefreshManager();
```

### 2. Client-Side Refresh Hook
```typescript
// src/hooks/useAutoRefresh.ts
import { useEffect, useCallback, useRef } from 'react';
import { refreshManager } from '@/src/lib/services/refresh-manager';

export function useAutoRefresh(refreshCallback: () => Promise<void>, dependencies: any[] = []) {
  const callbackRef = useRef(refreshCallback);
  
  // Update callback ref when dependencies change
  useEffect(() => {
    callbackRef.current = refreshCallback;
  }, [refreshCallback]);

  const handleRefresh = useCallback(async () => {
    try {
      await callbackRef.current();
    } catch (error) {
      console.error('Auto-refresh failed:', error);
    }
  }, []);

  useEffect(() => {
    // Register the refresh callback
    refreshManager.registerRefreshCallback(handleRefresh);
    
    return () => {
      refreshManager.unregisterRefreshCallback(handleRefresh);
    };
  }, [handleRefresh]);

  return {
    refreshStatus: refreshManager.getRefreshStatus(),
    manualRefresh: () => refreshManager.manualRefresh()
  };
}
```

### 3. Page-Level Implementation
```typescript
// app/community/page.tsx (Enhanced)
import { useAutoRefresh } from '@/src/hooks/useAutoRefresh';
import { useState, useEffect } from 'react';

export default function CommunityPage() {
  const [newsData, setNewsData] = useState<NewsAggregationResponse | null>(null);
  const [refreshIndicator, setRefreshIndicator] = useState(false);

  const fetchNewsData = async () => {
    const response = await fetch('/api/community/news');
    const data = await response.json();
    setNewsData(data);
  };

  const { refreshStatus, manualRefresh } = useAutoRefresh(fetchNewsData, []);

  // Show refresh indicator when auto-refresh occurs
  useEffect(() => {
    if (refreshStatus.isRefreshing) {
      setRefreshIndicator(true);
    } else {
      // Hide indicator after a short delay
      const timer = setTimeout(() => setRefreshIndicator(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [refreshStatus.isRefreshing]);

  return (
    <div className="min-h-screen bg-background">
      {/* Refresh Indicator */}
      {refreshIndicator && (
        <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-fade-in">
          Content updated
        </div>
      )}

      {/* Rest of the page content */}
      {/* ... existing code ... */}
    </div>
  );
}
```

## Smart Refresh Features

### 1. Visibility-Based Refresh
```typescript
// src/hooks/useVisibilityRefresh.ts
import { useEffect, useRef } from 'react';

export function useVisibilityRefresh(refreshCallback: () => void) {
  const isVisible = useRef(true);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        isVisible.current = true;
        // Refresh content when tab becomes visible
        refreshCallback();
      } else {
        isVisible.current = false;
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [refreshCallback]);

  return { isVisible: isVisible.current };
}
```

### 2. Network-Aware Refresh
```typescript
// src/lib/services/network-aware-refresh.ts
export class NetworkAwareRefresh {
  private isOnline: boolean = navigator.onLine;
  private retryQueue: Array<() => Promise<void>> = [];

  constructor() {
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.processRetryQueue();
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
    });
  }

  async safeRefresh(refreshCallback: () => Promise<void>) {
    if (!this.isOnline) {
      // Queue the refresh for when we're back online
      this.retryQueue.push(refreshCallback);
      return;
    }

    try {
      await refreshCallback();
    } catch (error) {
      if (!navigator.onLine) {
        this.retryQueue.push(refreshCallback);
      } else {
        throw error;
      }
    }
  }

  private async processRetryQueue() {
    while (this.retryQueue.length > 0) {
      const callback = this.retryQueue.shift();
      if (callback) {
        try {
          await callback();
        } catch (error) {
          console.error('Retry failed:', error);
          // Re-queue failed attempts
          this.retryQueue.push(callback);
          break;
        }
      }
    }
  }
}
```

### 3. User Activity Detection
```typescript
// src/hooks/useUserActivity.ts
import { useEffect, useRef } from 'react';

export function useUserActivity(threshold: number = 30000) {
  const lastActivityRef = useRef(Date.now());
  const isUserActiveRef = useRef(true);

  useEffect(() => {
    const updateActivity = () => {
      lastActivityRef.current = Date.now();
      isUserActiveRef.current = true;
    };

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    
    events.forEach(event => {
      document.addEventListener(event, updateActivity, { passive: true });
    });

    const checkInactivity = setInterval(() => {
      const timeSinceLastActivity = Date.now() - lastActivityRef.current;
      if (timeSinceLastActivity > threshold) {
        isUserActiveRef.current = false;
      }
    }, 5000);

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, updateActivity);
      });
      clearInterval(checkInactivity);
    };
  }, [threshold]);

  return {
    isUserActive: () => isUserActiveRef.current,
    getLastActivity: () => lastActivityRef.current
  };
}
```

## Performance Optimizations

### 1. Debounced Refresh
```typescript
// src/lib/utils/debounce.ts
export function debounce<T extends (...args: any[]) => Promise<void>>(
  func: T,
  wait: number
): (...args: Parameters<T>) => Promise<void> {
  let timeout: NodeJS.Timeout | null = null;
  
  return async (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout);
    }
    
    return new Promise<void>((resolve) => {
      timeout = setTimeout(async () => {
        await func(...args);
        resolve();
      }, wait);
    });
  };
}
```

### 2. Conditional Refresh
```typescript
// src/lib/services/conditional-refresh.ts
export class ConditionalRefresh {
  private lastETag: string | null = null;
  private lastModified: string | null = null;

  async shouldRefresh(url: string): Promise<boolean> {
    try {
      const headResponse = await fetch(url, { method: 'HEAD' });
      
      const newETag = headResponse.headers.get('etag');
      const newLastModified = headResponse.headers.get('last-modified');

      const hasChanged = 
        (newETag && newETag !== this.lastETag) ||
        (newLastModified && newLastModified !== this.lastModified);

      if (hasChanged) {
        this.lastETag = newETag;
        this.lastModified = newLastModified;
      }

      return hasChanged;
    } catch (error) {
      console.error('Conditional refresh check failed:', error);
      return true; // Fallback to refresh
    }
  }
}
```

## User Interface Elements

### 1. Refresh Status Indicator
```typescript
// src/components/community/RefreshIndicator.tsx
import { useState, useEffect } from 'react';
import { useAutoRefresh } from '@/src/hooks/useAutoRefresh';

interface RefreshIndicatorProps {
  className?: string;
}

export function RefreshIndicator({ className }: RefreshIndicatorProps) {
  const { refreshStatus } = useAutoRefresh(() => Promise.resolve(), []);

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  };

  if (!refreshStatus.lastRefreshTime) return null;

  return (
    <div className={`flex items-center gap-2 text-sm text-muted-foreground ${className}`}>
      <div className="flex items-center gap-1">
        <div className={`w-2 h-2 rounded-full ${
          refreshStatus.isRefreshing ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
        }`} />
        <span>{refreshStatus.isRefreshing ? 'Refreshing...' : 'Last updated'}</span>
      </div>
      <span>{formatTime(refreshStatus.lastRefreshTime)}</span>
      
      {refreshStatus.nextRefreshTime && (
        <span className="text-xs text-muted-foreground">
          Next: {formatTime(refreshStatus.nextRefreshTime)}
        </span>
      )}
    </div>
  );
}
```

### 2. Manual Refresh Controls
```typescript
// src/components/community/ManualRefreshControls.tsx
import { Button } from '@/src/components/ui/button';
import { RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { useAutoRefresh } from '@/src/hooks/useAutoRefresh';

export function ManualRefreshControls() {
  const { manualRefresh, refreshStatus } = useAutoRefresh(() => Promise.resolve(), []);

  return (
    <div className="flex items-center gap-2">
      <Button
        onClick={manualRefresh}
        disabled={refreshStatus.isRefreshing}
        variant="outline"
        size="sm"
        className="flex items-center gap-2"
      >
        <RefreshCw className={`h-4 w-4 ${refreshStatus.isRefreshing ? 'animate-spin' : ''}`} />
        Refresh
      </Button>
      
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        {navigator.onLine ? (
          <Wifi className="h-4 w-4 text-green-500" />
        ) : (
          <WifiOff className="h-4 w-4 text-red-500" />
        )}
        <span>{navigator.onLine ? 'Online' : 'Offline'}</span>
      </div>
    </div>
  );
}
```

## Configuration and Settings

### 1. Refresh Configuration
```typescript
// src/lib/config/refresh-config.ts
export interface RefreshConfig {
  interval: number; // milliseconds
  enabled: boolean;
  visibilityBased: boolean;
  networkAware: boolean;
  userActivityThreshold: number; // milliseconds
  retryAttempts: number;
  retryDelay: number; // milliseconds
}

export const defaultRefreshConfig: RefreshConfig = {
  interval: 10 * 60 * 1000, // 10 minutes
  enabled: true,
  visibilityBased: true,
  networkAware: true,
  userActivityThreshold: 30000, // 30 seconds
  retryAttempts: 3,
  retryDelay: 5000 // 5 seconds
};

export const refreshConfig = {
  ...defaultRefreshConfig,
  // Can be overridden by environment variables or user preferences
};
```

### 2. User Preferences
```typescript
// src/lib/services/user-preferences.ts
export class UserPreferences {
  private static STORAGE_KEY = 'community_refresh_preferences';

  static getRefreshPreferences(): RefreshConfig {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultRefreshConfig;
    } catch {
      return defaultRefreshConfig;
    }
  }

  static setRefreshPreferences(config: Partial<RefreshConfig>) {
    const current = this.getRefreshPreferences();
    const updated = { ...current, ...config };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }

  static resetRefreshPreferences() {
    localStorage.removeItem(this.STORAGE_KEY);
    return defaultRefreshConfig;
  }
}
```

## Error Handling and Recovery

### 1. Graceful Degradation
```typescript
// src/lib/services/graceful-refresh.ts
export class GracefulRefresh {
  private errorCount: number = 0;
  private maxErrors: number = 5;
  private backoffMultiplier: number = 2;
  private baseDelay: number = 60000; // 1 minute

  async safeRefresh(refreshCallback: () => Promise<void>): Promise<void> {
    try {
      await refreshCallback();
      this.errorCount = 0; // Reset error count on success
    } catch (error) {
      this.errorCount++;
      
      if (this.errorCount >= this.maxErrors) {
        const delay = this.baseDelay * Math.pow(this.backoffMultiplier, this.errorCount - this.maxErrors);
        console.warn(`Refresh failed ${this.errorCount} times, backing off for ${delay}ms`);
        
        setTimeout(() => {
          this.errorCount = 0; // Reset after backoff period
        }, delay);
      }
      
      throw error;
    }
  }
}
```

This automatic refresh mechanism provides a robust, user-friendly way to keep the community page content current while maintaining optimal performance and handling various edge cases gracefully.