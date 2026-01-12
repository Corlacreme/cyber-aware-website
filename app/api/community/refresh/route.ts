// app/api/community/refresh/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { CacheManager } from '@/src/lib/services/cache-manager';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sourceId } = body;
    
    const cacheManager = new CacheManager();
    
    if (sourceId) {
      // Clear cache for specific source
      cacheManager.delete(`rss_${sourceId}`);
      return NextResponse.json({ 
        success: true, 
        message: `Cache cleared for source: ${sourceId}` 
      });
    } else {
      // Clear all RSS cache
      const cacheKeys = cacheManager.getStats().keys;
      let clearedCount = 0;
      
      cacheKeys.forEach((key: string) => {
        if (key.startsWith('rss_')) {
          cacheManager.delete(key);
          clearedCount++;
        }
      });
      
      return NextResponse.json({ 
        success: true, 
        message: `Cache cleared for ${clearedCount} RSS sources`,
        clearedCount
      });
    }
  } catch (error) {
    console.error('Cache refresh error:', error);
    return NextResponse.json(
      { error: 'Failed to refresh cache' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const cacheManager = new CacheManager();
    const stats = cacheManager.getStats();
    
    return NextResponse.json({
      success: true,
      cacheStats: stats,
      message: 'Cache statistics retrieved successfully'
    });
  } catch (error) {
    console.error('Cache stats error:', error);
    return NextResponse.json(
      { error: 'Failed to get cache statistics' },
      { status: 500 }
    );
  }
}