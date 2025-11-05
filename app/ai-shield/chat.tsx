"use client"

import ReactMarkdown from 'react-markdown';
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Shield, AlertTriangle, CheckCircle, Send, Eye, Brain, } from "lucide-react"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  riskLevel?: "low" | "medium" | "high" | "critical"
  recommendations?: string[]
  data?: any
}

interface AIShieldPageContentProps {
  userEmail: string
  setUserEmail: (email: string) => void
  setUserName: (name: string) => void
}

export default function AIShieldPageContent({ userEmail, setUserEmail, setUserName }: AIShieldPageContentProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content: `🛡️ **Welcome to AI Shield Sentinel - Your Complete Cybersecurity Command Center**\n\nI'm your advanced AI security advisor with comprehensive protection capabilities:\n\n🔍 **Email Breach Check** - Scan against **15+ billion compromised accounts** from major data breaches\n🌐 **Social Footprint Analysis** - Discover your digital presence across **50+ social platforms**  \n🤖 **AI-Powered Advice** - Get personalized security recommendations from advanced AI\n🎤 **Voice Assistant** - Speak your security concerns naturally\n📊 **Security Dashboard** - Monitor your complete security posture in real-time\n🎯 **Fraud Score** - Calculate your comprehensive fraud risk with advanced algorithms\n\n**Ready to secure your digital life?** Share your email address to begin your comprehensive security assessment.`,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState<"email" | "name" | "complete">("email")

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    try {
      let response

      if (currentStep === "email") {
        setUserEmail(input)

        // Comprehensive breach check
        response = await fetch("/api/security/comprehensive-breach-check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: input }),
        })
        setCurrentStep("name")
      } else if (currentStep === "name") {
        setUserName(input)

        // Comprehensive social footprint analysis
        const socialResponse = await fetch("/api/security/social-platforms-scan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: userEmail, name: input }),
        })
        const socialData = await socialResponse.json()

        // Get breach data for comprehensive analysis
        const breachResponse = await fetch("/api/security/comprehensive-breach-check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: userEmail }),
        })
        const breachData = await breachResponse.json()

        // Generate AI-powered comprehensive advice
        response = await fetch("/api/security/ai-advisor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: userEmail,
            name: input,
            breachData: breachData.results,
            socialData: socialData.results,
          }),
        })

        setCurrentStep("complete")
      }

      if (response) {
        const data = await response.json()

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: "assistant",
          content: data.message || "I've completed your security analysis. Please check the results above.",
          timestamp: new Date(),
          riskLevel: data.riskLevel || data.results?.riskLevel || data.fraudScore?.riskLevel,
          recommendations: Array.isArray(data.recommendations)
            ? data.recommendations.filter((rec: any) => typeof rec === "string").slice(0, 5)
            : data.results?.recommendations?.filter((rec: any) => typeof rec === "string").slice(0, 5) || [],
          data: {
            riskLevel: data.riskLevel,
            securityScore: data.securityScore,
            summary: data.summary,
          },
        }

        setMessages((prev) => [...prev, assistantMessage])
      }
    } catch (error) {
      console.error("Error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content:
          "I apologize, but I encountered an error while processing your request. Please try again or contact support if the issue persists.",
        timestamp: new Date(),
        riskLevel: "medium",
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
      setInput("")
    }
  }

  const getRiskColor = (level?: string) => {
    switch (level) {
      case "low":
      case "very_low":
        return "bg-green-100 text-green-800 border-green-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "critical":
      case "very_high":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getRiskIcon = (level?: string) => {
    switch (level) {
      case "low":
      case "very_low":
        return <CheckCircle className="h-4 w-4" />
      case "medium":
        return <Eye className="h-4 w-4" />
      case "high":
      case "critical":
      case "very_high":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
  }

  return (
    <div className="relative">
      <Card className="bg-white/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Brain className="h-5 w-5 mr-2" />
            AI Security Advisor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-96 mb-4 pr-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg p-4 ${message.type === "user" ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-800"}`}
                  >
                    <div className="whitespace-pre-wrap">
                      <ReactMarkdown>{message.content}</ReactMarkdown>
                    </div>

                    {message.riskLevel && (
                      <div className="mt-3">
                        <Badge className={`${getRiskColor(message.riskLevel)} flex items-center space-x-1`}>
                          {getRiskIcon(message.riskLevel)}
                          <span className="capitalize">{message.riskLevel.replace("_", " ")} Risk</span>
                        </Badge>
                      </div>
                    )}

                    {message.recommendations && message.recommendations.length > 0 && (
                      <div className="mt-3">
                        <h4 className="font-semibold mb-2">🛡️ Key Recommendations:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                          {message.recommendations.slice(0, 5).map((rec, index) => (
                            <li key={index}>{rec}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="text-xs opacity-70 mt-2">{message.timestamp.toLocaleTimeString()}</div>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-800 rounded-lg p-4">
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-800"></div>
                      <span>
                        {currentStep === "email"
                          ? "Scanning 15+ billion breach records..."
                          : currentStep === "name"
                            ? "Analyzing 50+ social platforms..."
                            : "Generating AI-powered insights..."}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="flex space-x-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                currentStep === "email"
                  ? "Enter your email address..."
                  : currentStep === "name"
                    ? "Enter your full name..."
                    : "Ask a security question..."
              }
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              disabled={isLoading}
              className="bg-white border-gray-300 text-gray-900 placeholder-gray-400"
            />
            <Button
              onClick={handleSendMessage}
              disabled={isLoading || !input.trim()}
              className="bg-purple-600 hover:bg-purple-700"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
