'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { PhishingScenario } from '@/src/lib/interfaces/data';
import { phishingScenarios } from '@/src/lib/phishing-scenarios';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Alert, AlertDescription } from '@/src/components/ui/alert';
import { Progress } from '@/src/components/ui/progress';
import { CheckCircle, XCircle, HelpCircle, Clock, TrendingUp } from 'lucide-react';

interface PhishingTestProps {
  difficulty?: 'easy' | 'medium' | 'hard' | 'expert';
  category?: string;
  onComplete?: (score: number, total: number, time: number) => void;
}

export default function PhishingTest({ difficulty, category, onComplete }: PhishingTestProps) {
  const [currentScenario, setCurrentScenario] = useState<PhishingScenario | null>(null);
  const [userAnswer, setUserAnswer] = useState<boolean | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showExplanation, setShowExplanation] = useState(false);
  const [gameState, setGameState] = useState<'playing' | 'finished' | 'paused'>('playing');
  const [selectedScenarios, setSelectedScenarios] = useState<PhishingScenario[]>([]);
  const [startTime, setStartTime] = useState<number>(0);

  // Filter scenarios based on difficulty and category
  useEffect(() => {
    let filteredScenarios = phishingScenarios;
    
    if (difficulty) {
      filteredScenarios = filteredScenarios.filter(s => s.difficulty === difficulty);
    }
    
    if (category) {
      filteredScenarios = filteredScenarios.filter(s => s.category === category);
    }
    
    // Shuffle scenarios and take first 10
    const shuffled = filteredScenarios.sort(() => Math.random() - 0.5);
    setSelectedScenarios(shuffled.slice(0, 10));
    setStartTime(Date.now());
  }, [difficulty, category]);

  const handleAnswer = useCallback((answer: boolean) => {
    if (isAnswered) return;
    
    setUserAnswer(answer);
    setIsAnswered(true);
    setShowExplanation(true);
    
    if (answer === currentScenario?.isPhishing) {
      setScore(score + 1);
    }
  }, [isAnswered, currentScenario, score]);

  // Load first scenario
  useEffect(() => {
    if (selectedScenarios.length > 0) {
      setCurrentScenario(selectedScenarios[0]);
    }
  }, [selectedScenarios]);

  // Timer logic
  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0 && !isAnswered) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isAnswered) {
      handleAnswer(false); // Auto-fail if time runs out
    }
  }, [timeLeft, isAnswered, gameState, handleAnswer]);

  const nextQuestion = () => {
    if (currentQuestion < selectedScenarios.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentScenario(selectedScenarios[currentQuestion + 1]);
      setUserAnswer(null);
      setIsAnswered(false);
      setShowExplanation(false);
      setTimeLeft(30);
    } else {
      const totalTime = Date.now() - startTime;
      setGameState('finished');
      if (onComplete) {
        onComplete(score + (userAnswer === currentScenario?.isPhishing ? 1 : 0), selectedScenarios.length, totalTime);
      }
    }
  };

  const resetGame = () => {
    setScore(0);
    setCurrentQuestion(0);
    setUserAnswer(null);
    setIsAnswered(false);
    setShowExplanation(false);
    setTimeLeft(30);
    setGameState('playing');
    setStartTime(Date.now());
    setCurrentScenario(selectedScenarios[0]);
  };

  if (!currentScenario) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading scenarios...</p>
      </div>
    );
  }

  if (gameState === 'finished') {
    const finalScore = score + (userAnswer === currentScenario?.isPhishing ? 1 : 0);
    const percentage = Math.round((finalScore / selectedScenarios.length) * 100);
    
    return (
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-purple-600">Test Complete!</CardTitle>
          <div className="mt-4 flex items-center justify-center gap-4">
            <Badge variant="outline" className="text-lg px-4 py-2">
              Score: {finalScore}/{selectedScenarios.length}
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
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="font-semibold">Excellent</p>
              <p className="text-sm text-gray-600">80-100%</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <TrendingUp className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="font-semibold">Good</p>
              <p className="text-sm text-gray-600">60-79%</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <TrendingUp className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <p className="font-semibold">Needs Improvement</p>
              <p className="text-sm text-gray-600">0-59%</p>
            </div>
          </div>
          
          <div className="flex gap-4 justify-center">
            <Button onClick={resetGame} variant="outline">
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
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-gray-600" />
          <span className={`font-mono font-bold ${timeLeft < 10 ? 'text-red-600' : 'text-gray-700'}`}>
            {timeLeft}s
          </span>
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
            <span className="text-2xl">{currentScenario.icon || '📧'}</span>
            {currentScenario.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">From: {currentScenario.sender}</p>
            <p className="whitespace-pre-wrap">{currentScenario.content}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              onClick={() => handleAnswer(true)}
              disabled={isAnswered}
              className="w-full bg-green-600 hover:bg-green-700 text-white"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              This is Phishing
            </Button>
            <Button
              onClick={() => handleAnswer(false)}
              disabled={isAnswered}
              variant="outline"
              className="w-full border-red-600 text-red-600 hover:bg-red-50"
            >
              <XCircle className="w-5 h-5 mr-2" />
              This is Legitimate
            </Button>
          </div>

          {showExplanation && (
            <Alert>
              <AlertDescription>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded text-white text-sm ${
                      userAnswer === currentScenario.isPhishing ? 'bg-green-600' : 'bg-red-600'
                    }`}>
                      {userAnswer === currentScenario.isPhishing ? 'Correct!' : 'Incorrect'}
                    </span>
                    <span className="text-sm text-gray-600">
                      {currentScenario.isPhishing ? 'This was phishing' : 'This was legitimate'}
                    </span>
                  </div>
                  
                  {currentScenario.redFlags.length > 0 && (
                    <div>
                      <strong className="text-sm">Red Flags:</strong>
                      <ul className="list-disc list-inside text-sm text-gray-700 mt-1">
                        {currentScenario.redFlags.map((flag, index) => (
                          <li key={index}>{flag}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div>
                    <strong className="text-sm">Explanation:</strong>
                    <p className="text-sm text-gray-700 mt-1">{currentScenario.explanation}</p>
                  </div>
                  
                  <div>
                    <strong className="text-sm">Prevention Tips:</strong>
                    <ul className="list-disc list-inside text-sm text-gray-700 mt-1">
                      {currentScenario.preventionTips.map((tip, index) => (
                        <li key={index}>{tip}</li>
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
              {currentQuestion < selectedScenarios.length - 1 ? 'Next Question' : 'Finish Test'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}