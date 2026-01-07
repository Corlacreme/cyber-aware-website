'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Alert, AlertDescription } from '@/src/components/ui/alert';
import { Input } from '@/src/components/ui/input';
import { Progress } from '@/src/components/ui/progress';
import { Lock, Key, Shield, CheckCircle, XCircle, Code } from 'lucide-react';

interface CipherChallenge {
  id: number;
  title: string;
  description: string;
  plaintext: string;
  ciphertext: string;
  cipherType: 'caesar' | 'substitution' | 'vigenere' | 'base64' | 'xor';
  difficulty: 'easy' | 'medium' | 'hard';
  hints: string[];
  key?: string;
}

const cipherChallenges: CipherChallenge[] = [
  {
    id: 1,
    title: "Caesar Cipher Basics",
    description: "Decode this simple Caesar cipher. Each letter has been shifted by 3 positions.",
    plaintext: "HELLO WORLD",
    ciphertext: "KHOOR ZRUOG",
    cipherType: 'caesar',
    difficulty: 'easy',
    hints: [
      "Try shifting letters backward by 3 positions",
      "A becomes D, B becomes E, etc.",
      "This is one of the oldest encryption methods"
    ],
    key: "3"
  },
  {
    id: 2,
    title: "Base64 Encoding",
    description: "This text has been encoded using Base64. Decode it to reveal the message.",
    plaintext: "SECRET MESSAGE",
    ciphertext: "U0VDRVJUIE1FU1NBR0U=",
    cipherType: 'base64',
    difficulty: 'easy',
    hints: [
      "Base64 uses A-Z, a-z, 0-9, +, / characters",
      "Padding with = signs is common",
      "This is encoding, not encryption"
    ]
  },
  {
    id: 3,
    title: "Substitution Cipher",
    description: "Each letter has been replaced with another letter. Use frequency analysis to decode.",
    plaintext: "ATTACK AT DAWN",
    ciphertext: "DWWDFN DW GDZQ",
    cipherType: 'substitution',
    difficulty: 'medium',
    hints: [
      "Look for common letter patterns",
      "The most common letter in English is E",
      "Short words like 'AT' can give clues"
    ]
  },
  {
    id: 4,
    title: "XOR Encryption",
    description: "This message was encrypted using XOR with a single-byte key. Find the key to decrypt.",
    plaintext: "PASSWORD123",
    ciphertext: "1234567890ABC",
    cipherType: 'xor',
    difficulty: 'hard',
    hints: [
      "XOR is reversible with the same key",
      "Try common single-byte keys",
      "Look for patterns in the result"
    ],
    key: "A"
  },
  {
    id: 5,
    title: "Vigenère Cipher",
    description: "This uses the Vigenère cipher with a keyword. The keyword repeats to match the message length.",
    plaintext: "ATTACKATDAWN",
    ciphertext: "LXFOPVEFRNHR",
    cipherType: 'vigenere',
    difficulty: 'hard',
    hints: [
      "The keyword is 'LEMON'",
      "Each letter of the keyword determines the shift",
      "This is more secure than Caesar cipher"
    ],
    key: "LEMON"
  }
];

interface CryptographyLabProps {
  onComplete?: (score: number, total: number) => void;
}

export default function CryptographyLab({ onComplete }: CryptographyLabProps) {
  const [currentChallenge, setCurrentChallenge] = useState<CipherChallenge | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedChallenges, setSelectedChallenges] = useState<CipherChallenge[]>([]);

  // Shuffle challenges on component mount
  useEffect(() => {
    const shuffled = [...cipherChallenges].sort(() => Math.random() - 0.5);
    setSelectedChallenges(shuffled);
    setCurrentChallenge(shuffled[0]);
  }, []);

  const handleSubmit = () => {
    if (!currentChallenge) return;
    
    const normalizedUserAnswer = userAnswer.toUpperCase().replace(/\s+/g, '');
    const normalizedCorrectAnswer = currentChallenge.plaintext.toUpperCase().replace(/\s+/g, '');
    
    if (normalizedUserAnswer === normalizedCorrectAnswer) {
      setIsCorrect(true);
      setScore(score + 1);
    } else {
      setAttempts(attempts + 1);
    }
  };

  const nextChallenge = () => {
    if (currentQuestion < selectedChallenges.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentChallenge(selectedChallenges[currentQuestion + 1]);
      setUserAnswer('');
      setIsCorrect(false);
      setShowHint(false);
      setAttempts(0);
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
    setUserAnswer('');
    setIsCorrect(false);
    setShowHint(false);
    setAttempts(0);
    setShowResults(false);
    const shuffled = [...cipherChallenges].sort(() => Math.random() - 0.5);
    setSelectedChallenges(shuffled);
    setCurrentChallenge(shuffled[0]);
  };

  if (!currentChallenge) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading cipher challenges...</p>
      </div>
    );
  }

  if (showResults) {
    const finalScore = score + (isCorrect ? 1 : 0);
    const percentage = Math.round((finalScore / selectedChallenges.length) * 100);
    
    return (
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-purple-600">Cryptography Lab Complete!</CardTitle>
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
              <p className="font-semibold">Cryptographer</p>
              <p className="text-sm text-gray-600">80-100%</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <Shield className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="font-semibold">Code Breaker</p>
              <p className="text-sm text-gray-600">60-79%</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <p className="font-semibold">Needs Practice</p>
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
            {currentChallenge.cipherType.toUpperCase()}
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
            <Lock className="w-6 h-6 text-blue-600" />
            {currentChallenge.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Description:</h4>
            <p>{currentChallenge.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Code className="w-4 h-4" />
                Encrypted Message:
              </h4>
              <p className="font-mono text-lg">{currentChallenge.ciphertext}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Your Answer:</h4>
              <Input
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Enter the decrypted message..."
                disabled={isCorrect}
                className="font-mono"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={handleSubmit} disabled={isCorrect || userAnswer.trim() === ''}>
              Submit Answer
            </Button>
            <Button 
              onClick={() => setShowHint(!showHint)} 
              variant="outline"
              disabled={isCorrect}
            >
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </Button>
          </div>

          {showHint && (
            <Alert>
              <AlertDescription>
                <h4 className="font-semibold mb-2">Hints:</h4>
                <ul className="list-disc list-inside space-y-1">
                  {currentChallenge.hints.map((hint, index) => (
                    <li key={index}>{hint}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          {isCorrect && (
            <Alert variant="default" className="border-green-500 bg-green-50">
              <AlertDescription className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <strong>Correct!</strong> The decrypted message is: <code className="bg-white px-2 py-1 rounded">{currentChallenge.plaintext}</code>
              </AlertDescription>
            </Alert>
          )}

          {attempts > 0 && !isCorrect && (
            <Alert variant="destructive">
              <AlertDescription>
                <XCircle className="w-5 h-5 mr-2" />
                Incorrect answer. Try again!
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

      {/* Cipher Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Key className="w-6 h-6 text-purple-600" />
            About {currentChallenge.cipherType.toUpperCase()} Cipher
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">How it works:</h4>
              {currentChallenge.cipherType === 'caesar' && (
                <p>Each letter is shifted by a fixed number of positions in the alphabet. Simple but historically significant.</p>
              )}
              {currentChallenge.cipherType === 'base64' && (
                <p>Converts binary data to ASCII text using 64 different characters. Commonly used for encoding data in web applications.</p>
              )}
              {currentChallenge.cipherType === 'substitution' && (
                <p>Each letter is replaced with another letter according to a fixed system. Requires frequency analysis to break.</p>
              )}
              {currentChallenge.cipherType === 'xor' && (
                <p>Uses bitwise XOR operation with a key. Simple but effective when used with proper keys.</p>
              )}
              {currentChallenge.cipherType === 'vigenere' && (
                <p>Uses a keyword to apply multiple Caesar ciphers. More secure than simple substitution.</p>
              )}
            </div>
            <div>
              <h4 className="font-semibold mb-2">Modern Usage:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Caesar: Educational purposes, simple obfuscation</li>
                <li>Base64: Data encoding in emails, web APIs</li>
                <li>Substitution: Historical interest, puzzles</li>
                <li>XOR: Simple encryption in embedded systems</li>
                <li>Vigenère: Historical significance, educational tool</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}