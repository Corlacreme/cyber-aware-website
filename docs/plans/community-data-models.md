# Community Page Data Models

## TypeScript Interfaces

### NewsArticle Interface
```typescript
export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  content: string;
  url: string;
  imageUrl?: string;
  source: string;
  category: string;
  publishedAt: Date;
  author?: string;
  readTime?: number; // Estimated reading time in minutes
}
```

### NewsSource Configuration
```typescript
export interface NewsSource {
  id: string;
  name: string;
  url: string;
  category: 'security' | 'tech' | 'industry' | 'academic';
  priority: number; // 1-10, higher = more important
  active: boolean;
  lastUpdated?: Date;
}
```

### Aggregation Response
```typescript
export interface NewsAggregationResponse {
  articles: NewsArticle[];
  sources: NewsSource[];
  lastUpdated: Date;
  totalSources: number;
  totalArticles: number;
}
```

### RSS Feed Structures
```typescript
export interface RSSFeedItem {
  title: string;
  link: string;
  description: string;
  content?: string;
  pubDate?: string;
  author?: string;
  guid?: string;
  categories?: string[];
  enclosure?: {
    url: string;
    type: string;
  };
}

export interface RSSFeed {
  title: string;
  description: string;
  link: string;
  items: RSSFeedItem[];
  lastBuildDate?: string;
  language?: string;
  image?: {
    url: string;
    title: string;
    link: string;
  };
}
```

## RSS Feed Sources Configuration

### Security-Focused Sources
- **Krebs on Security**: `https://krebsonsecurity.com/feed/`
- **The Hacker News**: `https://thehackernews.com/feeds/posts/default`
- **Wired Security**: `https://www.wired.com/category/security/feed/`
- **Schneier on Security**: `https://www.schneier.com/blog/atom.xml`

### Industry & Academic Sources
- **SANS Internet Storm Center**: `https://isc.sans.edu/rssfeed.xml`
- **NIST Cybersecurity Framework**: `https://www.nist.gov/blogs/cybersecurity/rss.xml`
- **CISA Alerts**: `https://www.cisa.gov/uscert/ncas/current-activity.xml`
- **OWASP Blog**: `https://owasp.org/feed.xml`

### Tech News Sources
- **TechCrunch Security**: `http://feeds.feedburner.com/TechCrunch/security`
- **Ars Technica Security**: `https://feeds.arstechnica.com/arstechnica/security`
- **ZDNet Security**: `https://www.zdnet.com/news/rss.xml`

## Cache Management

### Cache Entry Structure
```typescript
export interface CacheEntry {
  key: string;
  data: any;
  timestamp: number;
  ttl: number; // Time to live in milliseconds
}
```

### Caching Strategy
- **Server-side**: 10-minute cache for RSS feed responses
- **Client-side**: 5-minute cache for API responses
- **Fallback**: Serve cached data when sources are unavailable
- **Refresh**: Background refresh every 10 minutes