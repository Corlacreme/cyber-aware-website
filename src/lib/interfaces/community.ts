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
}

export interface NewsFilter {
  category?: string;
  source?: string;
  searchQuery?: string;
  page?: number;
  type?: 'news' | 'blog' | 'all';
}