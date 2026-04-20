"use client"

import { useState, useId, type ReactNode, useEffect } from "react"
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
  Eye,
  Mail,
  Globe,
  TrendingUp,
  Users,
  Lock,
  X,
  Activity as ActivityIcon,
  RefreshCw,
  BrainCircuit,
  Fingerprint,
  User,
  Info,
  ChevronDown,
  ChevronUp,
  Settings,
  Server,
  Shuffle,
  Calculator,
  ListChecks,
  History,
  UserCheck,
  BarChart3,
  Compass,
  Key,
  Zap,
  Contact,
  MapPin,
  Briefcase,
  Target,
  Plus,
  Pencil,
  ClipboardCheck,
  Trash2,
  FileText
} from "lucide-react"
import { UserProvider, useUser } from "@/src/context/UserContext"
import type { SocialPlatform } from "@/app/api/security/social-platforms-scan/route"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/src/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/src/components/ui/alert-dialog"
import { FeedbackButton } from "@/src/components/feedback-button"
import { Input } from "@/src/components/ui/input"
import { Label } from "@/src/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs"
import { useDashboardLogic } from "@/src/hooks/useDashboardLogic"
import { socialPlatforms } from "@/src/lib/social-platforms-list"
import { 
  DeductiveAnalysis, 
  UserInfoModalProps, 
  ConfirmationModalProps, 
  ConfirmedSocialProfile, 
  SecurityMetric,
  SecurityAlert,
  MonitoredAsset,
  ActivityLog,
  ScoreData,
  Recommendation,
  DarkWebHit,
  InferredAnalysis,
  ThreatPersona 
} from "@/types/security"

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
  const { userEmail, userName } = useUser()
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")

  useEffect(() => {
    if (isOpen) {
      setEmail(userEmail || "")
      setName(userName || "")
    }
  }, [isOpen, userEmail, userName])

  const handleSubmit = () => {
    if (email && name) {
      onSubmit(email, name)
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
        {userEmail && userName && isOpen && (
          <div className="text-sm text-gray-500 bg-purple-50 border border-purple-100 rounded-md p-3 -mb-2">
            <p>Using previously saved information. You can edit it if needed.</p>
          </div>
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
          <Button variant="outline" onClick={() => router.push('/ai-shield')}>
            Back
          </Button>
          <Button onClick={handleSubmit} disabled={!email || !name}>
            Submit and Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ConfirmationModal({ isOpen, onClose, onConfirm }: ConfirmationModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white text-gray-900">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="text-yellow-500" />
            Confirm Scan & Data Usage
          </DialogTitle>
          <DialogDescription>
            Please review and confirm before proceeding with the security scan.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4 text-sm text-gray-600">
            <p>
                By proceeding, you acknowledge and agree that the personal identifiable information (PII) you provide—specifically your <strong>email address</strong> and <strong>full name</strong>—will be used to query multiple third-party data breach databases and public sources.
            </p>
            <p>
                This process is essential for generating your comprehensive security report. Your data is handled securely and is only used for the purpose of this security assessment. It is not stored long-term or used for any other purpose.
            </p>
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={onConfirm} className="bg-purple-600 hover:bg-purple-700">
            Confirm and Start Scan
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function DeleteConfirmationDialog({ isOpen, onCancel, onConfirm }: { isOpen: boolean, onCancel: () => void, onConfirm: () => void }) {
  return (
    <AlertDialog open={isOpen} onOpenChange={onCancel}>
      <AlertDialogContent className="bg-white text-gray-900">
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the monitored asset from your dashboard.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className="bg-red-600 hover:bg-red-700 text-white">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

const SocialProfileReviewSection = ({
  foundProfiles,
  confirmedProfiles,
  reviewedProfiles,
  onConfirm,
  onDeny,
}: {
  foundProfiles: SocialPlatform[];
  confirmedProfiles: ConfirmedSocialProfile[];
  reviewedProfiles: string[];
  onConfirm: (profile: ConfirmedSocialProfile) => void;
  onDeny: (url: string) => void;
}) => {
  // Show all found profiles so user can change their mind.
  // The visual state will indicate whether it's confirmed or denied.
  if (foundProfiles.length === 0) {
    return null;
  }

  return (
    <Card className="bg-white border-purple-100 mb-8 shadow-sm">
      <CardHeader>
        <CardTitle className="text-gray-900 flex items-center">
          <Users className="h-5 w-5 mr-2 text-blue-500" />
          Review Found Social Profiles
        </CardTitle>
        <CardDescription>
          Confirm if these social media profiles belong to you to improve the accuracy of your security analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {foundProfiles.map((profile) => {
            if (!profile.profileUrl) return null;

            const isConfirmed = confirmedProfiles.some(p => p.url === profile.profileUrl);
            const isDenied = reviewedProfiles.includes(profile.profileUrl) && !isConfirmed;

            return (
              <div key={profile.profileUrl} className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${
                isConfirmed ? 'bg-green-50/50 border-green-200' : isDenied ? 'bg-red-50/50 border-red-200' : 'bg-gray-50 border-gray-100 hover:bg-purple-50'
              }`}>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="font-semibold text-gray-900 text-lg">{profile.name}</h4>
                  {profile.verificationConfidence && (
                    <Badge variant="outline" className="text-xs border-blue-200 bg-blue-50 text-blue-700">
                      Confidence: {profile.verificationConfidence}%
                    </Badge>
                  )}
                </div>
                <a href={profile.profileUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-purple-600 hover:underline break-all">
                  {profile.profileUrl}
                </a>
              </div>
              <div className="flex gap-3 shrink-0">
                <Button 
                    size="sm" 
                    variant={isDenied ? "destructive" : "outline"}
                    onClick={() => onDeny(profile.profileUrl!)} 
                    disabled={isDenied}
                    className={!isDenied ? "border-red-200 text-red-600 hover:text-red-700 hover:bg-red-50" : ""}
                >
                  <X className="h-4 w-4 mr-2" />
                  Not Me
                </Button>
                <Button 
                    size="sm" 
                    variant={isConfirmed ? "default" : "outline"}
                    onClick={() => onConfirm({ platform: profile.name, url: profile.profileUrl! })} 
                    disabled={isConfirmed}
                    className={isConfirmed 
                        ? "bg-green-600 hover:bg-green-700 text-white" 
                        : "border-green-200 text-green-600 hover:text-green-700 hover:bg-green-50"
                    }
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  This is Me
                </Button>
              </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  );
};

const loadingPhases = [
  { text: "Initializing scan parameters...", icon: Settings },
  { text: "Establishing secure connection to intelligence servers...", icon: Lock },
  { text: "Querying 15+ billion records from global breach databases...", icon: Globe },
  { text: "Scanning dark web marketplaces and forums for credential leaks...", icon: Server },
  { text: "Analyzing digital footprint across 50+ social platforms...", icon: Fingerprint },
  { text: "Cross-referencing data points for identity correlation...", icon: Shuffle },
  { text: "Aggregating data from live threat intelligence feeds...", icon: Zap },
  { text: "Analyzing password reuse patterns from known breaches...", icon: Key },
  { text: "Building socio-technical graph for influence analysis...", icon: ActivityIcon },
  { text: "Calculating comprehensive risk and fraud scores...", icon: Calculator },
  { text: "Simulating potential attack vectors based on your profile...", icon: Target },
  { text: "Engaging AI for predictive threat modeling...", icon: BrainCircuit },
  { text: "Generating personalized security recommendations...", icon: ListChecks },
  { text: "Finalizing threat persona profiles...", icon: User },
  { text: "Compiling your dashboard data...", icon: RefreshCw },
];

function LoadingOverlay({ isLoading }: { isLoading: boolean }) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [isShowing, setIsShowing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // Effect to control visibility and completion state
  useEffect(() => {
    if (isLoading) {
      setIsShowing(true);
      setIsComplete(false);
    } else if (isShowing && !isLoading) {
      // Was showing, but now isLoading is false
      setIsComplete(true);
      const timer = setTimeout(() => {
        setIsShowing(false);
      }, 6000); // Show complete state for 6s
      return () => clearTimeout(timer);
    }
  }, [isLoading, isShowing]);

  // Effect to cycle through loading phases
  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (isShowing && !isComplete) {
      setPhaseIndex(0); // Reset on show
      interval = setInterval(() => {
        setPhaseIndex(prev => {
          if (prev >= loadingPhases.length - 1) {
            if (interval) clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 1500);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isShowing, isComplete]);

  const currentPhase = isComplete
    ? { text: "Scan Complete!", icon: CheckCircle }
    : loadingPhases[phaseIndex];

  const { icon: Icon, text } = currentPhase;

  const isFinalPhase = !isComplete && phaseIndex === loadingPhases.length - 1;

  return (
    <AnimatePresence>
      {isShowing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gray-900/60 backdrop-blur-md"
        >
          <div className="w-full max-w-lg text-center p-4">
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <div className="relative mb-6">
                <div className={`absolute -inset-2 ${isComplete ? 'bg-green-400' : 'bg-purple-400'} rounded-full blur-xl opacity-40 animate-pulse`}></div>
                <div className="relative w-16 h-16 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center border-2 border-white/20 shadow-lg">
                  <Icon className={`w-8 h-8 ${isComplete ? 'text-green-300' : 'text-white'} ${isFinalPhase ? 'animate-spin' : ''}`} />
                </div>
              </div>
              <p className="text-white text-lg font-medium">{text}</p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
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
      className="grid grid-cols-1 sm:grid-cols-2 gap-6"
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
    <Card className="bg-white border-purple-100 shadow-sm">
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
        if (score >= 80) return "text-green-600";
        if (score >= 50) return "text-yellow-600";
        return "text-red-600";
    };

    const getBarColor = (score: number) => {
        if (score >= 80) return "bg-green-500";
        if (score >= 50) return "bg-yellow-500";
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
          <div className={`text-3xl font-bold mb-2 ${getScoreColor(scores.overall)}`}>{scores.overall}/100</div>
                    <p className="text-gray-500">Overall Score</p>
                    <div className="w-full bg-gray-100 rounded-full h-2 mt-2">
                        <motion.div 
                            className={`${getBarColor(scores.overall)} h-2 rounded-full`} 
                            initial={{ width: 0 }}
              animate={{ width: `${scores.overall}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                        />
                    </div>
                </div>
                <div className="text-center">
          <div className={`text-3xl font-bold mb-2 ${getScoreColor(scores.email)}`}>{scores.email}/100</div>
                    <p className="text-gray-500">Email Security</p>
                    <div className="w-full bg-gray-100 rounded-full h-2 mt-2">
                        <motion.div 
                            className={`${getBarColor(scores.email)} h-2 rounded-full`} 
                            initial={{ width: 0 }}
              animate={{ width: `${scores.email}%` }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                        />
                    </div>
                </div>
                <div className="text-center">
          <div className={`text-3xl font-bold mb-2 ${getScoreColor(scores.social)}`}>{scores.social}/100</div>
                    <p className="text-gray-500">Social Privacy</p>
                    <div className="w-full bg-gray-100 rounded-full h-2 mt-2">
                        <motion.div 
                            className={`${getBarColor(scores.social)} h-2 rounded-full`} 
                            initial={{ width: 0 }}
              animate={{ width: `${scores.social}%` }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                        />
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
    );
}

const IdentityMonitoringSection = ({ 
  assets,
  onAdd,
  onUpdate,
  onDelete
}: { 
  assets: MonitoredAsset[] 
  onAdd: (asset: Omit<MonitoredAsset, "id" | "lastScan" | "status">) => Promise<void>
  onUpdate: (asset: MonitoredAsset) => void
  onDelete: (id: string) => void
}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAsset, setEditingAsset] = useState<MonitoredAsset | null>(null)
  const [formData, setFormData] = useState({ name: "", type: "email" as MonitoredAsset["type"], platform: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<{ name?: string }>({});

  const handleOpenAdd = () => {
    setEditingAsset(null)
    setFormData({ name: "", type: "email", platform: "" });
    setFormErrors({});
    setIsDialogOpen(true)
  }

  const handleOpenEdit = (asset: MonitoredAsset) => {
    setEditingAsset(asset)
    setFormData({ name: asset.name, type: asset.type, platform: asset.platform || "" })
    setFormErrors({});
    setIsDialogOpen(true)
  }

  const handleSubmit = async () => {
    setIsSubmitting(true);

    const newErrors: { name?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const domainRegex = /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i;

    // Duplicate name validation
    if (assets.some(asset => asset.name.toLowerCase() === formData.name.toLowerCase() && asset.id !== editingAsset?.id)) {
      newErrors.name = "An asset with this name already exists.";
    }

    // Type-specific validation
    if (formData.type === 'email' && !emailRegex.test(formData.name)) {
      newErrors.name = "Please provide a valid email address.";
    } else if (formData.type === 'domain' && !domainRegex.test(formData.name)) {
      newErrors.name = "Please provide a valid domain (e.g., example.com).";
    } else if (formData.type === 'social' && !formData.name) {
      newErrors.name = "Username is required.";
    } else if (formData.type === 'social' && !formData.platform) {
      newErrors.name = "Please select a platform.";
    }

    setFormErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setIsSubmitting(false);
      return;
    }

    const assetData = {
        name: formData.name,
        type: formData.type,
        platform: formData.type === 'social' ? formData.platform : undefined
    };

    if (editingAsset) {
      onUpdate({ ...editingAsset, ...assetData })
    } else {
      await onAdd(assetData)
    }
    setIsSubmitting(false);
    setIsDialogOpen(false)
  }

  return (
    <>
      <Card className="bg-white border-purple-100 mb-8 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-gray-900 flex items-center">
            <Shield className="h-5 w-5 mr-2" />
            Monitored Identity Assets
          </CardTitle>
          <Button onClick={handleOpenAdd} size="sm" variant="outline" className="h-8 gap-1">
            <Plus className="h-3.5 w-3.5" />
            Add Asset
          </Button>
        </CardHeader>
        <CardDescription className="px-6 pb-4 text-xs text-gray-500">
          Assets with warning or breached status negatively impact your overall security score.
        </CardDescription>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {assets.map((asset) => (
              <div 
                key={asset.id} 
                className={`rounded-xl p-4 border flex flex-col justify-between transition-all duration-200 group relative ${
                  asset.status === 'breached' ? 'bg-red-50/50 border-red-200 hover:bg-red-50' : 
                  asset.status === 'warning' ? 'bg-yellow-50/50 border-yellow-200 hover:bg-yellow-50' : 
                  'bg-gray-50 border-gray-100 hover:bg-purple-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                   <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white rounded-full border border-gray-100 shadow-sm shrink-0">
                      {asset.type === 'email' ? <Mail className="h-4 w-4 text-blue-400" /> :
                      asset.type === 'domain' ? <Globe className="h-4 w-4 text-green-400" /> :
                      <Users className="h-4 w-4 text-purple-400" />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-gray-900 font-medium text-sm group-hover:text-purple-700 transition-colors truncate" title={asset.name}>
                        {asset.type === 'social' && asset.platform ? `${asset.platform}: ` : ''}{asset.name}
                      </p>
                      <p className="text-xs text-gray-500">Last scan: {asset.lastScan}</p>
                    </div>
                  </div>
                  {(asset.status === 'breached' || asset.status === 'warning') && (
                    <Badge variant="outline" className={`ml-2 shrink-0 text-[10px] h-5 ${
                      asset.status === 'breached' ? 'text-red-700 border-red-200 bg-red-100' : 'text-yellow-700 border-yellow-200 bg-yellow-100'
                    }`}>
                      {asset.status === 'breached' ? '-5 pts' : '-2 pts'}
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between mt-2">
                   <Badge
                    variant="outline"
                    className={`capitalize ${
                      asset.status === 'secure' ? 'bg-green-50 text-green-700 border-green-200' :
                      asset.status === 'warning' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                      asset.status === 'breached' ? 'bg-red-50 text-red-700 border-red-200' :
                      'bg-blue-50 text-blue-700 border-blue-200 animate-pulse'
                    }`}
                  >
                    {asset.status}
                  </Badge>

                  {/* Edit/Delete Buttons - Only if editable */}
                  {asset.isEditable !== false && (
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleOpenEdit(asset)}>
                        <Pencil className="h-3.5 w-3.5 text-gray-500 hover:text-purple-600" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onDelete(asset.id)}>
                        <Trash2 className="h-3.5 w-3.5 text-gray-500 hover:text-red-600" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px] bg-white text-gray-900">
          <DialogHeader>
            <DialogTitle>{editingAsset ? "Edit Asset" : "Add New Asset"}</DialogTitle>
            <DialogDescription>
              {editingAsset ? "Update the details of your monitored asset." : "Add a new asset to monitor for security breaches."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="asset-type" className="text-right">
                Type
              </Label>
              <div className="col-span-3">
                 <select
                  id="asset-type"
                  className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.type}
                  onChange={(e) => {
                      setFormData({ ...formData, type: e.target.value as MonitoredAsset["type"] });
                      setFormErrors({});
                  }}
                >
                  <option value="email">Email</option>
                  <option value="domain">Domain</option>
                  <option value="social">Social Media Username</option>
                </select>
              </div>
            </div>

            {formData.type === 'social' && (
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="asset-platform" className="text-right">
                    Platform
                  </Label>
                  <div className="col-span-3">
                    <select
                      id="asset-platform"
                      className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={formData.platform}
                      onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                    >
                      <option value="">Select Platform</option>
                      {socialPlatforms.map(p => (
                          <option key={p.name} value={p.name}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
            )}

            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="asset-name" className="text-right pt-2">
                {formData.type === 'social' ? 'Username' : formData.type === 'domain' ? 'Domain' : 'Email Address'}
              </Label>
              <div className="col-span-3 space-y-1">
                <Input
                  id="asset-name"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (formErrors.name) setFormErrors({ ...formErrors, name: undefined });
                  }}
                  placeholder={
                      formData.type === 'email' ? "e.g., name@example.com" :
                      formData.type === 'domain' ? "e.g., example.com" :
                      "e.g., yourusername"
                  }
                />
                {formErrors.name && <p className="text-sm text-red-500">{formErrors.name}</p>}
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={!formData.name || (formData.type === 'social' && !formData.platform) || isSubmitting}>
              {isSubmitting ? "Saving..." : (editingAsset ? "Update Asset" : "Add Asset")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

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
                            <ExplanationTooltip text="The percentage of your identity attributes that can be reconstructed from public data." />
                        </div>
                        <span className="text-gray-900 font-bold">{data.identityCompleteness}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                        <motion.div 
                            className="bg-purple-500 h-2 rounded-full" 
                            initial={{ width: 0 }}
                            animate={{ width: `${data.identityCompleteness}%` }}
                        />
                    </div>
                </div>
                
                <div>
                    <div className="flex justify-between mb-2">
                        <div className="flex items-center">
                            <span className="text-gray-600 text-sm">Risk Appetite</span>
                            <ExplanationTooltip text="AI-derived estimation of your tolerance for digital risk." />
                        </div>
                        <span className="text-gray-900 font-bold">{data.riskAppetite}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                        <motion.div 
                            className={`h-2 rounded-full ${data.riskAppetite > 60 ? 'bg-red-500' : 'bg-blue-500'}`} 
                            initial={{ width: 0 }}
                            animate={{ width: `${data.riskAppetite}%` }}
                        />
                    </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                    <div className="flex justify-between mb-2">
                        <div className="flex items-center">
                            <span className="text-gray-600 text-sm">Influence Potential</span>
                        </div>
                        <span className="text-gray-900 font-bold">{data.socioTechnicalGraph?.influencePotential || 0}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                        <motion.div 
                            className="bg-pink-500 h-2 rounded-full" 
                            initial={{ width: 0 }}
                            animate={{ width: `${data.socioTechnicalGraph?.influencePotential || 0}%` }}
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <span className="text-gray-600">Technical Sophistication</span>
                    <Badge variant="outline" className="text-cyan-600 border-cyan-200 bg-cyan-50">
                        {data.technicalSophistication}
                    </Badge>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-white border-purple-100 shadow-sm">
            <CardHeader>
                <CardTitle className="text-gray-900 flex items-center">
                    <UserCheck className="h-5 w-5 mr-2 text-blue-400" />
                    Target Attractiveness
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                    <p className="text-xs font-bold text-blue-600 uppercase mb-1">Attacker Archetype</p>
                    <p className="text-lg font-bold text-gray-900">{data.targetAttractiveness.archetype}</p>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2">
                        <p className="text-[10px] text-gray-500 uppercase">Financial</p>
                        <p className="font-bold text-gray-900">{data.targetAttractiveness.factors.financialValue}%</p>
                    </div>
                    <div className="p-2 border-x border-gray-100">
                        <p className="text-[10px] text-gray-500 uppercase">Influence</p>
                        <p className="font-bold text-gray-900">{data.targetAttractiveness.factors.influenceValue}%</p>
                    </div>
                    <div className="p-2">
                        <p className="text-[10px] text-gray-500 uppercase">Data</p>
                        <p className="font-bold text-gray-900">{data.targetAttractiveness.factors.dataRichness}%</p>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-white border-purple-100 shadow-sm">
            <CardHeader>
                <CardTitle className="text-gray-900 flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-green-400" />
                    Digital Hygiene Analysis
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Overall Hygiene</span>
                    <span className="text-xl font-bold text-gray-900">{data.digitalHygiene.score}%</span>
                </div>
                <div className="space-y-3">
                    <div>
                        <div className="flex justify-between text-xs mb-1">
                            <span>MFA Adoption</span>
                            <span>{data.digitalHygiene.breakdown.mfaAdoption}%</span>
                        </div>
                        <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                            <div className="bg-green-500 h-full" style={{ width: `${data.digitalHygiene.breakdown.mfaAdoption}%` }} />
                        </div>
                    </div>
                    <div className="pt-2 border-t border-gray-50">
                        <p className="text-[10px] font-bold text-red-600 uppercase">Primary Weakness</p>
                        <p className="text-sm text-gray-900">{data.digitalHygiene.primaryWeakness}</p>
                    </div>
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
                    {data.forecastedVectors.map((vector, idx) => (
                        <div key={idx} className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                            <div className="flex justify-between items-start mb-1">
                                <h4 className="text-gray-900 font-medium">{vector.vector}</h4>
                                <Badge className={
                                    vector.severity === 'Critical' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'
                                }>
                                    {Math.round(vector.probability * 100)}% Prob.
                                </Badge>
                            </div>
                            <p className="text-sm text-gray-600">{vector.reasoning}</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>

        <Card className="bg-white border-purple-100 shadow-sm lg:col-span-2">
            <CardHeader>
                <CardTitle className="text-gray-900 flex items-center">
                    <ActivityIcon className="h-5 w-5 mr-2 text-blue-400" />
                    Attack Surface Dynamics
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h4 className="text-gray-500 text-sm font-semibold mb-4 uppercase">Critical Pathways</h4>
                        <div className="flex flex-wrap gap-2">
                            {data.attackSurfaceTopology.criticalPathways.map((path, i) => (
                                <Badge key={i} variant="outline" className="text-red-600 border-red-200 bg-red-50">
                                    {path}
                                </Badge>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                            <span className="text-gray-500 text-xs block">Exposure Window</span>
                            <span className="text-xl font-bold text-gray-900">{data.temporalDynamics.exposureWindowYears} Years</span>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                            <span className="text-gray-500 text-xs block">Dormancy Status</span>
                            <span className="text-xl font-bold text-gray-900">{data.temporalDynamics.dormancyStatus}</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    </div>
)

const ScoreHistorySection = ({ history }: { history: { date: string; score: number }[] }) => (
  <Card className="bg-white border-purple-100 shadow-sm">
    <CardHeader className="pb-2">
      <CardTitle className="text-gray-900 flex items-center text-sm">
        <History className="h-4 w-4 mr-2 text-purple-500" />
        30-Day Security Trajectory
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="flex items-end justify-between h-20 gap-1 px-1">
        {history.slice(-20).map((day, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${day.score}%` }}
            className={`w-full rounded-t-sm ${
              day.score > 80 ? 'bg-green-400' : day.score > 60 ? 'bg-purple-400' : 'bg-red-400'
            } opacity-60 hover:opacity-100 transition-opacity`}
            title={`${day.date}: ${day.score}`}
          />
        ))}
      </div>
      <div className="flex justify-between mt-2 text-[10px] text-gray-400 font-medium uppercase tracking-wider">
        <span>{history[0]?.date}</span>
        <span>Progress baseline</span>
        <span>Today</span>
      </div>
    </CardContent>
  </Card>
)

const ProfileReconstructorSection = ({ 
  data, 
  userName, 
  userEmail,
  socialProfiles 
}: { 
  data: InferredAnalysis | null, 
  userName: string, 
  userEmail: string,
  socialProfiles: SocialPlatform[]
}) => {
  if (!data) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Core Identity Card */}
        <Card className="bg-white border-purple-100 shadow-sm lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-gray-900 flex items-center">
              <Contact className="h-5 w-5 mr-2 text-purple-500" />
              Core Digital Identity
            </CardTitle>
            <CardDescription>Verified and discovered PII associations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
              <span className="text-sm text-gray-500">Legal Name</span>
              <span className="text-sm font-semibold text-gray-900">{userName}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
              <span className="text-sm text-gray-500">Primary Email</span>
              <span className="text-sm font-semibold text-gray-900">{userEmail}</span>
            </div>
            <div className="pt-2">
              <p className="text-xs font-semibold text-gray-400 uppercase mb-3">Exposed Attributes</p>
              <div className="flex flex-wrap gap-2">
                {data.syntheticIdentityProfile?.exposedAttributes.map(attr => (
                  <Badge key={attr.attribute} variant="secondary" className="bg-red-50 text-red-700 border-red-100">
                    {attr.attribute}
                    {attr.sources.length > 0 && (
                      <ExplanationTooltip text={`Sources: ${attr.sources.join(', ')}`} />
                    )}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Inferred Context Card */}
        <Card className="bg-white border-purple-100 shadow-sm lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-gray-900 flex items-center">
              <BrainCircuit className="h-5 w-5 mr-2 text-pink-500" />
              AI-Inferred Persona
            </CardTitle>
            <CardDescription>Attributes derived from cross-platform correlation and behavioral patterns</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-gray-400 uppercase">Discovered Context</p>
                <div className="space-y-2">
                  {data.syntheticIdentityProfile?.inferredAttributes.map((attr, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-gray-700">
                      {attr.includes('Location') ? <MapPin className="h-4 w-4 text-orange-400" /> : 
                       attr.includes('Employer') ? <Briefcase className="h-4 w-4 text-blue-400" /> : 
                       <Info className="h-4 w-4 text-purple-400" />}
                      {attr}
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-purple-50/50 p-4 rounded-xl border border-purple-100">
                <p className="text-xs font-semibold text-purple-600 uppercase mb-3">Reconstruction Confidence</p>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-3xl font-bold text-purple-700">{data.syntheticIdentityProfile?.completenessScore}%</span>
                  <span className="text-sm text-purple-500 mb-1">Identity Sync</span>
                </div>
                <p className="text-xs text-purple-600/80 leading-relaxed">
                  This percentage represents how easily a third party could reconstruct your full identity using only publicly available and breached data.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase mb-4">Confirmed Social Footprint</p>
              <div className="flex flex-wrap gap-4">
                {socialProfiles.filter(p => p.profileFound).map(platform => (
                  <div key={platform.name} className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-100 rounded-full shadow-sm">
                    <span className="text-xs font-medium text-gray-700">{platform.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const PeerComparisonSection = ({ data }: { data: AnalyticsAndCompliance['peerComparison'] }) => (
  <Card className="bg-white border-purple-100 shadow-sm">
    <CardHeader>
      <CardTitle className="text-gray-900 flex items-center">
        <BarChart3 className="h-5 w-5 mr-2 text-blue-500" />
        Peer Benchmarking
      </CardTitle>
      <CardDescription>How your security posture compares to others in the {data.category}.</CardDescription>
    </CardHeader>
    <CardContent className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm text-gray-500">Your Percentile</p>
          <p className="text-4xl font-bold text-purple-600">{data.percentile}th</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Avg. Score</p>
          <p className="text-2xl font-semibold text-gray-700">{data.averageScore}</p>
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Industry Average</span>
          <span>Top Performer: {data.topPerformerScore}</span>
        </div>
        <div className="relative h-4 w-full bg-gray-100 rounded-full overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${data.userScore}%` }}
          />
          <div 
            className="absolute top-0 h-full w-1 bg-gray-400 z-10"
            style={{ left: `${data.averageScore}%` }}
          />
        </div>
      </div>
      <p className="text-xs text-gray-500 italic">
        * Comparison based on anonymized data from users within the same professional sector.
      </p>
    </CardContent>
  </Card>
)

const ThreatIntelligenceSection = ({ data }: { data: ThreatIntelligence }) => (
  <div className="space-y-8">
    <Card className="bg-white border-purple-100 shadow-sm">
      <CardHeader>
        <CardTitle className="text-gray-900 flex items-center">
          <Zap className="h-5 w-5 mr-2 text-red-500" />
          Personalized Emerging Threats
        </CardTitle>
        <CardDescription>Threats specifically identified based on your exposure profile.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.emergingThreats.map((threat, i) => (
          <div key={i} className="p-4 bg-red-50/30 rounded-xl border border-red-100">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-gray-900 text-sm">{threat.name}</h4>
              <Badge className={getSeverityColor(threat.riskLevel)}>{threat.riskLevel}</Badge>
            </div>
            <p className="text-xs text-gray-600 mb-3">{threat.description}</p>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-red-700 uppercase">Mitigation</p>
              {threat.mitigation.slice(0, 2).map((m, j) => (
                <p key={j} className="text-[10px] text-gray-500 flex items-center gap-1">
                  <CheckCircle className="h-2 w-2 text-green-500" /> {m}
                </p>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card className="bg-white border-purple-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-gray-900 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2 text-orange-500" />
            Industry Threat Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.industryTrends.map((trend, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-gray-900 text-sm">{trend.trend}</h4>
                  <Badge variant="outline" className="text-[10px] capitalize">
                    {trend.relevance} Relevance
                  </Badge>
                </div>
                <p className="text-xs text-gray-600">{trend.impact}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className="bg-white border-purple-100 shadow-sm">
        <CardHeader>
          <CardTitle className="text-gray-900 flex items-center">
            <Globe className="h-5 w-5 mr-2 text-blue-500" />
            Geographic Risk Factors
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.geographicRisks.map((risk, i) => (
            <div key={i} className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge className="bg-blue-100 text-blue-700 border-blue-200">{risk.region}</Badge>
                <span className="text-xs text-gray-500">Regional Threats</span>
              </div>
              <ul className="space-y-2">
                {risk.riskFactors.map((factor, j) => (
                  <li key={j} className="text-xs text-gray-600 flex items-start gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-red-400 mt-1 shrink-0" />
                    {factor}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  </div>
)

const ComplianceSection = ({ data }: { data: AnalyticsAndCompliance['compliance'] }) => (
  <Card className="bg-white border-purple-100 shadow-sm">
    <CardHeader>
      <CardTitle className="text-gray-900 flex items-center">
        <ClipboardCheck className="h-5 w-5 mr-2 text-green-500" />
        Security Compliance Frameworks
      </CardTitle>
    </CardHeader>
    <CardContent className="grid md:grid-cols-2 gap-6">
      {data?.frameworks.map((f, i) => (
        <div key={i} className="p-4 border border-gray-100 rounded-xl bg-gray-50/50">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-gray-900">{f.name}</h4>
            <span className="text-2xl font-bold text-purple-600">{f.compliance}%</span>
          </div>
          <div className="w-full bg-gray-200 h-1.5 rounded-full mb-4">
            <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: `${f.compliance}%` }} />
          </div>
          <div className="space-y-2">
            {f.requirements.map((req, j) => (
              <div key={j} className="flex items-center justify-between text-xs">
                <span className="text-gray-600">{req.requirement}</span>
                <Badge className={
                  req.status === 'compliant' ? 'bg-green-100 text-green-700' :
                  req.status === 'partial' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                }>
                  {req.status.replace('_', ' ')}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      ))}
    </CardContent>
  </Card>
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

const DeductiveAnalysisSection = ({ data }: { data: DeductiveAnalysis }) => {
    if (!data || !data.anomalies || data.anomalies.length === 0) {
        return (
            <Card className="bg-white border-purple-100 shadow-sm">
                <CardHeader>
                    <CardTitle className="text-gray-900 flex items-center">
                        <FileText className="h-5 w-5 mr-2 text-green-400" />
                        Deductive Analysis Report
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-center py-12 text-gray-500">
                    <CheckCircle className="h-12 w-12 mx-auto mb-3 opacity-50 text-green-400" />
                    <p className="font-medium text-gray-700">No Critical Anomalies Detected</p>
                    <p className="text-sm">The AI engine found no high-risk correlations in your profile.</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="bg-white border-red-200/60 shadow-sm overflow-hidden">
            <div className="h-1 w-full bg-gradient-to-r from-red-500 via-orange-400 to-yellow-300" />
            <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-gray-900 flex items-center">
                        <FileText className="h-5 w-5 mr-2 text-red-500" />
                        Hybrid Deductive Analysis Report
                    </CardTitle>
                    <div className="flex gap-2">
                        <Badge variant="outline" className="border-purple-200 bg-purple-50 text-purple-700">
                            Bayesian Probability: {(data.bayesianRiskProbability * 100).toFixed(1)}%
                        </Badge>
                        <Badge variant="outline" className={getConfidenceBadgeClass(data.confidenceScore)}>
                            Confidence: {data.confidenceScore}%
                        </Badge>
                    </div>
                </div>
                <CardDescription className="text-xs text-muted-foreground">
                    The hybrid deduction engine utilizes Bayesian inference (P(R|E)) and Shannon Entropy ({data.digitalEntropy?.toFixed(2)} bits) to identify high-risk anomalies.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {data.anomalies.map((anomaly, index: number) => (
                    <Alert key={index} className="border-red-200 bg-red-50/50">
                        <AlertTriangle className="h-4 w-4 text-red-500" />
                        <div>
                            <h4 className="font-semibold text-red-800">{anomaly.anomaly}</h4>
                            <AlertDescription className="text-red-700 mt-1">
                                <strong className="font-medium">Implication:</strong> {anomaly.implication}
                                {anomaly.mathematicalBasis && (
                                    <div className="mt-2 text-xs text-red-600/80 font-mono bg-red-100/50 p-1 rounded inline-block">
                                        ƒ(x): {anomaly.mathematicalBasis}
                                    </div>
                                )}
                            </AlertDescription>
                        </div>
                    </Alert>
                ))}
            </CardContent>
        </Card>
    );
};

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
  const {
    userEmail,
    userName,
    isModalOpen,
    isDeleteConfirmOpen,
    setIsModalOpen,
    isConfirmationModalOpen,
    isAlertModalOpen,
    setIsAlertModalOpen,
    selectedAlert,
    foundSocialProfiles,
    confirmedSocialProfiles,
    reviewedProfiles,
    metrics,
    alerts,
    assets,
    activities,
    scores,
    threatIntelligence,
    compliance,
    peerComparison,
    trends,
    recommendations,
    aiInsights,
    aiConfidence,
    darkWebHits,
    inferredAnalysis,
    deductiveAnalysis,
    threatPersonas,
    isLoading,
    loadError,
    isScanning,
    isStreaming,
    scanStartedAt,
    deltaSummary,
    lastScanDuration,
    visibleInsightBlocks,
    handleDismissAlert,
    handleResolveAlert,
    handleViewAlert,
    handleRecommendationAction,
    handleScan,
    handleSubmitForScan,
    handleConfirmScan,
    handleCancelScan,
    handleConfirmProfile,
    handleDenyProfile,
    handleAddAsset,
    handleUpdateAsset,
    handleDeleteAsset,
    handleConfirmDeleteAsset,
    handleCancelDeleteAsset,
    isDataStale,
    fetchDashboardData,
    router
  } = useDashboardLogic()

  // Only show the full-screen loading overlay if we are loading/streaming AND we have no data yet (initial scan).
  const showInitialLoading = (isLoading || isStreaming) && metrics.length === 0;

  const handleTabChange = (value: string) => {
    if (isDataStale) {
      fetchDashboardData();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <LoadingOverlay isLoading={showInitialLoading} />
      <motion.div 
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 ${showInitialLoading ? 'blur-md' : ''}`}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <DashboardHeader onScan={handleScan} isScanning={isScanning || isStreaming} />

        {(isScanning || isStreaming || (scanStartedAt && lastScanDuration)) && (
          <Card className="bg-white border-purple-100 shadow-sm">
            <CardContent className="py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  {!isScanning && !isStreaming && lastScanDuration ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <RefreshCw className="h-4 w-4 animate-spin text-purple-500" />
                  )}
                  <span className="font-medium">
                    {!isScanning && !isStreaming && lastScanDuration ? "Scan complete" : isStreaming ? "Receiving live data..." : "Scan in progress..."}
                  </span>
                  {scanStartedAt && (
                    <span className="text-xs text-muted-foreground">Started at {scanStartedAt}</span>
                  )}
                </div>
                {!isScanning && !isStreaming && lastScanDuration ? (
                  <div className="text-xs text-muted-foreground">
                    Scan completed in {(lastScanDuration / 1000).toFixed(1)}s
                  </div>
                ) : (
                  <div className="text-xs text-muted-foreground">Estimated time: ~15s</div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {loadError && !isLoading && (
          <div className="space-y-3 mb-6" aria-live="polite">
            <Alert className="border-red-200 bg-red-50 text-red-700">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{loadError}</AlertDescription>
            </Alert>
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
        
        <Tabs defaultValue="overview" className="space-y-8" onValueChange={handleTabChange}>
          <TabsList className="bg-white border border-purple-100 p-1 w-full justify-start overflow-x-auto shadow-sm rounded-xl">
            <TabsTrigger value="overview" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-600 hover:text-purple-700 rounded-lg">Overview</TabsTrigger>
            <TabsTrigger value="profile" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-600 hover:text-purple-700 rounded-lg">Profile Reconstructor</TabsTrigger>
            <TabsTrigger value="intelligence" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-600 hover:text-purple-700 rounded-lg">AI Intelligence</TabsTrigger>
            <TabsTrigger value="monitoring" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-600 hover:text-purple-700 rounded-lg">Monitoring</TabsTrigger>
            <TabsTrigger value="actions" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-600 hover:text-purple-700 rounded-lg">Actions & History</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8 focus-visible:outline-none focus-visible:ring-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <MetricsGrid metrics={metrics} />
              </div>
              <div className="lg:col-span-1 space-y-8">
                {trends?.securityScoreHistory && <ScoreHistorySection history={trends.securityScoreHistory} />}
                {peerComparison && <PeerComparisonSection data={peerComparison} />}
                {!peerComparison && (
                  <div className="h-48 border border-dashed border-gray-200 rounded-xl flex items-center justify-center text-gray-400 text-sm">Benchmarking data pending...</div>
                )}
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

          <TabsContent value="profile" className="space-y-8 focus-visible:outline-none focus-visible:ring-0">
            {inferredAnalysis ? (
              <ProfileReconstructorSection 
                data={inferredAnalysis} 
                userName={userName} 
                userEmail={userEmail}
                socialProfiles={foundSocialProfiles} 
              />
            ) : (
              <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-purple-100 shadow-sm">
                <BrainCircuit className="h-12 w-12 mx-auto mb-3 opacity-50 text-purple-400" />
                <p>Identity reconstruction is only available after a scan.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="intelligence" className="space-y-8 focus-visible:outline-none focus-visible:ring-0">
            {isStreaming && !aiInsights ? (
              <Card className="bg-white border-purple-100 shadow-sm">
                <CardContent className="text-center py-12 text-gray-500">
                  <BrainCircuit className="h-12 w-12 mx-auto mb-3 opacity-50 text-purple-400 animate-pulse" />
                  <p className="font-medium text-gray-700">Generating AI Insights...</p>
                  <p className="text-sm">This may take a few moments.</p>
                </CardContent>
              </Card>
            ) : aiInsights ? (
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
                                      {/executive summary|security snapshot/i.test(normalizedHeading || '')
                                        ? renderInlineMarkdown(item)
                                        : renderThreatItem(item)}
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
              <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-purple-100 shadow-sm">
                <BrainCircuit className="h-12 w-12 mx-auto mb-3 opacity-50 text-purple-400" />
                <p>AI insights will appear after a scan.</p>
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
            {deductiveAnalysis ? (
                <DeductiveAnalysisSection data={deductiveAnalysis} />
            ) : (
                <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-purple-100 shadow-sm">
                    <FileText className="h-12 w-12 mx-auto mb-3 opacity-50 text-green-400" />
                    <p>Run a scan to generate the Deductive Analysis report.</p>
                </div>
            )}
            {threatIntelligence && <ThreatIntelligenceSection data={threatIntelligence} />}
            <ThreatPersonaSection personas={threatPersonas} />
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-8 focus-visible:outline-none focus-visible:ring-0">
             {isLoading && <p>Loading Monitored Assets...</p>}
            <IdentityMonitoringSection 
              assets={assets} 
              onAdd={handleAddAsset} 
              onUpdate={handleUpdateAsset} 
              onDelete={handleDeleteAsset}
            />
            <DarkWebMonitoringBoard hits={darkWebHits} />
             {isLoading && <p>Loading Dark Web Monitoring Board...</p>}
          </TabsContent>

          <TabsContent value="actions" className="space-y-8 focus-visible:outline-none focus-visible:ring-0">
            <SocialProfileReviewSection
              foundProfiles={foundSocialProfiles}
              confirmedProfiles={confirmedSocialProfiles}
              reviewedProfiles={reviewedProfiles}
              onConfirm={handleConfirmProfile}
              onDeny={handleDenyProfile}
            />
            {compliance && <ComplianceSection data={compliance} />}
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
          onSubmit={handleSubmitForScan}
        />

        <ConfirmationModal
          isOpen={isConfirmationModalOpen}
          onClose={handleCancelScan}
          onConfirm={handleConfirmScan}
        />

        <DeleteConfirmationDialog
          isOpen={isDeleteConfirmOpen}
          onCancel={handleCancelDeleteAsset}
          onConfirm={handleConfirmDeleteAsset}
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