// lib/data/learn.ts
export interface LearnItem {
    icon: string;
    title: string;
    description: string;
    link: string;
}

export const learnData: LearnItem[] = [
    {
        icon: '🔑',
        title: 'Password Management',
        description: 'Learn how to create strong passwords and manage them effectively.',
        link: '#',
    },
    {
        icon: '🛡️',
        title: 'Device Security',
        description: 'Protect your computers, phones, and other devices from threats.',
        link: '#',
    },
    {
        icon: '🌐',
        title: 'Safe Browsing',
        description: 'Learn how to browse the internet safely and avoid dangerous sites.',
        link: '#',
    },
    {
        icon: '🔐',
        title: 'Data Privacy',
        description: 'Learn how to protect your personal data online.',
        link: '#',
    },
    {
        icon: '✉️',
        title: 'Phishing Awareness',
        description: 'Recognize and avoid phishing attempts to protect your sensitive information.',
        link: '#',
    },
    {
        icon: '⚠️',
        title: 'Recognizing Scams',
        description: 'Learn how to identify online scams and how to protect yourself.',
        link: '#',
    },
];

export const playAreaData: LearnItem[] = [
    {
        icon: '🎮',
        title: 'Cybersecurity Quiz',
        description: 'Test your knowledge with our interactive cybersecurity quiz.',
        link: '#',
    },
    {
        icon: '🧠',
        title: 'Phishing Game',
        description: 'Learn to identify phishing attempts in a fun, game-like environment.',
        link: '#',
    },
    {
        icon: '📊',
        title: 'Security Survey',
        description: 'Take our survey to assess your current cybersecurity practices.',
        link: '#',
    },
];