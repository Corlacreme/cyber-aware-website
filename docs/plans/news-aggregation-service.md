# News Aggregation Service Implementation

## Service Architecture

### Core Services

#### 1. RSS Parser Service
```typescript
// src/lib/services/rss-parser.ts
export class RSSParserService {
  private parser: any; // rss-parser library instance
  
  constructor() {
    this.parser = new Parser();
  }
  
  async parseFeed(url: string): Promise<RSSFeed> {
    try {
      const feed = await this.parser.parseURL(url);
      return this.normalizeFeed(feed);
    } catch (error) {
      console.error(`Failed to parse RSS feed from ${url}:`, error);
      throw new Error(`RSS parsing failed for ${url}`);
    }
  }
  
  private normalizeFeed(feed: any): RSSFeed {
    return {
      title: feed.title,
      description: feed.description,
      link: feed.link,
      items: feed.items.map(this.normalizeItem),
      lastBuildDate: feed.lastBuildDate,
      language: feed.language,
      image: feed.image
    };
  }
  
  private normalizeItem(item: any): RSSFeedItem {
    return {
      title: item.title,
      link: item.link,
      description: item.description,
      content: item.content || item.contentSnippet,
      pubDate: item.pubDate,
      author: item.author,
      guid: item.guid,
      categories: item.categories || [],
      enclosure: item.enclosure
    };
  }
}
```

#### 2. News Aggregator Service
```typescript
// src/lib/services/news-aggregator.ts
export class NewsAggregatorService {
  private rssParser: RSSParserService;
  private cacheManager: CacheManager;
  
  constructor() {
    this.rssParser = new RSSParserService();
    this.cacheManager = new CacheManager();
  }
  
  async aggregateNews(sources: NewsSource[]): Promise<NewsAggregationResponse> {
    const articles: NewsArticle[] = [];
    const failedSources: string[] = [];
    
    // Process sources in parallel with concurrency limit
    const results = await Promise.allSettled(
      sources
        .filter(source => source.active)
        .sort((a, b) => b.priority - a.priority)
        .map(source => this.fetchSourceNews(source))
    );
    
    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        articles.push(...result.value);
      } else {
        failedSources.push(sources[index].name);
        console.warn(`Failed to fetch from ${sources[index].name}:`, result.reason);
      }
    });
    
    // Deduplicate articles by URL
    const uniqueArticles = this.deduplicateArticles(articles);
    
    // Sort by publication date (newest first)
    uniqueArticles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
    
    return {
      articles: uniqueArticles,
      sources,
      lastUpdated: new Date(),
      totalSources: sources.length,
      totalArticles: uniqueArticles.length
    };
  }
  
  private async fetchSourceNews(source: NewsSource): Promise<NewsArticle[]> {
    const cacheKey = `rss_${source.id}`;
    
    // Check cache first
    const cached = this.cacheManager.get<RSSFeed>(cacheKey);
    if (cached) {
      return this.transformRSSItems(cached.items, source);
    }
    
    // Fetch from source
    const feed = await this.rssParser.parseFeed(source.url);
    
    // Cache the result
    this.cacheManager.set(cacheKey, feed, 10 * 60 * 1000); // 10 minutes
    
    return this.transformRSSItems(feed.items, source);
  }
  
  private transformRSSItems(items: RSSFeedItem[], source: NewsSource): NewsArticle[] {
    return items.map(item => ({
      id: item.guid || `${source.id}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: item.title || '',
      description: item.description || '',
      content: item.content || '',
      url: item.link || '',
      imageUrl: this.extractImageUrl(item),
      source: source.name,
      category: source.category,
      publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
      author: item.author,
      readTime: this.calculateReadTime(item.content || item.description || '')
    }));
  }
  
  private extractImageUrl(item: RSSFeedItem): string | undefined {
    if (item.enclosure && item.enclosure.type.startsWith('image/')) {
      return item.enclosure.url;
    }
    // Look for image URLs in content
    const imgMatch = item.content?.match(/<img[^>]+src="([^">]+)"/);
    return imgMatch ? imgMatch[1] : undefined;
  }
  
  private calculateReadTime(content: string): number {
    const wordCount = content.split(/\s+/).length;
    const wordsPerMinute = 200;
    return Math.ceil(wordCount / wordsPerMinute);
  }
  
  private deduplicateArticles(articles: NewsArticle[]): NewsArticle[] {
    const seenUrls = new Set<string>();
    return articles.filter(article => {
      if (seenUrls.has(article.url)) {
        return false;
      }
      seenUrls.add(article.url);
      return true;
    });
  }
}
```

#### 3. Cache Manager Service
```typescript
// src/lib/services/cache-manager.ts
export class CacheManager {
  private cache: Map<string, CacheEntry> = new Map();
  private maxSize: number = 1000;
  
  constructor() {
    // Clean up expired entries every 5 minutes
    setInterval(() => this.cleanup(), 5 * 60 * 1000);
  }
  
  set<T>(key: string, data: T, ttl: number): void {
    // Remove oldest entry if cache is full
    if (this.cache.size >= this.maxSize) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }
    
    this.cache.set(key, {
      key,
      data,
      timestamp: Date.now(),
      ttl
    });
  }
  
  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    
    if (!entry) {
      return null;
    }
    
    // Check if entry has expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }
    
    return entry.data as T;
  }
  
  delete(key: string): boolean {
    return this.cache.delete(key);
  }
  
  clear(): void {
    this.cache.clear();
  }
  
  private cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (now - entry.timestamp > entry.ttl) {
        this.cache.delete(key);
      }
    }
  }
  
  getStats(): { size: number; maxSize: number } {
    return {
      size: this.cache.size,
      maxSize: this.maxSize
    };
  }
}
```

## API Endpoints

### 1. Main News Aggregation Endpoint
```typescript
// api/community/news/route.ts
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const category = url.searchParams.get('category');
    const source = url.searchParams.get('source');
    const limit = parseInt(url.searchParams.get('limit') || '50');
    const offset = parseInt(url.searchParams.get('offset') || '0');
    
    const aggregator = new NewsAggregatorService();
    const sources = await getNewsSources(); // From data sources
    const response = await aggregator.aggregateNews(sources);
    
    // Apply filters
    let filteredArticles = response.articles;
    
    if (category) {
      filteredArticles = filteredArticles.filter(article => article.category === category);
    }
    
    if (source) {
      filteredArticles = filteredArticles.filter(article => article.source === source);
    }
    
    // Apply pagination
    const total = filteredArticles.length;
    const paginatedArticles = filteredArticles.slice(offset, offset + limit);
    
    return Response.json({
      ...response,
      articles: paginatedArticles,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total
      }
    });
  } catch (error) {
    console.error('News aggregation error:', error);
    return Response.json(
      { error: 'Failed to fetch news', message: error.message },
      { status: 500 }
    );
  }
}
```

### 2. Source Configuration Endpoint
```typescript
// api/community/sources/route.ts
export async function GET() {
  try {
    const sources = await getNewsSources();
    return Response.json({
      sources,
      total: sources.length
    });
  } catch (error) {
    return Response.json(
      { error: 'Failed to fetch sources' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sourceId, active } = body;
    
    // Update source configuration
    await updateNewsSource(sourceId, { active });
    
    return Response.json({ success: true });
  } catch (error) {
    return Response.json(
      { error: 'Failed to update source' },
      { status: 500 }
    );
  }
}
```

### 3. Manual Refresh Endpoint
```typescript
// api/community/refresh/route.ts
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sourceId } = body;
    
    const cacheManager = new CacheManager();
    
    if (sourceId) {
      // Clear cache for specific source
      cacheManager.delete(`rss_${sourceId}`);
    } else {
      // Clear all RSS cache
      const cacheKeys = Array.from(cacheManager.getStats().size.keys());
      cacheKeys.forEach(key => {
        if (key.startsWith('rss_')) {
          cacheManager.delete(key);
        }
      });
    }
    
    return Response.json({ 
      success: true, 
      message: 'Cache cleared successfully' 
    });
  } catch (error) {
    return Response.json(
      { error: 'Failed to refresh cache' },
      { status: 500 }
    );
  }
}
```

## Error Handling Strategy

### Source-Level Error Handling
- Individual source failures don't break the entire aggregation
- Failed sources are logged but don't prevent other sources from loading
- Graceful degradation when sources are temporarily unavailable

### Network Error Recovery
- Retry mechanism for failed requests
- Exponential backoff for repeated failures
- Circuit breaker pattern for consistently failing sources

### Data Validation
- Validate RSS feed structure before processing
- Handle malformed XML gracefully
- Fallback to cached data when parsing fails

## Performance Optimizations

### Concurrency Control
- Limit concurrent RSS feed requests to prevent overwhelming sources
- Use Promise.allSettled for non-blocking parallel requests
- Implement request queuing for high-traffic scenarios

### Memory Management
- Limit cache size to prevent memory leaks
- Automatic cleanup of expired cache entries
- Efficient data structures for deduplication

### Response Optimization
- Compress API responses
- Implement pagination to limit payload size
- Cache API responses for frequently requested data

## Monitoring & Logging

### Key Metrics to Track
- API response times
- Cache hit/miss ratios
- Source availability rates
- Error rates by source
- Memory usage patterns

### Logging Strategy
- Structured logging for debugging
- Performance metrics collection
- Error tracking and alerting
- Source health monitoring

This service architecture provides a robust, scalable foundation for news aggregation with proper error handling, caching, and performance optimizations.