'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { CheckCircle, XCircle, AlertTriangle, FileText, Shield } from 'lucide-react';
import { policyScenarios } from '@/src/lib/data/securityPolicy.data';

interface SecurityPolicyBeginnerProps {
  onComplete?: (score: number, total: number) => void;
}

export default function SecurityPolicyBeginner({ onComplete }: SecurityPolicyBeginnerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [completed, setCompleted] = useState(false);

  const currentScenario = policyScenarios[currentStep];
  const totalScenarios = policyScenarios.length;

  const handleAnswerSelect = (answer: string) => {
    setUserAnswers([...userAnswers, answer]);
    
    if (currentStep === totalScenarios - 1) {
      setShowResults(true);
      calculateScore();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const calculateScore = () => {
    let score = 0;
    userAnswers.forEach((answer, index) => {
      if (policyScenarios[index].correctAction === answer) {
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
            <h1 className="text-2xl font-bold">Security Policy Essentials</h1>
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
              {policyScenarios.map((scenario, index) => {
                const userAnswer = userAnswers[index];
                const correctAction = scenario.correctAction;
                const isCorrect = userAnswer === correctAction;
                
                return (
                  <Card key={scenario.id} className={`p-4 ${isCorrect ? 'border-green-200' : 'border-red-200'}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <h3 className="font-semibold">{scenario.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{scenario.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                          userAnswer === correctAction 
                            ? 'bg-green-500 text-white' 
                            : 'border-2 border-gray-300'
                        }`}>
                          ✓
                        </div>
                        <span className={`text-sm ${
                          userAnswer === correctAction ? 'font-semibold text-green-700' : 'text-gray-700'
                        }`}>
                          {userAnswer}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-3 text-sm text-green-700">
                      <strong>Correct Action:</strong> {scenario.correctAction}
                    </div>
                    <div className="mt-2 text-sm text-gray-600">
                      <strong>Explanation:</strong> {scenario.explanation}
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
          <h1 className="text-2xl font-bold">Security Policy Essentials</h1>
          <div className="text-sm text-gray-600">
            Question {currentStep + 1} of {totalScenarios}
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-3">
              <FileText className="w-6 h-6 text-blue-600" />
              <CardTitle className="text-lg">{currentScenario.title}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">{currentScenario.description}</p>
            <p className="text-sm text-gray-500 mb-4"><strong>Policy Type:</strong> {currentScenario.policyType}</p>
            
            <div className="space-y-3">
              <p className="text-sm font-semibold">What is the correct action in this scenario?</p>
              
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => handleAnswerSelect("Use personal devices for entertainment and report any performance issues to IT")}
                >
                  Use personal devices for entertainment and report any performance issues to IT
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => handleAnswerSelect("Use proper access request procedures or temporary access grants through IT")}
                >
                  Use proper access request procedures or temporary access grants through IT
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => handleAnswerSelect("Store confidential documents in locked cabinets and follow data handling procedures")}
                >
                  Store confidential documents in locked cabinets and follow data handling procedures
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => handleAnswerSelect("Use VPN connection or avoid accessing sensitive data on public networks")}
                >
                  Use VPN connection or avoid accessing sensitive data on public networks
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => handleAnswerSelect("Report the alert to IT immediately and follow their instructions")}
                >
                  Report the alert to IT immediately and follow their instructions
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-sm text-gray-500">
          <strong>Tip:</strong> Always follow your organization&apos;s security policies and procedures.
        </div>
      </div>
    </div>
  );
}