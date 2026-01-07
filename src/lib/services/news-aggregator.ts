// src/lib/services/news-aggregator.ts

import { NewsArticle, NewsAggregationResponse, NewsSource } from '@/src/lib/interfaces/community';
import { RSSParserService } from './rss-parser';
import { CacheManager } from './cache-manager';
import { newsSources } from '@/src/lib/data/news-sources';

export class NewsAggregatorService {
  private rssParser: RSSParserService;
  private cacheManager: CacheManager;
  
  constructor() {
    this.rssParser = new RSSParserService();
    this.cacheManager = new CacheManager();
  }
  
  async aggregateNews(sources: NewsSource[] = newsSources): Promise<NewsAggregationResponse> {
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
    const cached = this.cacheManager.get<any>(cacheKey);
    if (cached) {
      return this.transformRSSItems(cached.items, source);
    }
    
    // Fetch from source
    const feed = await this.rssParser.parseFeed(source.url);
    
    // Cache the result
    this.cacheManager.set(cacheKey, feed, 10 * 60 * 1000); // 10 minutes
    
    return this.transformRSSItems(feed.items, source);
  }
  
  private transformRSSItems(items: any[], source: NewsSource): NewsArticle[] {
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
  
  private extractImageUrl(item: any): string | undefined {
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

  async getNewsByCategory(category: string): Promise<NewsAggregationResponse> {
    const sources = newsSources.filter(source => source.category === category && source.active);
    return this.aggregateNews(sources);
  }

  async getNewsBySource(sourceId: string): Promise<NewsAggregationResponse> {
    const source = newsSources.find(s => s.id === sourceId);
    if (!source) {
      throw new Error(`Source with ID ${sourceId} not found`);
    }
    return this.aggregateNews([source]);
  }

  async refreshSource(sourceId: string): Promise<NewsArticle[]> {
    const source = newsSources.find(s => s.id === sourceId);
    if (!source) {
      throw new Error(`Source with ID ${sourceId} not found`);
    }
    
    // Clear cache for this source
    const cacheKey = `rss_${sourceId}`;
    this.cacheManager.delete(cacheKey);
    
    // Fetch fresh data
    return this.fetchSourceNews(source);
  }
}