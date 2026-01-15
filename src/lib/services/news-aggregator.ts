// src/lib/services/news-aggregator.ts

import { Article, NewsAggregationResponse } from '@/src/lib/interfaces/community';
import { RSSParserService } from './rss-parser';
import { CacheManager } from './cache-manager';
import { newsSources, NewsSource } from '@/src/lib/data/news-sources';

export class NewsAggregatorService {
  private rssParser: RSSParserService;
  private cacheManager: CacheManager;
  
  constructor() {
    this.rssParser = new RSSParserService();
    this.cacheManager = new CacheManager();
  }
  
  async aggregateNews(sources: NewsSource[] = newsSources): Promise<NewsAggregationResponse> {
    const articles: Article[] = [];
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
    uniqueArticles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    
    return {
      articles: uniqueArticles,
      pagination: {
        currentPage: 1,
        totalPages: 1,
        totalItems: uniqueArticles.length,
        itemsPerPage: uniqueArticles.length
      }
    };
  }
  
  private async fetchSourceNews(source: NewsSource): Promise<Article[]> {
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
  
  private transformRSSItems(items: any[], source: NewsSource): Article[] {
    return items.map(item => ({
      id: item.guid || `${source.id}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: item.title || '',
      description: item.description || '',
      content: item.content || '',
      url: item.link || '',
      imageUrl: this.extractImageUrl(item) || '',
      source: { name: source.name, id: source.id },
      category: source.category,
      publishedAt: item.pubDate ? new Date(item.pubDate).toISOString() : new Date().toISOString(),
      author: item.author,
      type: source.type || 'news'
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
  
  private deduplicateArticles(articles: Article[]): Article[] {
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

  async refreshSource(sourceId: string): Promise<Article[]> {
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