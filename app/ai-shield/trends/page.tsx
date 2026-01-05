"use client"

import Navigation from "@/src/components/Navigation";
import Footer from "@/src/components/Footer";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Alert, AlertDescription } from "@/src/components/ui/alert";
import { DemoModal } from "@/src/components/demo-modal";
import { cybercrimeData } from "@/src/lib/cybercrime-data";
import { Shield, AlertTriangle, TrendingUp, Users, Briefcase, CreditCard, ShoppingCart, Home, Scale, Plane, Heart, ArrowLeft, Calendar, Target, Eye, Brain } from "lucide-react";

const getSeverityColor = (severity: string) => {
    switch (severity) {
        case "low": return "bg-green-100 text-green-800 border-green-200";
        case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
        case "high": return "bg-orange-100 text-orange-800 border-orange-200";
        case "critical": return "bg-red-100 text-red-800 border-red-200";
        default: return "bg-gray-100 text-gray-800 border-gray-200";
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
        default: return <Shield className="h-5 w-5" />;
    }
};

const TrendsHeader = () => (
    <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
            <TrendingUp className="h-12 w-12 text-purple-400 mr-3" />
            <div>
                <h1 className="text-4xl font-bold text-white mb-2">Cybercrime & Fraud Trends 2024</h1>
                <p className="text-gray-300 text-lg">Latest threats across key life areas</p>
            </div>
        </div>
        <div className="flex items-center justify-center space-x-4 mt-4">
            <Badge className="bg-red-600 text-white px-3 py-1"><AlertTriangle className="h-3 w-3 mr-1" />High Alert</Badge>
            <Badge className="bg-blue-600 text-white px-3 py-1"><Calendar className="h-3 w-3 mr-1" />Updated Weekly</Badge>
            <Badge className="bg-green-600 text-white px-3 py-1"><Eye className="h-3 w-3 mr-1" />Real-time Monitoring</Badge>
        </div>
    </div>
);

const CategoryTabs = ({ selectedCategory, onValueChange }: { selectedCategory: string, onValueChange: (value: string) => void }) => (
    <Tabs value={selectedCategory} onValueChange={onValueChange} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 mb-8 bg-white/10 backdrop-blur-lg">
            {Object.entries(cybercrimeData).map(([key, data]) => (
                <TabsTrigger key={key} value={key} className="flex flex-col items-center p-3 text-white data-[state=active]:bg-purple-600">
                    {getCategoryIcon(key)}
                    <span className="text-xs mt-1 hidden sm:block">{data.category.split(" ")[0]}</span>
                </TabsTrigger>
            ))}
        </TabsList>
        {Object.entries(cybercrimeData).map(([key, data]) => (
            <TabsContent key={key} value={key}><TrendContent data={data} categoryKey={key} /></TabsContent>
        ))}
    </Tabs>
);

const TrendContent = ({ data, categoryKey }: { data: any, categoryKey: string }) => (
    <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
            <TrendOverview data={data} categoryKey={categoryKey} />
            <CommonScams data={data} />
            <PreventionTips data={data} />
            <RealExamples data={data} />
        </div>
        <TrendSidebar data={data} />
    </div>
);

const TrendOverview = ({ data, categoryKey }: { data: any, categoryKey: string }) => (
    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
        <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle className="text-white flex items-center text-2xl">
                    {getCategoryIcon(categoryKey)}
                    <span className="ml-3">{data.title}</span>
                </CardTitle>
                <div className="flex space-x-2">
                    <Badge className={getSeverityColor(data.severity)}><AlertTriangle className="h-3 w-3 mr-1" />{data.severity.toUpperCase()}</Badge>
                    <Badge className="bg-blue-100 text-blue-800 border-blue-200"><TrendingUp className="h-3 w-3 mr-1" />{data.growth}</Badge>
                </div>
            </div>
        </CardHeader>
        <CardContent><p className="text-gray-300 text-lg leading-relaxed">{data.description}</p></CardContent>
    </Card>
);

const CommonScams = ({ data }: { data: any }) => (
    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
        <CardHeader><CardTitle className="text-white flex items-center"><Target className="h-5 w-5 mr-2" />Common Scam Types</CardTitle></CardHeader>
        <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
                {data.commonScams.map((scam: string, index: number) => (
                    <Alert key={index} className="bg-red-50 border-red-200">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertDescription className="text-red-800 font-medium">{scam}</AlertDescription>
                    </Alert>
                ))}
            </div>
        </CardContent>
    </Card>
);

const PreventionTips = ({ data }: { data: any }) => (
    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
        <CardHeader><CardTitle className="text-white flex items-center"><Shield className="h-5 w-5 mr-2" />Prevention & Protection</CardTitle></CardHeader>
        <CardContent>
            <div className="space-y-3">
                {data.preventionTips.map((tip: string, index: number) => (
                    <div key={index} className="flex items-start space-x-3">
                        <div className="bg-green-600 rounded-full p-1 mt-0.5"><Shield className="h-3 w-3 text-white" /></div>
                        <p className="text-gray-300">{tip}</p>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
);

const RealExamples = ({ data }: { data: any }) => (
    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
        <CardHeader><CardTitle className="text-white flex items-center"><Brain className="h-5 w-5 mr-2" />Real-World Examples</CardTitle></CardHeader>
        <CardContent>
            <div className="space-y-4">
                {data.realExamples.map((example: string, index: number) => (
                    <div key={index} className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                        <p className="text-yellow-800 font-medium">{example}</p>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
);

const TrendSidebar = ({ data }: { data: any }) => (
    <div className="space-y-6">
        <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader><CardTitle className="text-white text-lg">🎯 Primary Targets</CardTitle></CardHeader>
            <CardContent>
                <div className="space-y-2">
                    {data.targetDemographics.map((demographic: string, index: number) => (
                        <Badge key={index} variant="outline" className="block text-center py-2 text-white border-white/20">{demographic}</Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader><CardTitle className="text-white text-lg">📞 Report Fraud</CardTitle></CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {data.reportingChannels.map((channel: string, index: number) => (
                        <div key={index} className="bg-blue-50 border border-blue-200 rounded p-3">
                            <p className="text-blue-800 font-medium text-sm">{channel}</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader><CardTitle className="text-white text-lg">📊 Quick Stats</CardTitle></CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="flex justify-between items-center"><span className="text-gray-300">Severity Level</span><Badge className={getSeverityColor(data.severity)}>{data.severity.toUpperCase()}</Badge></div>
                    <div className="flex justify-between items-center"><span className="text-gray-300">Growth Rate</span><span className="text-white font-semibold">{data.growth}</span></div>
                    <div className="flex justify-between items-center"><span className="text-gray-300">Common Scams</span><span className="text-white font-semibold">{data.commonScams.length}</span></div>
                    <div className="flex justify-between items-center"><span className="text-gray-300">Target Groups</span><span className="text-white font-semibold">{data.targetDemographics.length}</span></div>
                </div>
            </CardContent>
        </Card>
        <Card className="bg-red-900/20 backdrop-blur-lg border-red-500/20">
            <CardHeader><CardTitle className="text-red-300 text-lg">🚨 If You're Targeted</CardTitle></CardHeader>
            <CardContent>
                <div className="space-y-2 text-sm">
                    <p className="text-red-200">1. Don't panic or make immediate payments</p>
                    <p className="text-red-200">2. Document all communications</p>
                    <p className="text-red-200">3. Contact official agencies directly</p>
                    <p className="text-red-200">4. Report to Action Fraud immediately</p>
                    <p className="text-red-200">5. Inform your bank if money is involved</p>
                </div>
            </CardContent>
        </Card>
    </div>
);

export default function CybercrimeTrends() {
  const [selectedCategory, setSelectedCategory] = useState("benefits");

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <TrendsHeader />
        <CategoryTabs selectedCategory={selectedCategory} onValueChange={setSelectedCategory} />
        <div className="text-center mt-8">
            <Button
              onClick={() => (window.location.href = "/ai-shield")}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 bg-transparent"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Security Check
            </Button>
        </div>
        <DemoModal />
      </div>
      <Footer />
    </main>
  );
}