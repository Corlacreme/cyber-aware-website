'use client';

import Link from 'next/link';
import AIShieldPageContent from './chat';
import { useState, useEffect } from 'react';
import { Badge } from '@/src/components/ui/badge';
import { Card, CardContent } from '@/src/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/src/components/ui/dialog';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Button } from '@/src/components/ui/button';
import { UserProvider, useUser } from '@/src/context/UserContext';
import {
    Shield,
    Globe,
    Brain,
    Activity,
    Zap,
    CheckCircle,
    AlertTriangle,
    ChevronDown,
    ChevronUp,
    AlertOctagon,
    Star,
} from 'lucide-react';
import { fetchLiveThreats, type LiveThreat } from '@/src/lib/cybercrime-data';
import { FeedbackButton } from "@/src/components/feedback-button";

interface UserInfoModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (email: string, name: string) => void;
}

function UserInfoModal({ isOpen, onClose, onSubmit }: UserInfoModalProps) {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');

    const handleSubmit = () => {
        if (email && name) {
            onSubmit(email, name);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px] bg-white">
                <DialogHeader>
                    <DialogTitle>Information Required</DialogTitle>
                    <DialogDescription>
                        An email and full name are required for this feature to work. Please provide
                        them below.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">
                            Email
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="col-span-3"
                            placeholder="name@example.com"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Full Name
                        </Label>
                        <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="col-span-3"
                            placeholder="John Doe"
                        />
                    </div>
                </div>
                <Button onClick={handleSubmit} disabled={!email || !name}>
                    Submit and Continue
                </Button>
            </DialogContent>
        </Dialog>
    );
}

function FeatureCard({ feature }: { feature: any }) {
    return (
        <Card className="border-none shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6">
                <div
                    className={`w-12 h-12 rounded-lg ${feature.bg} flex items-center justify-center mb-4`}
                >
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
            </CardContent>
        </Card>
    );
}

function LiveStat({ label, value, icon: Icon, color }: any) {
    return (
        <div className="flex items-center space-x-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className={`p-3 rounded-full ${color} bg-opacity-10`}>
                <Icon className={`w-6 h-6 ${color}`} />
            </div>
            <div>
                <p className="text-sm text-gray-500 font-medium">{label}</p>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
            </div>
        </div>
    );
}

function SecurityScoreCalculator() {
    const [score, setScore] = useState(0);
    const [answers, setAnswers] = useState<Record<string, boolean>>({});

    const questions = [
        { id: 'pwd', label: 'I use unique passwords for every account', weight: 25 },
        { id: '2fa', label: 'I have 2-Factor Authentication enabled', weight: 25 },
        { id: 'update', label: 'I install software updates immediately', weight: 25 },
        { id: 'phish', label: 'I know how to identify phishing emails', weight: 25 },
    ];

    const handleCheck = (id: string) => {
        const newAnswers = { ...answers, [id]: !answers[id] };
        setAnswers(newAnswers);
        const newScore = Object.entries(newAnswers).reduce(
            (acc, [key, val]) =>
                val ? acc + (questions.find((q) => q.id === key)?.weight || 0) : acc,
            0,
        );
        setScore(newScore);
    };

    return (
        <Card className="bg-white shadow-xl border-gray-100 overflow-hidden h-full">
            <div className="bg-gray-900 p-6 text-white">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                    <Activity className="text-green-400" />
                    Security Health Check
                </h3>
                <p className="text-gray-400 mt-2">How secure is your digital footprint?</p>
            </div>
            <CardContent className="p-8">
                <div className="flex flex-col gap-8 items-center">
                    <div className="w-full space-y-4">
                        {questions.map((q) => (
                            <div
                                key={q.id}
                                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 cursor-pointer"
                                onClick={() => handleCheck(q.id)}
                            >
                                <div
                                    className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${answers[q.id] ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}
                                >
                                    {answers[q.id] && (
                                        <CheckCircle className="w-4 h-4 text-white" />
                                    )}
                                </div>
                                <span className="text-gray-700 font-medium">{q.label}</span>
                            </div>
                        ))}
                    </div>
                    <div className="relative w-40 h-40 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle
                                cx="80"
                                cy="80"
                                r="70"
                                stroke="currentColor"
                                strokeWidth="10"
                                fill="transparent"
                                className="text-gray-100"
                            />
                            <circle
                                cx="80"
                                cy="80"
                                r="70"
                                stroke="currentColor"
                                strokeWidth="10"
                                fill="transparent"
                                strokeDasharray={440}
                                strokeDashoffset={440 - (440 * score) / 100}
                                className={`transition-all duration-1000 ease-out ${score < 50 ? 'text-red-500' : score < 80 ? 'text-yellow-500' : 'text-green-500'}`}
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-gray-900">{score}</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wider">
                                Score
                            </span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function FAQSection() {
    const faqs = [
        {
            q: 'How does AI Shield protect my data?',
            a: 'AI Shield uses advanced machine learning algorithms to monitor data breaches, analyze phishing patterns, and detect anomalies in your digital footprint in real-time.',
        },
        {
            q: 'Is my personal information stored securely?',
            a: 'Yes, we use bank-grade encryption (AES-256) to secure your data. We never sell your personal information to third parties.',
        },
        {
            q: 'Can I use AI Shield on multiple devices?',
            a: 'Absolutely. Your subscription covers up to 5 devices, including smartphones, tablets, and desktop computers.',
        },
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="space-y-4">
            {faqs.map((faq, i) => (
                <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
                    <button
                        className="w-full flex items-center justify-between p-4 text-left bg-white hover:bg-gray-50 transition-colors"
                        onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    >
                        <span className="font-semibold text-gray-900">{faq.q}</span>
                        {openIndex === i ? (
                            <ChevronUp className="w-5 h-5 text-gray-500" />
                        ) : (
                            <ChevronDown className="w-5 h-5 text-gray-500" />
                        )}
                    </button>
                    {openIndex === i && (
                        <div className="p-4 bg-gray-50 text-gray-600 border-t border-gray-200">
                            {faq.a}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

function AIShieldPageContentWrapper() {
    const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
    const { setUserEmail, setUserName } = useUser();
    const [scannedCount, setScannedCount] = useState(15420391);
    const [recentThreats, setRecentThreats] = useState<LiveThreat[]>([]);
    const [loadingThreats, setLoadingThreats] = useState(true);

    useEffect(() => {
        const loadThreats = async () => {
            try {
                const data = await fetchLiveThreats();
                setRecentThreats(data);
            } catch (error) {
                console.error("Failed to fetch live threats:", error);
            } finally {
                setLoadingThreats(false);
            }
        };
        loadThreats();
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setScannedCount((prev) => prev + Math.floor(Math.random() * 5));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const features = [
        {
            icon: Globe,
            title: 'Dark Web Monitoring',
            description:
                'Continuously scans billions of records to detect if your credentials have been exposed in data breaches.',
            color: 'text-blue-600',
            bg: 'bg-blue-100',
        },
        {
            icon: Brain,
            title: 'AI Threat Analysis',
            description:
                'Uses advanced machine learning to identify sophisticated phishing patterns and social engineering attacks.',
            color: 'text-purple-600',
            bg: 'bg-purple-100',
        },
        {
            icon: Shield,
            title: 'Identity Protection',
            description:
                'Monitors your digital footprint across 50+ social platforms to prevent identity theft and impersonation.',
            color: 'text-green-600',
            bg: 'bg-green-100',
        },
        {
            icon: Zap,
            title: 'Instant Remediation',
            description:
                'Provides immediate, actionable steps to secure your accounts when a threat is detected.',
            color: 'text-amber-600',
            bg: 'bg-amber-100',
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <section className="pt-24 pb-12 lg:pt-32 lg:pb-20 bg-gradient-to-br from-purple-50 via-white to-pink-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative z-10">
                            <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium mb-6">
                                <Activity className="w-4 h-4" />
                                <span>Live Threat Intelligence</span>
                            </div>
                            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                                AI Shield{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                                    Sentinel
                                </span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                                Your personal cybersecurity command center. Get real-time risk
                                assessments, threat detection, and personalized security
                                recommendations powered by advanced AI.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                <LiveStat
                                    label="Records Scanned"
                                    value={scannedCount.toLocaleString()}
                                    icon={Globe}
                                    color="text-blue-600"
                                />
                                <LiveStat
                                    label="Threats Blocked"
                                    value="99.9%"
                                    icon={Shield}
                                    color="text-green-600"
                                />
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <Link href="/ai-shield/dashboard">
                                    <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all">
                                        Start Free Scan
                                    </Button>
                                </Link>
                                <Link
                                    href="https://www.youtube.com/@cyberawaregroup"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Visit the Youtube channel of Cyberawaregroup"
                                >
                                    <Button
                                        variant="outline"
                                        className="px-8 py-6 rounded-xl text-lg border-gray-300 hover:bg-gray-50"
                                    >
                                        Watch Demo
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div className="relative w-full">
                            <div className="absolute -inset-4 bg-gradient-to-r from-purple-200 to-pink-200 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
                            <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 h-[500px] lg:h-[600px] flex flex-col">
                                <AIShieldPageContent />
                            </div>
                        </div>

                        <UserInfoModal
                            isOpen={isInfoModalOpen}
                            onClose={() => setIsInfoModalOpen(false)}
                            onSubmit={(email, name) => {
                                setUserEmail(email);
                                setUserName(name);
                                setIsInfoModalOpen(false);
                            }}
                        />
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            Comprehensive Digital Protection
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Our AI-driven engine analyzes millions of data points to keep you safe
                            from emerging cyber threats.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <FeatureCard key={index} feature={feature} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Interactive How it Works */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                                How AI Shield Works
                            </h2>
                            <div className="space-y-8">
                                {[
                                    {
                                        title: 'Connect & Scan',
                                        desc: 'Enter your email to instantly scan 15+ billion breach records.',
                                        icon: Globe,
                                    },
                                    {
                                        title: 'Analyze Footprint',
                                        desc: 'Our AI maps your digital presence across social media and public databases.',
                                        icon: Brain,
                                    },
                                    {
                                        title: 'Get Protected',
                                        desc: 'Receive a personalized security score and actionable remediation steps.',
                                        icon: Shield,
                                    },
                                ].map((step, i) => (
                                    <div key={i} className="flex items-start space-x-4">
                                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
                                            {i + 1}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                                {step.title}
                                            </h3>
                                            <p className="text-gray-600">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                            <div className="space-y-6">
                                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                                    <div className="flex items-center space-x-3">
                                        <AlertTriangle className="text-amber-500 w-6 h-6" />
                                        <span className="font-medium text-gray-900">
                                            Vulnerability Detected
                                        </span>
                                    </div>
                                    <Badge
                                        variant="outline"
                                        className="text-amber-600 border-amber-200 bg-amber-50"
                                    >
                                        High Risk
                                    </Badge>
                                </div>
                                <div className="space-y-2">
                                    <div className="h-2 bg-gray-100 rounded-full w-3/4"></div>
                                    <div className="h-2 bg-gray-100 rounded-full w-1/2"></div>
                                </div>
                                <div className="bg-green-50 p-4 rounded-lg flex items-start space-x-3">
                                    <CheckCircle className="text-green-600 w-5 h-5 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-medium text-green-800">
                                            AI Recommendation
                                        </p>
                                        <p className="text-sm text-green-700 mt-1">
                                            Enable 2FA on your primary email account immediately.
                                        </p>
                                    </div>
                                </div>
                                <Link href="/ai-shield/dashboard">
                                    <Button className="w-full bg-gray-900 text-white hover:bg-gray-800">
                                        View Full Report
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Interactive Tools & Stats Section */}
            <section className="py-20 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Security Calculator */}
                        <div>
                            <div className="mb-8">
                                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                    Check Your Security Score
                                </h2>
                                <p className="text-gray-600">
                                    Take this quick assessment to see how well-protected you are
                                    against common cyber threats.
                                </p>
                            </div>
                            <SecurityScoreCalculator />
                        </div>

                        {/* Live Threat Feed & FAQ */}
                        <div className="space-y-12">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                    <AlertOctagon className="w-6 h-6 text-red-500 mr-2" />
                                    Recent Global Threats
                                </h3>
                                <div className="bg-gray-50 rounded-xl p-6 space-y-4 min-h-[300px]">
                                    {loadingThreats ? (
                                        <div className="space-y-4">
                                            {[1, 2, 3].map((i) => (
                                                <div key={i} className="animate-pulse flex items-center justify-between bg-white p-4 rounded-lg border border-gray-100">
                                                    <div className="h-10 w-3/4 bg-gray-200 rounded"></div>
                                                    <div className="h-10 w-16 bg-gray-200 rounded"></div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        recentThreats.map((threat) => (
                                        <div
                                            key={threat.id}
                                            className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-gray-100"
                                        >
                                            <div className="flex items-center space-x-3">
                                                <div
                                                    className={`w-2 h-2 rounded-full ${threat.severity === 'Critical' ? 'bg-red-500' : threat.severity === 'High' ? 'bg-orange-500' : 'bg-yellow-500'}`}
                                                ></div>
                                                <div>
                                                    <p className="font-medium text-gray-900">
                                                        {threat.type}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        Targeting: {threat.target}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <Badge
                                                    variant="outline"
                                                    className={`${threat.severity === 'Critical' ? 'text-red-600 bg-red-50 border-red-200' : 'text-orange-600 bg-orange-50 border-orange-200'}`}
                                                >
                                                    {threat.severity}
                                                </Badge>
                                                <p className="text-xs text-gray-400 mt-1">
                                                    {threat.time}
                                                </p>
                                            </div>
                                        </div>
                                    ))
                                    )}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                                    Frequently Asked Questions
                                </h3>
                                <FAQSection />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gray-900 text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                        Ready to Secure Your Digital Life?
                    </h2>
                    <p className="text-xl text-gray-400 mb-8">
                        Join over 2 million users who trust AI Shield for their daily protection.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link href="/register/ai-shield">
                            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 rounded-xl text-lg">
                                Get Protected Now
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button
                                variant="outline"
                                className="bg-transparent border-gray-700 text-white hover:bg-gray-800 px-8 py-6 rounded-xl text-lg"
                            >
                                View Pricing
                            </Button>
                        </Link>
                    </div>
                    <div className="mt-12 flex justify-center items-center space-x-8 text-gray-500">
                        <div className="flex items-center space-x-2">
                            <Shield className="w-5 h-5" />
                            <span>Bank-Grade Encryption</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5" />
                            <span>GDPR Compliant</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Star className="w-5 h-5" />
                            <span>4.9/5 User Rating</span>
                        </div>
                    </div>
                </div>
            </section>
            <FeedbackButton />
        </div>
    );
}

export default function AIShieldPage() {
    return (
        <UserProvider>
            <AIShieldPageContentWrapper />
        </UserProvider>
    );
}
