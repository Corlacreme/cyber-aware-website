// lib/data/features.ts
export interface Feature {
    title: string;
    description: string;
    icon: string;
}

export const features: Feature[] = [
    {
        title: 'Culturally Relevant Education',
        description: 'Materials designed with diverse communities in mind',
        icon: '🌍',
    },
    {
        title: 'Free Resources',
        description: 'Accessible tools and guides for everyone',
        icon: '📚',
    },
    {
        title: 'Community Workshops',
        description: 'In-person and virtual events tailored to your needs',
        icon: '👥',
    },
    {
        title: 'Data Privacy Guidance',
        description: 'Learn how to protect your personal data online.',
        icon: '🔐',
    },
];