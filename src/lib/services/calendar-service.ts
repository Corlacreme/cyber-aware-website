import ical from 'node-ical';
import { RSSFeed, RSSFeedItem } from '@/src/lib/interfaces/community';

export class CalendarService {
  async fetchCalendar(url: string): Promise<RSSFeed> {
    try {
      // Use native fetch to get better control over the request and response types
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'CyberAware-Website/1.0',
        },
        next: { revalidate: 3600 } // Built-in Next.js caching
      });

      const icsData = await response.text();
      const events = ical.parseICS(icsData);

      if (!events) {
        throw new Error('No data received from calendar source');
      }

      // Cast to Record to satisfy Object.values type check if inference results in 'void'
      const rangeStart = new Date();
      rangeStart.setMonth(rangeStart.getMonth() - 1); // Look back 1 month for past events
      const rangeEnd = new Date();
      rangeEnd.setMonth(rangeEnd.getMonth() + 3); // Expand recurrences for the next 3 months

      const items: RSSFeedItem[] = Object.values(events)
        .filter(event => event.type === 'VEVENT')
        .flatMap(event => {
          const vevent = event as ical.VEvent;
          const duration = vevent.end ? (vevent.end.getTime() - vevent.start.getTime()) : 0;
          const eventInstances: RSSFeedItem[] = [];

          // Helper to format the mapping logic to avoid duplication
          const mapToItem = (start: Date, end?: Date, instanceId?: string): RSSFeedItem => ({
            title: vevent.summary || 'Untitled Event',
            link: vevent.url || '',
            description: vevent.description || '',
            content: vevent.description || '',
            pubDate: start.toISOString(),
            author: typeof vevent.organizer === 'string' 
              ? vevent.organizer 
              : (vevent.organizer as any)?.params?.CN || (vevent.organizer as any)?.val || '',
            guid: instanceId ? `${vevent.uid}_${instanceId}` : vevent.uid,
            categories: [
              `location:${vevent.location || 'Online'}`,
              `end:${end?.toISOString() || ''}`
            ]
          });

          // 1. Handle Recurring Events
          if (vevent.rrule) {
            const occurrences = vevent.rrule.between(rangeStart, rangeEnd);
            
            occurrences.forEach((date) => {
              // Check for exclusions (EXDATE) - dates where the recurring event was specifically cancelled
              const isExcluded = vevent.exdate && Object.values(vevent.exdate).some((ex: any) => 
                ex.getTime() === date.getTime()
              );
              
              if (!isExcluded) {
                const instanceEnd = new Date(date.getTime() + duration);
                eventInstances.push(mapToItem(date, instanceEnd, date.getTime().toString()));
              }
            });
          } else {
            // 2. Handle Single/Non-recurring Events
            eventInstances.push(mapToItem(vevent.start, vevent.end));
          }

          return eventInstances;
        });

      return {
        title: 'Calendar Events',
        description: 'Fetched via iCal',
        link: url,
        items: items
      };
    } catch (error) {
      console.error(`Failed to parse iCal feed from ${url}:`, error);
      return {
        title: 'Calendar Unavailable',
        description: error instanceof Error ? error.message : 'Unknown error',
        link: url,
        items: []
      };
    }
  }
}