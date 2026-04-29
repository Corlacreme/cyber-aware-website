import { RSSParserService } from './rss-parser';
import { LiveThreat } from '../cybercrime-data';

export class TrendsService {
  private rssParser = new RSSParserService();
  private SOURCES = [
    { name: "NCSC Inform", url: "https://www.ncsc.gov.uk/api/v1/inform/rss" },
    { name: "NCSC Advisories", url: "https://www.ncsc.gov.uk/api/v1/advisory/rss" }
  ];

  async getUKCrimeStats(): Promise<Record<string, number>> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

      // Fetching from City of London (the national lead force for fraud)
      const response = await fetch(
        "https://data.police.uk/api/crimes-no-location?category=all-crime&force=city-of-london",
        { 
          headers: {
            'User-Agent': 'CyberAware-Website/1.0',
          },
          signal: controller.signal,
          next: { revalidate: 3600 } 
        }
      ).finally(() => clearTimeout(timeoutId));
      
      if (!response.ok) {
        console.error(`Police.uk API fetch failed: ${response.status} ${response.statusText}`);
        return {};
      }
      
      const crimes = await response.json();
      const stats: Record<string, number> = {};
      
      crimes.forEach((crime: any) => {
        const cat = crime.category;
        stats[cat] = (stats[cat] || 0) + 1;
      });

      return stats;
    } catch (error) {
      console.error("Failed to fetch Police.uk data:", error);
      return {};
    }
  }

  async getLiveUKThreats(): Promise<LiveThreat[]> {
    try {
      const feeds = await Promise.all(
        this.SOURCES.map(source => this.rssParser.parseFeed(source.url))
      );
      
      const allItems = feeds.flatMap(f => f.items)
        .sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

      return allItems.slice(0, 12).map((item, index) => ({
        id: `trend-threat-${index}`,
        type: this.categorizeThreat(item.title || ""),
        target: "UK Infrastructure / Citizens",
        time: this.formatRelativeTime(item.pubDate),
        severity: this.inferSeverity(item.title || "", item.content || "")
      }));
    } catch (error) {
      console.error("Failed to fetch NCSC data:", error);
      return [];
    }
  }

  private categorizeThreat(title: string): string {
    const t = title.toLowerCase();
    if (t.includes("ransomware")) return "Ransomware";
    if (t.includes("phishing")) return "Phishing Campaign";
    if (t.includes("vulnerability") || t.includes("cve")) return "Vulnerability Advisory";
    if (t.includes("malware") || t.includes("spyware")) return "Malware Alert";
    return "Cyber Intelligence";
  }

  private inferSeverity(title: string, content: string): "Critical" | "High" | "Medium" | "Low" {
    const text = (title + " " + content).toLowerCase();
    if (text.includes("critical") || text.includes("urgent")) return "Critical";
    if (text.includes("high") || text.includes("severe")) return "High";
    if (text.includes("medium") || text.includes("moderate")) return "Medium";
    return "Low";
  }

  private formatRelativeTime(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  }
}