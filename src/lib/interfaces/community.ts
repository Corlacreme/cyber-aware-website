// src/lib/interfaces/community.ts

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  content: string;
  url: string;
  imageUrl?: string;
  source: string;
  category: string;
  publishedAt: Date | string;
  author?: string;
  readTime?: number; // Estimated reading time in minutes
}

export interface NewsSource {
  id: string;
  name: string;
  url: string;
  category: 'security' | 'tech' | 'industry' | 'academic';
  priority: number; // 1-10, higher = more important
  active: boolean;
  lastUpdated?: Date;
}

export interface NewsAggregationResponse {
  articles: NewsArticle[];
  sources: NewsSource[];
  lastUpdated: Date;
  totalSources: number;
  totalArticles: number;
  pagination?: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
}

export interface NewsFilter {
  category?: string;
  source?: string;
  dateRange?: {
    start?: Date;
    end?: Date;
  };
  searchQuery?: string;
}

export interface CacheEntry {
  key: string;
  data: any;
  timestamp: number;
  ttl: number; // Time to live in milliseconds
}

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