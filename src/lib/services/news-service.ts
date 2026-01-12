import { Article, NewsFilter, Pagination } from "@/src/lib/interfaces/community";
import { newsSources, NewsSource } from "@/src/lib/data/news-sources";

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const NEWS_API_URL = "https://newsapi.org/v2/everything";

const NEWSDATA_API_KEY = process.env.NEWSDATA_API_KEY;
const NEWSDATA_API_URL = "https://newsdata.io/api/1/news";

// Fallback data in case API key is missing or limit reached
const MOCK_ARTICLES: Article[] = [
  {
    id: "1",
    title: "Understanding Phishing Attacks",
    description: "Learn how to identify and protect yourself from common phishing attempts.",
    url: "#",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1470",
    source: { name: "CyberAware Tips" },
    author: "Sarah Connor",
    publishedAt: new Date().toISOString(),
    category: "security",
    type: "blog"
  },
  {
    id: "2",
    title: "Password Security Best Practices",
    description: "Why you need a password manager and how to set up 2FA.",
    url: "#",
    imageUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=1470",
    source: { name: "Safety First" },
    author: "Mike Ross",
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    category: "security",
    type: "news"
  },
  {
    id: "3",
    title: "Keeping Kids Safe Online",
    description: "A guide for parents on setting up parental controls and monitoring.",
    url: "#",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=1470",
    source: { name: "Family Safety" },
    author: "Jane Doe",
    publishedAt: new Date(Date.now() - 172800000).toISOString(),
    category: "general",
    type: "blog"
  },
  {
    id: "4",
    title: "Latest Scam Alerts: What to Watch For",
    description: "New text message scams targeting delivery services.",
    url: "#",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1470",
    source: { name: "Consumer Alerts" },
    author: "John Smith",
    publishedAt: new Date(Date.now() - 259200000).toISOString(),
    category: "security",
    type: "news"
  }
];

export class NewsService {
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

    // 4. Fallback to mock data if absolutely no data found
    if (allArticles.length === 0) {
      return this.getMockNews(filter);
    }

    // Calculate available categories from all fetched articles
    const categories = Array.from(new Set(allArticles.map(a => a.category))).sort();

    // 5. Filter, Sort, and Paginate the aggregated results
    // Filter out technical/expert content
    let filtered = allArticles.filter(this.isConsumerFriendly);

    // Filter by Search Query
    if (filter.searchQuery) {
      const q = filter.searchQuery.toLowerCase();
      filtered = filtered.filter(a => 
        a.title.toLowerCase().includes(q) || 
        (a.description && a.description.toLowerCase().includes(q))
      );
    }

    // Filter by Category
    if (filter.category && filter.category !== 'all') {
      filtered = filtered.filter(a => 
        a.category.toLowerCase().includes(filter.category!.toLowerCase()) ||
        a.source.name.toLowerCase().includes(filter.category!.toLowerCase())
      );
    }

    // Filter by Type
    if (filter.type && filter.type !== 'all') {
      filtered = filtered.filter(a => a.type === filter.type);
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
      // Query focused on awareness, safety, and scams rather than technical exploits
      const query = filter.searchQuery || '("online safety" OR "internet safety" OR "phishing" OR "scam" OR "identity theft" OR "cyber awareness")';
      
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
        return data.articles.map((item: any, index: number) => ({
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
      }
    } catch (error) {
      console.error("Error fetching from NewsAPI:", error);
    }
    return [];
  }

  private async fetchFromNewsData(filter: NewsFilter): Promise<Article[]> {
    try {
      const query = filter.searchQuery || "cybersecurity";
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
          return data.results.map((item: any, index: number) => ({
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
        }
      }
    } catch (error) {
      console.error("Error fetching from NewsData.io:", error);
    }
    return [];
  }

  private async fetchRSS(source: NewsSource): Promise<Article[]> {
    try {
      const response = await fetch(source.url, { next: { revalidate: 3600 } }); // Cache for 1 hour
      if (!response.ok) return [];
      const text = await response.text();
      return this.parseRSS(text, source);
    } catch (e) {
      console.error(`Failed to fetch RSS feed ${source.name}`, e);
      return [];
    }
  }

  private parseRSS(xml: string, source: NewsSource): Article[] {
    // Simple Regex-based RSS parser to avoid external dependencies
    const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
    
    return items.map((itemXml, index) => {
      const title = this.extractTag(itemXml, 'title');
      const link = this.extractTag(itemXml, 'link');
      const description = this.extractTag(itemXml, 'description');
      const pubDate = this.extractTag(itemXml, 'pubDate');
      const creator = this.extractTag(itemXml, 'dc:creator') || this.extractTag(itemXml, 'author');
      
      // Attempt to extract an image from various common RSS patterns
      let imageUrl = '';
      const mediaContent = itemXml.match(/<media:content[^>]*url="([^"]*)"/);
      const enclosure = itemXml.match(/<enclosure[^>]*url="([^"]*)"/);
      const imgTag = description?.match(/<img[^>]+src="([^">]+)"/);
      
      if (mediaContent) imageUrl = mediaContent[1];
      else if (enclosure) imageUrl = enclosure[1];
      else if (imgTag) imageUrl = imgTag[1];

      // Clean description (remove HTML tags and CDATA)
      let cleanDescription = description || '';
      cleanDescription = cleanDescription.replace(/<!\[CDATA\[(.*?)\]\]>/g, '$1');
      cleanDescription = cleanDescription.replace(/<[^>]*>/g, '');
      cleanDescription = cleanDescription.slice(0, 200) + (cleanDescription.length > 200 ? '...' : '');

      const cleanTitle = title?.replace(/<!\[CDATA\[(.*?)\]\]>/g, '$1') || 'No Title';

      return {
        id: link || `${source.name}-${index}`,
        title: cleanTitle,
        description: cleanDescription,
        url: link || '#',
        imageUrl: imageUrl || this.getFallbackImage(),
        source: { name: source.name },
        author: creator || source.name,
        publishedAt: pubDate ? new Date(pubDate).toISOString() : new Date().toISOString(),
        category: source.category,
        type: source.type || 'news'
      };
    }).slice(0, 8); // Limit items per feed
  }

  private extractTag(xml: string, tagName: string): string | null {
    // Match simple tags
    const regex = new RegExp(`<${tagName}[^>]*>(.*?)<\/${tagName}>`, 's');
    const match = xml.match(regex);
    if (match) {
      // Check if it contains CDATA
      const cdataMatch = match[1].match(/<!\[CDATA\[(.*?)\]\]>/s);
      return cdataMatch ? cdataMatch[1].trim() : match[1].trim();
    }
    return null;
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

  private getMockNews(filter: NewsFilter): { articles: Article[]; pagination: Pagination; categories: string[] } {
    let filtered = [...MOCK_ARTICLES];

    if (filter.category) {
      filtered = filtered.filter(a => a.category.toLowerCase().includes(filter.category!.toLowerCase()));
    }
    if (filter.type && filter.type !== 'all') {
      filtered = filtered.filter(a => a.type === filter.type);
    }

    const categories = Array.from(new Set(MOCK_ARTICLES.map(a => a.category))).sort();

    return {
      articles: filtered,
      pagination: {
        currentPage: 1,
        totalPages: 1,
        totalItems: filtered.length,
        itemsPerPage: 12
      },
      categories
    };
  }
}

export const newsService = new NewsService();