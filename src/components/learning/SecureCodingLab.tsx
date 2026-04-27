'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Alert, AlertDescription } from '@/src/components/ui/alert';
import { Progress } from '@/src/components/ui/progress';
import { Code, Shield, AlertTriangle, CheckCircle, XCircle, Bug } from 'lucide-react';

interface VulnerabilityChallenge {
  id: number;
  title: string;
  description: string;
  code: string;
  vulnerabilityType: 'sql_injection' | 'xss' | 'csrf' | 'buffer_overflow' | 'insecure_authentication';
  vulnerabilityLine: number;
  explanation: string;
  fix: string;
  difficulty: 'easy' | 'medium' | 'hard';
  hints: string[];
}

const vulnerabilityChallenges: VulnerabilityChallenge[] = [
  {
    id: 1,
    title: "SQL Injection Vulnerability",
    description: "Find and fix the SQL injection vulnerability in this code.",
    code: `function getUserData(username) {
  const query = "SELECT * FROM users WHERE username = '" + username + "'";
  return database.query(query);
}`,
    vulnerabilityType: 'sql_injection',
    vulnerabilityLine: 2,
    explanation: "The code directly concatenates user input into the SQL query without sanitization, allowing attackers to inject malicious SQL.",
    fix: "Use parameterized queries or prepared statements instead of string concatenation.",
    difficulty: 'easy',
    hints: [
      "Never concatenate user input directly into SQL queries",
      "Use parameterized queries or prepared statements",
      "Input validation alone is not enough"
    ]
  },
  {
    id: 2,
    title: "Cross-Site Scripting (XSS)",
    description: "Identify the XSS vulnerability in this web application code.",
    code: `function displayUserComment(comment) {
  document.getElementById('comments').innerHTML = comment;
}`,
    vulnerabilityType: 'xss',
    vulnerabilityLine: 2,
    explanation: "The code directly inserts user input into the DOM without escaping, allowing malicious scripts to be executed.",
    fix: "Use textContent instead of innerHTML or properly escape HTML entities.",
    difficulty: 'easy',
    hints: [
      "innerHTML can execute JavaScript code",
      "Use textContent for plain text",
      "Always escape user input before displaying"
    ]
  },
  {
    id: 3,
    title: "Insecure Authentication",
    description: "Find the security flaw in this authentication mechanism.",
    code: `function authenticateUser(username, password) {
  if (password === 'password123') {
    return true;
  }
  return false;
}`,
    vulnerabilityType: 'insecure_authentication',
    vulnerabilityLine: 2,
    explanation: "The password is hardcoded and stored in plain text, making it extremely insecure.",
    fix: "Use proper password hashing with salt and compare against stored hashes.",
    difficulty: 'medium',
    hints: [
      "Never store passwords in plain text",
      "Use bcrypt or similar hashing algorithms",
      "Always use salt when hashing passwords"
    ]
  },
  {
    id: 4,
    title: "Cross-Site Request Forgery (CSRF)",
    description: "Identify the CSRF vulnerability in this form handling.",
    code: `app.post('/transfer', (req, res) => {
  const { amount, recipient } = req.body;
  transferMoney(req.user.id, recipient, amount);
  res.send('Transfer successful');
});`,
    vulnerabilityType: 'csrf',
    vulnerabilityLine: 2,
    explanation: "The endpoint doesn't verify that the request came from a legitimate source, allowing attackers to trick users into making unintended requests.",
    fix: "Implement CSRF tokens to verify request authenticity.",
    difficulty: 'medium',
    hints: [
      "Verify request origin",
      "Use CSRF tokens",
      "Implement proper session validation"
    ]
  },
  {
    id: 5,
    title: "Buffer Overflow",
    description: "Find the buffer overflow vulnerability in this C code.",
    code: `void copyString(char* input) {
  char buffer[10];
  strcpy(buffer, input);
  printf("Copied: %s\\n", buffer);
}`,
    vulnerabilityType: 'buffer_overflow',
    vulnerabilityLine: 3,
    explanation: "The code doesn't check the length of input before copying it to a fixed-size buffer, allowing buffer overflow attacks.",
    fix: "Use strncpy with proper bounds checking or safer string functions.",
    difficulty: 'hard',
    hints: [
      "Always check input length before copying",
      "Use safer string functions",
      "Implement bounds checking"
    ]
  }
];

interface SecureCodingLabProps {
  onComplete?: (score: number, total: number) => void;
}

export default function SecureCodingLab({ onComplete }: SecureCodingLabProps) {
  const [currentChallenge, setCurrentChallenge] = useState<VulnerabilityChallenge | null>(null);
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedChallenges, setSelectedChallenges] = useState<VulnerabilityChallenge[]>([]);

  // Shuffle challenges on component mount
  useEffect(() => {
    const shuffled = [...vulnerabilityChallenges].sort(() => Math.random() - 0.5);
    setSelectedChallenges(shuffled);
    setCurrentChallenge(shuffled[0]);
  }, []);

  const handleLineClick = (lineNumber: number) => {
    if (isCorrect) return;
    setSelectedLine(lineNumber);
  };

  const checkAnswer = () => {
    if (selectedLine === null || !currentChallenge) return;
    
    if (selectedLine === currentChallenge.vulnerabilityLine) {
      setIsCorrect(true);
      setScore(score + 1);
    }
  };

  const nextChallenge = () => {
    if (currentQuestion < selectedChallenges.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentChallenge(selectedChallenges[currentQuestion + 1]);
      setSelectedLine(null);
      setIsCorrect(false);
      setShowExplanation(false);
    } else {
      setShowResults(true);
      if (onComplete) {
        onComplete(score + (isCorrect ? 1 : 0), selectedChallenges.length);
      }
    }
  };

  const resetLab = () => {
    setScore(0);
    setCurrentQuestion(0);
    setSelectedLine(null);
    setIsCorrect(false);
    setShowExplanation(false);
    setShowResults(false);
    const shuffled = [...vulnerabilityChallenges].sort(() => Math.random() - 0.5);
    setSelectedChallenges(shuffled);
    setCurrentChallenge(shuffled[0]);
  };

  if (!currentChallenge) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading security challenges...</p>
      </div>
    );
  }

  if (showResults) {
    const finalScore = score + (isCorrect ? 1 : 0);
    const percentage = Math.round((finalScore / selectedChallenges.length) * 100);
    
    return (
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-purple-600">Secure Coding Lab Complete!</CardTitle>
          <div className="mt-4 flex items-center justify-center gap-4">
            <Badge variant="outline" className="text-lg px-4 py-2">
              Score: {finalScore}/{selectedChallenges.length}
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
              <p className="font-semibold">Security Expert</p>
              <p className="text-sm text-gray-600">80-100%</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <Shield className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="font-semibold">Secure Developer</p>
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

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Badge variant="outline">
            Challenge {currentQuestion + 1} of {selectedChallenges.length}
          </Badge>
          <Badge variant="secondary">
            {currentChallenge.vulnerabilityType.replace('_', ' ')}
          </Badge>
          <Badge variant="default">
            {currentChallenge.difficulty.toUpperCase()}
          </Badge>
        </div>
      </div>

      {/* Progress */}
      <Progress value={(currentQuestion / selectedChallenges.length) * 100} className="h-2" />

      {/* Score */}
      <div className="text-right">
        <span className="text-2xl font-bold text-purple-600">Score: {score}</span>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Bug className="w-6 h-6 text-red-600" />
            {currentChallenge.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Description:</h4>
            <p>{currentChallenge.description}</p>
          </div>

          <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-auto">
            <div className="space-y-1">
              {currentChallenge.code.split('\n').map((line, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-4 cursor-pointer ${
                    selectedLine === index + 1 ? 'bg-gray-700 p-1 rounded' : ''
                  } ${
                    isCorrect && selectedLine === currentChallenge.vulnerabilityLine ? 'bg-green-900' : 
                    isCorrect && selectedLine !== currentChallenge.vulnerabilityLine ? 'bg-red-900' : ''
                  }`}
                  onClick={() => handleLineClick(index + 1)}
                >
                  <span className="text-gray-500 w-6">{index + 1}</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={checkAnswer} disabled={selectedLine === null || isCorrect}>
              Check Answer
            </Button>
            <Button 
              onClick={() => setShowExplanation(!showExplanation)} 
              variant="outline"
            >
              {showExplanation ? 'Hide Explanation' : 'Show Explanation'}
            </Button>
          </div>

          {showExplanation && (
            <Alert>
              <AlertDescription>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Vulnerability Type:</h4>
                    <p className="capitalize">{currentChallenge.vulnerabilityType.replace('_', ' ')}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Explanation:</h4>
                    <p>{currentChallenge.explanation}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">How to Fix:</h4>
                    <p>{currentChallenge.fix}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Hints:</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {currentChallenge.hints.map((hint, index) => (
                        <li key={index}>{hint}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {isCorrect && (
            <Alert variant="default" className="border-green-500 bg-green-50">
              <AlertDescription className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <strong>Correct!</strong> Line {currentChallenge.vulnerabilityLine} contains the vulnerability.
              </AlertDescription>
            </Alert>
          )}

          {selectedLine !== null && !isCorrect && (
            <Alert variant="destructive">
              <AlertDescription>
                <XCircle className="w-5 h-5 mr-2" />
                Incorrect line selected. Try again!
              </AlertDescription>
            </Alert>
          )}

          <div className="flex justify-between">
            <Button onClick={resetLab} variant="outline">
              Reset Lab
            </Button>
            <Button onClick={nextChallenge} disabled={!isCorrect}>
              {currentQuestion < selectedChallenges.length - 1 ? 'Next Challenge' : 'Finish Lab'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Security Best Practices */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-blue-600" />
            Secure Coding Best Practices
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Input Validation:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Always validate and sanitize user input</li>
                <li>Use whitelisting for acceptable input</li>
                <li>Implement proper bounds checking</li>
                <li>Never trust client-side validation alone</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Authentication & Authorization:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Use strong password policies</li>
                <li>Implement multi-factor authentication</li>
                <li>Use proper session management</li>
                <li>Apply principle of least privilege</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Data Protection:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Encrypt sensitive data at rest and in transit</li>
                <li>Use secure key management</li>
                <li>Implement proper access controls</li>
                <li>Regularly update and patch dependencies</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Error Handling:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Don&apos;t expose sensitive information in error messages</li>
                <li>Implement proper logging without sensitive data</li>
                <li>Use generic error messages for users</li>
                <li>Monitor for unusual error patterns</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}