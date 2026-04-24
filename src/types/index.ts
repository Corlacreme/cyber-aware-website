export interface VoiceMessage {
    id: string
    type: "user" | "assistant"
    content: string
    timestamp: Date
    audioUrl?: string
}

export interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
  riskLevel?: "low" | "medium" | "high" | "critical";
  recommendations?: string[];
  data?: any;
}

// Data interfaces from lib/data
export interface Event {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  rating: number;
  favorite: boolean;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  quote: string;
  author: string;
}

export interface Resource {
  title: string;
  description: string;
  icon: string;
  imageSrc: string;
  link?: string;
}

export interface MenuItem {
  path: string;
  label: string;
}

export interface SocialMediaPost {
  platform: string;
  icon: string;
  color: string;
  content: string;
  timeAgo: string;
}

export interface LearnItem {
  icon: string;
  title: string;
  description: string;
  link: string;
}

export interface CalendarEvent {
  uid: string;
  title: string;
  description: string;
  start: string;
  end?: string;
  location: string;
  url: string;
  organizer: string;
}

export interface CalendarFeed {
  title: string;
  description: string;
  link: string;
  items: CalendarEvent[];
}
