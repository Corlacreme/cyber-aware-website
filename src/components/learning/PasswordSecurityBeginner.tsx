'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Alert, AlertDescription } from '@/src/components/ui/alert';
import { Progress } from '@/src/components/ui/progress';
import { CheckCircle, XCircle, Lock, Shield, Key } from 'lucide-react';
import { PasswordSecurityQuestion, PasswordScenario } from '@/src/lib/data/passwordSecurity.data';
import { passwordSecurityQuestions, passwordScenarios, passwordBestPractices } from '@/src/lib/data/passwordSecurity.data';

interface PasswordSecurityBeginnerProps {
  onComplete?: (score: number, total: number) => void;
}

export default function PasswordSecurityBeginner({ onComplete }: PasswordSecurityBeginnerProps) {
  const [currentQuestion, setCurrentQuestion] = useState<PasswordSecurityQuestion | null>(null);
  const [currentScenario, setCurrentScenario] = useState<PasswordScenario | null>(null);
  const [userAnswer, setUserAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [gameState, setGameState] = useState<'questions' | 'scenarios' | 'finished'>('questions');
  const [selectedQuestions, setSelectedQuestions] = useState<PasswordSecurityQuestion[]>([]);
  const [selectedScenarios, setSelectedScenarios] = useState<PasswordScenario[]>([]);

  // Initialize with beginner content
  useEffect(() => {
    // Select beginner questions and scenarios
    const beginnerQuestions = passwordSecurityQuestions.filter(q => q.difficulty === 'beginner');
    const beginnerScenarios = passwordScenarios.filter(s => s.difficulty === 'beginner');
    
    // Shuffle and select
    const shuffledQuestions = beginnerQuestions.sort(() => Math.random() - 0.5).slice(0, 3);
    const shuffledScenarios = beginnerScenarios.sort(() => Math.random() - 0.5).slice(0, 2);
    
    setSelectedQuestions(shuffledQuestions);
    setSelectedScenarios(shuffledScenarios);
    setCurrentQuestion(shuffledQuestions[0]);
  }, []);

  const handleAnswer = (answer: number) => {
    if (isAnswered) return;
    
    setUserAnswer(answer);
    setIsAnswered(true);
    setShowExplanation(true);
    
    if (answer === currentQuestion?.correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextContent = () => {
    if (gameState === 'questions') {
      if (questionIndex < selectedQuestions.length - 1) {
        setQuestionIndex(questionIndex + 1);
        setCurrentQuestion(selectedQuestions[questionIndex + 1]);
        setUserAnswer(null);
        setIsAnswered(false);
        setShowExplanation(false);
      } else {
        setGameState('scenarios');
        setCurrentScenario(selectedScenarios[0]);
        setQuestionIndex(0);
      }
    } else if (gameState === 'scenarios') {
      if (questionIndex < selectedScenarios.length - 1) {
        setQuestionIndex(questionIndex + 1);
        setCurrentScenario(selectedScenarios[questionIndex + 1]);
        setUserAnswer(null);
        setIsAnswered(false);
        setShowExplanation(false);
      } else {
        setGameState('finished');
        if (onComplete) {
          onComplete(score, selectedQuestions.length + selectedScenarios.length);
        }
      }
    }
  };

  const resetGame = () => {
    setScore(0);
    setQuestionIndex(0);
    setUserAnswer(null);
    setIsAnswered(false);
    setShowExplanation(false);
    setGameState('questions');
    
    // Reshuffle content
    const shuffledQuestions = passwordSecurityQuestions
      .filter(q => q.difficulty === 'beginner')
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const shuffledScenarios = passwordScenarios
      .filter(s => s.difficulty === 'beginner')
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    
    setSelectedQuestions(shuffledQuestions);
    setSelectedScenarios(shuffledScenarios);
    setCurrentQuestion(shuffledQuestions[0]);
    setCurrentScenario(null);
  };

  if (gameState === 'finished') {
    const totalQuestions = selectedQuestions.length + selectedScenarios.length;
    const percentage = Math.round((score / totalQuestions) * 100);
    
    return (
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-purple-600">Password Security Test Complete!</CardTitle>
          <div className="mt-4 flex items-center justify-center gap-4">
            <Badge variant="outline" className="text-lg px-4 py-2">
              Score: {score}/{totalQuestions}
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
              <p className="font-semibold">Password Pro</p>
              <p className="text-sm text-gray-600">80-100%</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <Shield className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="font-semibold">Security Conscious</p>
              <p className="text-sm text-gray-600">60-79%</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <p className="font-semibold">Keep Learning</p>
              <p className="text-sm text-gray-600">0-59%</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Password Security Tips:</h3>
            {passwordBestPractices.map((practice, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">{practice.category}</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                  {practice.practices.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-purple-600" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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

  if (gameState === 'questions') {
    if (!currentQuestion) {
      return (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading password security questions...</p>
        </div>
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
              Password Security
            </Badge>
            <Badge variant="default">
              Beginner Level
            </Badge>
          </div>
        </div>

        {/* Progress */}
        <Progress value={((questionIndex + 1) / selectedQuestions.length) * 100} className="h-2" />

        {/* Score */}
        <div className="text-right">
          <span className="text-2xl font-bold text-purple-600">Score: {score}</span>
        </div>

        {/* Question Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Key className="w-6 h-6 text-blue-600" />
              {currentQuestion.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={isAnswered}
                  variant={userAnswer === index ? (index === currentQuestion.correctAnswer ? 'default' : 'destructive') : 'outline'}
                  className={`w-full justify-start ${
                    userAnswer === index ? 
                    (index === currentQuestion.correctAnswer ? 'bg-green-600 text-white' : 'bg-red-600 text-white') : 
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
                        userAnswer === currentQuestion.correctAnswer ? 'bg-green-600' : 'bg-red-600'
                      }`}>
                        {userAnswer === currentQuestion.correctAnswer ? 'Correct!' : 'Incorrect'}
                      </span>
                      <span className="text-sm text-gray-600">
                        The correct answer was option {currentQuestion.correctAnswer + 1}
                      </span>
                    </div>
                    
                    <div>
                      <strong className="text-sm">Explanation:</strong>
                      <p className="text-sm text-gray-700 mt-1">{currentQuestion.explanation}</p>
                    </div>
                    
                    <div>
                      <strong className="text-sm">Tips:</strong>
                      <ul className="list-disc list-inside text-sm text-gray-700 mt-1">
                        {currentQuestion.tips.map((tip, index) => (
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
              <Button onClick={nextContent} disabled={!isAnswered}>
                {questionIndex < selectedQuestions.length - 1 ? 'Next Question' : 'Continue to Scenarios'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (gameState === 'scenarios') {
    if (!currentScenario) {
      return (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading password scenarios...</p>
        </div>
      );
    }

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Badge variant="outline">
              Scenario {questionIndex + 1} of {selectedScenarios.length}
            </Badge>
            <Badge variant="secondary">
              Password Analysis
            </Badge>
            <Badge variant="default">
              Beginner Level
            </Badge>
          </div>
        </div>

        {/* Progress */}
        <Progress value={((questionIndex + 1) / selectedScenarios.length) * 100} className="h-2" />

        {/* Score */}
        <div className="text-right">
          <span className="text-2xl font-bold text-purple-600">Score: {score}</span>
        </div>

        {/* Scenario Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Lock className="w-6 h-6 text-purple-600" />
              {currentScenario.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Description:</h4>
              <p>{currentScenario.description}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Password Example:</h4>
              <div className="bg-white p-3 rounded border">
                <code className="text-lg font-mono">{currentScenario.passwordExample}</code>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-green-600">Secure?</h4>
                <p className={`font-semibold ${currentScenario.isSecure ? 'text-green-600' : 'text-red-600'}`}>
                  {currentScenario.isSecure ? 'YES' : 'NO'}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Recommendations:</h4>
                <ul className="text-sm space-y-1">
                  {currentScenario.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {currentScenario.issues.length > 0 && (
              <div className="bg-red-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-red-600">Security Issues:</h4>
                <ul className="text-sm space-y-1">
                  {currentScenario.issues.map((issue, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-600" />
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Explanation:</h4>
              <p>{currentScenario.explanation}</p>
            </div>

            <div className="flex justify-between">
              <Button onClick={resetGame} variant="outline">
                Reset
              </Button>
              <Button onClick={nextContent} disabled={isAnswered}>
                {questionIndex < selectedScenarios.length - 1 ? 'Next Scenario' : 'Finish Test'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}