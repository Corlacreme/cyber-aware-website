// src/lib/data/community-social.ts

export interface CommunitySocialPost {
  platform: string;
  icon: string;
  color: string;
  content: string;
  timeAgo: string;
  engagement?: {
    likes?: number;
    shares?: number;
    comments?: number;
  };
}

export const communitySocialPosts: CommunitySocialPost[] = [
  {
    platform: 'Twitter',
    icon: '🐦',
    color: 'text-blue-500',
    content: 'Just published a new article on ransomware prevention strategies! #CyberSecurity #InfoSec',
    timeAgo: '2 hours ago',
    engagement: { likes: 24, shares: 8 }
  },
  {
    platform: 'LinkedIn',
    icon: '💼',
    color: 'text-blue-600',
    content: 'Our community workshop on phishing awareness was a great success! Thanks to all participants.',
    timeAgo: '1 day ago',
    engagement: { likes: 15, comments: 3 }
  },
  {
    platform: 'Twitter',
    icon: '🐦',
    color: 'text-blue-500',
    content: 'New blog post: "Understanding Zero-Day Vulnerabilities" - essential reading for security professionals.',
    timeAgo: '3 days ago',
    engagement: { likes: 42, shares: 12 }
  },
  {
    platform: 'Instagram',
    icon: '📸',
    color: 'text-pink-500',
    content: 'Behind the scenes at our latest cybersecurity training session. Knowledge is power! #CyberAware',
    timeAgo: '1 week ago',
    engagement: { likes: 67 }
  },
  {
    platform: 'Facebook',
    icon: '👍',
    color: 'text-blue-600',
    content: 'We\'re excited to announce our new partnership with Community Tech Alliance to bring more resources to underserved areas!',
    timeAgo: '2 weeks ago',
    engagement: { likes: 34, shares: 5, comments: 2 }
  },
  {
    platform: 'Twitter',
    icon: '🐦',
    color: 'text-blue-500',
    content: 'Another great day in the office! Working hard to keep our community safe from cyber threats. #CyberSecurity #DigitalSafety',
    timeAgo: '1 month ago',
    engagement: { likes: 18, shares: 3 }
  }
];

export const getCommunitySocialPosts = (): CommunitySocialPost[] => {
  return communitySocialPosts;
};

export const addSocialPost = (post: Omit<CommunitySocialPost, 'timeAgo'>): CommunitySocialPost => {
  const newPost: CommunitySocialPost = {
    ...post,
    timeAgo: 'Just now'
  };
  
  communitySocialPosts.unshift(newPost);
  return newPost;
};