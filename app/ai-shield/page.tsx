'use client'

import AIShieldPageContent from "./chat"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { AlertTriangle, Mic, BarChart3, Target, Calculator, TrendingUp, Database, Globe, Brain, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedStat } from "@/components/animated-stat"
import { DemoModal } from "@/components/demo-modal"

export default function AIShieldPage() {
  const [userEmail, setUserEmail] = useState("")
  const [userName, setUserName] = useState("")

  return (
    <main className="min-h-screen bg-white">
      <Navigation />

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
            <AIShieldPageContent userEmail={userEmail} setUserEmail={setUserEmail} setUserName={setUserName} />
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {/* Core Features */}
              <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-lg">🛡️ Security Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/ai-shield/phishing-test">
                  <Button
                    className="w-full justify-start bg-orange-600 hover:bg-orange-700"
                  >
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Advanced Phishing Test
                  </Button>
                  </Link>
                  <p className="text-white-300 text-xs">Test against AI-powered and emerging threats</p>

                  <Link href="/ai-shield/voice-assistant">
                  <Button
                    className="w-full justify-start bg-green-600 hover:bg-green-700"
                  >
                    <Mic className="h-4 w-4 mr-2" />
                    Voice Security Assistant
                  </Button>
                  </Link>
                  <p className="text-white-300 text-xs">Speak your security concerns naturally</p>

                  <Link href="/ai-shield/dashboard">
                  <Button
                    className="w-full justify-start bg-blue-600 hover:bg-blue-700"
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Security Dashboard
                  </Button>
                  </Link>
                  <p className="text-white-300 text-xs">Real-time security posture monitoring</p>

                  <Link href="/ai-shield/trends">
                  <Button
                    className="w-full justify-start bg-red-600 hover:bg-red-700"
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
                    onClick={async () => {
                      if (!userEmail) {
                        alert("Please complete email analysis first")
                        return
                      }
                      const response = await fetch("/api/security/advanced-fraud-score", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          userProfile: {
                            breachData: { totalExposures: 2 },
                            socialData: { profilesFound: 8 },
                          },
                        }),
                      })
                      const data = await response.json()
                      alert(
                        `Fraud Risk Score: ${data.fraudScore.overallScore}/1000 (${data.fraudScore.riskLevel.replace("_", " ")} risk)`,
                      )
                    }}
                    className="w-full justify-start bg-purple-600 hover:bg-purple-700"
                  >
                    <Calculator className="h-4 w-4 mr-2" />
                    Advanced Fraud Score
                  </Button>
                  <p className="text-white-300 text-xs">Comprehensive fraud risk calculation</p>

                  <Button
                    onClick={async () => {
                      if (!userEmail || !userName) {
                        alert("Please complete full assessment first")
                        return
                      }
                      const response = await fetch("/api/security/comprehensive-dashboard", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          userProfile: {
                            email: userEmail,
                            name: userName,
                            breachData: { totalExposures: 2 },
                            socialData: { profilesFound: 8 },
                          },
                        }),
                      })
                      const data = await response.json()
                      console.log("Dashboard data:", data)
                      alert(`Security Score: ${data.dashboard.overallSecurityScore}/100`)
                    }}
                    className="w-full justify-start bg-cyan-600 hover:bg-cyan-700"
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
                    className="w-full text-xs border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    📧 Check Email Breaches
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-xs border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    🔍 Scan Social Media
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-xs border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    🛡️ Generate Security Report
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-xs border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    📊 View Risk Analysis
                  </Button>
                </CardContent>
              </Card>
            </div>
            <DemoModal />
          </section>

      <Footer />
    </main>
  )
}