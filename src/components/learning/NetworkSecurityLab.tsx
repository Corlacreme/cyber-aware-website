'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Alert, AlertDescription } from '@/src/components/ui/alert';
import { Progress } from '@/src/components/ui/progress';
import { Shield, Wifi, Network, Lock, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface NetworkScenario {
  id: number;
  title: string;
  description: string;
  networkDiagram: string;
  vulnerabilities: string[];
  questions: {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
  difficulty: 'easy' | 'medium' | 'hard';
}

const networkScenarios: NetworkScenario[] = [
  {
    id: 1,
    title: "Home Network Security",
    description: "Analyze this home network setup and identify security vulnerabilities.",
    networkDiagram: `
Internet → Router → Switch → [PC, Laptop, Phone, Smart TV]
                ↓
             Guest WiFi
    `,
    vulnerabilities: [
      "Default router password",
      "No network segmentation",
      "Guest network not isolated",
      "IoT devices on main network"
    ],
    questions: [
      {
        question: "What is the most critical security issue in this setup?",
        options: [
          "Router firmware is outdated",
          "No antivirus on devices",
          "Default admin credentials on router",
          "Weak WiFi password"
        ],
        correctAnswer: 2,
        explanation: "Default admin credentials are the most common attack vector for home routers."
      },
      {
        question: "How should IoT devices be handled for better security?",
        options: [
          "Place them on a separate VLAN",
          "Use the same password for all devices",
          "Disable their WiFi connections",
          "Update firmware monthly"
        ],
        correctAnswer: 0,
        explanation: "Network segmentation through VLANs isolates IoT devices from critical systems."
      }
    ],
    difficulty: 'easy'
  },
  {
    id: 2,
    title: "Corporate Network Analysis",
    description: "Evaluate this corporate network architecture for security weaknesses.",
    networkDiagram: `
Internet → Firewall → DMZ [Web Server, Email Server]
                    ↓
                 Internal LAN [Database Server, Workstations]
                    ↓
                 VPN Concentrator
    `,
    vulnerabilities: [
      "Web server directly accessible from internet",
      "No internal segmentation",
      "VPN without MFA",
      "Database server in same subnet as workstations"
    ],
    questions: [
      {
        question: "What security principle is violated by placing the database server in the same subnet as workstations?",
        options: [
          "Defense in depth",
          "Least privilege",
          "Network segmentation",
          "All of the above"
        ],
        correctAnswer: 3,
        explanation: "This violates multiple security principles by not properly segmenting critical assets."
      },
      {
        question: "What additional security measure should be implemented for the VPN?",
        options: [
          "Strong encryption only",
          "Multi-factor authentication",
          "IP whitelisting only",
          "Rate limiting"
        ],
        correctAnswer: 1,
        explanation: "MFA significantly reduces the risk of compromised VPN credentials."
      }
    ],
    difficulty: 'medium'
  },
  {
    id: 3,
    title: "Cloud Network Security",
    description: "Analyze this cloud infrastructure setup for potential security issues.",
    networkDiagram: `
Internet → Load Balancer → Web Tier [Web Servers]
                           ↓
                        App Tier [App Servers]
                           ↓
                        Data Tier [Database, Storage]
                           ↓
                        Monitoring & Logging
    `,
    vulnerabilities: [
      "No web application firewall",
      "Database accessible from web tier",
      "Inadequate logging",
      "No backup encryption"
    ],
    questions: [
      {
        question: "What is the most effective way to protect the database tier?",
        options: [
          "Network ACLs only",
          "Database encryption and access controls",
          "Regular backups",
          "All of the above"
        ],
        correctAnswer: 3,
        explanation: "Defense in depth requires multiple layers of protection for critical data."
      },
      {
        question: "What security tool should be deployed at the load balancer level?",
        options: [
          "Intrusion Detection System",
          "Web Application Firewall",
          "VPN Gateway",
          "Content Filter"
        ],
        correctAnswer: 1,
        explanation: "WAF protects against common web application attacks at the perimeter."
      }
    ],
    difficulty: 'hard'
  }
];

interface NetworkSecurityLabProps {
  onComplete?: (score: number, total: number) => void;
}

export default function NetworkSecurityLab({ onComplete }: NetworkSecurityLabProps) {
  const [currentScenario, setCurrentScenario] = useState<NetworkScenario | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedScenarios, setSelectedScenarios] = useState<NetworkScenario[]>([]);

  // Shuffle scenarios on component mount
  useEffect(() => {
    const shuffled = [...networkScenarios].sort(() => Math.random() - 0.5);
    setSelectedScenarios(shuffled);
    setCurrentScenario(shuffled[0]);
  }, []);

  const handleAnswer = (answer: number) => {
    if (isAnswered || !currentScenario) return;
    
    const newAnswers = [...userAnswers, answer];
    setUserAnswers(newAnswers);
    setIsAnswered(true);
    setShowExplanation(true);
    
    if (answer === currentScenario.questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < (currentScenario?.questions.length || 0) - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setUserAnswers([]);
      setIsAnswered(false);
      setShowExplanation(false);
    } else {
      // Move to next scenario
      if (scenarioIndex < selectedScenarios.length - 1) {
        setScenarioIndex(scenarioIndex + 1);
        setCurrentScenario(selectedScenarios[scenarioIndex + 1]);
        setCurrentQuestion(0);
        setUserAnswers([]);
        setIsAnswered(false);
        setShowExplanation(false);
      } else {
        setShowResults(true);
        if (onComplete) {
          const totalQuestions = selectedScenarios.reduce((acc, scenario) => acc + scenario.questions.length, 0);
          onComplete(score + (isAnswered && userAnswers[0] === currentScenario?.questions[currentQuestion].correctAnswer ? 1 : 0), totalQuestions);
        }
      }
    }
  };

  const resetLab = () => {
    setScore(0);
    setScenarioIndex(0);
    setCurrentQuestion(0);
    setUserAnswers([]);
    setIsAnswered(false);
    setShowExplanation(false);
    setShowResults(false);
    const shuffled = [...networkScenarios].sort(() => Math.random() - 0.5);
    setSelectedScenarios(shuffled);
    setCurrentScenario(shuffled[0]);
  };

  if (!currentScenario) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading network scenarios...</p>
      </div>
    );
  }

  if (showResults) {
    const totalQuestions = selectedScenarios.reduce((acc, scenario) => acc + scenario.questions.length, 0);
    const finalScore = score + (isAnswered && userAnswers[0] === currentScenario.questions[currentQuestion].correctAnswer ? 1 : 0);
    const percentage = Math.round((finalScore / totalQuestions) * 100);
    
    return (
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-purple-600">Network Security Lab Complete!</CardTitle>
          <div className="mt-4 flex items-center justify-center gap-4">
            <Badge variant="outline" className="text-lg px-4 py-2">
              Score: {finalScore}/{totalQuestions}
            </Badge>
            <Badge variant="outline" className="text-lg px-4 py-2">
              Accuracy: {percentage}%
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <Progress value={percentage} className="h-4" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-green-50 p-4 rounded-lg">
              <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="font-semibold">Network Security Pro</p>
              <p className="text-sm text-gray-600">80-100%</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <Shield className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="font-semibold">Security Analyst</p>
              <p className="text-sm text-gray-600">60-79%</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <p className="font-semibold">Needs Training</p>
              <p className="text-sm text-gray-600">0-59%</p>
            </div>
          </div>
          
          <div className="flex gap-4 justify-center">
            <Button onClick={resetLab} variant="outline">
              Try Again
            </Button>
            <Button onClick={() => window.location.href = '/learn'}>
              Back to Learn
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const currentQuestionData = currentScenario.questions[currentQuestion];
  const totalQuestionsSoFar = selectedScenarios.slice(0, scenarioIndex).reduce((acc, s) => acc + s.questions.length, 0) + currentQuestion + 1;
  const totalAllQuestions = selectedScenarios.reduce((acc, s) => acc + s.questions.length, 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Badge variant="outline">
            Question {totalQuestionsSoFar}/{totalAllQuestions}
          </Badge>
          <Badge variant="secondary">
            {currentScenario.difficulty.toUpperCase()}
          </Badge>
          <Badge variant="default">
            {currentScenario.title}
          </Badge>
        </div>
      </div>

      {/* Progress */}
      <Progress value={(totalQuestionsSoFar / totalAllQuestions) * 100} className="h-2" />

      {/* Score */}
      <div className="text-right">
        <span className="text-2xl font-bold text-purple-600">Score: {score}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scenario Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Network className="w-6 h-6 text-blue-600" />
              {currentScenario.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Description:</h4>
              <p>{currentScenario.description}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Network Diagram:</h4>
              <pre className="text-sm font-mono whitespace-pre-wrap">{currentScenario.networkDiagram}</pre>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Identified Vulnerabilities:</h4>
              <ul className="list-disc list-inside text-sm space-y-1">
                {currentScenario.vulnerabilities.map((vuln, index) => (
                  <li key={index}>{vuln}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Question */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Wifi className="w-6 h-6 text-green-600" />
              Security Analysis Question
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Question:</h4>
                <p>{currentQuestionData.question}</p>
              </div>

              <div className="space-y-3">
                {currentQuestionData.options.map((option, index) => (
                  <Button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={isAnswered}
                    variant={userAnswers[0] === index ? (index === currentQuestionData.correctAnswer ? 'default' : 'destructive') : 'outline'}
                    className={`w-full justify-start ${
                      userAnswers[0] === index ? 
                      (index === currentQuestionData.correctAnswer ? 'bg-green-600 text-white' : 'bg-red-600 text-white') : 
                      'border-gray-300 hover:border-purple-600'
                    }`}
                  >
                    {option}
                  </Button>
                ))}
              </div>

              {showExplanation && (
                <Alert>
                  <AlertDescription>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-white text-sm ${
                          userAnswers[0] === currentQuestionData.correctAnswer ? 'bg-green-600' : 'bg-red-600'
                        }`}>
                          {userAnswers[0] === currentQuestionData.correctAnswer ? 'Correct!' : 'Incorrect'}
                        </span>
                        <span className="text-sm text-gray-600">
                          The correct answer was option {currentQuestionData.correctAnswer + 1}
                        </span>
                      </div>
                      
                      <div>
                        <strong className="text-sm">Explanation:</strong>
                        <p className="text-sm text-gray-700 mt-1">{currentQuestionData.explanation}</p>
                      </div>
                    </div>
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Network Security Best Practices */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-blue-600" />
            Network Security Best Practices
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Segmentation
              </h4>
              <ul className="text-sm space-y-1">
                <li>• Separate critical systems</li>
                <li>• Use VLANs for isolation</li>
                <li>• Implement zero trust</li>
                <li>• Monitor inter-segment traffic</li>
              </ul>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Monitoring
              </h4>
              <ul className="text-sm space-y-1">
                <li>• Deploy IDS/IPS systems</li>
                <li>• Monitor network traffic</li>
                <li>• Set up alerts for anomalies</li>
                <li>• Regular security audits</li>
              </ul>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Wifi className="w-4 h-4" />
                Access Control
              </h4>
              <ul className="text-sm space-y-1">
                <li>• Implement strong authentication</li>
                <li>• Use MFA where possible</li>
                <li>• Apply least privilege principle</li>
                <li>• Regular access reviews</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button onClick={resetLab} variant="outline">
          Reset Lab
        </Button>
        <Button onClick={nextQuestion} disabled={!isAnswered}>
          {scenarioIndex < selectedScenarios.length - 1 || currentQuestion < currentScenario.questions.length - 1 
            ? 'Next Question' 
            : 'Finish Lab'}
        </Button>
      </div>
    </div>
  );
}