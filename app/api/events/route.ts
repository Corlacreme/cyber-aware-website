import { NextResponse } from 'next/server';
import { CalendarService } from '@/src/lib/services/calendar-service';

// Revalidate the events feed every hour (3600 seconds) to prevent frequent external API calls
export const revalidate = 3600;

export async function GET() {
  const ICS_URL = process.env.GOOGLE_CALENDAR_ICS_URL;

  if (!ICS_URL) {
    // Return empty array if not configured to avoid breaking the UI
    return NextResponse.json([]);
  }

  try {
    const calendar = new CalendarService();
    const feed = await calendar.fetchCalendar(ICS_URL);

    const events = feed.items.map((item) => {
      // Format the time string for the frontend UI
      const startDate = new Date(item.start);
      let timeDisplay = startDate.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      
      if (item.end) {
        const endDate = new Date(item.end);
        if (!isNaN(endDate.getTime())) {
          timeDisplay += ` - ${endDate.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;
        }
      }

      return {
        title: item.title,
        description: item.description || item.title,
        date: item.start, // Frontend expects 'date'
        time: timeDisplay,  // Frontend expects 'time'
        location: item.location,
        rating: 0
      };
    });

    return NextResponse.json(events);
  } catch (error) {
    console.error('Failed to fetch events:', error);
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
  }
}