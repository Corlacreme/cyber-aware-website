import ical from 'node-ical';
import { CalendarFeed, CalendarEvent } from '@/src/types';

export class CalendarService {
  async fetchCalendar(url: string): Promise<CalendarFeed> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000); // 12s timeout

      // Use native fetch to get better control over the request and response types
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'CyberAware-Website/1.0',
        },
        signal: controller.signal,
        next: { revalidate: 3600 } // Built-in Next.js caching
      }).finally(() => clearTimeout(timeoutId));

      if (!response.ok) {
        throw new Error(`Calendar source returned HTTP ${response.status}: ${response.statusText}`);
      }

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

      const items: CalendarEvent[] = Object.values(events)
        .filter((event): event is ical.VEvent => event !== undefined && event.type === 'VEVENT') // 'event' is now guaranteed to be ical.VEvent
        .flatMap((vevent: ical.VEvent) => { // Explicitly type vevent here for clarity, though inferred
          const duration = vevent.end ? (vevent.end.getTime() - vevent.start.getTime()) : 0;
          const eventInstances: CalendarEvent[] = [];

          const mapToItem = (start: Date, end?: Date, instanceId?: string): CalendarEvent => {
            const extractString = (val: any): string => {
              if (!val) return '';
              return typeof val === 'string' ? val : (val.val || '');
            };

            return {
              uid: instanceId ? `${extractString(vevent.uid)}_${instanceId}` : extractString(vevent.uid),
              title: extractString(vevent.summary) || 'Untitled Event',
              description: extractString(vevent.description),
              start: start.toISOString(),
              end: end?.toISOString(),
              location: extractString(vevent.location) || 'Online',
              url: extractString(vevent.url),
            organizer: (() => {
              if (typeof vevent.organizer === 'string') {
                return vevent.organizer;
              }
              if (vevent.organizer && typeof vevent.organizer === 'object') {
                const org = vevent.organizer as { val?: string; params?: { CN?: string } };
                return org.params?.CN || org.val || '';
              }
              return '';
            })()
            };
          };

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