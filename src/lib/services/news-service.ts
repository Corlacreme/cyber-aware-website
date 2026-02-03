import { Article, NewsFilter, Pagination } from "@/src/lib/interfaces/community";
import { newsSources, NewsSource } from "@/src/lib/data/news-sources";
import { RSSParserService } from "./rss-parser";
import { CacheManager } from "./cache-manager";

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const NEWS_API_URL = "https://newsapi.org/v2/everything";

const NEWSDATA_API_KEY = process.env.NEWSDATA_API_KEY;
const NEWSDATA_API_URL = "https://newsdata.io/api/1/news";

export class NewsService {
  private rssParser = new RSSParserService();
  private cacheManager = new CacheManager();

  async getNews(filter: NewsFilter): Promise<{ articles: Article[]; pagination: Pagination; categories: string[] }> {
    const fetchPromises: Promise<Article[]>[] = [];

    // 1. Fetch from RSS Feeds (using newsSources)
    const activeSources = newsSources.filter(s => s.active);
    fetchPromises.push(...activeSources.map(source => this.fetchRSS(source)));

    // 2. Fetch from NewsAPI (if key exists)
    if (NEWS_API_KEY) {
      fetchPromises.push(this.fetchFromNewsAPI(filter));
    }

    // 3. Fetch from NewsData.io (if key exists) - Another free tier option
    if (NEWSDATA_API_KEY) {
      fetchPromises.push(this.fetchFromNewsData(filter));
    }

    // Wait for all promises to settle
    const results = await Promise.allSettled(fetchPromises);
    
    // Aggregate results
    const allArticles: Article[] = [];
    results.forEach(result => {
      if (result.status === 'fulfilled') {
        allArticles.push(...result.value);
      }
    });

    // 4. Check if any data was found
    if (allArticles.length === 0) {
      throw new Error("Unable to fetch news from any source. Please try again later.");
    }

    // 5. Filter, Sort, and Paginate the aggregated results
    // Filter out technical/expert content
    let filtered = allArticles.filter(this.isConsumerFriendly);

    // Filter by Type
    if (filter.type && filter.type !== 'all') {
      filtered = filtered.filter(a => a.type === filter.type);
    }

    // Filter by Search Query
    if (filter.searchQuery) {
      const q = filter.searchQuery.toLowerCase();
      filtered = filtered.filter(a => 
        a.title.toLowerCase().includes(q) || 
        (a.description && a.description.toLowerCase().includes(q))
      );
    }

    // Calculate available categories from filtered articles (before category filter)
    const categories = Array.from(new Set(filtered.map(a => a.category))).sort() as string[];

    // Filter by Category
    if (filter.category && filter.category !== 'all') {
      filtered = filtered.filter(a => 
        a.category.toLowerCase().includes(filter.category!.toLowerCase()) ||
        a.source.name.toLowerCase().includes(filter.category!.toLowerCase())
      );
    }

    // Sort by Date (Descending)
    filtered.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

    // Pagination
    const page = filter.page || 1;
    const pageSize = 12;
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / pageSize);
    const paginatedArticles = filtered.slice((page - 1) * pageSize, page * pageSize);

    return {
      articles: paginatedArticles,
      pagination: {
        currentPage: page,
        totalPages: totalPages || 1,
        totalItems,
        itemsPerPage: pageSize
      },
      categories
    };
  }

  // Helper to filter out highly technical content
  private isConsumerFriendly(article: Article): boolean {
    const expertKeywords = [
      'cve-', 'remote code execution', 'buffer overflow', 'kernel', 
      'exploit chain', 'proof of concept', 'poc', 'zero-day', 
      'vulnerability details', 'technical analysis', 'patch tuesday'
    ];
    const text = (article.title + ' ' + (article.description || '')).toLowerCase();
    return !expertKeywords.some(keyword => text.includes(keyword));
  }

  private async fetchFromNewsAPI(filter: NewsFilter): Promise<Article[]> {
    try {
      const query = filter.searchQuery || '("online safety" OR "internet safety" OR "phishing" OR "scam" OR "identity theft" OR "cyber awareness")';
      const cacheKey = `newsapi_${query}`;
      const cached = this.cacheManager.get<Article[]>(cacheKey);
      if (cached) return cached;

      // Query focused on awareness, safety, and scams rather than technical exploits
      
      const params = new URLSearchParams({
        q: query,
        sortBy: "publishedAt",
        language: "en",
        pageSize: "10", // Fetch a small batch to mix in
        apiKey: NEWS_API_KEY!,
      });

      const response = await fetch(`${NEWS_API_URL}?${params}`, { next: { revalidate: 3600 } });
      
      if (response.ok) {
        const data = await response.json();
        const articles = data.articles.map((item: any, index: number) => ({
          id: item.url || `news-${index}`,
          title: item.title,
          description: item.description,
          content: item.content,
          url: item.url,
          imageUrl: item.urlToImage || this.getFallbackImage(),
          source: {
            id: item.source.id,
            name: item.source.name,
          },
          author: item.author,
          publishedAt: item.publishedAt,
          category: "general",
          type: "news"
        }));
        this.cacheManager.set(cacheKey, articles, 60 * 60 * 1000); // 1 hour
        return articles;
      }
    } catch (error) {
      console.error("Error fetching from NewsAPI:", error);
    }
    return [];
  }

  private async fetchFromNewsData(filter: NewsFilter): Promise<Article[]> {
    try {
      const query = filter.searchQuery || "cybersecurity";
      const cacheKey = `newsdata_${query}`;
      const cached = this.cacheManager.get<Article[]>(cacheKey);
      if (cached) return cached;

      const params = new URLSearchParams({
        apikey: NEWSDATA_API_KEY!,
        q: query,
        language: "en",
        category: "technology" 
      });

      const response = await fetch(`${NEWSDATA_API_URL}?${params}`, { next: { revalidate: 3600 } });
      
      if (response.ok) {
        const data = await response.json();
        if (data.results) {
          const articles = data.results.map((item: any, index: number) => ({
            id: item.link || `nd-${index}`,
            title: item.title,
            description: item.description || item.content?.slice(0, 150) + "...",
            content: item.content,
            url: item.link,
            imageUrl: item.image_url || this.getFallbackImage(),
            source: {
              id: item.source_id,
              name: "NewsData: " + (item.source_id || "Tech News"),
            },
            author: item.creator ? item.creator[0] : "Unknown",
            publishedAt: item.pubDate,
            category: "tech",
            type: "news"
          }));
          this.cacheManager.set(cacheKey, articles, 60 * 60 * 1000); // 1 hour
          return articles;
        }
      }
    } catch (error) {
      console.error("Error fetching from NewsData.io:", error);
    }
    return [];
  }

  private async fetchRSS(source: NewsSource): Promise<Article[]> {
    const cacheKey = `rss_${source.id}`;
    const cached = this.cacheManager.get<Article[]>(cacheKey);
    if (cached) return cached;

    try {
      const feed = await this.rssParser.parseFeed(source.url);
      const articles = feed.items.map(item => ({
        id: item.guid || item.link,
        title: item.title,
        description: item.description,
        content: item.content,
        url: item.link,
        imageUrl: item.enclosure?.url || this.extractImageFromContent(item.content || item.description) || this.getFallbackImage(),
        source: { name: source.name, id: source.id },
        author: item.author || source.name,
        publishedAt: item.pubDate,
        category: source.category,
        type: source.type || 'news'
      })).slice(0, 8); // Limit items per feed
      this.cacheManager.set(cacheKey, articles, 15 * 60 * 1000); // 15 minutes
      return articles;
    } catch (e) {
      console.error(`Failed to fetch RSS feed ${source.name}`, e);
      return [];
    }
  }

  private extractImageFromContent(content?: string): string | undefined {
    if (!content) return undefined;
    const imgMatch = content.match(/<img[^>]+src="([^">]+)"/);
    return imgMatch ? imgMatch[1] : undefined;
  }

  private getFallbackImage(): string {
    const images = [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1470",
      "https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=2000",
      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=2070"
    ];
    return images[Math.floor(Math.random() * images.length)];
  }
}

export const newsService = new NewsService();