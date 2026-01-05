'use client'

import AIShieldPageContent, { useChatLogic } from "./chat"
import Link from "next/link"
import { useState } from "react"
import { Badge } from "@/src/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/src/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/src/components/ui/dialog";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { AlertTriangle, Loader2, Mic, BarChart3, Target, Calculator, TrendingUp, Database, Globe, Brain, Shield } from "lucide-react"
import { Button } from "@/src/components/ui/button"
import { AnimatedStat } from "@/src/components/animated-stat"
import { DemoModal } from "@/src/components/demo-modal"
import { apiClient } from "@/src/lib/api-client";
import { UserProvider, useUser } from "@/src/context/UserContext";

interface UserInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (email: string, name: string) => void;
}

function UserInfoModal({ isOpen, onClose, onSubmit }: UserInfoModalProps) {
  const { setUserEmail, setUserName } = useUser();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = () => {
    if (email && name) {
      onSubmit(email, name);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-white">
        <DialogHeader>
          <DialogTitle>Information Required</DialogTitle>
          <DialogDescription>
            An email and full name are required for this feature to work. Please provide them below.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="col-span-3" placeholder="name@example.com" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Full Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" placeholder="John Doe" />
          </div>
        </div>
        <Button onClick={handleSubmit} disabled={!email || !name}>Submit and Continue</Button>
      </DialogContent>
    </Dialog>
  );
}

function AIShieldPageContentWrapper() {
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [onModalSubmit, setOnModalSubmit] = useState<(() => void) | null>(null);
  const { userEmail, userName, setUserEmail, setUserName } = useUser();

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-purple-100 text-purple-600 mb-6">Your Personal AI Security Advisor</Badge>
              <h1 className="text-5xl lg:text-6xl font-bold text-white-900 mb-6 leading-tight">
                AI Shield <span className="text-purple-600">Sentinel</span>
              </h1>
              <p className="text-xl text-white-600 mb-8 leading-relaxed">
                Get real-time risk assessments, threat detection, and personalized security recommendations to protect your digital life.
              </p>
            </div>
            <AIShieldPageContent />
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-pink-600">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {/* Core Features */}
              <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-lg">🛡️ Security Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/ai-shield/phishing-test">
                  <Button
                    variant="warning"
                    className="w-full justify-start"
                  >
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Advanced Phishing Test
                  </Button>
                  </Link>
                  <p className="text-white-300 text-xs">Test against AI-powered and emerging threats</p>

                  <Link href="/ai-shield/voice-assistant">
                  <Button
                    variant="success"
                    className="w-full justify-start"
                  >
                    <Mic className="h-4 w-4 mr-2" />
                    Voice Security Assistant
                  </Button>
                  </Link>
                  <p className="text-white-300 text-xs">Speak your security concerns naturally</p>

                  <Link href="/ai-shield/dashboard">
                  <Button
                    variant="info"
                    className="w-full justify-start"
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Security Dashboard
                  </Button>
                  </Link>
                  <p className="text-white-300 text-xs">Real-time security posture monitoring</p>

                  <Link href="/ai-shield/trends">
                  <Button
                    variant="destructive"
                    className="w-full justify-start"
                  >
                    <Target className="h-4 w-4 mr-2" />
                    Cybercrime Trends 2024
                  </Button>
                  </Link>
                  <p className="text-white-300 text-xs">Latest fraud trends across key life areas</p>
                </CardContent>
              </Card>

              {/* Advanced Analytics */}
              <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-lg">📊 Advanced Analytics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    onClick={() => {
                      const action = async () => {
                        const userProfile = { email: userEmail, name: userName };
                        const data = await apiClient.getAdvancedFraudScore(userProfile).catch(err => {
                          alert(`API Error: ${err.message}`);
                        });
                        if (!data) return;
                        alert(
                          `Fraud Risk Score: ${data.fraudScore.overallScore}/1000 (${data.fraudScore.riskLevel.replace("_", " ")} risk)`,
                        );
                      };

                      if (!userEmail || !userName) {
                        setOnModalSubmit(() => action);
                        setIsInfoModalOpen(true);
                      } else {
                        action();
                      }
                    }}
                    variant="primary"
                    className="w-full justify-start"
                    disabled={!userEmail || !userName}
                  >
                    <Calculator className="h-4 w-4 mr-2" />
                    Advanced Fraud Score
                  </Button>
                  <p className="text-white-300 text-xs">Comprehensive fraud risk calculation</p>

                  <Button
                    onClick={() => {
                      const action = async () => {
                        const userProfile = {
                          email: userEmail,
                          name: userName,
                        };
                        const data = await apiClient.getComprehensiveDashboard(userProfile).catch(err => {
                          alert(`API Error: ${err.message}`);
                        });
                        if (!data) return;
                        alert(`Security Score: ${data.dashboard.overallSecurityScore}/100`);
                      };

                      if (!userEmail || !userName) {
                        setOnModalSubmit(() => action);
                        setIsInfoModalOpen(true);
                      } else {
                        action();
                      }
                    }}
                    variant="info"
                    className="w-full justify-start"
                    disabled={!userEmail || !userName}
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Comprehensive Dashboard
                  </Button>
                  <p className="text-white-300 text-xs">Executive security overview</p>
                </CardContent>
              </Card>

              {/* Security Stats */}
              <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-lg">📈 Platform Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Database className="h-4 w-4 text-blue-400 mr-2" />
                        <span className="text-white-300 text-sm">Breach Records</span>
                      </div>
                      <span className="text-white font-semibold flex items-center"><AnimatedStat value={15} />B+</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Globe className="h-4 w-4 text-green-400 mr-2" />
                        <span className="text-white-300 text-sm">Social Platforms</span>
                      </div>
                      <span className="text-white font-semibold"><AnimatedStat value={50} plus /></span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Brain className="h-4 w-4 text-purple-400 mr-2" />
                        <span className="text-white-300 text-sm">AI Models</span>
                      </div>
                      <span className="text-white font-semibold">Advanced</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Shield className="h-4 w-4 text-orange-400 mr-2" />
                        <span className="text-white-300 text-sm">Threat Detection</span>
                      </div>
                      <span className="text-white font-semibold">Real-time</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-lg">⚡ Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full text-xs border-border text-foreground hover:bg-accent bg-transparent"
                  >
                    📧 Check Email Breaches
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-xs border-border text-foreground hover:bg-accent bg-transparent"
                  >
                    🔍 Scan Social Media
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-xs border-border text-foreground hover:bg-accent bg-transparent"
                  >
                    🛡️ Generate Security Report
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-xs border-border text-foreground hover:bg-accent bg-transparent"
                  >
                    📊 View Risk Analysis
                  </Button>
                </CardContent>
              </Card>
            </div>
            <DemoModal />
          </section>

      <UserInfoModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        onSubmit={(email, name) => {
          setUserEmail(email);
          setUserName(name);
          setIsInfoModalOpen(false);
        }}
      />
    </div>
  )
}

export default function AIShieldPage() {
  return (
    <UserProvider>
      <AIShieldPageContentWrapper />
    </UserProvider>
  );
}