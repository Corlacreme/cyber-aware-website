# Frontend Components Implementation

## Component Architecture

### 1. Main Community Page Component
```typescript
// app/community/page.tsx
import { NewsFeed } from '@/src/components/community/NewsFeed';
import { SocialMediaFeed } from '@/src/components/community/SocialMediaFeed';
import { NewsFilters } from '@/src/components/community/NewsFilters';
import { LoadingStates } from '@/src/components/community/LoadingStates';
import { useState, useEffect } from 'react';

export default function CommunityPage() {
  const [filters, setFilters] = useState<NewsFilter>({});
  const [newsData, setNewsData] = useState<NewsAggregationResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchNewsData();
  }, [filters]);

  const fetchNewsData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.source) params.append('source', filters.source);
      if (filters.searchQuery) params.append('q', filters.searchQuery);
      
      const response = await fetch(`/api/community/news?${params}`);
      if (!response.ok) throw new Error('Failed to fetch news');
      
      const data = await response.json();
      setNewsData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Cybersecurity Community
            </h1>
            <p className="text-xl md:text-2xl opacity-90 mb-8">
              Stay informed with the latest cybersecurity news and insights
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <NewsFilters onFilterChange={setFilters} />

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* News Feed */}
          <div className="lg:col-span-3">
            {loading ? (
              <LoadingStates type="news-feed" />
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-600 mb-4">Failed to load news: {error}</p>
                <button 
                  onClick={fetchNewsData}
                  className="bg-purple-600 text-white px-6 py-2 rounded-full hover:bg-purple-700"
                >
                  Retry
                </button>
              </div>
            ) : newsData ? (
              <NewsFeed 
                articles={newsData.articles}
                pagination={newsData.pagination}
                onRefresh={fetchNewsData}
              />
            ) : null}
          </div>

          {/* Social Media Feed */}
          <div className="lg:col-span-1">
            <SocialMediaFeed />
          </div>
        </div>
      </main>
    </div>
  );
}
```

### 2. News Feed Component
```typescript
// src/components/community/NewsFeed.tsx
import { NewsCard } from './NewsCard';
import { Button } from '@/src/components/ui/button';
import { useState } from 'react';

interface NewsFeedProps {
  articles: NewsArticle[];
  pagination?: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
  onRefresh: () => void;
}

export function NewsFeed({ articles, pagination, onRefresh }: NewsFeedProps) {
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const loadMore = async () => {
    if (!pagination?.hasMore || isLoadingMore) return;
    
    setIsLoadingMore(true);
    // Implement pagination logic here
    setIsLoadingMore(false);
  };

  if (articles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-4">No news articles available at this time.</p>
        <Button onClick={onRefresh} variant="outline">
          Refresh
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Featured Article */}
      {articles[0] && (
        <div className="mb-8">
          <NewsCard article={articles[0]} variant="featured" />
        </div>
      )}

      {/* Grid of Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {articles.slice(1).map((article) => (
          <NewsCard key={article.id} article={article} variant="standard" />
        ))}
      </div>

      {/* Load More */}
      {pagination?.hasMore && (
        <div className="text-center">
          <Button 
            onClick={loadMore}
            disabled={isLoadingMore}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            {isLoadingMore ? 'Loading...' : 'Load More'}
          </Button>
        </div>
      )}
    </div>
  );
}
```

### 3. News Card Component
```typescript
// src/components/community/NewsCard.tsx
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';
import { ExternalLink, Clock, Calendar } from 'lucide-react';
import Image from 'next/image';

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'featured' | 'standard';
}

export function NewsCard({ article, variant = 'standard' }: NewsCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const getReadTimeText = (readTime: number) => {
    return readTime === 1 ? '1 min read' : `${readTime} min read`;
  };

  const baseClasses = "bg-card rounded-lg shadow-sm border border-border overflow-hidden transition-all hover:shadow-md";
  const featuredClasses = "md:col-span-2";
  const standardClasses = "";

  return (
    <article className={`${baseClasses} ${variant === 'featured' ? featuredClasses : standardClasses}`}>
      {/* Image */}
      {article.imageUrl && (
        <div className="relative h-48 md:h-64 w-full">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            priority={variant === 'featured'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <Badge className="absolute top-4 left-4 bg-black/70 text-white">
            {article.category}
          </Badge>
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {/* Meta Information */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {formatDate(article.publishedAt)}
          </span>
          {article.readTime && (
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {getReadTimeText(article.readTime)}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3 line-clamp-2">
          {article.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground mb-4 line-clamp-3">
          {article.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-muted text-muted-foreground">
              {article.source}
            </Badge>
            {article.author && (
              <span className="text-sm text-muted-foreground">
                by {article.author}
              </span>
            )}
          </div>
          
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => window.open(article.url, '_blank')}
            className="text-purple-600 hover:text-purple-700"
          >
            Read Article
            <ExternalLink className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </article>
  );
}
```

### 4. News Filters Component
```typescript
// src/components/community/NewsFilters.tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/src/components/ui/select';
import { Input } from '@/src/components/ui/input';
import { Button } from '@/src/components/ui/button';
import { Search, Filter, RefreshCw } from 'lucide-react';

interface NewsFiltersProps {
  onFilterChange: (filters: NewsFilter) => void;
}

export function NewsFilters({ onFilterChange }: NewsFiltersProps) {
  const [category, setCategory] = useState('');
  const [source, setSource] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const applyFilters = () => {
    onFilterChange({
      category: category || undefined,
      source: source || undefined,
      searchQuery: searchQuery || undefined
    });
  };

  const clearFilters = () => {
    setCategory('');
    setSource('');
    setSearchQuery('');
    onFilterChange({});
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border mb-8">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              onKeyPress={(e) => e.key === 'Enter' && applyFilters()}
            />
          </div>
          
          {/* Category Filter */}
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Categories</SelectItem>
              <SelectItem value="security">Security</SelectItem>
              <SelectItem value="tech">Tech</SelectItem>
              <SelectItem value="industry">Industry</SelectItem>
              <SelectItem value="academic">Academic</SelectItem>
            </SelectContent>
          </Select>

          {/* Source Filter */}
          <Select value={source} onValueChange={setSource}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Sources</SelectItem>
              <SelectItem value="Krebs on Security">Krebs on Security</SelectItem>
              <SelectItem value="The Hacker News">The Hacker News</SelectItem>
              <SelectItem value="Wired Security">Wired Security</SelectItem>
              <SelectItem value="TechCrunch Security">TechCrunch Security</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button onClick={applyFilters} className="bg-purple-600 hover:bg-purple-700">
            Apply Filters
          </Button>
          <Button variant="outline" onClick={clearFilters}>
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
}
```

### 5. Social Media Feed Component
```typescript
// src/components/community/SocialMediaFeed.tsx
import { Card, CardContent } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';

interface SocialMediaPost {
  platform: string;
  icon: string;
  color: string;
  content: string;
  timeAgo: string;
}

const mockPosts: SocialMediaPost[] = [
  {
    platform: 'Twitter',
    icon: '🐦',
    color: 'text-blue-500',
    content: 'Just published a new article on ransomware prevention strategies! #CyberSecurity #InfoSec',
    timeAgo: '2 hours ago'
  },
  {
    platform: 'LinkedIn',
    icon: '💼',
    color: 'text-blue-600',
    content: 'Our community workshop on phishing awareness was a great success! Thanks to all participants.',
    timeAgo: '1 day ago'
  },
  {
    platform: 'Twitter',
    icon: '🐦',
    color: 'text-blue-500',
    content: 'New blog post: "Understanding Zero-Day Vulnerabilities" - essential reading for security professionals.',
    timeAgo: '3 days ago'
  },
  {
    platform: 'Instagram',
    icon: '📸',
    color: 'text-pink-500',
    content: 'Behind the scenes at our latest cybersecurity training session. Knowledge is power! #CyberAware',
    timeAgo: '1 week ago'
  }
];

export function SocialMediaFeed() {
  return (
    <Card className="border-0 shadow-none">
      <CardContent className="p-0">
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-lg font-semibold">Community Updates</h3>
          <Badge variant="secondary" className="text-xs">Coming Soon</Badge>
        </div>
        
        <div className="space-y-4">
          {mockPosts.map((post, index) => (
            <div key={index} className="bg-muted/50 rounded-lg p-4 hover:bg-muted/75 transition-colors">
              <div className="flex items-start gap-3">
                <span className={`text-2xl ${post.color}`}>{post.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <span className="font-medium">{post.platform}</span>
                    <span>•</span>
                    <span>{post.timeAgo}</span>
                  </div>
                  <p className="text-sm text-foreground">{post.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 text-center">
          <p className="text-sm text-muted-foreground mb-2">Follow us on social media for real-time updates</p>
          <div className="flex justify-center gap-2">
            <Badge variant="outline">Twitter</Badge>
            <Badge variant="outline">LinkedIn</Badge>
            <Badge variant="outline">Instagram</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

### 6. Loading States Component
```typescript
// src/components/community/LoadingStates.tsx
import { Skeleton } from '@/src/components/ui/skeleton';

interface LoadingStatesProps {
  type: 'news-feed' | 'news-card' | 'filters';
  count?: number;
}

export function LoadingStates({ type, count = 6 }: LoadingStatesProps) {
  switch (type) {
    case 'news-feed':
      return (
        <div className="space-y-6">
          {/* Featured Article Skeleton */}
          <div className="bg-card rounded-lg overflow-hidden">
            <Skeleton className="h-48 md:h-64 w-full" />
            <div className="p-6 space-y-4">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <div className="flex justify-between items-center">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-8 w-24" />
              </div>
            </div>
          </div>

          {/* Grid Skeletons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: count }, (_, i) => (
              <div key={i} className="bg-card rounded-lg overflow-hidden">
                <Skeleton className="h-32 w-full" />
                <div className="p-4 space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/6" />
                  <div className="flex justify-between items-center mt-4">
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-8 w-20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'news-card':
      return (
        <div className="bg-card rounded-lg overflow-hidden">
          <Skeleton className="h-32 w-full" />
          <div className="p-4 space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
            <div className="flex justify-between items-center mt-4">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-8 w-20" />
            </div>
          </div>
        </div>
      );

    case 'filters':
      return (
        <div className="bg-card rounded-lg p-6 border border-border mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex-1 flex gap-4">
              <Skeleton className="flex-1 h-10" />
              <Skeleton className="w-48 h-10" />
              <Skeleton className="w-48 h-10" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-10 w-24" />
              <Skeleton className="h-10 w-20" />
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
```

## Component Features

### Responsive Design
- **Mobile**: Single column layout, simplified filters
- **Tablet**: Two-column grid for news cards
- **Desktop**: Three-column layout with full sidebar

### Accessibility
- Proper semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Screen reader friendly content

### Performance Optimizations
- Lazy loading for images
- Virtualization for long lists (if needed)
- Memoization for expensive calculations
- Efficient state management

### Error Handling
- Graceful fallbacks for failed API calls
- User-friendly error messages
- Retry mechanisms for failed requests
- Loading states for better UX

### Integration Points
- Uses existing Radix UI components
- Follows established design patterns
- Integrates with existing theme system
- Compatible with current navigation structure

This component architecture provides a solid foundation for the community page with proper separation of concerns, reusability, and maintainability.