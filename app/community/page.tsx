'use client';

import { NewsFeed } from '@/src/components/community/NewsFeed';
import { SocialMediaFeed } from '@/src/components/community/SocialMediaFeed';
import { NewsFilters } from '@/src/components/community/NewsFilters';
import { LoadingStates } from '@/src/components/community/LoadingStates';
import { ErrorDisplay } from '@/src/components/community/ErrorDisplay';
import { ResourcesList } from '@/src/components/community/ResourcesList';
import { useState, useEffect, useCallback } from 'react';
import { NewsAggregationResponse, NewsFilter } from '@/src/lib/interfaces/community';
import { Tabs, TabsList, TabsTrigger } from "@/src/components/ui/tabs";

export default function CommunityPage() {
  const [filters, setFilters] = useState<NewsFilter>({});
  const [activeTab, setActiveTab] = useState('all');
  const [newsData, setNewsData] = useState<NewsAggregationResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<string[]>([]);

  const fetchNewsData = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.source) params.append('source', filters.source);
      if (filters.searchQuery) params.append('searchQuery', filters.searchQuery);
      if (filters.type) params.append('type', filters.type);
      
      const response = await fetch(`/api/community/news?${params}`, { signal });
      if (!response.ok) throw new Error('Failed to fetch news');
      
      const data = await response.json();
      setNewsData(data);
      
      if (data.categories) {
        setCategories(data.categories);
      } else if (!filters.category) {
        const uniqueCategories = Array.from(new Set(data.articles.map((article: any) => article.category)))
          .filter((c): c is string => typeof c === 'string')
          .sort();
        setCategories(uniqueCategories);
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, [filters]);

  useEffect(() => {
    const controller = new AbortController();
    if (activeTab !== 'resources') {
      fetchNewsData(controller.signal);
    }
    return () => controller.abort();
  }, [filters, activeTab, fetchNewsData]);

  const handleFilterChange = (newFilters: NewsFilter) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (value !== 'resources') {
      setFilters(prev => ({ 
        ...prev, 
        type: value as 'news' | 'blog' | 'all',
        category: undefined 
      }));
    }
  };

  if (loading && !newsData && activeTab !== 'resources') {
    return (
      <div className="min-h-screen bg-background">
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

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-10 w-24 bg-gray-200 dark:bg-gray-800 rounded-md animate-pulse" />
                ))}
              </div>
              <div className="w-full md:w-64 h-10 bg-gray-200 dark:bg-gray-800 rounded-md animate-pulse" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3">
                <LoadingStates type="news-feed" />
              </div>
              <div className="lg:col-span-1">
                <div className="space-y-4">
                  <div className="h-8 w-32 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-40 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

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
        <div className="mb-8">
          <Tabs defaultValue="all" className="w-full" onValueChange={handleTabChange}>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <TabsList>
                <TabsTrigger value="all">All Updates</TabsTrigger>
                <TabsTrigger value="news">Latest News</TabsTrigger>
                <TabsTrigger value="blog">Community Blogs</TabsTrigger>
                <TabsTrigger value="resources">Resources</TabsTrigger>
              </TabsList>
              <div className="w-full md:w-auto">
                 {activeTab !== 'resources' && (
                   <NewsFilters 
                     onFilterChange={handleFilterChange} 
                     categories={categories}
                     filters={filters}
                   />
                 )}
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* News Feed */}
              <div className="lg:col-span-3">
                {activeTab === 'resources' ? (
                  <ResourcesList />
                ) : loading ? (
                  <LoadingStates type="news-feed" />
                ) : error ? (
                  <ErrorDisplay 
                    error={{ type: 'API_ERROR', message: error, retryable: true, source: 'Community' }}
                    onRetry={() => fetchNewsData()}
                    onRefresh={() => window.location.reload()}
                  />
                ) : newsData ? (
                  <NewsFeed 
                    articles={newsData.articles}
                    pagination={newsData.pagination}
                    onRefresh={() => fetchNewsData()}
                  />
                ) : null}
              </div>

              {/* Social Media Feed */}
              <div className="lg:col-span-1">
                <SocialMediaFeed />
              </div>
            </div>
          </Tabs>
        </div>
      </main>
    </div>
  );
}