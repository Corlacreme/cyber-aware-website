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
      // Extract data from the temporary category storage in service
      const location = item.categories?.find(c => c.startsWith('location:'))?.replace('location:', '') || 'Online';
      const endDateStr = item.categories?.find(c => c.startsWith('end:'))?.replace('end:', '');
      
      // Format the time string for the frontend UI
      const startDate = new Date(item.pubDate);
      let timeDisplay = startDate.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      
      if (endDateStr && endDateStr !== '') {
        const endDate = new Date(endDateStr);
        if (!isNaN(endDate.getTime())) {
          timeDisplay += ` - ${endDate.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;
        }
      }

      return {
        title: item.title,
        description: item.description || item.title,
        date: item.pubDate, // Frontend expects 'date'
        time: timeDisplay,  // Frontend expects 'time'
        location: location,
        rating: 0
      };
    });

    return NextResponse.json(events);
  } catch (error) {
    console.error('Failed to fetch events:', error);
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
  }
}