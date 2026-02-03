"use client"

import { useState, useEffect, useId, useRef, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Badge } from "@/src/components/ui/badge"
import { Alert, AlertDescription } from "@/src/components/ui/alert"
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Mail,
  Globe,
  TrendingUp,
  Users,
  Lock,
  CreditCard,
  FileText,
  X,
  Activity as ActivityIcon,
  RefreshCw,
  BrainCircuit,
  Fingerprint,
  User,
  Info,
  ChevronDown,
  ChevronUp
} from "lucide-react"
import { UserProvider, useUser } from "@/src/context/UserContext"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/src/components/ui/dialog"
import { FeedbackButton } from "@/src/components/feedback-button"
import { Input } from "@/src/components/ui/input"
import { Label } from "@/src/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs"

interface SecurityMetric {
  name: string
  value: string
  trend: "up" | "down" | "stable"
  severity: "low" | "medium" | "high" | "critical"
  description?: string
  change?: string
}

interface SecurityAlert {
  id: string
  type: string
  title: string
  description: string
  severity: "low" | "medium" | "high" | "critical"
  timestamp: Date
  actionRequired: boolean
  status?: "new" | "acknowledged" | "resolved"
  affectedAssets?: string[]
  recommendations?: string[]
}

interface MonitoredAsset {
  id: string
  name: string
  type: "email" | "financial" | "social" | "personal"
  status: "secure" | "warning" | "breached"
  lastScan: string
}

interface ActivityLog {
  id: string
  action: string
  timestamp: Date
  status: "completed" | "failed" | "in-progress"
}

interface ScoreData {
  overall: number
  email: number
  social: number
}

interface Recommendation {
  id: string
  title: string
  description: string
  impact: "high" | "medium" | "low"
  status: "pending" | "completed" | "ignored"
}

interface DarkWebHit {
  id: string
  source: string
  dataType: string
  date: string
  severity: "critical" | "high" | "medium"
}

interface InferredAnalysis {
  identityCompleteness: number
  riskAppetite: number
  privacyConsciousness: number
  technicalSophistication: string
  forecastedVectors: {
    vector: string
    probability: number
    severity: string
    reasoning: string
  }[]
  temporalDynamics: {
    breachVelocity: number
    exposureWindowYears: number
    dormancyStatus: "Active" | "Dormant" | "Sporadic"
  }
  attackSurfaceTopology: {
    attackSurfaceScore: number
    criticalPathways: string[]
    vectorDiversity: number
  }
  socioTechnicalGraph: {
    influencePotential: number
    targetValue: "Low" | "Medium" | "High" | "Critical"
    socialGraphDensity: number
  }
}

interface ThreatPersona {
  attackerType: "cybercriminal" | "scammer" | "identity_thief" | "stalker" | "social_engineer"
  likelihood: "low" | "medium" | "high" | "critical"
  attackVector: string
  exploitableData: string[]
  attackScenario: string
  preventionSteps: string[]
}

type ScanStage = "idle" | "collecting" | "analyzing" | "summarizing" | "complete"

interface DeltaSummary {
  scoreDelta: number
  alertDelta: number
  recommendationDelta: number
  darkWebDelta: number
  lastScan: string
}

interface UserInfoModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (email: string, name: string) => Promise<void>
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
}

function UserInfoModal({ isOpen, onClose, onSubmit }: UserInfoModalProps) {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async () => {
    if (email && name) {
      setIsLoading(true)
      setError("")
      try {
        await onSubmit(email, name)
      } catch (err) {
        setError("The service is unavailable at this time and the user should try again later")
      } finally {
        setIsLoading(false)
      }
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-white text-gray-900">
        <DialogHeader>
          <DialogTitle>Information Required</DialogTitle>
          <DialogDescription>
            An email and full name are required to access the dashboard. Please provide them below.
          </DialogDescription>
        </DialogHeader>
        {error && (
          <Alert className="text-red-600 bg-red-50 border-red-200 border mb-4">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="col-span-3"
              placeholder="name@example.com"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Full Name
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="col-span-3"
              placeholder="John Doe"
            />
          </div>
        </div>
        <div className="flex justify-center gap-3">
          <Button variant="outline" onClick={() => router.push('/ai-shield')} disabled={isLoading}>
            Back
          </Button>
          <Button onClick={handleSubmit} disabled={!email || !name || isLoading}>
            {isLoading ? "Submitting..." : "Submit and Continue"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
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

const ExplanationTooltip = ({ text }: { text: string }) => {
  const [isVisible, setIsVisible] = useState(false)
  const tooltipId = useId()
  return (
    <div className="relative inline-flex items-center ml-2">
      <button
        type="button"
        className="text-gray-400 hover:text-purple-600 transition-colors focus:outline-none"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onFocus={() => setIsVisible(true)}
        onBlur={() => setIsVisible(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setIsVisible(false)
          }
        }}
        onClick={(e) => { e.stopPropagation(); setIsVisible(!isVisible); }}
        aria-label="Show explanation"
        aria-expanded={isVisible}
        aria-describedby={isVisible ? tooltipId : undefined}
      >
        <Info className="h-3.5 w-3.5" />
      </button>
      {isVisible && (
        <div
          id={tooltipId}
          role="tooltip"
          className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-72 p-3 bg-white text-xs text-gray-600 rounded-lg border border-gray-200 shadow-xl z-50 leading-relaxed"
        >
          {text}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-white"></div>
        </div>
      )}
    </div>
  )
}

const getMetricExplanation = (name: string) => {
  const explanations: Record<string, string> = {
    "Identity Integrity": "Measures the structural integrity of your digital identity. A lower score indicates your personal data is fragmented across multiple breaches, making it easier for attackers to impersonate you.",
    "Digital Footprint": "Quantifies the size of your online presence. A larger footprint increases your attack surface, providing more data points for social engineering and targeted attacks.",
    "Data Sensitivity Risk": "Assesses the criticality of the data exposed in breaches. Exposure of high-sensitivity data like passwords, SSNs, or financial info triggers a critical risk level.",
    "Email Security Score": "Evaluates the resilience of your primary email address against compromise, factoring in breach history, spam list presence, and domain reputation.",
    "Fraud Risk Score": "A predictive score indicating the likelihood of you becoming a victim of fraud in the next 12 months, based on your current exposure and behavioral patterns.",
    "Password Strength": "An aggregate assessment of your password hygiene based on exposed password hashes. 'Compromised' means your actual passwords have been found in plain text.",
  }
  return explanations[name] || "A key performance indicator for your security posture."
}

const getAlertStatusBadgeClass = (status?: SecurityAlert["status"]) => {
  switch (status) {
    case "resolved":
      return "border-green-200 bg-green-50 text-green-700"
    case "acknowledged":
      return "border-yellow-200 bg-yellow-50 text-yellow-700"
    case "new":
      return "border-gray-200 bg-gray-50 text-gray-600"
    default:
      return "border-gray-200 bg-gray-50 text-gray-600"
  }
}

const renderInlineMarkdown = (text: string) => {
  const parts: Array<string | ReactNode> = []
  const regex = /\*\*(.+?)\*\*/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }
    parts.push(<strong key={`strong-${match.index}`}>{match[1]}</strong>)
    lastIndex = regex.lastIndex
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }

  return parts
}

const parseInsightBlocks = (text: string) => {
  return text
    .split(/\n{2,}/)
    .map((section) => section.split("\n").map((line) => line.trim()).filter(Boolean))
    .filter((lines) => lines.length > 0)
    .map((lines) => {
      let heading: string | undefined
      const hasHeading = lines[0].startsWith("**") && lines[0].endsWith("**")
      const remainingLines = hasHeading ? lines.slice(1) : lines

      if (hasHeading) {
        heading = lines[0].replace(/^\*\*|\*\*$/g, "").trim()
      }

      const items = remainingLines.filter((line) => line.startsWith("- "))
      const paragraphLines = remainingLines.filter((line) => !line.startsWith("- "))

      return {
        heading,
        items: items.length ? items.map((line) => line.replace(/^- /, "").trim()) : undefined,
        paragraph: paragraphLines.length ? paragraphLines.join(" ") : undefined,
      }
    })
}

const getThreatPriorityDot = (text: string) => {
  const upper = text.toUpperCase()
  if (upper.includes("CRITICAL")) return "bg-red-500"
  if (upper.includes("HIGH")) return "bg-orange-500"
  if (upper.includes("MEDIUM")) return "bg-yellow-500"
  if (upper.includes("LOW")) return "bg-green-500"
  return "bg-purple-400"
}

const getThreatPriorityText = (text: string) => {
  const upper = text.toUpperCase()
  if (upper.includes("CRITICAL")) return "text-red-600"
  if (upper.includes("HIGH")) return "text-orange-600"
  if (upper.includes("MEDIUM")) return "text-yellow-700"
  if (upper.includes("LOW")) return "text-green-600"
  return "text-gray-600"
}

const renderThreatItem = (item: string) => {
  const match = item.match(/\b(CRITICAL|HIGH|MEDIUM|LOW)\b/i)
  if (!match || match.index === undefined) {
    return renderInlineMarkdown(item)
  }

  const start = match.index
  const end = start + match[0].length
  const before = item.slice(0, start)
  const after = item.slice(end)

  return (
    <>
      {renderInlineMarkdown(before)}
      <span className={getThreatPriorityText(match[0])}>{match[0]}</span>
      {renderInlineMarkdown(after)}
  </>
  )
}

const normalizeHeading = (heading?: string) => {
  if (!heading) return undefined
  if (/executive summary|security snapshot/i.test(heading)) {
    return "Security Snapshot"
  }
  return heading
}

const computeInsightConfidence = (dashboard: {
  metrics?: any[]
  alerts?: any[]
  assets?: any[]
  darkWebHits?: any[]
  inferredAnalysis?: any
  threatPersonas?: any[]
}) => {
  let score = 50

  if (dashboard.metrics?.length) score += 10
  if (dashboard.alerts?.length) score += 5
  if (dashboard.assets?.length) score += 5
  if (dashboard.darkWebHits?.length) score += 5
  if (dashboard.inferredAnalysis) score += 15
  if (dashboard.threatPersonas?.length) score += 10

  score = Math.min(95, score)

  const label = score >= 80 ? "High" : score >= 60 ? "Moderate" : "Low"
  return { score, label }
}

const getConfidenceBadgeClass = (score: number) => {
  if (score >= 80) return "border-green-200 bg-green-50 text-green-700"
  if (score >= 60) return "border-yellow-200 bg-yellow-50 text-yellow-700"
  return "border-red-200 bg-red-50 text-red-700"
}

const DashboardHeader = ({ onScan, isScanning }: { onScan: () => void; isScanning: boolean }) => (
    <div className="flex items-center justify-between mb-8">
        <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Security Dashboard</h1>
            <p className="text-gray-500">Real-time monitoring and threat intelligence</p>
        </div>
        <Button 
            onClick={onScan} 
            disabled={isScanning}
            className="bg-purple-600 hover:bg-purple-700 transition-all duration-300 shadow-lg shadow-purple-200"
        >
            {isScanning ? (
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            ) : (
                <Shield className="h-4 w-4 mr-2" />
            )}
            {isScanning ? "Scanning..." : "Run New Scan"}
        </Button>
    </div>
)

const MetricsGrid = ({ metrics }: { metrics: SecurityMetric[] }) => (
    <motion.div 
      className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
        {metrics.map((metric) => (
            <motion.div key={metric.name} variants={itemVariants} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
            <Card className="bg-white border-purple-100 hover:shadow-md transition-all duration-300 shadow-sm h-full">
                <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className={`p-2 rounded-lg ${getSeverityColor(metric.severity)} bg-opacity-20`}>
                            {getSeverityIcon(metric.severity)}
                        </div>
                        {metric.change && (
                            <Badge variant="outline" className={`${
                                metric.trend === 'up' ? 'text-red-600 border-red-200 bg-red-50' : 
                                metric.trend === 'down' ? 'text-green-600 border-green-200 bg-green-50' : 'text-gray-600 border-gray-200 bg-gray-50'
                            }`}>
                                {metric.change}
                            </Badge>
                        )}
                    </div>
                    <div>
                        <div className="flex items-center mb-1">
                            <p className="text-gray-500 text-sm font-medium">{metric.name}</p>
                            <ExplanationTooltip text={getMetricExplanation(metric.name)} />
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 mb-2">{metric.value}</h3>
                        <div className="flex items-center mt-2 mb-3">
                        <TrendingUp
                            className={`h-4 w-4 mr-1 ${
                                metric.trend === "up"
                                ? "text-red-500"
                                : metric.trend === "down"
                                    ? "text-green-500"
                                    : "text-gray-400"
                            }`}
                        />
                        <span className="text-xs text-gray-500 capitalize">{metric.trend}</span>
                        </div>
                        <p className="text-xs text-gray-500 leading-relaxed border-t border-gray-100 pt-3">
                            {metric.description || "Monitoring active."}
                        </p>
                    </div>
                </CardContent>
            </Card>
            </motion.div>
        ))}
    </motion.div>
)

const AlertsSection = ({
  alerts,
  onDismiss,
  onView,
  onResolve,
}: {
  alerts: SecurityAlert[]
  onDismiss: (id: string) => void
  onView: (alert: SecurityAlert) => void
  onResolve: (id: string) => void
}) => (
    <Card className="bg-white border-purple-100 shadow-sm h-full">
            <CardHeader>
                <CardTitle className="text-gray-900 flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Recent Security Alerts
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div aria-live="polite" aria-atomic="true" className="space-y-4">
                    <AnimatePresence mode="popLayout">
                    {alerts.length === 0 ? (
                        <motion.p 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            exit={{ opacity: 0 }}
                            className="text-gray-500 text-center py-8"
                        >
                            No active security alerts. You are safe!
                        </motion.p>
                    ) : alerts.map((alert) => (
                        <motion.div key={alert.id} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                        <Alert className={`${getSeverityColor(alert.severity)} transition-all`}>
                            <AlertDescription className="w-full">
                                <div className="flex items-start justify-between w-full gap-2">
                                    <div className="flex items-start gap-3 flex-1 min-w-0">
                                        <AlertTriangle className="h-4 w-4 mt-1 flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h4 className="font-semibold break-words text-gray-900">{alert.title}</h4>
                                                {alert.actionRequired && (
                                                    <Badge variant="destructive" className="whitespace-nowrap flex-shrink-0">
                                                        Action Required
                                                    </Badge>
                                                )}
                                                <Badge
                                                  variant="outline"
                                                  className={`whitespace-nowrap ${getAlertStatusBadgeClass(alert.status)}`}
                                                >
                                                  {(alert.status
                                                    ? alert.status.replace("_", " ")
                                                    : "New")}
                                                </Badge>
                                            </div>
                                            <p className="text-sm mt-1 break-words whitespace-normal text-gray-700">{alert.description}</p>
                                            <p className="text-xs mt-2 opacity-70 text-gray-500">{alert.timestamp.toLocaleString()}</p>
                                            <div className="mt-3 flex flex-wrap gap-2">
                                                <Button
                                                  variant="outline"
                                                  size="sm"
                                                  onClick={() => onView(alert)}
                                                  className="text-xs border-gray-200 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                                                >
                                                  View details
                                                </Button>
                                                {alert.status !== "resolved" && (
                                                  <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => onResolve(alert.id)}
                                                    className="text-xs border-green-200 text-green-700 hover:bg-green-50"
                                                  >
                                                    Mark resolved
                                                  </Button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => onDismiss(alert.id)}
                                        className="h-6 w-6 p-0 hover:bg-gray-100 flex-shrink-0 text-gray-400 hover:text-gray-600"
                                    >
                                        <X className="h-4 w-4" />
                                        <span className="sr-only">Dismiss</span>
                                    </Button>
                                </div>
                            </AlertDescription>
                        </Alert>
                        </motion.div>
                    ))}
                    </AnimatePresence>
                </div>
            </CardContent>
    </Card>
)

const ScoreBreakdown = ({ scores }: { scores: ScoreData }) => {
    const getScoreColor = (score: number) => {
        if (score >= 8) return "text-green-600";
        if (score >= 5) return "text-yellow-600";
        return "text-red-600";
    };

    const getBarColor = (score: number) => {
        if (score >= 8) return "bg-green-500";
        if (score >= 5) return "bg-yellow-500";
        return "bg-red-500";
    };

    return (
    <Card className="bg-white border-purple-100 mb-8 shadow-sm">
        <CardHeader>
            <CardTitle className="text-gray-900 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Security Score Breakdown
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                    <div className={`text-3xl font-bold mb-2 ${getScoreColor(scores.overall)}`}>{scores.overall}/10</div>
                    <p className="text-gray-500">Overall Score</p>
                    <div className="w-full bg-gray-100 rounded-full h-2 mt-2">
                        <motion.div 
                            className={`${getBarColor(scores.overall)} h-2 rounded-full`} 
                            initial={{ width: 0 }}
                            animate={{ width: `${scores.overall * 10}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                        />
                    </div>
                </div>
                <div className="text-center">
                    <div className={`text-3xl font-bold mb-2 ${getScoreColor(scores.email)}`}>{scores.email}/10</div>
                    <p className="text-gray-500">Email Security</p>
                    <div className="w-full bg-gray-100 rounded-full h-2 mt-2">
                        <motion.div 
                            className={`${getBarColor(scores.email)} h-2 rounded-full`} 
                            initial={{ width: 0 }}
                            animate={{ width: `${scores.email * 10}%` }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                        />
                    </div>
                </div>
                <div className="text-center">
                    <div className={`text-3xl font-bold mb-2 ${getScoreColor(scores.social)}`}>{scores.social}/10</div>
                    <p className="text-gray-500">Social Privacy</p>
                    <div className="w-full bg-gray-100 rounded-full h-2 mt-2">
                        <motion.div 
                            className={`${getBarColor(scores.social)} h-2 rounded-full`} 
                            initial={{ width: 0 }}
                            animate={{ width: `${scores.social * 10}%` }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                        />
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
    );
}

const IdentityMonitoringSection = ({ assets }: { assets: MonitoredAsset[] }) => (
  <Card className="bg-white border-purple-100 mb-8 shadow-sm">
    <CardHeader>
      <CardTitle className="text-gray-900 flex items-center">
        <Shield className="h-5 w-5 mr-2" />
        Monitored Identity Assets
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid md:grid-cols-3 gap-4">
        {assets.map((asset) => (
          <div key={asset.id} className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex items-center justify-between hover:bg-purple-50 transition-all duration-200 group">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white rounded-full border border-gray-100 shadow-sm">
                {asset.type === 'email' ? <Mail className="h-4 w-4 text-blue-400" /> :
                 asset.type === 'financial' ? <CreditCard className="h-4 w-4 text-green-400" /> :
                 asset.type === 'social' ? <Users className="h-4 w-4 text-purple-400" /> :
                 <FileText className="h-4 w-4 text-orange-400" />}
              </div>
              <div>
                <p className="text-gray-900 font-medium text-sm group-hover:text-purple-700 transition-colors">{asset.name}</p>
                <p className="text-xs text-gray-500">Last scan: {asset.lastScan}</p>
              </div>
            </div>
            <Badge
              variant="outline"
              className={`capitalize ${
                asset.status === 'secure'
                  ? 'bg-green-50 text-green-700 border-green-200'
                  : asset.status === 'warning'
                    ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
                    : 'bg-red-50 text-red-700 border-red-200'
              }`}
            >
              {asset.status}
            </Badge>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
)

const SecurityRecommendations = ({ recommendations, onAction }: { recommendations: Recommendation[], onAction: (id: string, action: 'complete' | 'ignore') => void }) => {
    const impactWeight = { high: 3, medium: 2, low: 1 }
    const pendingRecommendations = recommendations
      .filter(r => r.status === 'pending')
      .sort((a, b) => (impactWeight[b.impact] ?? 0) - (impactWeight[a.impact] ?? 0))

    return (
    <Card className="bg-white border-purple-100 mb-8 shadow-sm">
        <CardHeader>
            <CardTitle className="text-gray-900 flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                Recommended Security Actions
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                {pendingRecommendations.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-xl border border-gray-100">
                        <CheckCircle className="h-12 w-12 mx-auto mb-3 opacity-50 text-green-400" />
                        <p className="text-lg font-medium text-gray-900">All Clear!</p>
                        <p className="text-sm">You've completed all recommended security actions.</p>
                    </div>
                ) : (
                    pendingRecommendations.map((rec, index) => (
                        <div key={rec.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-purple-50 transition-colors">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h4 className="font-semibold text-gray-900 text-lg">{rec.title}</h4>
                                    <Badge variant="outline" className="text-xs border-purple-200 bg-purple-50 text-purple-700">
                                        Priority {index + 1}
                                    </Badge>
                                    <Badge variant="outline" className={`${
                                        rec.impact === 'high' ? 'text-red-600 border-red-200 bg-red-50' : 
                                        rec.impact === 'medium' ? 'text-yellow-600 border-yellow-200 bg-yellow-50' : 'text-blue-600 border-blue-200 bg-blue-50'
                                    }`}>
                                        {rec.impact.toUpperCase()} IMPACT
                                    </Badge>
                                </div>
                                <p className="text-sm text-gray-600">{rec.description}</p>
                            </div>
                            <div className="flex gap-3 shrink-0">
                                <Button size="sm" variant="outline" onClick={() => onAction(rec.id, 'ignore')} className="border-gray-200 text-gray-600 hover:text-gray-900 hover:bg-gray-100 hover:border-gray-300">
                                    Ignore
                                </Button>
                                <Button size="sm" onClick={() => onAction(rec.id, 'complete')} className="bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-200">
                                    Fix Now
                                </Button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </CardContent>
    </Card>
  )
}

const DarkWebMonitoringBoard = ({ hits }: { hits: DarkWebHit[] }) => (
    <Card className="bg-white border-purple-100 mb-8 shadow-sm">
        <CardHeader>
            <CardTitle className="text-gray-900 flex items-center">
                <Globe className="h-5 w-5 mr-2" />
                Dark Web Exposure Report
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="overflow-hidden rounded-xl border border-gray-100">
                <table className="w-full text-left text-sm text-gray-600">
                    <thead className="text-xs uppercase bg-gray-50 text-gray-500">
                        <tr>
                            <th className="px-6 py-4 font-semibold">Source</th>
                            <th className="px-6 py-4 font-semibold">Data Type</th>
                            <th className="px-6 py-4 font-semibold">Date Detected</th>
                            <th className="px-6 py-4 font-semibold">Severity</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                        {hits.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center">No dark web exposures found.</td>
                            </tr>
                        ) : (
                            hits.map((hit) => (
                                <tr key={hit.id} className="hover:bg-purple-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-900">{hit.source}</td>
                                    <td className="px-6 py-4">{hit.dataType}</td>
                                    <td className="px-6 py-4">{hit.date}</td>
                                    <td className="px-6 py-4">
                                        <Badge className={`${
                                            hit.severity === 'critical' ? 'bg-red-50 text-red-600 border-red-200' :
                                            hit.severity === 'high' ? 'bg-orange-50 text-orange-600 border-orange-200' :
                                            'bg-yellow-50 text-yellow-600 border-yellow-200'
                                        }`}>
                                            {hit.severity.toUpperCase()}
                                        </Badge>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </CardContent>
    </Card>
)

const RecentActivitySection = ({ activities }: { activities: ActivityLog[] }) => (
    <Card className="bg-white border-purple-100 shadow-sm">
        <CardHeader>
            <CardTitle className="text-gray-900 flex items-center">
                <ActivityIcon className="h-5 w-5 mr-2" />
                Recent Activity Log
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                {activities.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between border-b border-gray-100 pb-3 last:border-0 last:pb-0 hover:bg-gray-50 p-2 rounded-lg transition-colors -mx-2 px-2">
                        <div className="flex items-center space-x-3">
                            <div
                              className={`w-2 h-2 rounded-full ${
                                activity.status === 'completed'
                                  ? 'bg-green-500'
                                  : activity.status === 'failed'
                                    ? 'bg-red-500'
                                    : 'bg-yellow-500'
                              }`}
                            />
                            <span className="text-gray-700 text-sm">{activity.action}</span>
                        </div>
                        <span className="text-xs text-gray-500">{activity.timestamp.toLocaleString()}</span>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
)

const AIInferenceSection = ({ data }: { data: InferredAnalysis }) => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card className="bg-white border-purple-100 shadow-sm">
            <CardHeader>
                <CardTitle className="text-gray-900 flex items-center">
                    <Fingerprint className="h-5 w-5 mr-2 text-purple-400" />
                    Digital DNA Profile
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <div className="flex justify-between mb-2">
                        <div className="flex items-center">
                            <span className="text-gray-600 text-sm">Identity Completeness</span>
                            <ExplanationTooltip text="The percentage of your core identity attributes (Name, DOB, Address, Phone) that can be reconstructed from public breach data. Higher completeness means easier identity theft." />
                        </div>
                        <span className="text-gray-900 font-bold">{data.identityCompleteness}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                        <motion.div 
                            className="bg-purple-500 h-2 rounded-full" 
                            initial={{ width: 0 }}
                            animate={{ width: `${data.identityCompleteness}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                        />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Extent of public identity reconstruction possible</p>
                </div>
                
                <div>
                    <div className="flex justify-between mb-2">
                        <div className="flex items-center">
                            <span className="text-gray-600 text-sm">Risk Appetite</span>
                            <ExplanationTooltip text="An AI-derived score estimating your tolerance for digital risk based on password reuse patterns, platform exposure, and historical behavior." />
                        </div>
                        <span className="text-gray-900 font-bold">{data.riskAppetite}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                        <motion.div 
                            className={`h-2 rounded-full ${data.riskAppetite > 60 ? 'bg-red-500' : 'bg-blue-500'}`} 
                            initial={{ width: 0 }}
                            animate={{ width: `${data.riskAppetite}%` }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                        />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Inferred willingness to engage in risky digital behavior</p>
                </div>

                <div className="pt-4 border-t border-gray-100">
                    <div className="flex justify-between mb-2">
                        <div className="flex items-center">
                            <span className="text-gray-600 text-sm">Influence Potential</span>
                            <ExplanationTooltip text="Your calculated value as a target for social engineering, based on professional role, social reach, and network connections." />
                        </div>
                        <span className="text-gray-900 font-bold">{data.socioTechnicalGraph.influencePotential}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                        <motion.div 
                            className="bg-pink-500 h-2 rounded-full" 
                            initial={{ width: 0 }}
                            animate={{ width: `${data.socioTechnicalGraph.influencePotential}%` }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                        />
                    </div>
                    <div className="flex justify-between mt-2 text-xs">
                        <span className="text-gray-500">Target Value: <span className="text-gray-900">{data.socioTechnicalGraph.targetValue}</span></span>
                    </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <div className="flex items-center">
                        <span className="text-gray-600">Technical Sophistication</span>
                        <ExplanationTooltip text="Inferred technical capability based on the services you use. Attackers use this to determine the complexity of attacks to launch against you." />
                    </div>
                    <Badge variant="outline" className="text-cyan-600 border-cyan-200 bg-cyan-50">
                        {data.technicalSophistication}
                    </Badge>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-white border-purple-100 shadow-sm">
            <CardHeader>
                <CardTitle className="text-gray-900 flex items-center">
                    <BrainCircuit className="h-5 w-5 mr-2 text-pink-400" />
                    Predictive Threat Vectors
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {data.forecastedVectors.length === 0 ? (
                        <p className="text-gray-500 text-center py-4">No specific high-probability vectors forecasted.</p>
                    ) : (
                        data.forecastedVectors.map((vector, idx) => (
                            <div key={idx} className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="text-gray-900 font-medium">{vector.vector}</h4>
                                    <Badge className={
                                        vector.severity === 'Critical'
                                            ? 'bg-red-50 text-red-600 border-red-200'
                                            : vector.severity === 'High'
                                                ? 'bg-orange-50 text-orange-600 border-orange-200'
                                                : vector.severity === 'Medium'
                                                    ? 'bg-yellow-50 text-yellow-600 border-yellow-200'
                                                    : 'bg-gray-50 text-gray-600 border-gray-200'
                                    }>
                                        {Math.round(vector.probability * 100)}% Prob.
                                    </Badge>
                                </div>
                                <p className="text-sm text-gray-600">{vector.reasoning}</p>
                            </div>
                        ))
                    )}
                </div>
            </CardContent>
        </Card>

        <Card className="bg-white border-purple-100 shadow-sm lg:col-span-2">
            <CardHeader>
                <CardTitle className="text-gray-900 flex items-center">
                    <ActivityIcon className="h-5 w-5 mr-2 text-blue-400" />
                    Attack Surface & Temporal Dynamics
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h4 className="text-gray-500 text-sm font-semibold mb-4 uppercase tracking-wider flex items-center">
                            Attack Surface Topology
                            <ExplanationTooltip text="Maps the specific pathways and vulnerabilities that attackers can exploit to compromise your identity. A higher complexity indicates more ways to attack you." />
                        </h4>
                        <div className="space-y-4">
                             <div>
                                <div className="flex justify-between mb-1">
                                    <div className="flex items-center">
                                        <span className="text-gray-600 text-sm">Surface Score</span>
                                        <ExplanationTooltip text="A quantitative measure of your total vulnerability surface area, factoring in the number and diversity of exposed data points." />
                                    </div>
                                    <span className="text-gray-900 font-bold">{data.attackSurfaceTopology.attackSurfaceScore}/100</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <motion.div 
                                        className={`h-2 rounded-full ${data.attackSurfaceTopology.attackSurfaceScore > 50 ? 'bg-red-500' : 'bg-green-500'}`} 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${data.attackSurfaceTopology.attackSurfaceScore}%` }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center mb-2">
                                    <span className="text-gray-600 text-sm block">Critical Pathways</span>
                                    <ExplanationTooltip text="Specific chains of vulnerabilities that attackers can chain together to compromise your identity (e.g., Email -> Phone -> Bank)." />
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {data.attackSurfaceTopology.criticalPathways.length > 0 ? (
                                        data.attackSurfaceTopology.criticalPathways.map((path, i) => (
                                            <Badge key={i} variant="outline" className="text-red-600 border-red-200 bg-red-50">
                                                {path}
                                            </Badge>
                                        ))
                                    ) : (
                                        <span className="text-gray-500 text-sm">No critical pathways identified.</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-gray-500 text-sm font-semibold mb-4 uppercase tracking-wider flex items-center">
                            Temporal Dynamics
                            <ExplanationTooltip text="Analyzes the timing and frequency of your data breaches to determine if you are currently being actively targeted or if your data is stale." />
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-gray-500 text-xs block">Breach Velocity</span>
                                    <ExplanationTooltip text="The frequency of new data breaches involving your accounts over time." />
                                </div>
                                <span className="text-xl font-bold text-gray-900">{data.temporalDynamics.breachVelocity}</span>
                                <span className="text-gray-500 text-xs block">per year</span>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-gray-500 text-xs block">Exposure Window</span>
                                    <ExplanationTooltip text="The total timespan your data has been circulating in the wild." />
                                </div>
                                <span className="text-xl font-bold text-gray-900">{data.temporalDynamics.exposureWindowYears}</span>
                                <span className="text-gray-500 text-xs block">years</span>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg col-span-2 flex items-center justify-between border border-gray-100">
                                <div className="flex items-center">
                                    <span className="text-gray-600 text-sm">Dormancy Status</span>
                                    <ExplanationTooltip text="Indicates whether the compromised accounts are currently being traded (Active) or are largely historical (Dormant)." />
                                </div>
                                <Badge className={`${
                                    data.temporalDynamics.dormancyStatus === 'Active' ? 'bg-red-50 text-red-600 border-red-200' : 
                                    data.temporalDynamics.dormancyStatus === 'Sporadic' ? 'bg-yellow-50 text-yellow-600 border-yellow-200' : 
                                    'bg-green-50 text-green-600 border-green-200'
                                }`}>
                                    {data.temporalDynamics.dormancyStatus}
                                </Badge>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    </div>
)

const PersonaCard = ({ persona }: { persona: ThreatPersona }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  
  return (
    <motion.div 
      layout
      className={`bg-white rounded-xl p-4 border border-purple-100 hover:shadow-md transition-all duration-200 cursor-pointer ${isExpanded ? 'ring-1 ring-purple-200 bg-purple-50/30' : ''}`}
      onClick={() => setIsExpanded(!isExpanded)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex justify-between items-start mb-3">
        <Badge variant="outline" className="text-purple-700 border-purple-200 bg-purple-50 capitalize">
          {persona.attackerType.replace('_', ' ')}
        </Badge>
        <Badge className={`${
          persona.likelihood === 'critical' ? 'bg-red-50 text-red-600 border-red-200' : 
          persona.likelihood === 'high' ? 'bg-orange-50 text-orange-600 border-orange-200' : 
          'bg-yellow-50 text-yellow-600 border-yellow-200'
        }`}>
          {persona.likelihood.toUpperCase()}
        </Badge>
      </div>
      <h4 className="text-gray-900 font-medium mb-2 flex items-center gap-2">
        {persona.attackVector}
        {isExpanded && <Info className="h-3 w-3 text-gray-400" />}
      </h4>
      <p className={`text-sm text-gray-600 mb-4 ${isExpanded ? '' : 'line-clamp-3'}`} title={!isExpanded ? persona.attackScenario : undefined}>
        {persona.attackScenario}
      </p>
      
      <AnimatePresence>
      {isExpanded && (
        <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 border-t border-gray-100 pt-4 mt-2 overflow-hidden"
        >
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Exploitable Data Points</p>
            <div className="flex flex-wrap gap-2">
              {persona.exploitableData.map((data, i) => (
                <Badge key={i} variant="secondary" className="bg-gray-100 text-gray-700 text-[10px] hover:bg-gray-200">
                  {data}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Prevention Strategy</p>
            <ul className="text-xs text-gray-600 space-y-2">
              {persona.preventionSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 shrink-0" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
      
      <div className="flex justify-center mt-2">
        {isExpanded ? (
          <ChevronUp className="h-4 w-4 text-gray-400" />
        ) : (
          <ChevronDown className="h-4 w-4 text-gray-400" />
        )}
      </div>
    </motion.div>
  )
}

const ThreatPersonaSection = ({ personas }: { personas: ThreatPersona[] }) => (
    <Card className="bg-white border-purple-100 mb-8 shadow-sm">
        <CardHeader>
            <CardTitle className="text-gray-900 flex items-center">
                <User className="h-5 w-5 mr-2 text-red-400" />
                Identified Threat Personas
            </CardTitle>
        </CardHeader>
        <CardContent>
            {personas.length === 0 ? (
                 <p className="text-gray-500 text-center py-4">No specific threat personas identified.</p>
            ) : (
                <div className="grid md:grid-cols-3 gap-6">
                    {personas.map((persona, idx) => (
                        <PersonaCard key={idx} persona={persona} />
                    ))}
                </div>
            )}
        </CardContent>
    </Card>
)

function DashboardContent() {
  const router = useRouter()
  const { userEmail, userName, setUserEmail, setUserName } = useUser()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false)
  const [selectedAlert, setSelectedAlert] = useState<SecurityAlert | null>(null)
  const [metrics, setMetrics] = useState<SecurityMetric[]>([])
  const [alerts, setAlerts] = useState<SecurityAlert[]>([])
  const [assets, setAssets] = useState<MonitoredAsset[]>([])
  const [activities, setActivities] = useState<ActivityLog[]>([])
  const [scores, setScores] = useState<ScoreData>({ overall: 0, email: 0, social: 0 })
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [aiInsights, setAiInsights] = useState<string | null>(null)
  const [aiConfidence, setAiConfidence] = useState<{ score: number; label: string } | null>(null)
  const [darkWebHits, setDarkWebHits] = useState<DarkWebHit[]>([])
  const [inferredAnalysis, setInferredAnalysis] = useState<InferredAnalysis | null>(null)
  const [threatPersonas, setThreatPersonas] = useState<ThreatPersona[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scanStage, setScanStage] = useState<ScanStage>("idle")
  const [scanStartedAt, setScanStartedAt] = useState<string | null>(null)
  const [deltaSummary, setDeltaSummary] = useState<DeltaSummary | null>(null)
  const scanTimersRef = useRef<ReturnType<typeof setTimeout>[]>([])
  const lastSnapshotRef = useRef<{
    scores: ScoreData
    alerts: number
    recommendations: number
    darkWeb: number
  } | null>(null)
  const insightBlocks = aiInsights ? parseInsightBlocks(aiInsights) : []
  const visibleInsightBlocks =
    insightBlocks.length > 0 && !insightBlocks[insightBlocks.length - 1].heading
      ? insightBlocks.slice(0, -1)
      : insightBlocks
  const scanSteps = [
    { key: "collecting", label: "Collecting breach and social signals" },
    { key: "analyzing", label: "Analyzing risk profile" },
    { key: "summarizing", label: "Refreshing AI insights" },
  ]
  const scanStageIndex =
    scanStage === "complete"
      ? scanSteps.length
      : scanSteps.findIndex((step) => step.key === scanStage)

  const fetchDashboardData = async (options: { forceRefresh?: boolean } = {}) => {
    if (!userEmail || !userName) {
      return
    }

    try {
      setIsLoading(true)
      setLoadError(null)
      const response = await fetch("/api/security/comprehensive-dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, name: userName, refresh: options.forceRefresh }),
      })

      if (!response.ok) {
        setLoadError("Unable to load dashboard data. Please try again.")
        return
      }

      const data = await response.json()
      const dashboard = data?.dashboard ?? data?.dashboardData
      const insights = data?.message ?? data?.aiInsights ?? null

      if (!dashboard) {
        console.error("Dashboard data missing from response:", data)
        setLoadError("Dashboard data missing from response.")
        return
      }

      setAiInsights(typeof insights === "string" ? insights : null)
      setAiConfidence(computeInsightConfidence(dashboard))
      setMetrics(dashboard.metrics || [])
      setAlerts(
        (dashboard.alerts || []).map((alert: any) => ({
          ...alert,
          timestamp: new Date(alert.timestamp),
        })),
      )
      setAssets(dashboard.assets || [])
      setActivities((dashboard.activities || []).map((activity: any) => ({
        ...activity,
        timestamp: new Date(activity.timestamp)
      })))
      const nextScores = dashboard.scores || { overall: 0, email: 0, social: 0 }
      const nextRecommendations = dashboard.recommendations || []
      const nextDarkWebHits = dashboard.darkWebHits || []
      const pendingRecommendations = nextRecommendations.filter((rec: Recommendation) => rec.status === "pending").length

      setScores(nextScores)
      setRecommendations(nextRecommendations)
      setDarkWebHits(nextDarkWebHits)
      setInferredAnalysis(dashboard.inferredAnalysis || null)
      setThreatPersonas(dashboard.threatPersonas || [])

      if (lastSnapshotRef.current) {
        setDeltaSummary({
          scoreDelta: nextScores.overall - lastSnapshotRef.current.scores.overall,
          alertDelta: (dashboard.alerts || []).length - lastSnapshotRef.current.alerts,
          recommendationDelta: pendingRecommendations - lastSnapshotRef.current.recommendations,
          darkWebDelta: nextDarkWebHits.length - lastSnapshotRef.current.darkWeb,
          lastScan: new Date().toLocaleTimeString(),
        })
      } else {
        setDeltaSummary(null)
      }

      lastSnapshotRef.current = {
        scores: nextScores,
        alerts: (dashboard.alerts || []).length,
        recommendations: pendingRecommendations,
        darkWeb: nextDarkWebHits.length,
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
      setLoadError("Failed to fetch dashboard data. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (!userEmail || !userName) {
      setIsModalOpen(true)
      setIsLoading(false)
      setLoadError(null)
      setAiInsights(null)
      setAiConfidence(null)
      setDeltaSummary(null)
      lastSnapshotRef.current = null
    } else {
      setIsModalOpen(false)
      fetchDashboardData()
    }
  }, [userEmail, userName])

  const handleDismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  const handleResolveAlert = (id: string) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === id
          ? { ...alert, status: "resolved", actionRequired: false }
          : alert
      )
    )
  }

  const handleViewAlert = (alert: SecurityAlert) => {
    setSelectedAlert(alert)
    setIsAlertModalOpen(true)
  }

  const handleRecommendationAction = (id: string, action: 'complete' | 'ignore') => {
    setRecommendations(prev => prev.map(rec => 
        rec.id === id ? { ...rec, status: action === 'complete' ? 'completed' : 'ignored' } : rec
    ))
  }

  const handleScan = async () => {
    if (!userEmail || !userName) {
      setIsModalOpen(true)
      return
    }

    setIsScanning(true)
    scanTimersRef.current.forEach((timer) => clearTimeout(timer))
    scanTimersRef.current = []
    setScanStartedAt(new Date().toLocaleTimeString())
    setScanStage("collecting")
    scanTimersRef.current.push(setTimeout(() => setScanStage("analyzing"), 700))
    scanTimersRef.current.push(setTimeout(() => setScanStage("summarizing"), 1400))
    try {
      await fetchDashboardData({ forceRefresh: true })
      setScanStage("complete")
    } finally {
      setIsScanning(false)
      scanTimersRef.current.push(
        setTimeout(() => {
          setScanStage("idle")
          setScanStartedAt(null)
        }, 1400),
      )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <DashboardHeader onScan={handleScan} isScanning={isScanning} />

        {scanStage !== "idle" && (
          <Card className="bg-white border-purple-100 shadow-sm">
            <CardContent className="py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  {scanStage === "complete" ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <RefreshCw className="h-4 w-4 animate-spin text-purple-500" />
                  )}
                  <span className="font-medium">
                    {scanStage === "complete" ? "Scan complete" : "Scan in progress"}
                  </span>
                  {scanStartedAt && (
                    <span className="text-xs text-muted-foreground">Started at {scanStartedAt}</span>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">Estimated time: ~5s</div>
              </div>
              <div className="mt-3 grid gap-2 text-xs text-gray-600 sm:grid-cols-3">
                {scanSteps.map((step, index) => {
                  const isDone = scanStage === "complete" || index < scanStageIndex
                  const isActive = scanStage !== "complete" && index === scanStageIndex
                  return (
                    <div key={step.key} className="flex items-center gap-2">
                      {isDone ? (
                        <CheckCircle className="h-3.5 w-3.5 text-green-500" />
                      ) : isActive ? (
                        <RefreshCw className="h-3.5 w-3.5 animate-spin text-purple-500" />
                      ) : (
                        <Clock className="h-3.5 w-3.5 text-gray-400" />
                      )}
                      <span className={isActive ? "text-gray-900" : "text-gray-600"}>{step.label}</span>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {(isLoading || loadError) && (
          <div className="space-y-3 mb-6" aria-live="polite">
            {isLoading && (
              <div className="flex items-center gap-2 rounded-xl border border-purple-100 bg-white px-4 py-3 text-sm text-gray-600 shadow-sm">
                <RefreshCw className="h-4 w-4 animate-spin text-purple-500" />
                Loading latest dashboard data...
              </div>
            )}
            {loadError && (
              <Alert className="border-red-200 bg-red-50 text-red-700">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{loadError}</AlertDescription>
              </Alert>
            )}
          </div>
        )}

        {deltaSummary && (
          <Card className="bg-white border-purple-100 shadow-sm">
            <CardContent className="py-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-muted-foreground">
                  Changes since last scan ({deltaSummary.lastScan})
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant="outline"
                    className={
                      deltaSummary.scoreDelta > 0
                        ? "border-green-200 bg-green-50 text-green-700"
                        : deltaSummary.scoreDelta < 0
                          ? "border-red-200 bg-red-50 text-red-700"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                    }
                  >
                    Score {deltaSummary.scoreDelta > 0 ? `+${deltaSummary.scoreDelta}` : deltaSummary.scoreDelta}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={
                      deltaSummary.alertDelta > 0
                        ? "border-red-200 bg-red-50 text-red-700"
                        : deltaSummary.alertDelta < 0
                          ? "border-green-200 bg-green-50 text-green-700"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                    }
                  >
                    Alerts {deltaSummary.alertDelta > 0 ? `+${deltaSummary.alertDelta}` : deltaSummary.alertDelta}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={
                      deltaSummary.recommendationDelta > 0
                        ? "border-orange-200 bg-orange-50 text-orange-700"
                        : deltaSummary.recommendationDelta < 0
                          ? "border-green-200 bg-green-50 text-green-700"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                    }
                  >
                    Actions {deltaSummary.recommendationDelta > 0 ? `+${deltaSummary.recommendationDelta}` : deltaSummary.recommendationDelta}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={
                      deltaSummary.darkWebDelta > 0
                        ? "border-red-200 bg-red-50 text-red-700"
                        : deltaSummary.darkWebDelta < 0
                          ? "border-green-200 bg-green-50 text-green-700"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                    }
                  >
                    Dark Web {deltaSummary.darkWebDelta > 0 ? `+${deltaSummary.darkWebDelta}` : deltaSummary.darkWebDelta}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="bg-white border border-purple-100 p-1 w-full justify-start overflow-x-auto shadow-sm rounded-xl">
            <TabsTrigger value="overview" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-600 hover:text-purple-700 rounded-lg">Overview</TabsTrigger>
            <TabsTrigger value="intelligence" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-600 hover:text-purple-700 rounded-lg">AI Intelligence</TabsTrigger>
            <TabsTrigger value="monitoring" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-600 hover:text-purple-700 rounded-lg">Monitoring</TabsTrigger>
            <TabsTrigger value="actions" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-600 hover:text-purple-700 rounded-lg">Actions & History</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8 focus-visible:outline-none focus-visible:ring-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <MetricsGrid metrics={metrics} />
              </div>
              <div className="lg:col-span-1">
                <AlertsSection
                  alerts={alerts}
                  onDismiss={handleDismissAlert}
                  onView={handleViewAlert}
                  onResolve={handleResolveAlert}
                />
              </div>
            </div>
            <ScoreBreakdown scores={scores} />
          </TabsContent>

          <TabsContent value="intelligence" className="space-y-8 focus-visible:outline-none focus-visible:ring-0">
            {aiInsights ? (
              <Card className="bg-white border-purple-200/60 shadow-sm overflow-hidden">
                <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-pink-400 to-amber-300" />
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-gray-900 flex items-center">
                      <BrainCircuit className="h-5 w-5 mr-2 text-purple-400" />
                      AI Insights Summary
                    </CardTitle>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline" className="border-purple-200 bg-purple-50 text-purple-700">
                        AI-generated
                      </Badge>
                      {aiConfidence && (
                        <Badge variant="outline" className={getConfidenceBadgeClass(aiConfidence.score)}>
                          Confidence {aiConfidence.score}% ({aiConfidence.label})
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardDescription className="text-xs text-muted-foreground">
                    Executive summary of your security posture and immediate priorities.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {visibleInsightBlocks.map((block, index) => {
                      const normalizedHeading = normalizeHeading(block.heading);
                      return (
                        <Card
                          key={`${block.heading ?? "section"}-${index}`}
                          className={`border border-purple-100 bg-white/80 shadow-sm ${index === 0 ? "lg:col-span-2" : ""}`}
                        >
                          {normalizedHeading && (
                            <CardHeader className="pb-2">
                              <div className="text-xs font-semibold uppercase tracking-wide text-purple-600">
                                {renderInlineMarkdown(normalizedHeading)}
                              </div>
                            </CardHeader>
                          )}
                          <CardContent className="text-sm text-gray-600 space-y-2">
                            {block.paragraph && (
                              <p className="leading-relaxed">
                                {renderThreatItem(block.paragraph)}
                              </p>
                            )}
                            {block.items && (
                              <ul className="space-y-1.5">
                                {block.items.map((item, itemIndex) => (
                                  <li key={`${index}-${itemIndex}`} className="flex gap-2">
                                    <span
                                      className={`mt-2 h-1.5 w-1.5 rounded-full flex-shrink-0 ${getThreatPriorityDot(item)}`}
                                    />
                                    <span className="leading-relaxed">
                                      {renderThreatItem(item)}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                  <div className="mt-4 border-t border-purple-100 pt-3 text-xs text-muted-foreground">
                    Regularly reviewing this dashboard will help you stay ahead of emerging threats.
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="text-center py-8 text-gray-500 bg-white rounded-xl border border-purple-100 shadow-sm">
                AI insights will appear after a scan.
              </div>
            )}
            {inferredAnalysis ? (
                <AIInferenceSection data={inferredAnalysis} />
            ) : (
                <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-purple-100 shadow-sm">
                    <BrainCircuit className="h-12 w-12 mx-auto mb-3 opacity-50 text-purple-400" />
                    <p>Run a scan to generate AI intelligence reports.</p>
                </div>
            )}
            <ThreatPersonaSection personas={threatPersonas} />
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-8 focus-visible:outline-none focus-visible:ring-0">
            <IdentityMonitoringSection assets={assets} />
            <DarkWebMonitoringBoard hits={darkWebHits} />
          </TabsContent>

          <TabsContent value="actions" className="space-y-8 focus-visible:outline-none focus-visible:ring-0">
            <SecurityRecommendations recommendations={recommendations} onAction={handleRecommendationAction} />
            <RecentActivitySection activities={activities} />
          </TabsContent>
        </Tabs>

        <UserInfoModal
          isOpen={isModalOpen}
          onClose={() => {
            if (userEmail && userName) {
              setIsModalOpen(false)
            } else {
              router.push('/ai-shield')
            }
          }}
          onSubmit={async (email, name) => {
            setUserEmail(email)
            setUserName(name)
            setIsModalOpen(false)
          }}
        />

        <Dialog open={isAlertModalOpen} onOpenChange={setIsAlertModalOpen}>
          <DialogContent className="sm:max-w-[560px] bg-white text-gray-900">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                Alert Details
              </DialogTitle>
              <DialogDescription>
                Review the alert context and recommended next steps.
              </DialogDescription>
            </DialogHeader>
            {selectedAlert && (
              <div className="space-y-4 text-sm text-gray-700">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-gray-900">{selectedAlert.title}</h3>
                    {selectedAlert.actionRequired && (
                      <Badge variant="destructive">Action Required</Badge>
                    )}
                    <Badge
                      variant="outline"
                      className={`whitespace-nowrap ${getAlertStatusBadgeClass(selectedAlert.status)}`}
                    >
                      {(selectedAlert.status
                        ? selectedAlert.status.replace("_", " ")
                        : "New")}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{selectedAlert.description}</p>
                  <p className="text-xs text-muted-foreground">{selectedAlert.timestamp.toLocaleString()}</p>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wide text-purple-600">
                    Affected Assets
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedAlert.affectedAssets?.map((asset) => (
                      <Badge key={asset} variant="outline" className="border-purple-100 bg-purple-50 text-purple-700">
                        {asset}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wide text-purple-600">
                    Recommended Actions
                  </div>
                  <ul className="space-y-1 text-sm text-gray-700">
                  {selectedAlert.recommendations?.map((rec, index) => (
                      <li key={index} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {selectedAlert.status !== "resolved" && (
                    <Button onClick={() => handleResolveAlert(selectedAlert.id)} className="bg-purple-600 hover:bg-purple-700">
                      Mark resolved
                    </Button>
                  )}
                  <Button variant="outline" onClick={() => setIsAlertModalOpen(false)}>
                    Close
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </motion.div>
      <FeedbackButton />
    </div>
  )
}

export default function SecurityDashboard() {
  return (
    <UserProvider>
      <DashboardContent />
    </UserProvider>
  )
}
