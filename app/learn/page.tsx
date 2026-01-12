// app/learn/page.tsx
'use client';

import LearningDashboard from '@/src/components/learning/LearningDashboard';
import { LearnCard } from '@/src/components/cards';
import { learnData, playAreaData } from '@/src/lib/data';

export default function LearnPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                            Cybersecurity Learning Hub
                        </h1>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            Master cybersecurity skills through interactive learning activities,
                            realistic simulations, and comprehensive training modules.
                            Protect yourself and your community in the ever-evolving digital landscape.
                        </p>
                    </div>
                </div>
            </section>

            {/* Learning Dashboard */}
            <section className="py-8">
                <LearningDashboard />
            </section>
        </div>
    );
}
