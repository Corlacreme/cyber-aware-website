// src/lib/data/news-sources.ts

import { NewsSource } from '@/src/lib/interfaces/community';

export const newsSources: NewsSource[] = [
  // Security-Focused Sources
  {
    id: 'krebs-on-security',
    name: 'Krebs on Security',
    url: 'https://krebsonsecurity.com/feed/',
    category: 'security',
    priority: 10,
    active: true
  },
  {
    id: 'the-hacker-news',
    name: 'The Hacker News',
    url: 'https://thehackernews.com/feeds/posts/default',
    category: 'security',
    priority: 9,
    active: true
  },
  {
    id: 'wired-security',
    name: 'Wired Security',
    url: 'https://www.wired.com/category/security/feed/',
    category: 'security',
    priority: 8,
    active: true
  },
  {
    id: 'schneier-on-security',
    name: 'Schneier on Security',
    url: 'https://www.schneier.com/blog/atom.xml',
    category: 'security',
    priority: 7,
    active: true
  },

  // Industry & Academic Sources
  {
    id: 'sans-internet-storm-center',
    name: 'SANS Internet Storm Center',
    url: 'https://isc.sans.edu/rssfeed.xml',
    category: 'industry',
    priority: 8,
    active: true
  },
  {
    id: 'nist-cybersecurity-framework',
    name: 'NIST Cybersecurity Framework',
    url: 'https://www.nist.gov/blogs/cybersecurity/rss.xml',
    category: 'academic',
    priority: 7,
    active: true
  },
  {
    id: 'cisa-alerts',
    name: 'CISA Alerts',
    url: 'https://www.cisa.gov/uscert/ncas/current-activity.xml',
    category: 'industry',
    priority: 9,
    active: true
  },
  {
    id: 'owasp-blog',
    name: 'OWASP Blog',
    url: 'https://owasp.org/feed.xml',
    category: 'academic',
    priority: 6,
    active: true
  },

  // Tech News Sources
  {
    id: 'techcrunch-security',
    name: 'TechCrunch Security',
    url: 'http://feeds.feedburner.com/TechCrunch/security',
    category: 'tech',
    priority: 6,
    active: true
  },
  {
    id: 'ars-technica-security',
    name: 'Ars Technica Security',
    url: 'https://feeds.arstechnica.com/arstechnica/security',
    category: 'tech',
    priority: 6,
    active: true
  },
  {
    id: 'zdnet-security',
    name: 'ZDNet Security',
    url: 'https://www.zdnet.com/news/rss.xml',
    category: 'tech',
    priority: 5,
    active: true
  }
];

export const getActiveNewsSources = (): NewsSource[] => {
  return newsSources.filter(source => source.active);
};

export const getNewsSourceById = (id: string): NewsSource | undefined => {
  return newsSources.find(source => source.id === id);
};

export const getNewsSourcesByCategory = (category: string): NewsSource[] => {
  return newsSources.filter(source => source.category === category && source.active);
};

export const updateNewsSource = (id: string, updates: Partial<NewsSource>): NewsSource | null => {
  const index = newsSources.findIndex(source => source.id === id);
  if (index === -1) return null;
  
  newsSources[index] = { ...newsSources[index], ...updates };
  return newsSources[index];
};