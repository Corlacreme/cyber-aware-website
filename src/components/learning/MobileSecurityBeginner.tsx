'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { CheckCircle, XCircle, AlertTriangle, Smartphone, Shield, Lock } from 'lucide-react';
import { mobileSecurityQuestions } from '@/src/lib/data/mobileSecurity.data';

interface MobileSecurityBeginnerProps {
  onComplete?: (score: number, total: number) => void;
}

export default function MobileSecurityBeginner({ onComplete }: MobileSecurityBeginnerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [completed, setCompleted] = useState(false);

  const currentQuestion = mobileSecurityQuestions[currentStep];
  const totalQuestions = mobileSecurityQuestions.length;

  const handleAnswerSelect = (choiceIndex: number) => {
    setUserAnswers([...userAnswers, choiceIndex]);
    
    if (currentStep === totalQuestions - 1) {
      setShowResults(true);
      calculateScore();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const calculateScore = () => {
    let score = 0;
    userAnswers.forEach((answer, index) => {
      if (mobileSecurityQuestions[index].correctAnswer === answer) {
        score++;
      }
    });
    
    const percentage = Math.round((score / totalQuestions) * 100);
    
    if (!completed) {
      setCompleted(true);
      if (onComplete) {
        onComplete(score, totalQuestions);
      }
    }
    
    return percentage;
  };

  const getScore = () => {
    if (!showResults) return 0;
    return calculateScore();
  };

  if (showResults) {
    const score = getScore();
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Mobile Security Essentials</h1>
            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold text-purple-600">
                {score}/{totalQuestions}
              </span>
              <span className="text-lg">Correct</span>
            </div>
          </div>
          
          <div className="text-center py-8">
            {score >= totalQuestions * 0.8 ? (
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            ) : score >= totalQuestions * 0.6 ? (
              <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            ) : (
              <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            )}
            <h2 className="text-2xl font-bold mb-2">
              {score >= totalQuestions * 0.8 
                ? 'Excellent!' 
                : score >= totalQuestions * 0.6 
                ? 'Good Job!' 
                : 'Keep Learning!'}
            </h2>
            <p className="text-gray-600 mb-6">
              You scored {score}/{totalQuestions} correct answers.
            </p>
            
            <div className="space-y-4">
              {mobileSecurityQuestions.map((question, index) => {
                const userAnswer = userAnswers[index];
                const correctAnswer = question.correctAnswer;
                const isCorrect = userAnswer === correctAnswer;
                
                return (
                  <Card key={question.id} className={`p-4 ${isCorrect ? 'border-green-200' : 'border-red-200'}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <Smartphone className="w-5 h-5 text-blue-600" />
                      <h3 className="font-semibold">{question.question}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{question.scenario.description}</p>
                    
                    <div className="space-y-2">
                      {question.options.map((option, optionIndex) => (
                        <div key={optionIndex} className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                            optionIndex === userAnswer
                              ? optionIndex === correctAnswer
                                ? 'bg-green-500 text-white'
                                : 'bg-red-500 text-white'
                              : 'border-2 border-gray-300'
                          }`}>
                            {optionIndex + 1}
                          </div>
                          <span className={`text-sm ${
                            optionIndex === correctAnswer ? 'font-semibold text-green-700' : 'text-gray-700'
                          }`}>
                            {option}
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-3 text-sm text-green-700">
                      <strong>Correct!</strong> {question.explanation}
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Mobile Security Essentials</h1>
          <div className="text-sm text-gray-600">
            Question {currentStep + 1} of {totalQuestions}
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Smartphone className="w-6 h-6 text-blue-600" />
              <CardTitle className="text-lg">{currentQuestion.question}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">{currentQuestion.scenario.description}</p>
            
            {currentQuestion.options.map((option, index) => (
              <Button
                key={index}
                variant={mobileSecurityQuestions[currentStep].correctAnswer === index ? "default" : "outline"}
                className={`w-full justify-start mb-2 ${
                  mobileSecurityQuestions[currentStep].correctAnswer === index 
                    ? 'bg-green-100 hover:bg-green-200' 
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
                onClick={() => handleAnswerSelect(index)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center">
                    {index + 1}
                  </div>
                  <span>{option}</span>
                </div>
              </Button>
            ))}
          </CardContent>
        </Card>

        <div className="text-sm text-gray-500">
          <strong>Tip:</strong> Always consider the security implications of your mobile device usage.
        </div>
      </div>
    </div>
  );
}