"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Badge } from "@/src/components/ui/badge"
import { Alert, AlertDescription } from "@/src/components/ui/alert"
import {
  Shield,
  AlertTriangle,
  CheckCircle,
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
          <Button variant="outline" onClick={() => router.back()} disabled={isLoading}>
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
  return (
    <div className="relative inline-flex items-center ml-2">
      <button
        type="button"
        className="text-gray-400 hover:text-purple-600 transition-colors focus:outline-none"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onClick={(e) => { e.stopPropagation(); setIsVisible(!isVisible); }}
        aria-label="Show explanation"
      >
        <Info className="h-3.5 w-3.5" />
      </button>
      {isVisible && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-72 p-3 bg-white text-xs text-gray-600 rounded-lg border border-gray-200 shadow-xl z-50 leading-relaxed">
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
        {metrics.map((metric, index) => (
            <motion.div key={index} variants={itemVariants} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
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
                            } bg-transparent`}>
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

const AlertsSection = ({ alerts, onDismiss }: { alerts: SecurityAlert[], onDismiss: (id: string) => void }) => (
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
                                            </div>
                                            <p className="text-sm mt-1 break-words whitespace-normal text-gray-700">{alert.description}</p>
                                            <p className="text-xs mt-2 opacity-70 text-gray-500">{alert.timestamp.toLocaleString()}</p>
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
            <Badge variant={asset.status === 'secure' ? 'default' : 'destructive'}
                   className={asset.status === 'secure' ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30 border-green-500/50' : ''}>
              {asset.status}
            </Badge>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
)

const SecurityRecommendations = ({ recommendations, onAction }: { recommendations: Recommendation[], onAction: (id: string, action: 'complete' | 'ignore') => void }) => (
    <Card className="bg-white border-purple-100 mb-8 shadow-sm">
        <CardHeader>
            <CardTitle className="text-gray-900 flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                Recommended Security Actions
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                {recommendations.filter(r => r.status === 'pending').length === 0 ? (
                    <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-xl border border-gray-100">
                        <CheckCircle className="h-12 w-12 mx-auto mb-3 opacity-50 text-green-400" />
                        <p className="text-lg font-medium text-gray-900">All Clear!</p>
                        <p className="text-sm">You've completed all recommended security actions.</p>
                    </div>
                ) : (
                    recommendations.filter(r => r.status === 'pending').map((rec) => (
                        <div key={rec.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-purple-50 transition-colors">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h4 className="font-semibold text-gray-900 text-lg">{rec.title}</h4>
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
                            <div className={`w-2 h-2 rounded-full ${activity.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'}`} />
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
                                    <Badge className={vector.severity === 'Critical' ? 'bg-red-50 text-red-600 border-red-200' : 'bg-orange-50 text-orange-600 border-orange-200'}>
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
  const { userEmail, userName, setUserEmail, setUserName } = useUser()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [metrics, setMetrics] = useState<SecurityMetric[]>([])
  const [alerts, setAlerts] = useState<SecurityAlert[]>([])
  const [assets, setAssets] = useState<MonitoredAsset[]>([])
  const [activities, setActivities] = useState<ActivityLog[]>([])
  const [scores, setScores] = useState<ScoreData>({ overall: 0, email: 0, social: 0 })
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [darkWebHits, setDarkWebHits] = useState<DarkWebHit[]>([])
  const [inferredAnalysis, setInferredAnalysis] = useState<InferredAnalysis | null>(null)
  const [threatPersonas, setThreatPersonas] = useState<ThreatPersona[]>([])
  const [isScanning, setIsScanning] = useState(false)

  useEffect(() => {
    if (!userEmail || !userName) {
      setIsModalOpen(true)
    } else {
      setIsModalOpen(false)
      const fetchData = async () => {
        try {
          const response = await fetch("/api/security/comprehensive-dashboard", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: userEmail, name: userName }),
          })

          if (response.ok) {
            const data = await response.json()
            const dashboard = data?.dashboard ?? data?.dashboardData

            if (!dashboard) {
              console.error("Dashboard data missing from response:", data)
              return
            }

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
            setScores(dashboard.scores || { overall: 0, email: 0, social: 0 })
            setRecommendations(dashboard.recommendations || [])
            setDarkWebHits(dashboard.darkWebHits || [])
            setInferredAnalysis(dashboard.inferredAnalysis || null)
            setThreatPersonas(dashboard.threatPersonas || [])
          }
        } catch (error) {
          console.error("Failed to fetch dashboard data:", error)
        }
      }
      fetchData()
    }
  }, [userEmail, userName])

  const handleDismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  const handleRecommendationAction = (id: string, action: 'complete' | 'ignore') => {
    setRecommendations(prev => prev.map(rec => 
        rec.id === id ? { ...rec, status: action === 'complete' ? 'completed' : 'ignored' } : rec
    ))
  }

  const handleScan = async () => {
    setIsScanning(true)
    // Simulate scan delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Update metrics with "new" data
    setMetrics(prev => prev.map(m => ({
        ...m,
        value: m.name === "Last Scan" ? "Just now" : m.value,
        description: "Updated after recent scan"
    })))
    
    setScores(prev => ({
        overall: Number(Math.min(10, prev.overall + 0.5).toFixed(1)),
        email: Number(Math.min(10, prev.email + 0.8).toFixed(1)),
        social: prev.social
    }))

    // Add activity log
    setActivities(prev => [{
        id: Date.now().toString(),
        action: "Manual Security Scan",
        timestamp: new Date(),
        status: "completed"
    }, ...prev])
    
    setIsScanning(false)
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
                <AlertsSection alerts={alerts} onDismiss={handleDismissAlert} />
              </div>
            </div>
            <ScoreBreakdown scores={scores} />
          </TabsContent>

          <TabsContent value="intelligence" className="space-y-8 focus-visible:outline-none focus-visible:ring-0">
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
            if (userEmail && userName) setIsModalOpen(false)
          }}
          onSubmit={async (email, name) => {
            setUserEmail(email)
            setUserName(name)
            setIsModalOpen(false)
          }}
        />
      </motion.div>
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
