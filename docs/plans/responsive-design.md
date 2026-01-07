# Responsive UI Components for News Display

## Breakpoint Strategy

### Mobile-First Approach
Following the existing project's responsive design patterns, we'll implement a mobile-first approach with the following breakpoints:

```css
/* Tailwind CSS breakpoints (existing in project) */
/* sm: 640px and up */
/* md: 768px and up */
/* lg: 1024px and up */
/* xl: 1280px and up */
/* 2xl: 1536px and up */
```

### Component-Specific Breakpoints

#### 1. News Card Responsive Design
```typescript
// src/components/community/NewsCard.tsx (Enhanced)
export function NewsCard({ article, variant = 'standard' }: NewsCardProps) {
  const baseClasses = "bg-card rounded-lg shadow-sm border border-border overflow-hidden transition-all hover:shadow-md";
  
  // Responsive image heights
  const imageClasses = variant === 'featured' 
    ? "relative h-48 sm:h-56 md:h-64 lg:h-72 w-full" 
    : "relative h-32 sm:h-40 md:h-48 lg:h-56 w-full";

  // Responsive text sizing
  const titleClasses = variant === 'featured'
    ? "text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-3 line-clamp-2"
    : "text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-3 line-clamp-2";

  // Responsive layout
  const contentClasses = variant === 'featured'
    ? "p-4 sm:p-6"
    : "p-3 sm:p-4";

  return (
    <article className={`${baseClasses} ${variant === 'featured' ? 'md:col-span-2' : ''}`}>
      {/* Image Section */}
      {article.imageUrl && (
        <div className={imageClasses}>
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            priority={variant === 'featured'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <Badge className="absolute top-2 sm:top-4 left-2 sm:left-4 bg-black/70 text-white text-xs sm:text-sm">
            {article.category}
          </Badge>
        </div>
      )}

      {/* Content Section */}
      <div className={contentClasses}>
        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 sm:h-4 w-3 sm:w-4" />
            {formatDate(article.publishedAt)}
          </span>
          {article.readTime && (
            <span className="flex items-center gap-1">
              <Clock className="h-3 sm:h-4 w-3 sm:w-4" />
              {getReadTimeText(article.readTime)}
            </span>
          )}
          {article.author && (
            <span className="hidden md:inline-flex items-center gap-1 text-xs sm:text-sm">
              <User className="h-3 sm:h-4 w-3 sm:w-4" />
              by {article.author}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className={titleClasses}>
          {article.title}
        </h3>

        {/* Description */}
        <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4 line-clamp-3 sm:line-clamp-4">
          {article.description}
        </p>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="bg-muted text-muted-foreground text-xs sm:text-sm px-2 py-1">
              {article.source}
            </Badge>
            {article.author && (
              <span className="md:hidden text-xs sm:text-sm text-muted-foreground">
                by {article.author}
              </span>
            )}
          </div>
          
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => window.open(article.url, '_blank')}
            className="text-purple-600 hover:text-purple-700 text-xs sm:text-sm px-2 sm:px-3 py-1"
          >
            Read Article
            <ExternalLink className="h-3 sm:h-4 w-3 sm:w-4 ml-1 sm:ml-2" />
          </Button>
        </div>
      </div>
    </article>
  );
}
```

#### 2. News Feed Grid Layout
```typescript
// src/components/community/NewsFeed.tsx (Enhanced)
export function NewsFeed({ articles, pagination, onRefresh }: NewsFeedProps) {
  if (articles.length === 0) {
    return (
      <div className="text-center py-8 sm:py-12">
        <p className="text-gray-500 mb-4 text-sm sm:text-base">No news articles available at this time.</p>
        <Button onClick={onRefresh} variant="outline" size="sm" className="text-xs sm:text-sm">
          Refresh
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Featured Article */}
      {articles[0] && (
        <div className="mb-6 sm:mb-8">
          <NewsCard article={articles[0]} variant="featured" />
        </div>
      )}

      {/* Grid of Articles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {articles.slice(1).map((article) => (
          <NewsCard key={article.id} article={article} variant="standard" />
        ))}
      </div>

      {/* Load More */}
      {pagination?.hasMore && (
        <div className="text-center py-4">
          <Button 
            onClick={loadMore}
            disabled={isLoadingMore}
            className="bg-purple-600 hover:bg-purple-700 text-white text-sm sm:text-base px-4 sm:px-6 py-2"
          >
            {isLoadingMore ? 'Loading...' : 'Load More'}
          </Button>
        </div>
      )}
    </div>
  );
}
```

#### 3. Filters Component Responsive Design
```typescript
// src/components/community/NewsFilters.tsx (Enhanced)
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
    <div className="bg-card rounded-lg p-4 sm:p-6 border border-border mb-6 sm:mb-8">
      {/* Mobile: Stack vertically */}
      <div className="flex flex-col gap-4">
        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 text-sm sm:text-base"
              onKeyPress={(e) => e.key === 'Enter' && applyFilters()}
            />
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-2 flex-1">
            {/* Category Filter */}
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full sm:w-48 text-sm sm:text-base">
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
              <SelectTrigger className="w-full sm:w-48 text-sm sm:text-base">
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
          <div className="flex gap-2 flex-wrap">
            <Button 
              onClick={applyFilters} 
              className="bg-purple-600 hover:bg-purple-700 text-sm sm:text-base px-3 sm:px-4 py-2"
            >
              Apply Filters
            </Button>
            <Button 
              variant="outline" 
              onClick={clearFilters}
              className="text-sm sm:text-base px-3 sm:px-4 py-2"
            >
              Clear
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

#### 4. Social Media Feed Responsive Design
```typescript
// src/components/community/SocialMediaFeed.tsx (Enhanced)
export function SocialMediaFeed() {
  return (
    <Card className="border-0 shadow-none">
      <CardContent className="p-3 sm:p-4">
        <div className="flex items-center gap-2 mb-3 sm:mb-4">
          <h3 className="text-base sm:text-lg font-semibold">Community Updates</h3>
          <Badge variant="secondary" className="text-xs sm:text-sm">Coming Soon</Badge>
        </div>
        
        <div className="space-y-3 sm:space-y-4">
          {mockPosts.map((post, index) => (
            <div key={index} className="bg-muted/50 rounded-lg p-3 sm:p-4 hover:bg-muted/75 transition-colors">
              <div className="flex items-start gap-2 sm:gap-3">
                <span className={`text-xl sm:text-2xl ${post.color}`}>{post.icon}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-muted-foreground mb-2">
                    <span className="font-medium">{post.platform}</span>
                    <span>•</span>
                    <span>{post.timeAgo}</span>
                  </div>
                  <p className="text-sm sm:text-base text-foreground">{post.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-lg">
          <h4 className="font-semibold text-sm sm:text-base mb-2">Stay Connected</h4>
          <p className="text-xs sm:text-sm text-muted-foreground mb-3">
            Follow us on social media for real-time updates, community events, and cybersecurity tips.
          </p>
          <div className="flex flex-wrap gap-1 sm:gap-2">
            <Badge variant="outline" className="cursor-pointer hover:bg-muted text-xs sm:text-sm px-2 sm:px-3 py-1">
              🐦 Twitter
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted text-xs sm:text-sm px-2 sm:px-3 py-1">
              💼 LinkedIn
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted text-xs sm:text-sm px-2 sm:px-3 py-1">
              📸 Instagram
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted text-xs sm:text-sm px-2 sm:px-3 py-1">
              👍 Facebook
            </Badge>
          </div>
        </div>

        {/* Future Integration Note */}
        <div className="mt-3 sm:mt-4 text-center text-xs text-muted-foreground">
          <p>💡 This section will be automatically populated with real social media content in the future</p>
        </div>
      </CardContent>
    </Card>
  );
}
```

## Responsive Utilities

### 1. Custom Responsive Hooks
```typescript
// src/hooks/useResponsive.ts
import { useState, useEffect } from 'react';

export function useResponsive() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
      setIsDesktop(width >= 1024);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return { isMobile, isTablet, isDesktop };
}

export function useBreakpoint() {
  const [breakpoint, setBreakpoint] = useState<'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'>('xs');

  useEffect(() => {
    const checkBreakpoint = () => {
      const width = window.innerWidth;
      if (width >= 1536) setBreakpoint('2xl');
      else if (width >= 1280) setBreakpoint('xl');
      else if (width >= 1024) setBreakpoint('lg');
      else if (width >= 768) setBreakpoint('md');
      else if (width >= 640) setBreakpoint('sm');
      else setBreakpoint('xs');
    };

    checkBreakpoint();
    window.addEventListener('resize', checkBreakpoint);

    return () => window.removeEventListener('resize', checkBreakpoint);
  }, []);

  return breakpoint;
}
```

### 2. Responsive Image Loading
```typescript
// src/components/community/ResponsiveImage.tsx
import Image from 'next/image';
import { useResponsive } from '@/src/hooks/useResponsive';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function ResponsiveImage({ src, alt, className, priority, sizes }: ResponsiveImageProps) {
  const { isMobile, isTablet, isDesktop } = useResponsive();

  // Different image sizes based on screen size
  const getImageSizes = () => {
    if (isMobile) return '100vw';
    if (isTablet) return '50vw';
    if (isDesktop) return '33vw';
    return '100vw';
  };

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={className}
      priority={priority}
      sizes={sizes || getImageSizes()}
      quality={isMobile ? 75 : 85} // Lower quality on mobile for faster loading
    />
  );
}
```

### 3. Responsive Typography
```typescript
// src/lib/utils/responsive-typography.ts
export const responsiveText = {
  hero: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold",
  heading: "text-2xl sm:text-3xl md:text-4xl font-bold",
  subheading: "text-lg sm:text-xl md:text-2xl font-semibold",
  body: "text-sm sm:text-base md:text-lg",
  caption: "text-xs sm:text-sm md:text-base",
  small: "text-xs sm:text-xs md:text-sm"
};

export const responsiveSpacing = {
  padding: "p-4 sm:p-6 md:p-8 lg:p-10",
  margin: "m-4 sm:m-6 md:m-8 lg:m-10",
  gap: "gap-4 sm:gap-6 md:gap-8 lg:gap-10"
};
```

## Performance Considerations

### 1. Lazy Loading
```typescript
// src/components/community/LazyNewsCard.tsx
import { useState, useEffect } from 'react';
import { NewsCard } from './NewsCard';

interface LazyNewsCardProps {
  article: NewsArticle;
  variant?: 'featured' | 'standard';
  threshold?: number;
}

export function LazyNewsCard({ article, variant = 'standard', threshold = 100 }: LazyNewsCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setHasBeenVisible(true);
          observer.disconnect();
        }
      },
      { threshold: threshold / 100 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div ref={cardRef}>
      {(isVisible || hasBeenVisible) && <NewsCard article={article} variant={variant} />}
    </div>
  );
}
```

### 2. Virtualization for Long Lists
```typescript
// src/components/community/VirtualizedNewsFeed.tsx
import { FixedSizeList as List } from 'react-window';
import { NewsCard } from './NewsCard';

interface VirtualizedNewsFeedProps {
  articles: NewsArticle[];
  itemHeight: number;
  height: number;
}

export function VirtualizedNewsFeed({ articles, itemHeight, height }: VirtualizedNewsFeedProps) {
  const Row = ({ index, style }: { index: number; style: any }) => (
    <div style={style}>
      <NewsCard article={articles[index]} variant="standard" />
    </div>
  );

  return (
    <List
      height={height}
      itemCount={articles.length}
      itemSize={itemHeight}
      width="100%"
    >
      {Row}
    </List>
  );
}
```

This responsive design approach ensures the community page provides an optimal user experience across all devices while maintaining performance and accessibility standards.