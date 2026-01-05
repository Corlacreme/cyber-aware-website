"use client"

import Navigation from "@/src/components/Navigation"
import Footer from "@/src/components/Footer"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Badge } from "@/src/components/ui/badge"
import { Alert, AlertDescription } from "@/src/components/ui/alert"
import { DemoModal } from "@/src/components/demo-modal"
import { Shield, AlertTriangle, CheckCircle, Eye, Mail, Globe, TrendingUp, Users, Lock } from "lucide-react"

interface SecurityMetric {
  label: string
  value: string
  trend: "up" | "down" | "stable"
  severity: "low" | "medium" | "high" | "critical"
}

interface SecurityAlert {
  id: string
  type: string
  title: string
  description: string
  severity: "low" | "medium" | "high" | "critical"
  timestamp: Date
  actionRequired: boolean
}

const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "text-green-600 bg-green-50 border-green-200"
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "high":
        return "text-orange-600 bg-orange-50 border-orange-200"
      case "critical":
        return "text-red-600 bg-red-50 border-red-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
}

const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "low":
        return <CheckCircle className="h-4 w-4" />
      case "medium":
        return <Eye className="h-4 w-4" />
      case "high":
        return <AlertTriangle className="h-4 w-4" />
      case "critical":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
}

const DashboardHeader = () => (
    <div className="flex items-center justify-between mb-8">
        <div>
            <h1 className="text-3xl font-bold text-white mb-2">Security Dashboard</h1>
            <p className="text-gray-300">Monitor your cybersecurity posture in real-time</p>
        </div>
        <Button className="bg-purple-600 hover:bg-purple-700">
            <Shield className="h-4 w-4 mr-2" />
            Run New Scan
        </Button>
    </div>
)

const MetricsGrid = ({ metrics }: { metrics: SecurityMetric[] }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur-lg border-white/20">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-300 text-sm">{metric.label}</p>
                            <p className="text-2xl font-bold text-white">{metric.value}</p>
                        </div>
                        <div className={`p-2 rounded-full ${getSeverityColor(metric.severity)}`}>
                            {getSeverityIcon(metric.severity)}
                        </div>
                    </div>
                    <div className="flex items-center mt-2">
                        <TrendingUp
                            className={`h-4 w-4 mr-1 ${
                                metric.trend === "up"
                                ? "text-red-400"
                                : metric.trend === "down"
                                    ? "text-green-400"
                                    : "text-gray-400"
                            }`}
                        />
                        <span className="text-xs text-gray-400 capitalize">{metric.trend}</span>
                    </div>
                </CardContent>
            </Card>
        ))}
    </div>
)

const AlertsSection = ({ alerts }: { alerts: SecurityAlert[] }) => (
    <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader>
                <CardTitle className="text-white flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Recent Security Alerts
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div aria-live="polite" aria-atomic="true" className="space-y-4">
                    {alerts.map((alert) => (
                        <Alert key={alert.id} className={`${getSeverityColor(alert.severity)} border`}>
                            <AlertTriangle className="h-4 w-4" />
                            <AlertDescription>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h4 className="font-semibold">{alert.title}</h4>
                                        <p className="text-sm mt-1">{alert.description}</p>
                                        <p className="text-xs mt-2 opacity-70">{alert.timestamp.toLocaleString()}</p>
                                    </div>
                                    {alert.actionRequired && (
                                        <Badge variant="destructive" className="ml-2">
                                            Action Required
                                        </Badge>
                                    )}
                                </div>
                            </AlertDescription>
                        </Alert>
                    ))}
                </div>
            </CardContent>
        </Card>
        <QuickActions />
    </div>
)

const QuickActions = () => (
    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
        <CardHeader>
            <CardTitle className="text-white flex items-center">
                <Lock className="h-5 w-5 mr-2" />
                Quick Security Actions
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-3">
                <Button className="w-full justify-start bg-blue-600 hover:bg-blue-700">
                    <Mail className="h-4 w-4 mr-2" />
                    Check Email for New Breaches
                </Button>
                <Button className="w-full justify-start bg-green-600 hover:bg-green-700">
                    <Users className="h-4 w-4 mr-2" />
                    Audit Social Media Privacy
                </Button>
                <Button className="w-full justify-start bg-purple-600 hover:bg-purple-700">
                    <Globe className="h-4 w-4 mr-2" />
                    Scan Dark Web Mentions
                </Button>
                <Button className="w-full justify-start bg-orange-600 hover:bg-orange-700">
                    <Shield className="h-4 w-4 mr-2" />
                    Generate Security Report
                </Button>
            </div>
        </CardContent>
    </Card>
)

const ScoreBreakdown = () => (
    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
        <CardHeader>
            <CardTitle className="text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Security Score Breakdown
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                    <div className="text-3xl font-bold text-yellow-400 mb-2">6.2/10</div>
                    <p className="text-gray-300">Overall Score</p>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                        <div className="bg-yellow-400 h-2 rounded-full w-[62%]"></div>
                    </div>
                </div>
                <div className="text-center">
                    <div className="text-3xl font-bold text-red-400 mb-2">4.1/10</div>
                    <p className="text-gray-300">Email Security</p>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                        <div className="bg-red-400 h-2 rounded-full w-[41%]"></div>
                    </div>
                </div>
                <div className="text-center">
                    <div className="text-3xl font-bold text-orange-400 mb-2">7.8/10</div>
                    <p className="text-gray-300">Social Privacy</p>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                        <div className="bg-orange-400 h-2 rounded-full w-[78%]"></div>
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
)

export default function SecurityDashboard() {
  const [metrics, setMetrics] = useState<SecurityMetric[]>([
    { label: "Email Breaches", value: "3", trend: "stable", severity: "medium" },
    { label: "Social Platforms", value: "7", trend: "up", severity: "medium" },
    { label: "Risk Score", value: "6.2/10", trend: "down", severity: "medium" },
    { label: "Last Scan", value: "2 hours ago", trend: "stable", severity: "low" },
  ])

  const [alerts, setAlerts] = useState<SecurityAlert[]>([
    {
      id: "1",
      type: "breach",
      title: "New Data Breach Detected",
      description: "Your email was found in the recent DataCorp breach affecting 1.2M users",
      severity: "high",
      timestamp: new Date(),
      actionRequired: true,
    },
    {
      id: "2",
      type: "social",
      title: "Privacy Settings Changed",
      description: "LinkedIn profile visibility increased - personal information now public",
      severity: "medium",
      timestamp: new Date(Date.now() - 3600000),
      actionRequired: false,
    },
  ])

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <DashboardHeader />
        <MetricsGrid metrics={metrics} />
        <AlertsSection alerts={alerts} />
        <ScoreBreakdown />
        <DemoModal />
      </div>
      <Footer />
    </main>
  )
}