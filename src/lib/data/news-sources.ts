// src/lib/data/news-sources.ts

export interface NewsSource {
  id: string;
  name: string;
  url: string;
  category: string;
  priority: number;
  active: boolean;
  type?: 'news' | 'blog';
}

export const newsSources: NewsSource[] = [
  // UK & British Sources
  {
    id: 'ncsc-uk',
    name: 'NCSC (UK)',
    url: 'https://www.ncsc.gov.uk/api/1/services/v1/report-rss-feed.xml',
    category: 'government',
    priority: 10,
    active: true
  },
  {
    id: 'the-register',
    name: 'The Register',
    url: 'https://www.theregister.com/security/headlines.atom',
    category: 'tech',
    priority: 9,
    active: true
  },
  {
    id: 'computer-weekly',
    name: 'Computer Weekly',
    url: 'https://www.computerweekly.com/rss/All-Computer-Weekly-content.xml',
    category: 'tech',
    priority: 8,
    active: true
  },
  {
    id: 'bbc-technology',
    name: 'BBC Technology',
    url: 'http://feeds.bbci.co.uk/news/technology/rss.xml',
    category: 'general',
    priority: 9,
    active: true
  },
  {
    id: 'sc-media-uk',
    name: 'SC Media UK',
    url: 'https://www.scmagazine.com/feed',
    category: 'security',
    priority: 7,
    active: false
  },

  // European Sources
  {
    id: 'enisa-europe',
    name: 'ENISA (EU)',
    url: 'https://www.enisa.europa.eu/news/rss',
    category: 'government',
    priority: 8,
    active: true
  },
  {
    id: 'europol',
    name: 'Europol News',
    url: 'https://www.europol.europa.eu/rss.xml',
    category: 'government',
    priority: 7,
    active: true
  },
  {
    id: 'infosecurity-magazine',
    name: 'InfoSecurity Magazine',
    url: 'https://www.infosecurity-magazine.com/rss/news/',
    category: 'security',
    priority: 8,
    active: true
  },

  // Global & International Sources
  {
    id: 'bleeping-computer',
    name: 'Bleeping Computer',
    url: 'https://www.bleepingcomputer.com/feed/',
    category: 'security',
    priority: 9,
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
    id: 'dark-reading',
    name: 'Dark Reading',
    url: 'https://www.darkreading.com/rss.xml',
    category: 'security',
    priority: 8,
    active: true
  },
  {
    id: 'hackread',
    name: 'HackRead',
    url: 'https://www.hackread.com/feed/',
    category: 'security',
    priority: 7,
    active: true
  },
  {
    id: 'krebs-on-security',
    name: 'Krebs on Security',
    url: 'https://krebsonsecurity.com/feed/',
    category: 'security',
    priority: 8,
    active: true,
    type: 'blog'
  },
  {
    id: 'schneier-on-security',
    name: 'Schneier on Security',
    url: 'https://www.schneier.com/blog/atom.xml',
    category: 'security',
    priority: 7,
    active: true,
    type: 'blog'
  },
  {
    id: 'wired-global',
    name: 'Wired (Global)',
    url: 'https://www.wired.com/feed/category/security/latest/rss',
    category: 'tech',
    priority: 7,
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