import Parser from 'rss-parser';
import { RSSFeed, RSSFeedItem } from '@/src/lib/interfaces/community';

export class RSSParserService {
  private parser: Parser;
  
  constructor() {
    this.parser = new Parser({
      customFields: {
        item: [
          ['media:content', 'mediaContent'],
          ['content:encoded', 'contentEncoded'],
        ],
      },
    });
  }
  
  async parseFeed(url: string): Promise<RSSFeed> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
          'Accept': 'application/rss+xml, application/xml, text/xml, */*; q=0.1'
        },
        signal: controller.signal,
        next: { revalidate: 3600 }
      }).finally(() => clearTimeout(timeoutId));

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const xml = await response.text();
      const feed = await this.parser.parseString(xml);
      return this.normalizeFeed(feed);
    } catch (error) {
      console.error(`Failed to parse RSS feed from ${url}:`, error);
      
      let errorMessage = 'Unable to fetch feed content';
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          errorMessage = 'Request timed out';
        } else {
          errorMessage = error.message;
        }
      }

      // Return empty feed structure on error to prevent page crash
      return {
        title: 'Feed Unavailable',
        description: errorMessage,
        link: url,
        items: []
      };
    }
  }

  private normalizeFeed(feed: any): RSSFeed {
    return {
      title: feed.title || '',
      description: feed.description || '',
      link: feed.link || '',
      items: (feed.items || []).map((item: any) => this.normalizeItem(item)),
      lastBuildDate: feed.lastBuildDate,
      language: feed.language,
      image: feed.image ? {
        url: feed.image.url,
        title: feed.image.title,
        link: feed.image.link
      } : undefined
    };
  }

  private normalizeItem(item: any): RSSFeedItem {
    return {
      title: item.title || '',
      link: item.link || '',
      description: item.description || item.contentSnippet || '',
      content: item.contentEncoded || item.content || item.description || '',
      pubDate: item.pubDate || item.isoDate || new Date().toISOString(),
      author: item.creator || item.author,
      guid: item.guid || item.id || item.link,
      categories: item.categories || [],
      enclosure: item.enclosure ? {
        url: item.enclosure.url,
        type: item.enclosure.type,
        length: item.enclosure.length ? Number(item.enclosure.length) : undefined
      } : undefined
    };
  }
}