// lib/data/testimonials.ts
export interface Testimonial {
    quote: string;
    author: string;
}

export const testimonials: Testimonial[] = [
    {
        quote: "The resources provided by CyberAwareGroup helped me secure my small business against online threats I didn't even know existed.",
        author: 'Maria Rodriguez, Small Business Owner',
    },
    {
        quote: "Their workshops are accessible and jargon-free. For the first time, I feel confident managing my family's digital security.",
        author: 'James Washington, Parent',
    },
    {
        quote: 'The culturally sensitive approach to cybersecurity education makes all the difference. I finally feel seen and understood.',
        author: 'Aisha Johnson, Community Leader',
    },
];