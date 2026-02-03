import { NextResponse } from 'next/server';
import { RSSParserService } from '@/src/lib/services/rss-parser';

// Revalidate the events feed every hour (3600 seconds) to prevent frequent external API calls
export const revalidate = 3600;

export async function GET() {
  const RSS_URL = process.env.GOOGLE_CALENDAR_RSS_URL;

  if (!RSS_URL) {
    // Return empty array if not configured to avoid breaking the UI
    return NextResponse.json([]);
  }

  try {
    const parser = new RSSParserService();
    const feed = await parser.parseFeed(RSS_URL);

    const events = feed.items.map((item) => {
      const description = item.description || '';
      
      // Default values
      let date = item.pubDate || new Date().toISOString();
      let time = 'TBD';
      let location = 'Online';
      
      // Parse Google Calendar RSS description
      // Format usually: "When: [Date/Time]<br>Where: [Location]<br>..."
      const whenMatch = description.match(/When: (.*?)(?:<br|\n)/i);
      if (whenMatch) {
        const whenStr = whenMatch[1].trim();
        // Use the string before " to " as the date for sorting
        const parts = whenStr.split(' to ');
        if (parts.length > 0) {
            date = parts[0];
        }
        time = whenStr;
      }

      const whereMatch = description.match(/Where: (.*?)(?:<br|\n)/i);
      if (whereMatch) {
        location = whereMatch[1].trim();
      }

      // Clean description
      let cleanDesc = description
        .replace(/When:.*?(?:<br\s*\/?>|\n)/gi, '')
        .replace(/Where:.*?(?:<br\s*\/?>|\n)/gi, '')
        .replace(/Event Status:.*?(?:<br\s*\/?>|\n)/gi, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .trim();
        
      if (!cleanDesc) cleanDesc = item.title;

      return {
        title: item.title,
        description: cleanDesc,
        date: date,
        time: time,
        location: location,
        favorite: false,
        rating: 0
      };
    });

    return NextResponse.json(events);
  } catch (error) {
    console.error('Failed to fetch events:', error);
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
  }
}