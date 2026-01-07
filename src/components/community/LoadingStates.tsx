// src/components/community/LoadingStates.tsx

import { Skeleton } from '@/src/components/ui/skeleton';
import { useState } from 'react';

interface LoadingStatesProps {
  type: 'news-feed' | 'news-card' | 'filters';
  count?: number;
  className?: string;
}

export function LoadingStates({ type, count = 6, className }: LoadingStatesProps) {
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

    default:
      return null;
  }
}