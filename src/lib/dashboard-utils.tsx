import { ReactNode } from "react"
import {
  CheckCircle,
  Eye,
  AlertTriangle,
  Shield,
} from "lucide-react"
import { SecurityAlert, InsightBlock, MonitoredAsset } from "@/src/types/security"

/**
 * Parses AI-generated insight text into structured heading, paragraph, and item blocks.
 */
export const parseInsightBlocks = (text: string): InsightBlock[] => {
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

export const getSeverityColor = (severity: string) => {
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

export const getSeverityIcon = (severity: string) => {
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

export const getMetricExplanation = (name: string) => {
  const explanations: Record<string, string> = {
    "Identity Integrity": "Measures the structural integrity of your digital identity. A lower score indicates your personal data is fragmented across multiple breaches.",
    "Digital Footprint": "Quantifies the size of your online presence. A larger footprint increases your attack surface.",
    "Data Sensitivity Risk": "Assesses the criticality of the data exposed in breaches (e.g., passwords, SSNs).",
    "Email Security Score": "Evaluates the resilience of your primary email address against compromise.",
    "Fraud Risk Score": "A predictive score indicating the likelihood of you becoming a victim of fraud.",
    "Password Strength": "An aggregate assessment of your password hygiene based on exposed password hashes.",
    "Attack Surface Index": "Measures the breadth of pathways an attacker could use to compromise your accounts.",
    "Target Attractiveness": "Evaluates how lucrative your data profile appears to professional cybercriminals.",
    "Deception Susceptibility": "Predicts your vulnerability to psychological manipulation and social engineering attacks.",
    "Identity Completeness": "Determines how easily a full synthetic identity can be created from your public data."
  }
  return explanations[name] || "A key performance indicator for your security posture."
}

export const getAlertStatusBadgeClass = (status?: SecurityAlert["status"]) => {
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

export const renderInlineMarkdown = (text: string) => {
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

export const getThreatPriorityDot = (text: string) => {
  const upper = text.toUpperCase()
  if (upper.includes("CRITICAL")) return "bg-red-500"
  if (upper.includes("HIGH")) return "bg-orange-500"
  if (upper.includes("MEDIUM")) return "bg-yellow-500"
  if (upper.includes("LOW")) return "bg-green-500"
  return "bg-purple-400"
}

export const getThreatPriorityText = (text: string) => {
  const upper = text.toUpperCase()
  if (upper.includes("CRITICAL")) return "text-red-600"
  if (upper.includes("HIGH")) return "text-orange-600"
  if (upper.includes("MEDIUM")) return "text-yellow-700"
  if (upper.includes("LOW")) return "text-green-600"
  return "text-gray-600"
}

export const renderThreatItem = (item: string) => {
  const match = item.match(/\b(CRITICAL|HIGH|MEDIUM|LOW)\b/i)
  if (!match || match.index === undefined) return renderInlineMarkdown(item)

  return (
    <>
      {renderInlineMarkdown(item.slice(0, match.index))}
      <span className={getThreatPriorityText(match[0])}>{match[0]}</span>
      {renderInlineMarkdown(item.slice(match.index + match[0].length))}
    </>
  )
}

export const normalizeHeading = (heading?: string) => 
  heading && /executive summary|security snapshot/i.test(heading) ? "Security Snapshot" : heading

export const getConfidenceBadgeClass = (score: number) => 
  score >= 80 ? "border-green-200 bg-green-50 text-green-700" : 
  score >= 60 ? "border-yellow-200 bg-yellow-50 text-yellow-700" : 
  "border-red-200 bg-red-50 text-red-700"

/**
 * Calculates a confidence score for AI insights based on the availability and 
 * depth of data used for the scan.
 */
export const computeInsightConfidence = (dashboard: {
  metrics?: any[]
  alerts?: any[]
  assets?: MonitoredAsset[]
  darkWebHits?: any[]
  inferredAnalysis?: any
  threatPersonas?: any[]
  aiInsights?: any
}) => {
  let score = 50

  if (dashboard.metrics?.length) score += 10
  if (dashboard.alerts?.length) score += 5
  if (dashboard.assets?.length) score += 5
  if (dashboard.darkWebHits?.length) score += 5
  if (dashboard.inferredAnalysis) score += 15
  if (dashboard.threatPersonas?.length) score += 10
  if (dashboard.aiInsights) score += 10

  score = Math.min(95, score)

  const label = score >= 80 ? "High" : score >= 60 ? "Moderate" : "Low"
  return { score, label }
}