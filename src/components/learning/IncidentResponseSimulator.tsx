'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Alert, AlertDescription } from '@/src/components/ui/alert';
import { Progress } from '@/src/components/ui/progress';
import { Clock, Shield, AlertTriangle, CheckCircle, XCircle, Users, FileText } from 'lucide-react';

interface Incident {
  id: number;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  type: 'ransomware' | 'data_breach' | 'ddos' | 'insider_threat' | 'phishing_campaign';
  timeline: string[];
  actions: string[];
  correctOrder: number[];
  explanation: string;
}

const incidents: Incident[] = [
  {
    id: 1,
    title: "Ransomware Attack",
    description: "Multiple systems across the organization are encrypted with ransomware. The attackers are demanding payment.",
    severity: 'critical',
    type: 'ransomware',
    timeline: [
      "1. Identify affected systems and isolate them",
      "2. Notify incident response team and management",
      "3. Preserve evidence and document the attack",
      "4. Assess backup integrity and recovery options",
      "5. Implement containment measures",
      "6. Begin recovery from clean backups",
      "7. Conduct post-incident analysis"
    ],
    actions: [
      "Isolate infected systems from the network",
      "Notify CISO and incident response team",
      "Document affected systems and ransom note",
      "Check backup systems for integrity",
      "Implement network segmentation",
      "Restore systems from clean backups",
      "Analyze attack vector and improve defenses"
    ],
    correctOrder: [1, 2, 3, 4, 5, 6, 7],
    explanation: "Ransomware requires immediate isolation to prevent spread, followed by systematic recovery from clean backups."
  },
  {
    id: 2,
    title: "Data Breach Discovery",
    description: "Customer data has been exposed due to a misconfigured database. Personal information may be compromised.",
    severity: 'high',
    type: 'data_breach',
    timeline: [
      "1. Confirm and assess the scope of the breach",
      "2. Secure the exposed data immediately",
      "3. Notify legal and compliance teams",
      "4. Begin forensic investigation",
      "5. Assess regulatory notification requirements",
      "6. Implement additional security controls",
      "7. Notify affected individuals if required"
    ],
    actions: [
      "Verify the extent of data exposure",
      "Secure the misconfigured database",
      "Contact legal and compliance departments",
      "Preserve logs and evidence",
      "Determine notification obligations",
      "Implement stronger access controls",
      "Prepare customer notifications"
    ],
    correctOrder: [1, 2, 3, 4, 5, 6, 7],
    explanation: "Data breaches require careful assessment, legal consultation, and potentially regulatory notifications."
  },
  {
    id: 3,
    title: "DDoS Attack",
    description: "The company website is experiencing a distributed denial of service attack, making it unavailable to customers.",
    severity: 'medium',
    type: 'ddos',
    timeline: [
      "1. Confirm the attack and assess impact",
      "2. Activate DDoS mitigation services",
      "3. Implement traffic filtering",
      "4. Monitor attack patterns",
      "5. Communicate with stakeholders",
      "6. Analyze attack sources",
      "7. Review and improve defenses"
    ],
    actions: [
      "Verify it's a DDoS attack vs. technical issue",
      "Engage DDoS protection services",
      "Implement rate limiting and filtering",
      "Monitor traffic patterns",
      "Update customers and stakeholders",
      "Analyze attack vectors",
      "Review incident response procedures"
    ],
    correctOrder: [1, 2, 3, 4, 5, 6, 7],
    explanation: "DDoS attacks require immediate mitigation while maintaining communication with stakeholders."
  }
];

interface IncidentResponseSimulatorProps {
  onComplete?: (score: number, total: number) => void;
}

export default function IncidentResponseSimulator({ onComplete }: IncidentResponseSimulatorProps) {
  const [currentIncident, setCurrentIncident] = useState<Incident | null>(null);
  const [userOrder, setUserOrder] = useState<number[]>([]);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedIncidents, setSelectedIncidents] = useState<Incident[]>([]);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Shuffle incidents on component mount
  useEffect(() => {
    const shuffled = [...incidents].sort(() => Math.random() - 0.5);
    setSelectedIncidents(shuffled);
    setCurrentIncident(shuffled[0]);
  }, []);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && !isCorrect) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, isCorrect]);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    const draggedIndex = parseInt(e.dataTransfer.getData('text/plain'));
    
    const newOrder = [...userOrder];
    const draggedItem = newOrder.splice(draggedIndex, 1)[0];
    newOrder.splice(targetIndex, 0, draggedItem);
    
    setUserOrder(newOrder);
  };

  const checkOrder = () => {
    if (userOrder.length !== currentIncident?.actions.length) return;
    
    const isCorrectOrder = JSON.stringify(userOrder) === JSON.stringify(currentIncident.correctOrder);
    setIsCorrect(isCorrectOrder);
    
    if (isCorrectOrder) {
      setScore(score + 1);
    }
    
    setIsTimerRunning(false);
  };

  const resetOrder = () => {
    setUserOrder([]);
    setIsCorrect(false);
    setShowExplanation(false);
    setTimeElapsed(0);
    setIsTimerRunning(true);
  };

  const nextIncident = () => {
    if (currentQuestion < selectedIncidents.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentIncident(selectedIncidents[currentQuestion + 1]);
      setUserOrder([]);
      setIsCorrect(false);
      setShowExplanation(false);
      setTimeElapsed(0);
      setIsTimerRunning(true);
    } else {
      setShowResults(true);
      if (onComplete) {
        onComplete(score + (isCorrect ? 1 : 0), selectedIncidents.length);
      }
    }
  };

  const resetSimulator = () => {
    setScore(0);
    setCurrentQuestion(0);
    setUserOrder([]);
    setIsCorrect(false);
    setShowExplanation(false);
    setTimeElapsed(0);
    setShowResults(false);
    setIsTimerRunning(false);
    const shuffled = [...incidents].sort(() => Math.random() - 0.5);
    setSelectedIncidents(shuffled);
    setCurrentIncident(shuffled[0]);
  };

  if (!currentIncident) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading incident scenarios...</p>
      </div>
    );
  }

  if (showResults) {
    const finalScore = score + (isCorrect ? 1 : 0);
    const percentage = Math.round((finalScore / selectedIncidents.length) * 100);
    
    return (
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-purple-600">Incident Response Complete!</CardTitle>
          <div className="mt-4 flex items-center justify-center gap-4">
            <Badge variant="outline" className="text-lg px-4 py-2">
              Score: {finalScore}/{selectedIncidents.length}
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
              <p className="font-semibold">Incident Commander</p>
              <p className="text-sm text-gray-600">80-100%</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <Shield className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="font-semibold">Response Team Member</p>
              <p className="text-sm text-gray-600">60-79%</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <p className="font-semibold">Needs Training</p>
              <p className="text-sm text-gray-600">0-59%</p>
            </div>
          </div>
          
          <div className="flex gap-4 justify-center">
            <Button onClick={resetSimulator} variant="outline">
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

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Badge variant="outline">
            Incident {currentQuestion + 1} of {selectedIncidents.length}
          </Badge>
          <Badge variant="secondary">
            {currentIncident.type.replace('_', ' ')}
          </Badge>
          <Badge variant="default">
            {currentIncident.severity.toUpperCase()}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-gray-600" />
          <span className="font-mono font-bold text-lg">{formatTime(timeElapsed)}</span>
        </div>
      </div>

      {/* Progress */}
      <Progress value={(currentQuestion / selectedIncidents.length) * 100} className="h-2" />

      {/* Score */}
      <div className="text-right">
        <span className="text-2xl font-bold text-purple-600">Score: {score}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Incident Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              {currentIncident.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Description:</h4>
              <p>{currentIncident.description}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Recommended Response Timeline:</h4>
              <ol className="list-decimal list-inside space-y-1">
                {currentIncident.timeline.map((step, index) => (
                  <li key={index} className="text-sm">{step}</li>
                ))}
              </ol>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Available Actions:</h4>
              <p className="text-sm text-gray-600">Drag and drop to arrange in the correct order:</p>
            </div>
          </CardContent>
        </Card>

        {/* Action Ordering */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Users className="w-6 h-6 text-blue-600" />
              Arrange Response Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div 
              className="space-y-3 min-h-[300px] p-4 border-2 border-dashed rounded-lg"
              onDragOver={handleDragOver}
            >
              {currentIncident.actions.map((action, index) => {
                const userIndex = userOrder.indexOf(index + 1);
                const isPlaced = userOrder.includes(index + 1);
                
                return (
                  <div
                    key={index}
                    draggable
                    onDragStart={(e) => handleDragStart(e, userIndex)}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, userIndex)}
                    className={`p-3 rounded-lg cursor-move border-2 ${
                      isPlaced 
                        ? 'bg-blue-50 border-blue-200' 
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{action}</span>
                      {isPlaced && (
                        <Badge variant="outline" className="text-xs">
                          Step {userIndex + 1}
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 space-y-3">
              <Alert>
                <AlertDescription>
                  <strong>Instructions:</strong> Arrange the response actions in the correct chronological order for effective incident response.
                </AlertDescription>
              </Alert>
              
              <div className="flex gap-3">
                <Button onClick={resetOrder} variant="outline">
                  Reset Order
                </Button>
                <Button onClick={checkOrder} disabled={userOrder.length !== currentIncident.actions.length || isCorrect}>
                  Check Order
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Explanation */}
      {showExplanation && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <FileText className="w-6 h-6 text-green-600" />
              Response Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Alert variant={isCorrect ? "default" : "destructive"} className={isCorrect ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}>
              <AlertDescription>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                    <strong>{isCorrect ? 'Correct!' : 'Incorrect'}</strong>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Correct Order:</h4>
                    <ol className="list-decimal list-inside space-y-1">
                      {currentIncident.correctOrder.map((step, index) => (
                        <li key={index} className="text-sm">{currentIncident.actions[step - 1]}</li>
                      ))}
                    </ol>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Explanation:</h4>
                    <p>{currentIncident.explanation}</p>
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between">
        <Button onClick={resetSimulator} variant="outline">
          Reset Simulator
        </Button>
        <Button onClick={nextIncident} disabled={!isCorrect}>
          {currentQuestion < selectedIncidents.length - 1 ? 'Next Incident' : 'Finish Simulation'}
        </Button>
      </div>
    </div>
  );
}