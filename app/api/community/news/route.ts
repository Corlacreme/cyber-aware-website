// app/api/community/news/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { NewsAggregatorService } from '@/src/lib/services/news-aggregator';
import { NewsFilter } from '@/src/lib/interfaces/community';

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const category = url.searchParams.get('category');
    const source = url.searchParams.get('source');
    const limit = parseInt(url.searchParams.get('limit') || '50');
    const offset = parseInt(url.searchParams.get('offset') || '0');
    const searchQuery = url.searchParams.get('searchQuery');

    const aggregator = new NewsAggregatorService();
    
    let response;
    
    // Apply filters
    if (category) {
      response = await aggregator.getNewsByCategory(category);
    } else if (source) {
      response = await aggregator.getNewsBySource(source);
    } else {
      response = await aggregator.aggregateNews();
    }

    // Apply search filter
    let filteredArticles = response.articles;
    if (searchQuery && searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filteredArticles = response.articles.filter(article => 
        article.title.toLowerCase().includes(query) ||
        article.description.toLowerCase().includes(query) ||
        article.content.toLowerCase().includes(query) ||
        article.source.toLowerCase().includes(query)
      );
    }

    // Apply pagination
    const total = filteredArticles.length;
    const paginatedArticles = filteredArticles.slice(offset, offset + limit);

    return NextResponse.json({
      ...response,
      articles: paginatedArticles,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total
      },
      filters: {
        category,
        source,
        searchQuery
      }
    });
  } catch (error) {
    console.error('News aggregation error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch news', 
        message: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sourceId } = body;

    if (!sourceId) {
      return NextResponse.json(
        { error: 'Source ID is required' },
        { status: 400 }
      );
    }

    const aggregator = new NewsAggregatorService();
    const articles = await aggregator.refreshSource(sourceId);

    return NextResponse.json({
      success: true,
      message: `Successfully refreshed ${sourceId}`,
      articlesCount: articles.length,
      articles
    });
  } catch (error) {
    console.error('Manual refresh error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to refresh source', 
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}