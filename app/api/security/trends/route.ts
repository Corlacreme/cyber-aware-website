import { NextResponse } from 'next/server';
import { TrendsService } from '@/src/lib/services/trends-service';
import { llmCache } from '@/src/lib/cache';

const trendsService = new TrendsService();

export async function GET() {
  const cacheKey = "uk-cyber-trends-live";
  const cached = llmCache.get(cacheKey);
  if (cached) return NextResponse.json(cached);

  const [liveThreats, liveStats] = await Promise.all([
    trendsService.getLiveUKThreats(),
    trendsService.getUKCrimeStats()
  ]);

  const data = { liveThreats, liveStats, timestamp: new Date().toISOString() };

  // Cache for 30 minutes to stay fresh without hammering NCSC servers
  llmCache.set(cacheKey, data, { customTTL: 1000 * 60 * 30 });
  return NextResponse.json(data);
}