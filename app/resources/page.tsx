// app/resources/page.tsx
'use client';

import { ResourceCard } from '@/src/components/cards';
import { resources, Resource } from '@/src/lib/data/resources';
import Link from 'next/link';

export default function ResourcesPage() {
    return (
        <main id="main-content" tabIndex={-1} className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 text-gray-800 font-sans">
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10 z-0"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                        Explore Our Resources
                    </h1>
                    <p className="mt-6 text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
                        Free tools and guides to help you navigate the digital world safely.
                    </p>
                </div>
            </section>

            {/* Resources Section */}
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {resources.map((resource: Resource, index: number) => (
                            <Link key={index} href={resource.link || '#'}>
                                <ResourceCard
                                    title={resource.title}
                                    description={resource.description}
                                    icon={resource.icon}
                                    imageSrc={resource.imageSrc}
                                />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
