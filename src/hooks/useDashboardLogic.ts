import { useState, useEffect, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"
import { useUser, ConfirmedSocialProfile, MonitoredAsset } from "@/src/context/UserContext"
import { SocialPlatform } from "@/app/api/security/social-platforms-scan/route"

export type { MonitoredAsset }

export interface SecurityMetric {
  name: string
  value: string
  trend: "up" | "down" | "stable"
  severity: "low" | "medium" | "high" | "critical"
  description?: string
  change?: string
}

export interface SecurityAlert {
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

export interface ActivityLog {
  id: string
  action: string
  timestamp: Date
  status: "completed" | "failed" | "in-progress"
}

export interface ScoreData {
  overall: number
  email: number
  social: number
}

export interface Recommendation {
  id: string
  title: string
  description: string
  impact: "high" | "medium" | "low"
  status: "pending" | "completed" | "ignored"
}

export interface DarkWebHit {
  id: string
  source: string
  dataType: string
  date: string
  severity: "critical" | "high" | "medium"
}

export interface InferredAnalysis {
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

export interface ThreatPersona {
  attackerType: "cybercriminal" | "scammer" | "identity_thief" | "stalker" | "social_engineer"
  likelihood: "low" | "medium" | "high" | "critical"
  attackVector: string
  exploitableData: string[]
  attackScenario: string
  preventionSteps: string[]
}

export type ScanStage = "idle" | "collecting" | "analyzing" | "generating-report" | "summarizing" | "complete"

export interface DeltaSummary {
  scoreDelta: number
  alertDelta: number
  recommendationDelta: number
  darkWebDelta: number
  lastScan: string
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

export const useDashboardLogic = () => {
  const router = useRouter()
  const { userEmail, userName, setUserEmail, setUserName, confirmedSocialProfiles, setConfirmedSocialProfiles, monitoredAssets, setMonitoredAssets } = useUser()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false)
  const [pendingScanCredentials, setPendingScanCredentials] = useState<{email: string, name: string} | null>(null)
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false)
  const [assetIdToDelete, setAssetIdToDelete] = useState<string | null>(null)
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false)
  const [selectedAlert, setSelectedAlert] = useState<SecurityAlert | null>(null)
  const [metrics, setMetrics] = useState<SecurityMetric[]>([])
  const [isDataStale, setIsDataStale] = useState(false)
  const [foundSocialProfiles, setFoundSocialProfiles] = useState<SocialPlatform[]>([])
  const [reviewedProfiles, setReviewedProfiles] = useState<string[]>([])
  const [alerts, setAlerts] = useState<SecurityAlert[]>([])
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
  const [lastScanDuration, setLastScanDuration] = useState<number | null>(null)
  const [isNewScanRequested, setIsNewScanRequested] = useState(false)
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
    { key: "generating-report", label: "Generating AI report" },
    { key: "summarizing", label: "Refreshing AI insights" },
  ]
  const scanStageIndex =
    scanStage === "complete"
      ? scanSteps.length
      : scanSteps.findIndex((step) => step.key === scanStage)

  const fetchDashboardData = useCallback(async (options: { forceRefresh?: boolean } = {}) => {
    if (!userEmail || !userName) {
      return
    }

    try {
      setIsLoading(true)
      setLoadError(null)
      const response = await fetch("/api/security/comprehensive-dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, name: userName, refresh: options.forceRefresh, confirmedSocialProfiles, monitoredAssets }),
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
      setMonitoredAssets(dashboard.assets || [])
      setActivities((dashboard.activities || []).map((activity: any) => ({
        ...activity,
        timestamp: new Date(activity.timestamp)
      })))
      const nextScores = dashboard.scores || { overall: 0, email: 0, social: 0 }
      const nextRecommendations = dashboard.recommendations || []
      const nextDarkWebHits = dashboard.darkWebHits || []
      const pendingRecommendations = nextRecommendations.filter((rec: Recommendation) => rec.status === "pending").length

      setFoundSocialProfiles(dashboard.foundSocialProfiles || [])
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
      setIsDataStale(false)
    }
  }, [userEmail, userName, confirmedSocialProfiles, setMonitoredAssets])

  // Create a ref to hold the latest fetchDashboardData function.
  // This is a common pattern to avoid including a function in a useEffect
  // dependency array, which prevents re-running the effect when the function identity changes.
  const fetchDashboardDataRef = useRef(fetchDashboardData);
  useEffect(() => {
    fetchDashboardDataRef.current = fetchDashboardData;
  });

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
      if (isNewScanRequested) {
        setIsNewScanRequested(false) // Reset before scan

        const runFreshScan = async () => {
          setIsScanning(true)
          scanTimersRef.current.forEach((timer) => clearTimeout(timer))
          scanTimersRef.current = []
          setScanStartedAt(new Date().toLocaleTimeString())
          setScanStage("collecting")
          scanTimersRef.current.push(setTimeout(() => setScanStage("analyzing"), 700))
          scanTimersRef.current.push(setTimeout(() => setScanStage("generating-report"), 1400))
          scanTimersRef.current.push(setTimeout(() => setScanStage("summarizing"), 2100))
          try {
            const startTime = Date.now()
            await fetchDashboardDataRef.current({ forceRefresh: true })
            const endTime = Date.now()
            setLastScanDuration(endTime - startTime)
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
        runFreshScan()
      } else {
        fetchDashboardDataRef.current()
      }
    }
  }, [userEmail, userName, isNewScanRequested]);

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

  const handleScan = () => {
    setIsModalOpen(true)
  }

  const handleSubmitForScan = (email: string, name: string) => {
    setPendingScanCredentials({ email, name })
    setIsModalOpen(false)
    setIsConfirmationModalOpen(true)
  }

  const handleConfirmScan = () => {
    if (pendingScanCredentials) {
      setIsNewScanRequested(true)
      setUserEmail(pendingScanCredentials.email)
      setUserName(pendingScanCredentials.name)
      setPendingScanCredentials(null)
    }
    setIsConfirmationModalOpen(false)
  }

  const handleCancelScan = () => {
    setPendingScanCredentials(null)
    setIsConfirmationModalOpen(false)
  }

  const handleConfirmProfile = (profile: ConfirmedSocialProfile) => {
    if (!confirmedSocialProfiles.some(p => p.url === profile.url)) {
      setConfirmedSocialProfiles([...confirmedSocialProfiles, profile]);
    }
    setReviewedProfiles(prev => [...new Set([...prev, profile.url])]);
    setIsDataStale(true);
  };

  const handleDenyProfile = (url: string) => {
    // Remove from confirmed if it's there
    setConfirmedSocialProfiles(prev => prev.filter(p => p.url !== url));
    setReviewedProfiles(prev => [...new Set([...prev, url])]);
    setIsDataStale(true);
  };

  const handleAddAsset = async (asset: Omit<MonitoredAsset, "id" | "lastScan" | "status">) => {
    const tempId = `asset-${Date.now()}`;
    const newAsset: MonitoredAsset = {
      ...asset,
      id: tempId,
      lastScan: new Date().toLocaleDateString(),
      status: "scanning",
    };
    setMonitoredAssets(prev => [...prev, newAsset]);

    try {
      const response = await fetch('/api/security/scan-asset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(asset),
      });

      let finalStatus: MonitoredAsset['status'] = 'secure';
      if (response.ok) {
        const result = await response.json();
        finalStatus = result.status || 'secure';
      } else {
        console.error("Asset scan failed on the backend.");
        finalStatus = 'warning'; // Indicate scan failure to the user
      }
      
      setMonitoredAssets(prev => prev.map(a => 
        a.id === tempId 
        ? { ...a, status: finalStatus, lastScan: new Date().toLocaleDateString() } 
        : a
      ));
    } catch (error) {
      console.error("Failed to call asset scan API:", error);
      setMonitoredAssets(prev => prev.map(a => 
        a.id === tempId ? { ...a, status: 'warning' } : a // Indicate scan failure
      ));
    }
  };

  const handleUpdateAsset = (updatedAsset: MonitoredAsset) => {
    setMonitoredAssets(prev => {
      const assetToUpdate = prev.find(asset => asset.id === updatedAsset.id);
      if (assetToUpdate?.isEditable === false) {
        console.warn(`Attempted to update a non-editable asset: ${assetToUpdate.name}`);
        return prev;
      }
      return prev.map(asset => asset.id === updatedAsset.id ? updatedAsset : asset);
    });
  };

  const handleDeleteAsset = (id: string) => { // This now INITIATES deletion
    const assetToDelete = monitoredAssets.find(asset => asset.id === id);
    if (assetToDelete?.isEditable === false) {
      console.warn(`Attempted to delete a non-editable asset: ${assetToDelete.name}`);
      return;
    }
    setAssetIdToDelete(id);
    setIsDeleteConfirmOpen(true);
  };

  const handleConfirmDeleteAsset = () => {
    if (assetIdToDelete) {
      setMonitoredAssets(prev => prev.filter(asset => asset.id !== assetIdToDelete));
    }
    setAssetIdToDelete(null);
    setIsDeleteConfirmOpen(false);
  };

  const handleCancelDeleteAsset = () => {
    setAssetIdToDelete(null);
    setIsDeleteConfirmOpen(false);
  };
  return {
    userEmail,
    userName,
    setUserEmail,
    setUserName,
    isModalOpen,
    setIsModalOpen,
    isConfirmationModalOpen,
    isDeleteConfirmOpen,
    setIsConfirmationModalOpen,
    isAlertModalOpen,
    setIsAlertModalOpen,
    selectedAlert,
    isDataStale,
    foundSocialProfiles,
    confirmedSocialProfiles,
    reviewedProfiles,
    setSelectedAlert,
    metrics,
    alerts,
    assets: monitoredAssets,
    activities,
    scores,
    recommendations,
    aiInsights,
    aiConfidence,
    darkWebHits,
    inferredAnalysis,
    threatPersonas,
    isLoading,
    loadError,
    isScanning,
    scanStage,
    scanStartedAt,
    deltaSummary,
    lastScanDuration,
    visibleInsightBlocks,
    scanSteps,
    scanStageIndex,
    handleDismissAlert,
    handleResolveAlert,
    handleViewAlert,
    handleRecommendationAction,
    handleScan,
    handleSubmitForScan,
    handleConfirmScan,
    handleCancelScan,
    fetchDashboardData,
    handleConfirmProfile,
    handleDenyProfile,
    handleAddAsset,
    handleUpdateAsset,
    handleDeleteAsset,
    handleConfirmDeleteAsset,
    handleCancelDeleteAsset,
    router
  }
}