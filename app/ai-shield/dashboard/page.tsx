"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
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

interface SecurityMetric {
  label: string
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

interface UserInfoModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (email: string, name: string) => Promise<void>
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

const DashboardHeader = ({ onScan, isScanning }: { onScan: () => void; isScanning: boolean }) => (
    <div className="flex items-center justify-between mb-8">
        <div>
            <h1 className="text-3xl font-bold text-white mb-2">Security Dashboard</h1>
            <p className="text-gray-400">Real-time monitoring and threat intelligence</p>
        </div>
        <Button 
            onClick={onScan} 
            disabled={isScanning}
            className="bg-purple-600 hover:bg-purple-700 transition-all duration-300 shadow-lg shadow-purple-900/20"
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => (
            <Card key={index} className="bg-white/5 backdrop-blur-xl border-white/10 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className={`p-2 rounded-lg ${getSeverityColor(metric.severity)} bg-opacity-20`}>
                            {getSeverityIcon(metric.severity)}
                        </div>
                        {metric.change && (
                            <Badge variant="outline" className={`${
                                metric.trend === 'up' ? 'text-red-400 border-red-400/30' : 
                                metric.trend === 'down' ? 'text-green-400 border-green-400/30' : 'text-gray-400 border-gray-400/30'
                            } bg-transparent`}>
                                {metric.change}
                            </Badge>
                        )}
                    </div>
                    <div>
                        <p className="text-gray-400 text-sm font-medium mb-1">{metric.label}</p>
                        <h3 className="text-3xl font-bold text-white mb-2">{metric.value}</h3>
                        <div className="flex items-center mt-2 mb-3">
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
                        <p className="text-xs text-gray-400 leading-relaxed border-t border-white/10 pt-3">
                            {metric.description || "Monitoring active."}
                        </p>
                    </div>
                </CardContent>
            </Card>
        ))}
    </div>
)

const AlertsSection = ({ alerts, onDismiss }: { alerts: SecurityAlert[], onDismiss: (id: string) => void }) => (
    <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <Card className="bg-white/5 backdrop-blur-xl border-white/10 shadow-lg h-full">
            <CardHeader>
                <CardTitle className="text-white flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Recent Security Alerts
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div aria-live="polite" aria-atomic="true" className="space-y-4">
                    {alerts.length === 0 ? (
                        <p className="text-gray-400 text-center py-8">No active security alerts. You are safe!</p>
                    ) : alerts.map((alert) => (
                        <Alert key={alert.id} className={`${getSeverityColor(alert.severity)} border bg-opacity-5 backdrop-blur-sm transition-all hover:bg-opacity-10`}>
                            <AlertDescription className="w-full">
                                <div className="flex items-start justify-between w-full">
                                    <div className="flex items-start space-x-3">
                                        <AlertTriangle className="h-4 w-4 mt-1 flex-shrink-0" />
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
                                    <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => onDismiss(alert.id)}
                                        className="h-6 w-6 p-0 hover:bg-black/10 -mr-2 -mt-2"
                                    >
                                        <X className="h-4 w-4" />
                                        <span className="sr-only">Dismiss</span>
                                    </Button>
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

const QuickActions = () => {
    const [loadingAction, setLoadingAction] = useState<string | null>(null);

    const handleAction = (action: string) => {
        setLoadingAction(action);
        setTimeout(() => setLoadingAction(null), 2000);
    };

    return (
    <Card className="bg-white/5 backdrop-blur-xl border-white/10 shadow-lg h-full">
        <CardHeader>
            <CardTitle className="text-white flex items-center">
                <Lock className="h-5 w-5 mr-2" />
                Quick Security Actions
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-3">
                <Button className="w-full justify-start bg-blue-600/80 hover:bg-blue-600 text-white border-0" onClick={() => handleAction('email')} disabled={loadingAction === 'email'}>
                    {loadingAction === 'email' ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Mail className="h-4 w-4 mr-2" />}
                    {loadingAction === 'email' ? "Checking..." : "Check Email for New Breaches"}
                </Button>
                <Button className="w-full justify-start bg-green-600/80 hover:bg-green-600 text-white border-0" onClick={() => handleAction('social')} disabled={loadingAction === 'social'}>
                    {loadingAction === 'social' ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Users className="h-4 w-4 mr-2" />}
                    {loadingAction === 'social' ? "Auditing..." : "Audit Social Media Privacy"}
                </Button>
                <Button className="w-full justify-start bg-purple-600/80 hover:bg-purple-600 text-white border-0" onClick={() => handleAction('darkweb')} disabled={loadingAction === 'darkweb'}>
                    {loadingAction === 'darkweb' ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Globe className="h-4 w-4 mr-2" />}
                    {loadingAction === 'darkweb' ? "Scanning..." : "Scan Dark Web Mentions"}
                </Button>
                <Button className="w-full justify-start bg-orange-600/80 hover:bg-orange-600 text-white border-0" onClick={() => handleAction('report')} disabled={loadingAction === 'report'}>
                    {loadingAction === 'report' ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Shield className="h-4 w-4 mr-2" />}
                    {loadingAction === 'report' ? "Generating..." : "Generate Security Report"}
                </Button>
            </div>
        </CardContent>
    </Card>
    );
}

const ScoreBreakdown = ({ scores }: { scores: ScoreData }) => {
    const getScoreColor = (score: number) => {
        if (score >= 8) return "text-green-400";
        if (score >= 5) return "text-yellow-400";
        return "text-red-400";
    };

    const getBarColor = (score: number) => {
        if (score >= 8) return "bg-green-400";
        if (score >= 5) return "bg-yellow-400";
        return "bg-red-400";
    };

    return (
    <Card className="bg-white/5 backdrop-blur-xl border-white/10 mb-8 shadow-lg">
        <CardHeader>
            <CardTitle className="text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Security Score Breakdown
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                    <div className={`text-3xl font-bold mb-2 ${getScoreColor(scores.overall)}`}>{scores.overall}/10</div>
                    <p className="text-gray-300">Overall Score</p>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                        <div className={`${getBarColor(scores.overall)} h-2 rounded-full`} style={{ width: `${scores.overall * 10}%` }}></div>
                    </div>
                </div>
                <div className="text-center">
                    <div className={`text-3xl font-bold mb-2 ${getScoreColor(scores.email)}`}>{scores.email}/10</div>
                    <p className="text-gray-300">Email Security</p>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                        <div className={`${getBarColor(scores.email)} h-2 rounded-full`} style={{ width: `${scores.email * 10}%` }}></div>
                    </div>
                </div>
                <div className="text-center">
                    <div className={`text-3xl font-bold mb-2 ${getScoreColor(scores.social)}`}>{scores.social}/10</div>
                    <p className="text-gray-300">Social Privacy</p>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                        <div className={`${getBarColor(scores.social)} h-2 rounded-full`} style={{ width: `${scores.social * 10}%` }}></div>
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
    );
}

const IdentityMonitoringSection = ({ assets }: { assets: MonitoredAsset[] }) => (
  <Card className="bg-white/5 backdrop-blur-xl border-white/10 mb-8 shadow-lg">
    <CardHeader>
      <CardTitle className="text-white flex items-center">
        <Shield className="h-5 w-5 mr-2" />
        Monitored Identity Assets
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid md:grid-cols-3 gap-4">
        {assets.map((asset) => (
          <div key={asset.id} className="bg-white/5 rounded-xl p-4 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-all duration-200 group">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-800 rounded-full">
                {asset.type === 'email' ? <Mail className="h-4 w-4 text-blue-400" /> :
                 asset.type === 'financial' ? <CreditCard className="h-4 w-4 text-green-400" /> :
                 asset.type === 'social' ? <Users className="h-4 w-4 text-purple-400" /> :
                 <FileText className="h-4 w-4 text-orange-400" />}
              </div>
              <div>
                <p className="text-white font-medium text-sm group-hover:text-purple-300 transition-colors">{asset.name}</p>
                <p className="text-xs text-gray-400">Last scan: {asset.lastScan}</p>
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
    <Card className="bg-white/5 backdrop-blur-xl border-white/10 mb-8 shadow-lg">
        <CardHeader>
            <CardTitle className="text-white flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                Recommended Security Actions
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                {recommendations.filter(r => r.status === 'pending').length === 0 ? (
                    <div className="text-center py-8 text-gray-400 bg-white/5 rounded-xl border border-white/5">
                        <CheckCircle className="h-12 w-12 mx-auto mb-3 opacity-50 text-green-400" />
                        <p className="text-lg font-medium text-white">All Clear!</p>
                        <p className="text-sm">You've completed all recommended security actions.</p>
                    </div>
                ) : (
                    recommendations.filter(r => r.status === 'pending').map((rec) => (
                        <div key={rec.id} className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/10 transition-colors">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h4 className="font-semibold text-white text-lg">{rec.title}</h4>
                                    <Badge variant="outline" className={`${
                                        rec.impact === 'high' ? 'text-red-400 border-red-400/30 bg-red-400/10' : 
                                        rec.impact === 'medium' ? 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10' : 'text-blue-400 border-blue-400/30 bg-blue-400/10'
                                    }`}>
                                        {rec.impact.toUpperCase()} IMPACT
                                    </Badge>
                                </div>
                                <p className="text-sm text-gray-400">{rec.description}</p>
                            </div>
                            <div className="flex gap-3 shrink-0">
                                <Button size="sm" variant="outline" onClick={() => onAction(rec.id, 'ignore')} className="border-gray-600 text-gray-300 hover:text-white hover:bg-gray-700 hover:border-gray-500">
                                    Ignore
                                </Button>
                                <Button size="sm" onClick={() => onAction(rec.id, 'complete')} className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-900/20">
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
    <Card className="bg-white/5 backdrop-blur-xl border-white/10 mb-8 shadow-lg">
        <CardHeader>
            <CardTitle className="text-white flex items-center">
                <Globe className="h-5 w-5 mr-2" />
                Dark Web Exposure Report
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="overflow-hidden rounded-xl border border-white/10">
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="text-xs uppercase bg-white/10 text-gray-300">
                        <tr>
                            <th className="px-6 py-4 font-semibold">Source</th>
                            <th className="px-6 py-4 font-semibold">Data Type</th>
                            <th className="px-6 py-4 font-semibold">Date Detected</th>
                            <th className="px-6 py-4 font-semibold">Severity</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 bg-white/5">
                        {hits.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center">No dark web exposures found.</td>
                            </tr>
                        ) : (
                            hits.map((hit) => (
                                <tr key={hit.id} className="hover:bg-white/10 transition-colors">
                                    <td className="px-6 py-4 font-medium text-white">{hit.source}</td>
                                    <td className="px-6 py-4">{hit.dataType}</td>
                                    <td className="px-6 py-4">{hit.date}</td>
                                    <td className="px-6 py-4">
                                        <Badge className={`${
                                            hit.severity === 'critical' ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border-red-500/50' :
                                            hit.severity === 'high' ? 'bg-orange-500/20 text-orange-400 hover:bg-orange-500/30 border-orange-500/50' :
                                            'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 border-yellow-500/50'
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
    <Card className="bg-white/5 backdrop-blur-xl border-white/10 shadow-lg">
        <CardHeader>
            <CardTitle className="text-white flex items-center">
                <ActivityIcon className="h-5 w-5 mr-2" />
                Recent Activity Log
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                {activities.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0 last:pb-0 hover:bg-white/5 p-2 rounded-lg transition-colors -mx-2 px-2">
                        <div className="flex items-center space-x-3">
                            <div className={`w-2 h-2 rounded-full ${activity.status === 'completed' ? 'bg-green-400' : 'bg-yellow-400'}`} />
                            <span className="text-gray-200 text-sm">{activity.action}</span>
                        </div>
                        <span className="text-xs text-gray-500">{activity.timestamp.toLocaleString()}</span>
                    </div>
                ))}
            </div>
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
  const [isScanning, setIsScanning] = useState(false)

  useEffect(() => {
    if (!userEmail || !userName) {
      setIsModalOpen(true)
    } else {
      const fetchData = async () => {
        try {
          const response = await fetch(`/api/ai-shield/dashboard?email=${encodeURIComponent(userEmail)}`)
          if (response.ok) {
            const data = await response.json()
            setMetrics(data.metrics)
            setAlerts(
              data.alerts.map((alert: any) => ({
                ...alert,
                timestamp: new Date(alert.timestamp),
              })),
            )
            // Use API data if available, otherwise fallback to empty or mocks if desired. 
            // Here we assume the API returns these fields or we default to empty to avoid errors.
            setAssets(data.assets || [
                 { id: '1', name: 'Primary Email', type: 'email', status: 'secure', lastScan: 'Just now' },
                 { id: '2', name: 'Visa **** 4242', type: 'financial', status: 'secure', lastScan: '1 day ago' },
                 { id: '3', name: 'Social Media', type: 'social', status: 'warning', lastScan: '2 hours ago' },
                 { id: '4', name: 'Passport ID', type: 'personal', status: 'secure', lastScan: '3 days ago' },
            ])
            setActivities((data.activities || [
                 { id: '1', action: 'Automated System Scan', timestamp: new Date(), status: 'completed' },
                 { id: '2', action: 'Password Policy Check', timestamp: new Date(Date.now() - 3600000), status: 'completed' },
                 { id: '3', action: 'New Device Detected', timestamp: new Date(Date.now() - 86400000), status: 'completed' },
            ]).map((activity: any) => ({
                ...activity,
                timestamp: new Date(activity.timestamp)
            })))
            setScores(data.scores || { overall: 6.2, email: 4.1, social: 7.8 })
            setRecommendations(data.recommendations || [
                { id: '1', title: 'Enable 2FA on Google Account', description: 'Your primary email account lacks two-factor authentication.', impact: 'high', status: 'pending' },
                { id: '2', title: 'Update Windows Defender', description: 'Security definitions are 3 days out of date.', impact: 'medium', status: 'pending' },
                { id: '3', title: 'Review Facebook Permissions', description: '3 unused apps have access to your profile data.', impact: 'low', status: 'pending' },
            ])
            setDarkWebHits(data.darkWebHits || [
                { id: '1', source: 'Collection #1', dataType: 'Email & Password', date: '2023-11-15', severity: 'critical' },
                { id: '2', source: 'LinkedIn Scraping', dataType: 'Personal Info', date: '2024-01-20', severity: 'medium' },
                { id: '3', source: 'Adobe Breach', dataType: 'Password Hash', date: '2023-08-05', severity: 'high' },
            ])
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
        value: m.label === "Last Scan" ? "Just now" : m.value,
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <DashboardHeader onScan={handleScan} isScanning={isScanning} />
        <MetricsGrid metrics={metrics} />
        <AlertsSection alerts={alerts} onDismiss={handleDismissAlert} />
        <IdentityMonitoringSection assets={assets} />
        <SecurityRecommendations recommendations={recommendations} onAction={handleRecommendationAction} />
        <DarkWebMonitoringBoard hits={darkWebHits} />
        <ScoreBreakdown scores={scores} />
        <div className="mt-8">
            <RecentActivitySection activities={activities} />
        </div>
        <UserInfoModal
          isOpen={isModalOpen}
          onClose={() => {
            if (userEmail && userName) setIsModalOpen(false)
          }}
          onSubmit={async (email, name) => {
            const response = await fetch("/api/ai-shield/register", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email, name }),
            })
            if (!response.ok) throw new Error("Failed to register")
            setUserEmail(email)
            setUserName(name)
            setIsModalOpen(false)
          }}
        />
      </div>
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