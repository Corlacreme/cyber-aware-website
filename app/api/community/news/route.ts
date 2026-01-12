import { NextRequest, NextResponse } from "next/server";
import { newsService } from "@/src/lib/services/news-service";
import { NewsFilter } from "@/src/lib/interfaces/community";
import { llmCache } from "@/src/lib/cache";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    const filters: NewsFilter = {
      category: searchParams.get("category") || undefined,
      source: searchParams.get("source") || undefined,
      searchQuery: searchParams.get("searchQuery") || undefined,
      page: parseInt(searchParams.get("page") || "1"),
      type: (searchParams.get("type") as 'news' | 'blog' | 'all') || 'all'
    };

    // Generate a unique cache key based on filters
    const cacheKey = `news:${JSON.stringify(filters)}`;
    
    const cachedData = llmCache.get(cacheKey);
    if (cachedData) {
      return NextResponse.json(cachedData);
    }

    const data = await newsService.getNews(filters);
    llmCache.set(cacheKey, data, { customTTL: 1000 * 60 * 30 }); // Cache for 30 minutes

    return NextResponse.json(data);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch news data" },
      { status: 500 }
    );
  }
}