"use client";

import Navigation from "@/src/components/Navigation";
import Footer from "@/src/components/Footer";
import { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { Progress } from "@/src/components/ui/progress";
import { Alert, AlertDescription } from "@/src/components/ui/alert";
import { Label } from "@/src/components/ui/label";
import { Switch } from "@/src/components/ui/switch";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Slider } from "@/src/components/ui/slider";
import { Shield, AlertTriangle, CheckCircle, XCircle, Brain, Mail, Phone, MessageSquare, Video, QrCode, Smartphone, Users, ArrowLeft, TrendingUp, Eye, UserX, PackageSearch, Wifi, DoorOpen, } from "lucide-react";
import { phishingScenarios, type PhishingScenario, } from "@/src/lib/phishing-scenarios";

// Helper functions
const formatCategoryName = (category: string) => {
  return category
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const getCategoryIcon = (category: string) => {
    switch (category) {
        case "traditional": return <Mail className="h-4 w-4" />;
        case "ai_powered": return <Brain className="h-4 w-4" />;
        case "emerging": return <TrendingUp className="h-4 w-4" />;
        case "social_engineering": return <Users className="h-4 w-4" />;
        case "insider_threats": return <UserX className="h-4 w-4" />;
        case "supply_chain_attacks": return <PackageSearch className="h-4 w-4" />;
        case "iot_phishing": return <Wifi className="h-4 w-4" />;
        case "physical_phishing": return <DoorOpen className="h-4 w-4" />;
        default: return <Shield className="h-4 w-4" />;
    }
};

const getTypeIcon = (type: string) => {
    switch (type) {
        case "email": return <Mail className="h-5 w-5" />;
        case "sms": return <MessageSquare className="h-5 w-5" />;
        case "call": return <Phone className="h-5 w-5" />;
        case "social": return <Users className="h-5 w-5" />;
        case "video": return <Video className="h-5 w-5" />;
        case "qr": return <QrCode className="h-5 w-5" />;
        case "app": return <Smartphone className="h-5 w-5" />;
        case "website": return <Eye className="h-5 w-5" />;
        default: return <Shield className="h-5 w-5" />;
    }
};

const getScoreColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600";
    if (percentage >= 70) return "text-yellow-600";
    if (percentage >= 50) return "text-orange-600";
    return "text-red-600";
};

const getRiskLevel = (percentage: number) => {
    if (percentage >= 90) return { level: "Low Risk", color: "bg-green-100 text-green-800" };
    if (percentage >= 70) return { level: "Medium Risk", color: "bg-yellow-100 text-yellow-800" };
    if (percentage >= 50) return { level: "High Risk", color: "bg-orange-100 text-orange-800" };
    return { level: "Critical Risk", color: "bg-red-100 text-red-800" };
};

// Component for the Test Setup Screen
function PhishingTestSetup({ onStartTest }: { onStartTest: (scenarios: PhishingScenario[]) => void }) {
  const [randomize, setRandomize] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["all"]);
  const [numScenarios, setNumScenarios] = useState(10);

  const allCategories = useMemo(
    () => [...Array.from(new Set(phishingScenarios.map((s) => s.category)))],
    []
  );

  const handleCategoryChange = (category: string, checked: boolean) => {
    if (category === "all") {
      setSelectedCategories(checked ? ["all"] : []);
    } else {
      let newCategories = selectedCategories.includes("all") ? [] : [...selectedCategories];
      if (checked) {
        newCategories.push(category);
      } else {
        newCategories = newCategories.filter((c) => c !== category);
      }

      if (newCategories.length === allCategories.length || newCategories.length === 0) {
        setSelectedCategories(["all"]);
      } else {
        setSelectedCategories(newCategories);
      }
    }
  };

  const maxScenarios = useMemo(() => {
    if (selectedCategories.includes("all")) {
      return phishingScenarios.length;
    }
    return phishingScenarios.filter((s) => selectedCategories.includes(s.category)).length;
  }, [selectedCategories]);

  useEffect(() => {
    if (numScenarios > maxScenarios) {
      setNumScenarios(maxScenarios);
    }
  }, [maxScenarios, numScenarios]);

  const handleStartTest = () => {
    let scenarios;
    if (selectedCategories.includes("all")) {
      scenarios = [...phishingScenarios];
    } else {
      scenarios = phishingScenarios.filter((s) => selectedCategories.includes(s.category));
    }

    if (randomize) {
      scenarios.sort(() => Math.random() - 0.5);
    }
    
    onStartTest(scenarios.slice(0, numScenarios));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Advanced Phishing Detection Test
        </h1>
        <p className="text-gray-600 text-lg">
          Customize your test to focus on specific threats.
        </p>
      </div>
      <Card>
        <CardHeader><CardTitle>Test Options</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <Label htmlFor="randomize-switch">Randomize Scenarios</Label>
            <Switch id="randomize-switch" checked={randomize} onCheckedChange={setRandomize} />
          </div>
          <div className="space-y-2">
            <Label>Category</Label>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="all" checked={selectedCategories.includes("all")} onCheckedChange={(checked) => handleCategoryChange("all", !!checked)} />
                <Label htmlFor="all">All</Label>
              </div>
              {allCategories.map((cat) => (
                <div key={cat} className="flex items-center space-x-2">
                  <Checkbox id={cat} checked={selectedCategories.includes("all") || selectedCategories.includes(cat)} onCheckedChange={(checked) => handleCategoryChange(cat, !!checked)} disabled={selectedCategories.includes("all")} />
                  <Label htmlFor={cat}>{formatCategoryName(cat)}</Label>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="num-scenarios-slider">Number of Scenarios: {numScenarios}</Label>
            <Slider
              id="num-scenarios-slider"
              min={1}
              max={maxScenarios > 0 ? maxScenarios : 1}
              step={1}
              value={[numScenarios]}
              onValueChange={(value) => setNumScenarios(value[0])}
            />
          </div>
          <Button onClick={handleStartTest} className="w-full bg-blue-600 hover:bg-blue-700" disabled={maxScenarios === 0}>Start Test</Button>
        </CardContent>
      </Card>
    </div>
  );
}

// Main PhishingTest component
export default function PhishingTest() {
  const [testStarted, setTestStarted] = useState(false);
  const [scenariosForTest, setScenariosForTest] = useState<PhishingScenario[]>([]);

  const handleStartTest = (scenarios: PhishingScenario[]) => {
    setScenariosForTest(scenarios);
    setTestStarted(true);
  }

  const handleResetTest = () => {
    setTestStarted(false);
    setScenariosForTest([]);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navigation />
      <div className="container mx-auto px-4 py-20">
        {!testStarted ? (
          <PhishingTestSetup onStartTest={handleStartTest} />
        ) : (
          <PhishingTestRunner scenarios={scenariosForTest} onReset={handleResetTest} />
        )}
      </div>
      <Footer />
    </main>
  );
}

// Component for Running the test
function PhishingTestRunner({scenarios, onReset}: {scenarios: PhishingScenario[], onReset: () => void}) {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [userAnswers, setUserAnswers] = useState<boolean[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [testComplete, setTestComplete] = useState(false);
  const [score, setScore] = useState(0);
  const [categoryScores, setCategoryScores] = useState<Record<string, { correct: number; total: number }>>({});
  
  const scenario = scenarios[currentScenario];
  const progress = scenarios.length > 0 ? ((currentScenario + 1) / scenarios.length) * 100 : 0;

  const handleAnswer = (answer: boolean) => {
    const newAnswers = [...userAnswers, answer];
    setUserAnswers(newAnswers);
    const isCorrect = answer === scenario.isPhishing;
    if (isCorrect) {
      setScore(score + 1);
    }
    const category = scenario.category;
    setCategoryScores((prev) => ({
      ...prev,
      [category]: {
        correct: (prev[category]?.correct || 0) + (isCorrect ? 1 : 0),
        total: (prev[category]?.total || 0) + 1,
      },
    }));
    setShowExplanation(true);
  };

  const nextScenario = () => {
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1);
      setShowExplanation(false);
    } else {
      setTestComplete(true);
    }
  };
  
  if(testComplete) {
    return <PhishingTestResult score={score} totalScenarios={scenarios.length} categoryScores={categoryScores} onReset={onReset} />
  }

  return (
    <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Advanced Phishing Detection Test</h1>
            <p className="text-gray-600 text-lg">Test your ability to identify modern cyber threats</p>
        </div>
        <Card className="mb-6">
            <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Progress</span>
                    <span className="text-sm text-gray-600">{currentScenario + 1} of {scenarios.length}</span>
                </div>
                <Progress value={progress} className="h-2" />
            </CardContent>
        </Card>
        <Card className="border-2">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center text-xl">
                        {getTypeIcon(scenario.type)}
                        <span className="ml-3">{scenario.title}</span>
                    </CardTitle>
                    <div className="flex space-x-2">
                        <Badge className="bg-purple-100 text-purple-800">
                            {getCategoryIcon(scenario.category)}
                            <span className="ml-1 capitalize">{formatCategoryName(scenario.category)}</span>
                        </Badge>
                        <Badge className={`${
                            scenario.difficulty === "easy" ? "bg-green-100 text-green-800"
                            : scenario.difficulty === "medium" ? "bg-yellow-100 text-yellow-800"
                            : scenario.difficulty === "hard" ? "bg-orange-100 text-orange-800"
                            : "bg-red-100 text-red-800"
                        }`}>{scenario.difficulty}</Badge>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    <Alert className="bg-blue-50 border-blue-200">
                        <Eye className="h-4 w-4" />
                        <AlertDescription><strong>Context:</strong> {scenario.context}</AlertDescription>
                    </Alert>
                    <div><h4 className="font-semibold mb-2">From: {scenario.sender}</h4></div>
                    <div className="bg-gray-50 p-4 rounded-lg border">
                        <p className="text-gray-800 leading-relaxed">{scenario.content}</p>
                    </div>
                    {scenario.aiTechnique && (
                    <Alert className="bg-purple-50 border-purple-200">
                        <Brain className="h-4 w-4" />
                        <AlertDescription><strong>AI Technique:</strong> {scenario.aiTechnique}</AlertDescription>
                    </Alert>
                    )}
                    {!showExplanation && (
                    <div className="text-center space-y-4">
                        <h3 className="text-xl font-semibold">Is this a phishing attempt?</h3>
                        <div className="flex justify-center space-x-4">
                            <Button onClick={() => handleAnswer(true)} className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
                                <XCircle className="h-5 w-5 mr-2" /> Yes, it's phishing
                            </Button>
                            <Button onClick={() => handleAnswer(false)} className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                                <CheckCircle className="h-5 w-5 mr-2" /> No, it's legitimate
                            </Button>
                        </div>
                    </div>
                    )}
                    {showExplanation && (
                    <div className="space-y-4">
                        <Alert className={`${userAnswers[currentScenario] === scenario.isPhishing ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
                            {userAnswers[currentScenario] === scenario.isPhishing ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                            <AlertDescription>
                                <strong>{userAnswers[currentScenario] === scenario.isPhishing ? "Correct!" : "Incorrect."}</strong> This is {scenario.isPhishing ? "a phishing attempt" : "legitimate communication"}.
                            </AlertDescription>
                        </Alert>
                        <div className="bg-blue-50 p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Explanation:</h4>
                            <p className="text-gray-700 mb-4">{scenario.explanation}</p>
                            {scenario.redFlags.length > 0 && (
                            <div className="mb-4">
                                <h5 className="font-medium mb-2">🚩 Red Flags:</h5>
                                <ul className="list-disc list-inside space-y-1">
                                    {scenario.redFlags.map((flag, index) => (<li key={index} className="text-sm text-gray-600">{flag}</li>))}
                                </ul>
                            </div>
                            )}
                            <div>
                                <h5 className="font-medium mb-2">🛡️ Prevention Tips:</h5>
                                <ul className="list-disc list-inside space-y-1">
                                    {scenario.preventionTips.map((tip, index) => (<li key={index} className="text-sm text-gray-600">{tip}</li>))}
                                </ul>
                            </div>
                        </div>
                        <div className="text-center">
                            <Button onClick={nextScenario} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                                {currentScenario < scenarios.length - 1 ? "Next Scenario" : "View Results"}
                            </Button>
                        </div>
                    </div>
                    )}
                </div>
            </CardContent>
        </Card>
        <div className="text-center mt-6">
            <Button onClick={onReset} variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Options
            </Button>
        </div>
    </div>
  );
}

function PhishingTestResult({score, totalScenarios, categoryScores, onReset} : {score: number, totalScenarios: number, categoryScores: Record<string, { correct: number; total: number }>, onReset: () => void}) {
    const finalPercentage = Math.round((score / totalScenarios) * 100);
    const riskAssessment = getRiskLevel(finalPercentage);
    
    return (
        <div className="max-w-4xl mx-auto">
        <Card className="border-2">
            <CardHeader className="text-center">
            <CardTitle className="text-3xl flex items-center justify-center">
                <Shield className="h-8 w-8 mr-3 text-blue-600" />
                Phishing Test Complete!
            </CardTitle>
            </CardHeader>
            <CardContent>
            <div className="text-center mb-8">
                <div className={`text-6xl font-bold mb-4 ${getScoreColor(finalPercentage)}`}>{finalPercentage}%</div>
                <Badge className={`text-lg px-4 py-2 ${riskAssessment.color}`}>{riskAssessment.level}</Badge>
                <p className="text-gray-600 mt-4 text-lg">
                You correctly identified {score} out of {totalScenarios} scenarios
                </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Card>
                <CardHeader><CardTitle className="text-lg">Performance by Category</CardTitle></CardHeader>
                <CardContent>
                    <div className="space-y-4">
                    {Object.entries(categoryScores).map(([category, scores]) => {
                        const percentage = Math.round((scores.correct / scores.total) * 100);
                        return (
                        <div key={category} className="flex items-center justify-between">
                            <div className="flex items-center">
                            {getCategoryIcon(category)}
                            <span className="ml-2 capitalize">{formatCategoryName(category)}</span>
                            </div>
                            <div className="flex items-center">
                            <span className={`font-semibold ${getScoreColor(percentage)}`}>{percentage}%</span>
                            <span className="text-gray-500 ml-2">({scores.correct}/{scores.total})</span>
                            </div>
                        </div>
                        );
                    })}
                    </div>
                </CardContent>
                </Card>
                <Card>
                <CardHeader><CardTitle className="text-lg">Personalized Recommendations</CardTitle></CardHeader>
                <CardContent>
                <div className="space-y-3">
                    {finalPercentage < 70 && (
                        <Alert className="bg-red-50 border-red-200">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertDescription>
                            <strong>High Priority:</strong> Consider additional cybersecurity training to improve your overall score.
                        </AlertDescription>
                        </Alert>
                    )}
                    {categoryScores.ai_powered &&
                        (categoryScores.ai_powered.correct / categoryScores.ai_powered.total) < 0.7 && (
                        <Alert className="bg-orange-50 border-orange-200">
                            <Brain className="h-4 w-4" />
                            <AlertDescription>
                            <strong>AI Threats:</strong> You seem to struggle with AI-powered threats. Learn more about deepfakes and AI-generated content.
                            </AlertDescription>
                        </Alert>
                        )}
                    {categoryScores.social_engineering &&
                        (categoryScores.social_engineering.correct / categoryScores.social_engineering.total) < 0.7 && (
                        <Alert className="bg-yellow-50 border-yellow-200">
                            <Users className="h-4 w-4" />
                            <AlertDescription>
                            <strong>Social Engineering:</strong> Be more cautious of emotional manipulation and urgent requests.
                            </AlertDescription>
                        </Alert>
                        )}
                    <Alert className="bg-blue-50 border-blue-200">
                        <Shield className="h-4 w-4" />
                        <AlertDescription>
                        <strong>General Tip:</strong> Always verify suspicious communications through official channels.
                        </AlertDescription>
                    </Alert>
                    </div>
                </CardContent>
                </Card>
            </div>
            <div className="text-center space-y-4">
                <Button onClick={onReset} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                Take Test Again
                </Button>
                <div>
                <Button onClick={() => (window.location.href = "/ai-shield")} variant="outline" className="mr-4">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Security Check
                </Button>
                <Button onClick={() => (window.location.href = "/dashboard")} variant="outline">
                    View Security Dashboard
                </Button>
                </div>
            </div>
            </CardContent>
        </Card>
        </div>
    );
}
