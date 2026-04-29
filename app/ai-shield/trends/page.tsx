"use client"

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { cybercrimeData, LiveThreat } from "@/src/lib/cybercrime-data";
import { Article } from "@/src/lib/interfaces/community";
import { 
    Shield, 
    Send,
    AlertTriangle, 
    TrendingUp, 
    Users, 
    Briefcase, 
    CreditCard, 
    ShoppingCart, 
    Home, 
    Scale, 
    Plane, 
    Heart, 
    Calendar, 
    Target, 
    Eye, 
    Brain,
    ArrowUpRight,
    PieChart as PieChartIcon,
    MessageSquare,
    Zap,
    Building2,
    Activity,
    CheckCircle,
    ExternalLink
} from "lucide-react";
import { useUser, UserProvider } from "@/src/context/UserContext";
import { FeedbackButton } from "@/src/components/feedback-button";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/src/components/ui/chart";
import { ChatbotProvider, useChatbotActions } from "@/src/components/chatbot/ChatbotProvider";
import { ChatMessage } from "@/src/components/chat-message";

const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e'];

const getSeverityColor = (severity: string) => {
    switch (severity) {
        case "low": return "bg-green-500/10 text-green-400 border-green-500/20";
        case "medium": return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
        case "high": return "bg-orange-500/10 text-orange-400 border-orange-500/20";
        case "critical": return "bg-red-500/10 text-red-400 border-red-500/20";
        default: return "bg-slate-500/10 text-slate-400 border-slate-500/20";
    }
};

const getCategoryIcon = (category: string) => {
    switch (category) {
        case "benefits": return <Users className="h-5 w-5" />;
        case "employment": return <Briefcase className="h-5 w-5" />;
        case "debt": return <CreditCard className="h-5 w-5" />;
        case "consumer": return <ShoppingCart className="h-5 w-5" />;
        case "housing": return <Home className="h-5 w-5" />;
        case "family": return <Scale className="h-5 w-5" />;
        case "immigration": return <Plane className="h-5 w-5" />;
        case "health": return <Heart className="h-5 w-5" />;
        case "investments": return <TrendingUp className="h-5 w-5" />;
        case "utilities": return <Zap className="h-5 w-5" />;
        case "business": return <Building2 className="h-5 w-5" />;
        default: return <Shield className="h-5 w-5" />;
    }
};

const LiveThreatTicker = ({ threats }: { threats: LiveThreat[] }) => (
    <div className="bg-red-500/10 border-y border-red-500/20 py-3 overflow-hidden whitespace-nowrap mb-12 backdrop-blur-sm">
        <motion.div
            className="flex space-x-12"
            animate={{ x: [0, -1000] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
            {threats.concat(threats).map((threat, idx) => (
                <div key={`${threat.id}-${idx}`} className="flex items-center space-x-3 text-sm text-red-400 font-bold uppercase tracking-wider">
                    <Activity className="h-4 w-4 animate-pulse" />
                    <span>NCSC ADVISORY: {threat.type}</span>
                    <span className="text-gray-500 font-normal">[{threat.time}]</span>
                </div>
            ))}
        </motion.div>
    </div>
);

const TrendsHeader = () => (
    <div className="text-center mb-8">
        <div className="flex flex-col items-center justify-center mb-6">
            <TrendingUp className="h-12 w-12 text-purple-400 mr-3" />
            <div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">Cyber Threat Intelligence</h1>
                <p className="text-slate-400 text-xl max-w-2xl mx-auto">Real-time analysis of criminal vectors targeting UK citizens and infrastructure.</p>
            </div>
        </div>
        <div className="flex items-center justify-center flex-wrap gap-4 mt-4">
            <Badge className="bg-red-600 text-white px-3 py-1"><AlertTriangle className="h-3 w-3 mr-1" />High Alert</Badge>
            <Badge className="bg-blue-600 text-white px-3 py-1"><Calendar className="h-3 w-3 mr-1" />Updated Weekly</Badge>
            <Badge className="bg-green-600 text-white px-3 py-1"><Eye className="h-3 w-3 mr-1" />Real-time Monitoring</Badge>
        </div>
    </div>
);

const CategoryTabs = ({ 
    selectedCategory, 
    onValueChange,
    personalizedCategory 
}: { 
    selectedCategory: string, 
    onValueChange: (value: string) => void,
    personalizedCategory?: string | null
}) => (
    <Tabs value={selectedCategory} onValueChange={onValueChange} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-11 mb-12 bg-slate-800/50 border border-slate-700/50 p-1 h-auto">
            {Object.entries(cybercrimeData).map(([key, data]) => (
                <TabsTrigger key={key} value={key} className="flex flex-col items-center gap-2 p-4 text-slate-400 data-[state=active]:bg-purple-600 data-[state=active]:text-white transition-all duration-300 rounded-md relative group">
                    <div className="p-2 bg-slate-900/50 rounded-lg group-data-[state=active]:bg-white/20">{getCategoryIcon(key)}</div>
                    <span className="text-xs mt-1 hidden sm:block">{data.category.split(" ")[0]}</span>
                    {personalizedCategory === key && (
                        <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                    )}
                </TabsTrigger>
            ))}
        </TabsList>
        {Object.entries(cybercrimeData).map(([key, data]) => (
            <TabsContent key={key} value={key}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <TrendContent data={data} />
                </motion.div>
            </TabsContent>
        ))}
    </Tabs>
);

const TrendContent = ({ data }: { data: any }) => (
    <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <TrendOverview data={data} />
            <div className="grid md:grid-cols-2 gap-8">
                <CommonScams data={data} />
                <PreventionTips data={data} />
            </div>
            <RealExamples data={data} />
        </div>
        <TrendSidebar data={data} />
    </div>
);

const TrendOverview = ({ data }: { data: any }) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 bg-slate-900/50 border-slate-800 backdrop-blur-md">
            <CardHeader>
                <div className="flex items-center justify-between mb-2">
                    <Badge className={getSeverityColor(data.severity)}>{data.severity.toUpperCase()} RISK</Badge>
                </div>
                <CardTitle className="text-white text-3xl font-bold tracking-tight">
                    {data.title}
                </CardTitle>
                <CardDescription className="text-slate-400 text-lg leading-relaxed pt-2">
                    {data.description}
                </CardDescription>
            </CardHeader>
        </Card>
        <Card className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 border-purple-500/20 flex flex-col justify-center items-center text-center p-6 backdrop-blur-md">
            <div className="text-purple-300 text-sm font-bold uppercase tracking-widest mb-2">Threat Growth</div>
            <div className="text-5xl font-black text-white flex items-center gap-2">
                {data.growth.split(' ')[0]}
                <ArrowUpRight className="h-8 w-8 text-red-400" />
            </div>
            <div className="text-slate-400 text-xs mt-3 uppercase font-medium">{data.growth.split(' ').slice(1).join(' ')}</div>
        </Card>
    </div>
);

const CommonScams = ({ data }: { data: any }) => (
    <Card className="bg-slate-900/40 border-slate-800">
        <CardHeader><CardTitle className="text-white flex items-center text-xl"><Target className="h-5 w-5 mr-2 text-red-500" />Attack Vectors</CardTitle></CardHeader>
        <CardContent>
            <div className="space-y-3">
                {data.commonScams.map((scam: string, index: number) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-red-500/5 border border-red-500/10">
                        <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                        <span className="text-sm text-slate-300">{scam}</span>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
);

const PreventionTips = ({ data }: { data: any }) => (
    <Card className="bg-slate-900/40 border-slate-800">
        <CardHeader><CardTitle className="text-white flex items-center text-xl"><Shield className="h-5 w-5 mr-2 text-green-500" />Countermeasures</CardTitle></CardHeader>
        <CardContent>
            <div className="space-y-4">
                {data.preventionTips.map((tip: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                        <p className="text-sm text-slate-400 leading-relaxed">{tip}</p>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
);

const RealExamples = ({ data }: { data: any }) => (
    <Card className="bg-slate-900/40 border-slate-800">
        <CardHeader><CardTitle className="text-white flex items-center text-xl"><Brain className="h-5 w-5 mr-2 text-blue-500" />Case Intelligence</CardTitle></CardHeader>
        <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
                {data.realExamples.map((example: string, index: number) => (
                    <div key={index} className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-xl">
                        <p className="text-slate-300 text-sm font-medium leading-relaxed italic">&quot;{example}&quot;</p>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
);

const TrendSidebar = ({ data }: { data: any }) => (
    <div className="space-y-6">
        <Card className="bg-slate-900/60 border-slate-800">
            <CardHeader><CardTitle className="text-white text-lg flex items-center gap-2"><Users className="h-4 w-4 text-purple-400" /> High-Risk Groups</CardTitle></CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-2">
                    {data.targetDemographics.map((demographic: string, index: number) => (
                        <Badge key={index} variant="secondary" className="bg-purple-500/10 text-purple-300 border-purple-500/20">{demographic}</Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
        <Card className="bg-slate-900/60 border-slate-800">
            <CardHeader><CardTitle className="text-white text-lg flex items-center gap-2"><Activity className="h-4 w-4 text-blue-400" /> Reporting Authority</CardTitle></CardHeader>
            <CardContent>
                <div className="space-y-2">
                    {data.reportingChannels.map((channel: string, index: number) => (
                        <div key={index} className="bg-blue-500/5 border border-blue-500/10 rounded-lg p-3 text-blue-300 text-xs font-semibold uppercase tracking-tight">
                            {channel}
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
        <Card className="bg-red-500/5 border-red-500/20">
            <CardHeader><CardTitle className="text-red-400 text-lg flex items-center gap-2"><AlertTriangle className="h-4 w-4" /> Incident Protocol</CardTitle></CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {[
                        "Immediate cessation of payments",
                        "Comprehensive evidence logging",
                        "Direct channel authentication",
                        "Action Fraud notification",
                        "Financial institution lockout"
                    ].map((step, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-red-200/70 text-xs uppercase font-bold">
                            <div className="h-1 w-1 rounded-full bg-red-500" />
                            {step}
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    </div>
);

const TrendAdvisor = () => {
    const { userName } = useUser();
    const { sendMessage } = useChatbotActions();
    const [query, setQuery] = useState("");
    const [messages, setMessages] = useState<any[]>([]);
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = async (initialQuery?: string) => {
        const text = initialQuery || query;
        if (!text.trim()) return;
        const userMsg = { id: Date.now(), type: 'user', content: text, timestamp: new Date() };
        setMessages(prev => [...prev, userMsg]);
        setQuery("");
        setIsTyping(true);
        
        try {
            const response = await sendMessage(text);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                type: 'assistant',
                content: response.content,
                timestamp: new Date(),
                riskLevel: response.mechanism.confidence > 0.8 ? 'low' : 'medium'
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    useEffect(() => {
        if (userName && messages.length === 0) {
            setMessages([{
                id: 'welcome',
                type: 'assistant',
                content: `Hello **${userName}**, I've loaded your security profile. I can explain how these trends specifically impact your risk level. What would you like to know?`,
                timestamp: new Date()
            }]);
        }
    }, [userName, messages.length]);

    return (
        <Card className="bg-slate-900/60 border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[500px]">
            <CardHeader className="bg-purple-600/10 border-b border-purple-500/20">
                <CardTitle className="text-white flex items-center text-sm">
                    <Brain className="h-4 w-4 mr-2 text-purple-400" />
                    Trend Intelligence Advisor
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
                {messages.length === 0 && (
                    <div className="text-center py-10 opacity-50">
                        <MessageSquare className="h-8 w-8 mx-auto mb-2 text-purple-400" />
                        <p className="text-xs text-slate-400">Ask about current trends, UK risks, or mitigation strategies.</p>
                    </div>
                )}
                {messages.map(msg => <ChatMessage key={msg.id} message={msg} />)}
                {isTyping && <div className="text-[10px] text-purple-400 animate-pulse">AI is analyzing...</div>}
            </CardContent>
            <CardFooter className="p-3 bg-slate-900/80 border-t border-slate-800">
                <div className="flex w-full gap-2">
                    <input 
                        className="flex-1 bg-slate-800 border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
                        placeholder="Ask about these trends..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <Button size="icon" onClick={() => handleSend()} className="bg-purple-600 hover:bg-purple-700">
                        <Send className="h-4 w-4" />
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
};

function TrendsContent() {
  const { dashboardCache } = useUser();
  const [selectedCategory, setSelectedCategory] = useState("benefits");
  const [liveThreats, setLiveThreats] = useState<LiveThreat[]>([]);
  const [liveStats, setLiveStats] = useState<Record<string, number>>({});
  const [communityNews, setCommunityNews] = useState<Article[]>([]);

  // Personalization Logic: Detect highest risk category based on AI Shield Scan
  const personalizedCategory = useMemo(() => {
    const scores = dashboardCache?.fraudAnalysis?.categoryScores;
    if (!scores) return null;

    // Map scan keys to trend keys
    const keyMap: Record<string, string> = {
        'socialEngineering': 'family',
        'identityTheft': 'benefits',
        'financialFraud': 'investments',
        'recruitmentFraud': 'employment'
    };

    const entries = Object.entries(scores);
    if (entries.length === 0) return null;
    
    // Find key with highest score
    const highest = entries.sort((a, b) => b[1] - a[1])[0][0];
    return keyMap[highest] || null;
  }, [dashboardCache]);

  const demographicData = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.values(cybercrimeData).forEach(trend => {
      trend.targetDemographics.forEach(demo => {
        counts[demo] = (counts[demo] || 0) + 1;
      });
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name: name.split(' ')[0], value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, []);

  const authorityData = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.values(cybercrimeData).forEach(trend => {
      trend.reportingChannels.forEach(auth => {
        const name = auth.split(':')[0].split('(')[0].trim();
        counts[name] = (counts[name] || 0) + 1;
      });
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, []);

  const riskDistribution = useMemo(() => {
    const counts = Object.values(cybercrimeData).reduce((acc: any, curr) => {
        acc[curr.severity] = (acc[curr.severity] || 0) + 1;
        return acc;
    }, {});
    return Object.entries(counts).map(([name, value], index) => ({ 
        name: name.toUpperCase(), 
        value,
        fill: COLORS[index % COLORS.length]
    }));
  }, []);

  useEffect(() => {
    const fetchLiveStats = async () => {
        try {
            const response = await fetch('/api/security/trends');
            const data = await response.json();
            setLiveThreats(data.liveThreats || []);
            setLiveStats(data.liveStats || {});
            
            const newsRes = await fetch('/api/community/news');
            const newsData = await newsRes.json();
            const sortedNews = (newsData.articles || []).sort((a: Article, b: Article) => 
                new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
            );
            setCommunityNews(sortedNews);
        } catch (error) {
            console.error("Failed to load live UK data");
        }
    };
    fetchLiveStats();
  }, []);

  useEffect(() => {
    if (personalizedCategory) {
      setSelectedCategory(personalizedCategory);
    }
  }, [personalizedCategory]);

  const chartData = useMemo(() =>
    Object.entries(cybercrimeData).map(([key, data]) => ({
        category: data.category.split(" ")[0],
        // Mix static projection with live reporting counts (multiplied for scale)
        growth: data.numericGrowth + ((liveStats['fraud'] || 0) * 2),
        fullCategory: data.category
    })), [liveStats]
  );

  return (
    <div className="min-h-screen bg-[#020617]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <TrendsHeader />
        <LiveThreatTicker threats={liveThreats} />

        {/* Personalized Intelligence Alert */}
        {personalizedCategory && (
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-12 p-1 rounded-2xl bg-gradient-to-r from-red-500/20 via-purple-500/20 to-blue-500/20 border border-white/10"
            >
                <div className="bg-slate-900/80 backdrop-blur-xl rounded-[14px] p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/30">
                            <AlertTriangle className="h-6 w-6 text-red-500" />
                        </div>
                        <div>
                            <h2 className="text-white font-bold text-lg">Personalized Intelligence Briefing</h2>
                            <p className="text-slate-400 text-sm">Based on your <b>AI Shield Scan</b>, you are currently at elevated risk for <b>{cybercrimeData[personalizedCategory]?.category}</b> vectors.</p>
                        </div>
                    </div>
                    <Button 
                        onClick={() => setSelectedCategory(personalizedCategory)}
                        className="bg-red-600 hover:bg-red-700 text-white whitespace-nowrap"
                    >
                        Analyze My Primary Threat
                    </Button>
                </div>
            </motion.div>
        )}
        
        {/* Phase 1: Macro Intelligence - Visualizing the Velocity of UK Threats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
            <Card className="lg:col-span-2 bg-slate-900/40 border-slate-800 overflow-hidden min-w-0">
                <CardHeader>
                    <CardTitle className="text-white flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2 text-purple-400" />
                        Aggregated Threat Velocity Index
                    </CardTitle>
                    <CardDescription>Year-on-year growth analysis across monitored UK sectors.</CardDescription>
                </CardHeader>
                <CardContent className="h-[350px] w-full pt-6 min-h-0 relative">
                    <ChartContainer className="aspect-auto h-full w-full" config={{
                        growth: { label: "Growth Rate %", color: "oklch(0.627 0.265 303.9)" }
                    }}>
                        <BarChart data={chartData}>
                            <CartesianGrid vertical={false} stroke="#334155" strokeDasharray="3 3" />
                            <XAxis 
                                dataKey="category" 
                                stroke="#94a3b8" 
                                fontSize={10} 
                                tickLine={false} 
                                axisLine={false}
                            />
                            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `+${v}%`} />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="growth" fill="var(--color-growth)" radius={[4, 4, 0, 0]} barSize={40} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>

            {/* Risk Distribution Pie Chart */}
            <Card className="bg-slate-900/40 border-slate-800 min-w-0">
                <CardHeader>
                    <CardTitle className="text-white flex items-center">
                        <PieChartIcon className="h-5 w-5 mr-2 text-orange-400" />
                        Risk Distribution
                    </CardTitle>
                    <CardDescription>Severity spread across monitored categories.</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px] w-full min-h-0 relative">
                    <ResponsiveContainer width="100%" height="100%" minHeight={0}>
                        <PieChart>
                            <Pie
                                data={riskDistribution}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>

        {/* Phase 1.5: Structural Intelligence - Mapping Demographics and Authorities */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
            {/* Demographic Risk Radar */}
            <Card className="bg-slate-900/40 border-slate-800 min-w-0">
                <CardHeader>
                    <CardTitle className="text-white flex items-center">
                        <Users className="h-5 w-5 mr-2 text-purple-400" />
                        Demographic Vulnerability
                    </CardTitle>
                    <CardDescription>Cross-category targeting frequency per group.</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px] w-full min-h-0 relative">
                    <ResponsiveContainer width="100%" height="100%" minHeight={0}>
                        <RadarChart data={demographicData}>
                            <PolarGrid stroke="#334155" />
                            <PolarAngleAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                            <Radar
                                name="Target Load"
                                dataKey="value"
                                stroke="#9333ea"
                                fill="#9333ea"
                                fillOpacity={0.5}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            {/* Authority Coverage Index */}
            <Card className="lg:col-span-2 bg-slate-900/40 border-slate-800 overflow-hidden min-w-0">
                <CardHeader>
                    <CardTitle className="text-white flex items-center">
                        <Scale className="h-5 w-5 mr-2 text-blue-400" />
                        Authority Coverage Matrix
                    </CardTitle>
                    <CardDescription>Frequency of reporting authorities mentioned across threat vectors.</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px] w-full pt-6 min-h-0 relative">
                    <ChartContainer className="aspect-auto h-full w-full" config={{
                        value: { label: "Authority Load", color: "oklch(0.6 0.118 200)" }
                    }}>
                        <BarChart data={authorityData} layout="vertical">
                            <CartesianGrid horizontal={false} stroke="#334155" strokeDasharray="3 3" />
                            <XAxis type="number" hide />
                            <YAxis 
                                dataKey="name" 
                                type="category" 
                                stroke="#94a3b8" 
                                fontSize={10} 
                                width={140}
                                tickLine={false} 
                                axisLine={false}
                            />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="value" fill="var(--color-value)" radius={[0, 4, 4, 0]} barSize={20} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>

        {/* Phase 2: Thematic Deep-Dive - Detailed vector analysis by category */}
        <section className="mb-24">
            <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-1 bg-slate-800" />
                <h2 className="text-sm font-bold text-slate-500 uppercase tracking-[0.2em]">Categorical Analysis</h2>
                <div className="h-px flex-1 bg-slate-800" />
            </div>
            <CategoryTabs 
                selectedCategory={selectedCategory} 
                onValueChange={setSelectedCategory} 
                personalizedCategory={personalizedCategory}
            />
        </section>

        {/* Phase 3: Evidence & Interaction - Real-world articles and AI Consultation */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-24 border-t border-slate-800/50 pt-20">
            <div className="lg:col-span-2 space-y-8">
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-white flex items-center">
                        <Activity className="h-6 w-6 mr-3 text-blue-400" />
                        Situational Intelligence
                    </h2>
                    <p className="text-slate-400 text-sm">Recent field reports and community insights correlating with active trends.</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                    {communityNews.slice(0, 4).map((article) => (
                        <Card key={article.id} className="bg-slate-900/40 border-slate-800 hover:border-blue-500/30 transition-all hover:bg-slate-900/60 group">
                            <CardHeader className="p-5">
                                <Badge variant="secondary" className="w-fit text-[10px] mb-3 bg-slate-800 text-slate-300">{article.source.name}</Badge>
                                <CardTitle className="text-sm text-white line-clamp-2 leading-relaxed group-hover:text-blue-400 transition-colors">{article.title}</CardTitle>
                            </CardHeader>
                            <CardFooter className="p-5 pt-0">
                                <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 flex items-center hover:gap-2 transition-all">
                                    Analyze Report <ExternalLink className="h-3 w-3 ml-1" />
                                </a>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
                {communityNews.length > 4 && (
                    <Button asChild variant="outline" className="w-full border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white transition-all py-6">
                        <Link href="/community">
                            View Full Intelligence Archive
                        </Link>
                    </Button>
                )}
            </div>

            <div className="lg:col-span-1">
                <TrendAdvisor />
            </div>
        </div>
      </div>
      <FeedbackButton />
    </div>
  );
}

export default function CybercrimeTrends() {
    return (
        <UserProvider>
            <ChatbotProvider>
                <TrendsContent />
            </ChatbotProvider>
        </UserProvider>
    );
}