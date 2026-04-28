'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { CheckCircle, XCircle, AlertTriangle, Shield, AlertOctagon } from 'lucide-react';
import { incidentResponseScenarios } from '@/src/lib/data/incidentResponse.data';
import { LearningChoice, LearningScenario } from '@/src/lib/interfaces/data';

interface IncidentResponseBeginnerProps {
  onComplete?: (score: number, total: number) => void;
}

export default function IncidentResponseBeginner({ onComplete }: IncidentResponseBeginnerProps) {
  const scenarios = incidentResponseScenarios as unknown as LearningScenario[];
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [completed, setCompleted] = useState(false);

  const currentScenario = scenarios[currentStep];
  const totalScenarios = scenarios.length;

  const handleAnswerSelect = (choiceIndex: number) => {
    setUserAnswers([...userAnswers, choiceIndex]);
    if (currentStep === totalScenarios - 1) {
      setShowResults(true);
      calculateScore();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const calculateScore = () => {
    let score = 0;
    userAnswers.forEach((answer: number, index: number) => {
      if (scenarios[index].choices[answer].isCorrect) {
        score++;
      }
    });
    
    const percentage = Math.round((score / totalScenarios) * 100);
    
    if (!completed) {
      setCompleted(true);
      if (onComplete) {
        onComplete(score, totalScenarios);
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
            <h1 className="text-2xl font-bold">Incident Response Basics</h1>
            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold text-purple-600">
                {score}/{totalScenarios}
              </span>
              <span className="text-lg">Correct</span>
            </div>
          </div>
          
          <div className="text-center py-8">
            {score >= totalScenarios * 0.8 ? (
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            ) : score >= totalScenarios * 0.6 ? (
              <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            ) : (
              <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            )}
            <h2 className="text-2xl font-bold mb-2">
              {score >= totalScenarios * 0.8 
                ? 'Excellent!' 
                : score >= totalScenarios * 0.6 
                ? 'Good Job!' 
                : 'Keep Learning!'}
            </h2>
            <p className="text-gray-600 mb-6">
              You scored {score}/{totalScenarios} correct answers.
            </p>
            
            <div className="space-y-4">
              {scenarios.map((scenario: LearningScenario, index: number) => {
                const userAnswer = userAnswers[index];
                const correctAnswer = scenario.choices.findIndex((choice: LearningChoice) => choice.isCorrect);
                const isCorrect = userAnswer === correctAnswer;
                
                return (
                  <Card key={scenario.id} className={`p-4 ${isCorrect ? 'border-green-200' : 'border-red-200'}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <AlertOctagon className="w-5 h-5 text-red-600" />
                      <h3 className="font-semibold">{scenario.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{scenario.description}</p>
                    
                    <div className="space-y-2">
                      {scenario.choices.map((choice: LearningChoice, choiceIndex: number) => (
                        <div key={choiceIndex} className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                            choiceIndex === userAnswer 
                              ? choiceIndex === correctAnswer 
                                ? 'bg-green-500 text-white' 
                                : 'bg-red-500 text-white'
                              : 'border-2 border-gray-300'
                          }`}>
                            {choiceIndex + 1}
                          </div>
                          <span className={`text-sm ${
                            choiceIndex === correctAnswer ? 'font-semibold text-green-700' : 'text-gray-700'
                          }`}>
                            {choice.text}
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-3 text-sm text-green-700">
                      <strong>Correct!</strong> {scenario.choices[correctAnswer].feedback}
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
          <h1 className="text-2xl font-bold">Incident Response Basics</h1>
          <div className="text-sm text-gray-600">
            Question {currentStep + 1} of {totalScenarios}
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-3">
              <AlertOctagon className="w-6 h-6 text-red-600" />
              <CardTitle className="text-lg">{currentScenario.title}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">{currentScenario.description}</p>
            
            {currentScenario.choices.map((choice: LearningChoice, index: number) => (
              <Button
                key={index}
                variant={choice.isCorrect ? "default" : "outline"}
                className={`w-full justify-start mb-2 ${
                  choice.isCorrect ? 'bg-green-100 hover:bg-green-200' : 'bg-gray-50 hover:bg-gray-100'
                }`}
                onClick={() => handleAnswerSelect(index)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center">
                    {index + 1}
                  </div>
                  <span>{choice.text}</span>
                </div>
              </Button>
            ))}
          </CardContent>
        </Card>

        <div className="text-sm text-gray-500">
          <strong>Tip:</strong> Always follow your organization&apos;s incident response procedures.
        </div>
      </div>
    </div>
  );
}