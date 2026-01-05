// lib/data/resources.ts
export interface Resource {
    title: string;
    description: string;
    icon: string;
    imageSrc: string;
    link?: string; // Optional link for the resource
}

export const resources: Resource[] = [
    {
        title: 'Cybersecurity Checklist for Families',
        description: 'A comprehensive guide to keeping your family safe online.',
        icon: '🔒',
        imageSrc: '/images/resource-checklist.jpg',
        link: '/resources/family-checklist', // Example link
    },
    {
        title: 'Social Media Privacy Settings Guide',
        description: 'Step-by-step instructions for securing your accounts.',
        icon: '👤',
        imageSrc: '/images/resource-socialmedia.jpg',
        link: '/resources/social-media-guide', // Example link
    },
    {
        title: 'Small Business Security Toolkit',
        description: 'Essential tools for protecting your business from cyber threats.',
        icon: '💼',
        imageSrc: '/images/resource-toolkit.jpg',
        link: '/resources/business-toolkit', // Example link
    },
    {
        title: 'Understanding Phishing Attacks',
        description: 'Learn how to identify and avoid phishing scams.',
        icon: '🎣',
        imageSrc: '/images/resource-phishing.jpg',
        link: '/resources/phishing-guide',
    },
    {
        title: 'Password Management Best Practices',
        description: 'Tips for creating and managing strong passwords.',
        icon: '🔑',
        imageSrc: '/images/resource-password.jpg',
        link: '/resources/password-guide',
    },
    {
        title: 'Protecting Your Data Online',
        description: 'Strategies for safeguarding your personal information.',
        icon: '🛡️',
        imageSrc: '/images/resource-data.jpg',
        link: '/resources/data-protection',
    },
    {
        title: 'Safe Browsing Habits',
        description: 'Learn how to browse the internet safely and securely.',
        icon: '🌐',
        imageSrc: '/images/resource-browsing.jpg',
        link: '/resources/safe-browsing',
    },
    {
        title: 'Mobile Device Security',
        description: 'Tips for securing your smartphone and tablet.',
        icon: '📱',
        imageSrc: '/images/resource-mobile.jpg',
        link: '/resources/mobile-security',
    },
];