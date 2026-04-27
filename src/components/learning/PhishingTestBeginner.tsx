'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Alert, AlertDescription } from '@/src/components/ui/alert';
import { Progress } from '@/src/components/ui/progress';
import { CheckCircle, XCircle, HelpCircle, Clock, TrendingUp } from 'lucide-react';
import { PhishingTestQuestion } from '@/src/lib/data/phishingTest.data';
import { beginnerPhishingScenarios } from '@/src/lib/data/phishingTest.data';

interface PhishingTestBeginnerProps {
  onComplete?: (score: number, total: number, time: number) => void;
}

export default function PhishingTestBeginner({ onComplete }: PhishingTestBeginnerProps) {
  const [currentQuestion, setCurrentQuestion] = useState<PhishingTestQuestion | null>(null);
  const [userAnswer, setUserAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [showExplanation, setShowExplanation] = useState(false);
  const [gameState, setGameState] = useState<'playing' | 'finished' | 'paused'>('playing');
  const [selectedQuestions, setSelectedQuestions] = useState<PhishingTestQuestion[]>([]);
  const [startTime, setStartTime] = useState<number>(0);

  // Initialize with beginner questions
  useEffect(() => {
    // Create beginner questions from scenarios
    const beginnerQuestions: PhishingTestQuestion[] = beginnerPhishingScenarios.map((scenario, index) => ({
      id: index + 1,
      scenario,
      question: "Is this a phishing attempt?",
      options: ["Yes, this is phishing", "No, this is legitimate"],
      correctAnswer: scenario.isPhishing ? 0 : 1,
      explanation: scenario.explanation,
      preventionTips: scenario.preventionTips,
      difficulty: 'beginner'
    }));
    
    // Shuffle and take first 5 for beginner level
    const shuffled = beginnerQuestions.sort(() => Math.random() - 0.5).slice(0, 5);
    setSelectedQuestions(shuffled);
    setCurrentQuestion(shuffled[0]);
    setStartTime(Date.now());
  }, []);

  const handleAnswer = useCallback((answer: number) => {
    if (isAnswered) return;
    
    setUserAnswer(answer);
    setIsAnswered(true);
    setShowExplanation(true);
    
    if (answer === currentQuestion?.correctAnswer) {
      setScore(score + 1);
    }
  }, [isAnswered, currentQuestion, score]);

  // Timer logic
  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0 && !isAnswered) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isAnswered) {
      handleAnswer(1); // Auto-fail if time runs out
    }
  }, [timeLeft, isAnswered, gameState, handleAnswer]);

  const nextQuestion = () => {
    if (questionIndex < selectedQuestions.length - 1) {
      setQuestionIndex(questionIndex + 1);
      setCurrentQuestion(selectedQuestions[questionIndex + 1]);
      setUserAnswer(null);
      setIsAnswered(false);
      setShowExplanation(false);
      setTimeLeft(45);
    } else {
      const totalTime = Date.now() - startTime;
      setGameState('finished');
      if (onComplete) {
        onComplete(score + (userAnswer === currentQuestion?.correctAnswer ? 1 : 0), selectedQuestions.length, totalTime);
      }
    }
  };

  const resetGame = () => {
    setScore(0);
    setQuestionIndex(0);
    setUserAnswer(null);
    setIsAnswered(false);
    setShowExplanation(false);
    setTimeLeft(45);
    setGameState('playing');
    setStartTime(Date.now());
    
    // Reshuffle questions
    const shuffled = [...selectedQuestions].sort(() => Math.random() - 0.5);
    setSelectedQuestions(shuffled);
    setCurrentQuestion(shuffled[0]);
  };

  if (!currentQuestion) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading beginner phishing scenarios...</p>
      </div>
    );
  }

  if (gameState === 'finished') {
    const finalScore = score + (userAnswer === currentQuestion.correctAnswer ? 1 : 0);
    const percentage = Math.round((finalScore / selectedQuestions.length) * 100);
    
    return (
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-purple-600">Beginner Phishing Test Complete!</CardTitle>
          <div className="mt-4 flex items-center justify-center gap-4">
            <Badge variant="outline" className="text-lg px-4 py-2">
              Score: {finalScore}/{selectedQuestions.length}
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
              <p className="font-semibold">Excellent Start</p>
              <p className="text-sm text-gray-600">80-100%</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <TrendingUp className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="font-semibold">Good Progress</p>
              <p className="text-sm text-gray-600">60-79%</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <TrendingUp className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <p className="font-semibold">Keep Learning</p>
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
            Question {questionIndex + 1} of {selectedQuestions.length}
          </Badge>
          <Badge variant="secondary">
            Beginner Level
          </Badge>
          <Badge variant="default">
            {currentQuestion.scenario.category.replace('_', ' ')}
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
      <Progress value={(questionIndex / selectedQuestions.length) * 100} className="h-2" />

      {/* Score */}
      <div className="text-right">
        <span className="text-2xl font-bold text-purple-600">Score: {score}</span>
      </div>

      {/* Scenario Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <span className="text-2xl">📧</span>
            {currentQuestion.scenario.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">From: {currentQuestion.scenario.sender}</p>
            <p className="whitespace-pre-wrap">{currentQuestion.scenario.content}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Context:</p>
            <p>{currentQuestion.scenario.context}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              onClick={() => handleAnswer(0)}
              disabled={isAnswered}
              className="w-full bg-red-600 hover:bg-red-700 text-white"
            >
              <XCircle className="w-5 h-5 mr-2" />
              This is Phishing
            </Button>
            <Button
              onClick={() => handleAnswer(1)}
              disabled={isAnswered}
              variant="outline"
              className="w-full border-green-600 text-green-600 hover:bg-green-50"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              This is Legitimate
            </Button>
          </div>

          {showExplanation && (
            <Alert>
              <AlertDescription>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded text-white text-sm ${
                      userAnswer === currentQuestion.correctAnswer ? 'bg-green-600' : 'bg-red-600'
                    }`}>
                      {userAnswer === currentQuestion.correctAnswer ? 'Correct!' : 'Incorrect'}
                    </span>
                    <span className="text-sm text-gray-600">
                      {currentQuestion.scenario.isPhishing ? 'This was phishing' : 'This was legitimate'}
                    </span>
                  </div>
                  
                  {currentQuestion.scenario.redFlags && currentQuestion.scenario.redFlags.length > 0 && (
                    <div>
                      <strong className="text-sm">Red Flags:</strong>
                      <ul className="list-disc list-inside text-sm text-gray-700 mt-1">
                        {currentQuestion.scenario.redFlags.map((flag, index) => (
                          <li key={index}>{flag}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div>
                    <strong className="text-sm">Explanation:</strong>
                    <p className="text-sm text-gray-700 mt-1">{currentQuestion.explanation}</p>
                  </div>
                  
                  <div>
                    <strong className="text-sm">Prevention Tips:</strong>
                    <ul className="list-disc list-inside text-sm text-gray-700 mt-1">
                      {currentQuestion.preventionTips.map((tip, index) => (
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
              {questionIndex < selectedQuestions.length - 1 ? 'Next Question' : 'Finish Test'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Learning Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <HelpCircle className="w-6 h-6 text-blue-600" />
            Beginner Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Look for Red Flags:</h4>
              <ul className="text-sm space-y-1">
                <li>• Urgent or threatening language</li>
                <li>• Suspicious email addresses</li>
                <li>• Poor grammar and spelling</li>
                <li>• Requests for personal information</li>
              </ul>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Stay Safe:</h4>
              <ul className="text-sm space-y-1">
                <li>• Verify sender identity</li>
                <li>• Don&apos;t click suspicious links</li>
                <li>• Contact organizations directly</li>
                <li>• Trust your instincts</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}