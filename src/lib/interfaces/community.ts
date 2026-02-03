export interface Article {
  id: string;
  title: string;
  description: string;
  content?: string;
  url: string;
  imageUrl: string;
  source: {
    id?: string;
    name: string;
    url?: string;
  };
  author?: string;
  publishedAt: string;
  category: string;
  type: 'news' | 'blog';
}

export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface NewsAggregationResponse {
  articles: Article[];
  pagination: Pagination;
  categories?: string[];
}

export interface NewsFilter {
  category?: string;
  source?: string;
  searchQuery?: string;
  page?: number;
  type?: 'news' | 'blog' | 'all';
}

export interface RSSFeedItem {
  title: string;
  link: string;
  description: string;
  content?: string;
  pubDate: string;
  author?: string;
  guid?: string;
  categories?: string[];
  enclosure?: {
    url: string;
    type?: string;
    length?: number;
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