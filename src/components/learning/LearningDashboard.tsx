'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/src/components/ui/tabs';
import { Input } from '@/src/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/src/components/ui/select';
import { Progress } from '@/src/components/ui/progress';
import {
  Search,
  Filter,
  Trophy,
  BarChart3,
  Users,
  Shield,
  Code,
  Lock,
  Network,
  Bug,
  AlertTriangle,
  Star,
  Clock,
  Cloud,
  FileText,
  Wrench
} from 'lucide-react';

interface LearningActivity {
  id: string;
  title: string;
  description: string;
  category: 'phishing' | 'password_security' | 'social_engineering' | 'malware_analysis' | 'cryptography' | 'secure_coding' | 'incident_response' | 'network_security' | 'data_privacy' | 'mobile_security' | 'iot_security' | 'cloud_security' | 'security_policy' | 'risk_assessment' | 'security_tools';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  icon: React.ReactNode;
  component: React.ComponentType<any>;
  completed: boolean;
  score?: number;
  lastPlayed?: Date;
}

interface UserProgress {
  score: number;
  completed: boolean;
  lastPlayed?: Date;
}

const learningActivities: LearningActivity[] = [
  {
    id: 'phishing-test-beginner',
    title: 'Phishing Awareness Test (Beginner)',
    description: 'Learn to identify common phishing attempts with detailed explanations and beginner-friendly scenarios.',
    category: 'phishing',
    difficulty: 'beginner',
    estimatedTime: '10-15 minutes',
    icon: <Users className="w-6 h-6" />,
    component: React.lazy(() => import('./PhishingTestBeginner')),
    completed: false
  },
  {
    id: 'phishing-test',
    title: 'Phishing Awareness Test',
    description: 'Test your ability to identify phishing attempts across various scenarios and difficulty levels.',
    category: 'phishing',
    difficulty: 'intermediate',
    estimatedTime: '15-20 minutes',
    icon: <Users className="w-6 h-6" />,
    component: React.lazy(() => import('./PhishingTest')),
    completed: false
  },
  {
    id: 'password-security-beginner',
    title: 'Password Security Basics',
    description: 'Learn how to create strong, secure passwords and protect your online accounts.',
    category: 'secure_coding',
    difficulty: 'beginner',
    estimatedTime: '10-15 minutes',
    icon: <Lock className="w-6 h-6" />,
    component: React.lazy(() => import('./PasswordSecurityBeginner')),
    completed: false
  },
  {
    id: 'social-engineering-game',
    title: 'Social Engineering Defense',
    description: 'Learn to recognize and defend against social engineering attacks in realistic scenarios.',
    category: 'social_engineering',
    difficulty: 'intermediate',
    estimatedTime: '15-20 minutes',
    icon: <Shield className="w-6 h-6" />,
    component: React.lazy(() => import('./SocialEngineeringGame')),
    completed: false
  },
  {
    id: 'malware-analysis-lab',
    title: 'Malware Analysis Lab',
    description: 'Analyze real malware samples and learn to identify malicious behavior patterns.',
    category: 'malware_analysis',
    difficulty: 'advanced',
    estimatedTime: '20-30 minutes',
    icon: <Bug className="w-6 h-6" />,
    component: React.lazy(() => import('./MalwareAnalysisLab')),
    completed: false
  },
  {
    id: 'cryptography-lab',
    title: 'Cryptography Challenge',
    description: 'Decode encrypted messages and learn about various encryption techniques.',
    category: 'cryptography',
    difficulty: 'intermediate',
    estimatedTime: '15-25 minutes',
    icon: <Lock className="w-6 h-6" />,
    component: React.lazy(() => import('./CryptographyLab')),
    completed: false
  },
  {
    id: 'secure-coding-lab',
    title: 'Secure Coding Practice',
    description: 'Find and fix security vulnerabilities in code samples across different languages.',
    category: 'secure_coding',
    difficulty: 'intermediate',
    estimatedTime: '20-30 minutes',
    icon: <Code className="w-6 h-6" />,
    component: React.lazy(() => import('./SecureCodingLab')),
    completed: false
  },
  {
    id: 'incident-response-sim',
    title: 'Incident Response Simulator',
    description: 'Handle realistic cybersecurity incidents and practice emergency response procedures.',
    category: 'incident_response',
    difficulty: 'advanced',
    estimatedTime: '25-35 minutes',
    icon: <AlertTriangle className="w-6 h-6" />,
    component: React.lazy(() => import('./IncidentResponseSimulator')),
    completed: false
  },
  {
    id: 'network-security-lab',
    title: 'Network Security Analysis',
    description: 'Analyze network architectures and identify security vulnerabilities.',
    category: 'network_security',
    difficulty: 'intermediate',
    estimatedTime: '15-25 minutes',
    icon: <Network className="w-6 h-6" />,
    component: React.lazy(() => import('./NetworkSecurityLab')),
    completed: false
  },
  {
    id: 'data-privacy-basics',
    title: 'Data Privacy Fundamentals',
    description: 'Learn how to protect personal and organizational data through proper privacy practices.',
    category: 'data_privacy',
    difficulty: 'beginner',
    estimatedTime: '15-20 minutes',
    icon: <Shield className="w-6 h-6" />,
    component: React.lazy(() => import('./DataPrivacyBeginner')),
    completed: false
  },
  {
    id: 'mobile-security-basics',
    title: 'Mobile Security Essentials',
    description: 'Understand how to secure smartphones and tablets against common mobile threats.',
    category: 'mobile_security',
    difficulty: 'beginner',
    estimatedTime: '15-20 minutes',
    icon: <Lock className="w-6 h-6" />,
    component: React.lazy(() => import('./MobileSecurityBeginner')),
    completed: false
  },
  {
    id: 'iot-security-awareness',
    title: 'IoT Security Awareness',
    description: 'Learn about securing smart devices and understanding IoT security risks.',
    category: 'iot_security',
    difficulty: 'intermediate',
    estimatedTime: '20-25 minutes',
    icon: <Network className="w-6 h-6" />,
    component: React.lazy(() => import('./IoTSecurityBeginner')),
    completed: false
  },
  {
    id: 'cloud-security-fundamentals',
    title: 'Cloud Security Basics',
    description: 'Understand cloud security principles and how to protect data in cloud environments.',
    category: 'cloud_security',
    difficulty: 'intermediate',
    estimatedTime: '20-30 minutes',
    icon: <Cloud className="w-6 h-6" />,
    component: React.lazy(() => import('./CloudSecurityBeginner')),
    completed: false
  },
  {
    id: 'incident-response-procedures',
    title: 'Incident Response Basics',
    description: 'Learn the fundamentals of responding to cybersecurity incidents effectively.',
    category: 'incident_response',
    difficulty: 'intermediate',
    estimatedTime: '25-35 minutes',
    icon: <AlertTriangle className="w-6 h-6" />,
    component: React.lazy(() => import('./IncidentResponseBeginner')),
    completed: false
  },
  {
    id: 'security-policy-understanding',
    title: 'Security Policy Essentials',
    description: 'Understand the importance of security policies and how to follow them properly.',
    category: 'security_policy',
    difficulty: 'beginner',
    estimatedTime: '10-15 minutes',
    icon: <FileText className="w-6 h-6" />,
    component: React.lazy(() => import('./SecurityPolicyBeginner')),
    completed: false
  },
  {
    id: 'risk-assessment-exercises',
    title: 'Risk Assessment Basics',
    description: 'Learn how to identify and assess cybersecurity risks in everyday situations.',
    category: 'risk_assessment',
    difficulty: 'intermediate',
    estimatedTime: '20-25 minutes',
    icon: <BarChart3 className="w-6 h-6" />,
    component: React.lazy(() => import('./RiskAssessmentBeginner')),
    completed: false
  },
  {
    id: 'security-tools-tutorial',
    title: 'Security Tools Overview',
    description: 'Get familiar with common cybersecurity tools and their purposes.',
    category: 'security_tools',
    difficulty: 'beginner',
    estimatedTime: '15-20 minutes',
    icon: <Wrench className="w-6 h-6" />,
    component: React.lazy(() => import('./SecurityToolsBeginner')),
    completed: false
  }
];

const categories = [
  { key: 'all', label: 'All Activities', icon: <Search className="w-4 h-4" /> },
  { key: 'phishing', label: 'Phishing', icon: <Users className="w-4 h-4" /> },
  { key: 'password_security', label: 'Password Security', icon: <Lock className="w-4 h-4" /> },
  { key: 'social_engineering', label: 'Social Engineering', icon: <Shield className="w-4 h-4" /> },
  { key: 'malware_analysis', label: 'Malware Analysis', icon: <Bug className="w-4 h-4" /> },
  { key: 'cryptography', label: 'Cryptography', icon: <Lock className="w-4 h-4" /> },
  { key: 'secure_coding', label: 'Secure Coding', icon: <Code className="w-4 h-4" /> },
  { key: 'incident_response', label: 'Incident Response', icon: <AlertTriangle className="w-4 h-4" /> },
  { key: 'network_security', label: 'Network Security', icon: <Network className="w-4 h-4" /> },
  { key: 'data_privacy', label: 'Data Privacy', icon: <Shield className="w-4 h-4" /> },
  { key: 'mobile_security', label: 'Mobile Security', icon: <Lock className="w-4 h-4" /> },
  { key: 'iot_security', label: 'IoT Security', icon: <Network className="w-4 h-4" /> },
  { key: 'cloud_security', label: 'Cloud Security', icon: <Cloud className="w-4 h-4" /> },
  { key: 'security_policy', label: 'Security Policy', icon: <FileText className="w-4 h-4" /> },
  { key: 'risk_assessment', label: 'Risk Assessment', icon: <BarChart3 className="w-4 h-4" /> },
  { key: 'security_tools', label: 'Security Tools', icon: <Wrench className="w-4 h-4" /> }
];

const difficulties = [
  { key: 'all', label: 'All Levels' },
  { key: 'beginner', label: 'Beginner' },
  { key: 'intermediate', label: 'Intermediate' },
  { key: 'advanced', label: 'Advanced' }
];

interface LearningDashboardProps {
  onActivityComplete?: (activityId: string, score: number, total: number) => void;
}

export default function LearningDashboard({ onActivityComplete }: LearningDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [activeTab, setActiveTab] = useState('explore');
  const [userProgress, setUserProgress] = useState<Record<string, UserProgress>>({});
  const [selectedActivity, setSelectedActivity] = useState<LearningActivity | null>(null);

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('cyberaware-learning-progress');
    if (savedProgress) {
      setUserProgress(JSON.parse(savedProgress));
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('cyberaware-learning-progress', JSON.stringify(userProgress));
  }, [userProgress]);

  const filteredActivities = learningActivities.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || activity.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || activity.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const getCompletionPercentage = () => {
    const totalActivities = learningActivities.length;
    const completedActivities = Object.values(userProgress).filter(p => p.completed).length;
    return Math.round((completedActivities / totalActivities) * 100);
  };

  const getAverageScore = () => {
    const scores = Object.values(userProgress).map(p => p.score || 0).filter(s => s > 0);
    if (scores.length === 0) return 0;
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  };

  const handleActivityComplete = (activityId: string, score: number, total: number) => {
    const percentage = Math.round((score / total) * 100);
    setUserProgress(prev => ({
      ...prev,
      [activityId]: {
        score: percentage,
        completed: true,
        lastPlayed: new Date()
      }
    }));
    
    if (onActivityComplete) {
      onActivityComplete(activityId, score, total);
    }
  };

  const getActivityProgress = (activity: LearningActivity) => {
    const progress = userProgress[activity.id];
    if (!progress) return { completed: false, score: 0, lastPlayed: undefined };
    return progress;
  };

  const getCategoryIcon = (category: string) => {
    const categoryMap: Record<string, React.ReactNode> = {
      'phishing': <Users className="w-5 h-5" />,
      'social_engineering': <Shield className="w-5 h-5" />,
      'malware_analysis': <Bug className="w-5 h-5" />,
      'cryptography': <Lock className="w-5 h-5" />,
      'secure_coding': <Code className="w-5 h-5" />,
      'incident_response': <AlertTriangle className="w-5 h-5" />,
      'network_security': <Network className="w-5 h-5" />
    };
    return categoryMap[category] || <Search className="w-5 h-5" />;
  };

  if (selectedActivity) {
    const ActivityComponent = selectedActivity.component;
    return (
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <Button 
            onClick={() => setSelectedActivity(null)}
            variant="outline"
            className="flex items-center gap-2"
          >
            ← Back to Dashboard
          </Button>
          <div className="flex items-center gap-4">
            <Badge variant="outline">{selectedActivity.difficulty.toUpperCase()}</Badge>
            <Badge variant="secondary">{selectedActivity.estimatedTime}</Badge>
          </div>
        </div>
        <ActivityComponent onComplete={(score: number, total: number) => handleActivityComplete(selectedActivity.id, score, total)} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Cybersecurity Learning Hub</h1>
          <p className="text-gray-600 mt-1">Master cybersecurity skills through interactive learning activities</p>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-gray-600">Overall Progress</p>
            <p className="text-2xl font-bold text-purple-600">{getCompletionPercentage()}%</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Average Score</p>
            <p className="text-2xl font-bold text-blue-600">{getAverageScore()}%</p>
          </div>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Activities Completed</p>
                <p className="text-2xl font-bold">
                  {Object.values(userProgress).filter(p => p.completed).length}/{learningActivities.length}
                </p>
              </div>
              <Trophy className="w-8 h-8 text-yellow-600" />
            </div>
            <Progress value={getCompletionPercentage()} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Average Score</p>
                <p className="text-2xl font-bold">{getAverageScore()}%</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
            <Progress value={getAverageScore()} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Time Invested</p>
                <p className="text-2xl font-bold">~3.5 hours</p>
              </div>
              <Clock className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-xs text-gray-500 mt-2">Estimated based on completed activities</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="explore">Explore Activities</TabsTrigger>
          <TabsTrigger value="progress">My Progress</TabsTrigger>
        </TabsList>

        <TabsContent value="explore">
          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search activities..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category.key} value={category.key}>
                        <div className="flex items-center gap-2">
                          {category.icon}
                          <span>{category.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    {difficulties.map(difficulty => (
                      <SelectItem key={difficulty.key} value={difficulty.key}>
                        {difficulty.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Activities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredActivities.map((activity) => {
              const progress = getActivityProgress(activity);
              
              return (
                <Card key={activity.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          {activity.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{activity.title}</CardTitle>
                          <Badge variant="outline" className="mt-1">{activity.difficulty}</Badge>
                        </div>
                      </div>
                      {progress.completed && (
                        <Star className="w-5 h-5 text-yellow-500" />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600">{activity.description}</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {activity.estimatedTime}
                      </span>
                      <span className="flex items-center gap-1">
                        {getCategoryIcon(activity.category)}
                        {categories.find(c => c.key === activity.category)?.label}
                      </span>
                    </div>

                    {progress.completed && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Score: {progress.score}%</span>
                        <Badge variant="default">Completed</Badge>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button 
                        onClick={() => setSelectedActivity(activity)}
                        className="flex-1 bg-purple-600 hover:bg-purple-700"
                      >
                        {progress.completed ? 'Replay' : 'Start Activity'}
                      </Button>
                      {progress.lastPlayed && (
                        <Button variant="outline" size="sm">
                          Last played: {progress.lastPlayed.toLocaleDateString()}
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredActivities.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No activities found</h3>
                <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="progress">
          <Card>
            <CardHeader>
              <CardTitle>Your Learning Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {learningActivities.map((activity) => {
                  const progress = getActivityProgress(activity);
                  
                  return (
                    <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          {activity.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold">{activity.title}</h4>
                          <p className="text-sm text-gray-600">{activity.description}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline">{activity.difficulty}</Badge>
                            <Badge variant="secondary">{activity.estimatedTime}</Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {progress.completed ? (
                          <>
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold text-green-600">{progress.score}%</span>
                              <Star className="w-5 h-5 text-yellow-500" />
                            </div>
                            <p className="text-sm text-gray-500">Completed</p>
                          </>
                        ) : (
                          <>
                            <span className="text-lg font-bold text-gray-400">Not Started</span>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedActivity(activity)}
                            >
                              Start
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}