// src/components/community/NewsFeed.tsx

import { NewsCard } from './NewsCard';
import { Button } from '@/src/components/ui/button';
import { useState } from 'react';
import { NewsArticle } from '@/src/lib/interfaces/community';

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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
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