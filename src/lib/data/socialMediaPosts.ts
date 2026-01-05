// lib/data/socialMediaPosts.ts
export interface SocialMediaPost {
    platform: string;
    icon: string;
    color: string;
    content: string;
    timeAgo: string;
}

export const socialMediaPosts: SocialMediaPost[] = [
    {
        platform: 'Twitter',
        icon: '🐦',
        color: 'text-blue-500',
        content:
            '"Join our upcoming webinar on protecting your digital identity! #CyberSecurity #DigitalSafety"',
        timeAgo: '2 hours ago',
    },
    {
        platform: 'Instagram',
        icon: '📸',
        color: 'text-pink-500',
        content:
            '"Swipe through our latest carousel for 5 quick tips to secure your smartphone! #CyberTips"',
        timeAgo: '1 day ago',
    },
    {
        platform: 'Facebook',
        icon: '👍',
        color: 'text-blue-600',
        content:
            '"We\'re excited to announce our new partnership with Community Tech Alliance to bring more resources to underserved areas!"',
        timeAgo: '3 days ago',
    },
    {
        platform: 'Twitter',
        icon: '🐦',
        color: 'text-blue-500',
        content: '"Another great day in the office! #CyberSecurity #DigitalSafety"',
        timeAgo: '1 week ago',
    },
];