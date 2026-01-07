'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Alert, AlertDescription } from '@/src/components/ui/alert';
import { Progress } from '@/src/components/ui/progress';
import { CheckCircle, XCircle, Users, Brain, Zap } from 'lucide-react';

interface SocialEngineeringScenario {
  id: number;
  title: string;
  scenario: string;
  context: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  redFlags: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'pretexting' | 'baiting' | 'quid_pro_quo' | 'tailgating' | 'impersonation';
}

const socialEngineeringScenarios: SocialEngineeringScenario[] = [
  {
    id: 1,
    title: "The Urgent IT Request",
    scenario: "You receive an email from 'IT Support' stating: 'Your computer has been infected with a virus. Click this link to download the security patch: http://security-patch.company.com'",
    context: "Working in your office, you get an unexpected email",
    options: [
      "Click the link immediately to protect your computer",
      "Forward the email to your manager for approval",
      "Call IT department using the official phone number from the company directory",
      "Ignore the email as it seems suspicious"
    ],
    correctAnswer: 2,
    explanation: "Legitimate IT departments will never send security patches via email links. Always verify through official channels.",
    redFlags: ["Urgent security threats", "Suspicious links", "Generic sender", "No prior notice"],
    difficulty: "easy",
    category: "impersonation"
  },
  {
    id: 2,
    title: "The Office Visitor",
    scenario: "A person in a 'contractor' uniform approaches you at the office entrance, asking to use your badge to access the server room 'for a quick check'. They seem familiar with the building.",
    context: "Entering your office building",
    options: [
      "Hand over your badge and let them in",
      "Ask them to show their ID and verify with security",
      "Tell them you don't have access to that area",
      "Accompany them and use your badge to grant access"
    ],
    correctAnswer: 1,
    explanation: "Never share your access badge. Always verify identities and request purposes through official channels.",
    redFlags: ["Unfamiliar person", "Generic uniform", "Urgent requests", "No official verification"],
    difficulty: "medium",
    category: "tailgating"
  },
  {
    id: 3,
    title: "The Charity Donation",
    scenario: "You receive a text message: 'Help! My child is sick. Can you send £50 to this number? I'll pay you back tomorrow. - Sarah'",
    context: "Text message from someone you know",
    options: [
      "Send the money immediately to help",
      "Call Sarah directly to verify the request",
      "Send a smaller amount as a test",
      "Ignore and report the message"
    ],
    correctAnswer: 1,
    explanation: "Even if it's someone you know, always verify financial requests through a separate communication channel.",
    redFlags: ["Urgent financial request", "Emotional manipulation", "Unusual request method", "No prior discussion"],
    difficulty: "hard",
    category: "pretexting"
  },
  {
    id: 4,
    title: "The Free Gift",
    scenario: "You get an email: 'Congratulations! You've won a free iPhone. Click here to claim your prize: [suspicious link] We just need your name, address, and credit card for shipping.'",
    context: "Unexpected email in your inbox",
    options: [
      "Click the link and provide the information",
      "Forward to friends to see if they also won",
      "Delete the email as it's likely a scam",
      "Respond with your personal information to claim the prize"
    ],
    correctAnswer: 2,
    explanation: "Legitimate companies don't ask for personal information to claim 'free' prizes. This is classic baiting.",
    redFlags: ["Unexpected prize", "Personal information request", "Suspicious link", "Too good to be true"],
    difficulty: "easy",
    category: "baiting"
  },
  {
    id: 5,
    title: "The Technical Support Call",
    scenario: "You receive a call from someone claiming to be Microsoft Support: 'We've detected malware on your computer. I can help you clean it remotely. Please download TeamViewer and give me access.'",
    context: "Phone call while working",
    options: [
      "Download TeamViewer and grant remote access",
      "Provide your password over the phone",
      "Hang up and call Microsoft support directly",
      "Follow their instructions to clean your computer"
    ],
    correctAnswer: 2,
    explanation: "Microsoft never makes unsolicited support calls. Always contact official support through verified channels.",
    redFlags: ["Unsolicited tech support", "Remote access request", "Urgent computer problems", "Not through official channels"],
    difficulty: "medium",
    category: "impersonation"
  }
];

interface SocialEngineeringGameProps {
  onComplete?: (score: number, total: number) => void;
}

export default function SocialEngineeringGame({ onComplete }: SocialEngineeringGameProps) {
  const [currentScenario, setCurrentScenario] = useState<SocialEngineeringScenario | null>(null);
  const [userAnswer, setUserAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedScenarios, setSelectedScenarios] = useState<SocialEngineeringScenario[]>([]);

  // Shuffle scenarios on component mount
  useEffect(() => {
    const shuffled = [...socialEngineeringScenarios].sort(() => Math.random() - 0.5);
    setSelectedScenarios(shuffled);
    setCurrentScenario(shuffled[0]);
  }, []);

  const handleAnswer = (answer: number) => {
    setUserAnswer(answer);
    setIsAnswered(true);
    setShowExplanation(true);
    
    if (answer === currentScenario?.correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < selectedScenarios.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentScenario(selectedScenarios[currentQuestion + 1]);
      setUserAnswer(null);
      setIsAnswered(false);
      setShowExplanation(false);
    } else {
      if (onComplete) {
        onComplete(score + (userAnswer === currentScenario?.correctAnswer ? 1 : 0), selectedScenarios.length);
      }
    }
  };

  const resetGame = () => {
    setScore(0);
    setCurrentQuestion(0);
    setUserAnswer(null);
    setIsAnswered(false);
    setShowExplanation(false);
    const shuffled = [...socialEngineeringScenarios].sort(() => Math.random() - 0.5);
    setSelectedScenarios(shuffled);
    setCurrentScenario(shuffled[0]);
  };

  if (!currentScenario) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading scenarios...</p>
      </div>
    );
  }

  const getIconForCategory = (category: string) => {
    const icons = {
      'pretexting': '🎭',
      'baiting': '🎣',
      'quid_pro_quo': '🤝',
      'tailgating': '👥',
      'impersonation': '🎭'
    };
    return icons[category as keyof typeof icons] || '🎭';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Badge variant="outline">
            Question {currentQuestion + 1} of {selectedScenarios.length}
          </Badge>
          <Badge variant="secondary">
            {currentScenario.category.replace('_', ' ')}
          </Badge>
          <Badge variant="default">
            {currentScenario.difficulty.toUpperCase()}
          </Badge>
        </div>
      </div>

      {/* Progress */}
      <Progress value={(currentQuestion / selectedScenarios.length) * 100} className="h-2" />

      {/* Score */}
      <div className="text-right">
        <span className="text-2xl font-bold text-purple-600">Score: {score}</span>
      </div>

      {/* Scenario Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <span className="text-2xl">{getIconForCategory(currentScenario.category)}</span>
            {currentScenario.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-2 font-semibold">Scenario:</p>
            <p className="whitespace-pre-wrap">{currentScenario.scenario}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-2 font-semibold">Context:</p>
            <p>{currentScenario.context}</p>
          </div>

          <div className="space-y-3">
            {currentScenario.options.map((option, index) => (
              <Button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={isAnswered}
                variant={userAnswer === index ? (index === currentScenario.correctAnswer ? 'default' : 'destructive') : 'outline'}
                className={`w-full justify-start ${
                  userAnswer === index ? 
                  (index === currentScenario.correctAnswer ? 'bg-green-600 text-white' : 'bg-red-600 text-white') : 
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
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded text-white text-sm ${
                      userAnswer === currentScenario.correctAnswer ? 'bg-green-600' : 'bg-red-600'
                    }`}>
                      {userAnswer === currentScenario.correctAnswer ? 'Correct!' : 'Incorrect'}
                    </span>
                    <span className="text-sm text-gray-600">
                      The correct answer was option {currentScenario.correctAnswer + 1}
                    </span>
                  </div>
                  
                  <div>
                    <strong className="text-sm">Explanation:</strong>
                    <p className="text-sm text-gray-700 mt-1">{currentScenario.explanation}</p>
                  </div>
                  
                  <div>
                    <strong className="text-sm">Red Flags:</strong>
                    <ul className="list-disc list-inside text-sm text-gray-700 mt-1">
                      {currentScenario.redFlags.map((flag, index) => (
                        <li key={index}>{flag}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          )}

          <div className="flex justify-between">
            <Button onClick={resetGame} variant="outline">
              Reset
            </Button>
            <Button onClick={nextQuestion} disabled={!isAnswered}>
              {currentQuestion < selectedScenarios.length - 1 ? 'Next Question' : 'Finish Game'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}