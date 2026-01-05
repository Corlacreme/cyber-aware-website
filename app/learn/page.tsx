// app/learn/page.tsx
'use client';

import Image from 'next/image';
import Navigation from '@/src/components/Navigation';
import Footer from '@/src/components/Footer';
import { LearnCard } from '@/src/components/cards';
import { learnData, playAreaData } from '@/src/lib/data';

export default function LearnPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
                    <div className="md:col-span-1">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                            Secure Your Knowledge, Secure Your Life
                        </h1>
                        <p className="text-lg text-gray-600">
                            Learn how to protect yourself and your community in the ever-evolving
                            digital landscape.
                        </p>
                    </div>
                    <div className="md:col-span-1">
                        <Image
                            src="/learn-hero.jpg"
                            alt="Cybersecurity Community"
                            width={600}
                            height={400}
                            className="rounded-xl shadow-lg"
                            priority
                        />
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Getting Started with Cybersecurity
                        </h2>
                        <div className="mt-2 h-1 w-20 bg-purple-600 mx-auto"></div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {learnData.map((card, index) => (
                            <LearnCard
                                key={index}
                                icon={card.icon}
                                title={card.title}
                                description={card.description}
                                link={card.link}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Play Area Section */}
            <section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Play Area</h2>
                        <div className="mt-2 h-1 w-20 bg-purple-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                            Test your knowledge and have fun with our interactive games, quizzes,
                            and surveys.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {playAreaData.map((card, index) => (
                            <LearnCard
                                key={index}
                                icon={card.icon}
                                title={card.title}
                                description={card.description}
                                link={card.link}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
