import { useState, useEffect, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"
import { useUser, ConfirmedSocialProfile } from "@/src/context/UserContext"
import { 
  MonitoredAsset, 
  SecurityMetric,
  SecurityAlert, 
  ActivityLog,
  ScoreData, 
  Recommendation,
  DarkWebHit,
  InferredAnalysis,
  ThreatPersona,
  SocialPlatform,
  DashboardData,
  PostureSummary,
  OperationalStatus,
  IdentityFootprint,
  IntelligenceInsights
} from "@/src/types/security"

export type { 
  MonitoredAsset, 
  SecurityMetric,
  SecurityAlert, 
  ActivityLog,
  ScoreData, 
  Recommendation,
  DarkWebHit,
  InferredAnalysis,
  ThreatPersona,
  SocialPlatform,
  DashboardData,
  PostureSummary,
  OperationalStatus,
  IdentityFootprint,
  IntelligenceInsights
}

import { useSSE } from "./useSSE"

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

export const useDashboardLogic = () => {
  const router = useRouter()
  const { userEmail, userName, setUserEmail, setUserName, confirmedSocialProfiles, setConfirmedSocialProfiles, monitoredAssets, setMonitoredAssets, dashboardCache, setDashboardCache } = useUser()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false)
  const [pendingScanCredentials, setPendingScanCredentials] = useState<{email: string, name: string} | null>(null)
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false)
  const [assetIdToDelete, setAssetIdToDelete] = useState<string | null>(null)
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false)
  const [selectedAlert, setSelectedAlert] = useState<SecurityAlert | null>(null)
  
  // Consolidating individual states into domain-specific objects
  const [posture, setPosture] = useState<PostureSummary>(() => ({
    overallSecurityScore: dashboardCache?.scores?.overall || 0,
    riskLevel: (dashboardCache?.scores?.riskLevel as any) || "low",
    scores: dashboardCache?.scores || { overall: 0, email: 0, social: 0 },
    metrics: dashboardCache?.metrics || []
  }))

  const [operations, setOperations] = useState<OperationalStatus>(() => ({
    alerts: dashboardCache?.alerts || [],
    recommendations: dashboardCache?.recommendations || [],
    activities: dashboardCache?.activities || []
  }))

  const [identity, setIdentity] = useState<Omit<IdentityFootprint, 'assets'>>(() => ({
    foundSocialProfiles: dashboardCache?.foundSocialProfiles || [],
    darkWebHits: dashboardCache?.darkWebHits || []
  }))

  const [intelligence, setIntelligence] = useState<IntelligenceInsights>(() => ({
    inferredAnalysis: dashboardCache?.inferredAnalysis,
    threatPersonas: dashboardCache?.threatPersonas || [],
    aiInsights: dashboardCache?.aiInsights ? { insights: dashboardCache.aiInsights, confidence: dashboardCache.aiConfidence as any } : undefined,
    deductiveAnalysis: undefined
  }))

  const [isDataStale, setIsDataStale] = useState(false)
  const [reviewedProfiles, setReviewedProfiles] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  
  const { connect, isStreaming, error: streamingError } = useSSE<DashboardData>()
  
  const [scanStartedAt, setScanStartedAt] = useState<string | null>(null)
  const [deltaSummary, setDeltaSummary] = useState<DeltaSummary | null>(null)
  const [lastScanDuration, setLastScanDuration] = useState<number | null>(null)
  const [isNewScanRequested, setIsNewScanRequested] = useState(false)
  const [needsDashboardRefresh, setNeedsDashboardRefresh] = useState(false)
  const lastSnapshotRef = useRef<{
    scores: ScoreData
    alerts: number
    recommendations: number
    darkWeb: number
  } | null>(null)

  const insightBlocks = intelligence.aiInsights?.insights ? parseInsightBlocks(intelligence.aiInsights.insights) : []
  const visibleInsightBlocks =
    insightBlocks.length > 0 && !insightBlocks[insightBlocks.length - 1].heading
      ? insightBlocks.slice(0, -1)
      : insightBlocks

  const fetchDashboardData = useCallback(async (options: { forceRefresh?: boolean } = {}) => {
    if (!userEmail || !userName) return;

    const cacheAccumulator: any = { ...dashboardCache };
    setIsLoading(true);

    await connect(
      "/api/security/comprehensive-dashboard",
      { email: userEmail, name: userName, refresh: options.forceRefresh, confirmedSocialProfiles, monitoredAssets },
      {
        scores: (payload) => {
          setPosture(prev => ({ ...prev, scores: payload, overallSecurityScore: payload.overall, riskLevel: payload.riskLevel || 'low' }));
          cacheAccumulator.scores = payload;
        },
        assets: (payload) => setMonitoredAssets(payload),
        'asset-update': (payload) => setMonitoredAssets(prev => prev.map(a => a.id === payload.id ? payload : a)),
        metrics: (payload) => {
          setPosture(prev => ({ ...prev, metrics: payload }));
          cacheAccumulator.metrics = payload;
        },
        alerts: (payload) => {
          const processed = payload.map(a => ({ ...a, timestamp: new Date(a.timestamp) }));
          setOperations(prev => ({ ...prev, alerts: processed }));
          cacheAccumulator.alerts = processed;
        },
        recommendations: (payload) => {
          setOperations(prev => ({ ...prev, recommendations: payload }));
          cacheAccumulator.recommendations = payload;
        },
        darkWebHits: (payload) => {
          setIdentity(prev => ({ ...prev, darkWebHits: payload }));
          cacheAccumulator.darkWebHits = payload;
        },
        inferredAnalysis: (payload) => {
          setIntelligence(prev => ({ ...prev, inferredAnalysis: payload }));
          cacheAccumulator.inferredAnalysis = payload;
        },
        threatPersonas: (payload) => {
          setIntelligence(prev => ({ ...prev, threatPersonas: payload }));
          cacheAccumulator.threatPersonas = payload;
        },
        aiInsights: (payload) => {
          setIntelligence(prev => ({ ...prev, aiInsights: payload }));
          if (payload) {
            cacheAccumulator.aiInsights = payload.insights;
            cacheAccumulator.aiConfidence = payload.confidence;
          }
        },
        activities: (payload) => {
          const processed = payload.map(a => ({ ...a, timestamp: new Date(a.timestamp) }));
          setOperations(prev => ({ ...prev, activities: processed }));
          cacheAccumulator.activities = processed;
        },
        deductiveAnalysis: (payload) => setIntelligence(prev => ({ ...prev, deductiveAnalysis: payload })),
        onComplete: () => {
          cacheAccumulator.lastUpdated = Date.now();
          setDashboardCache(cacheAccumulator);
          setIsLoading(false);
          setIsDataStale(false);
        },
        onError: (msg) => {
          setLoadError(msg);
          setIsLoading(false);
        }
      }
    );
  }, [userEmail, userName, confirmedSocialProfiles, monitoredAssets, setMonitoredAssets, dashboardCache, setDashboardCache])

  // Create a ref to hold the latest fetchDashboardData function.
  // This is a common pattern to avoid including a function in a useEffect
  // dependency array, which prevents re-running the effect when the function identity changes.
  const fetchDashboardDataRef = useRef(fetchDashboardData);
  useEffect(() => {
    fetchDashboardDataRef.current = fetchDashboardData;
  });

  useEffect(() => {
    if (!userEmail || !userName) { // Clear only if logged out
      setIsModalOpen(true)
      setIsLoading(false)
      setLoadError(null)
      setIntelligence(prev => ({ ...prev, aiInsights: undefined }))
      setDeltaSummary(null)
      lastSnapshotRef.current = null
    } else {
      setIsModalOpen(false)
      if (isNewScanRequested) {
        setIsNewScanRequested(false) // Reset before scan

        const runFreshScan = async () => {
          setIsScanning(true)
          setScanStartedAt(new Date().toLocaleTimeString())
          try {
            const startTime = Date.now()
            await fetchDashboardDataRef.current({ forceRefresh: true })
            const endTime = Date.now()
            setLastScanDuration(endTime - startTime)
          } finally {
            setIsScanning(false)
            // Keep scanStartedAt for a bit to show completion time
            setTimeout(() => setScanStartedAt(null), 5000)
          }
        }
        runFreshScan()
      } else {
        // Only fetch if we don't have cached data, or if manually requested (handled above)
        if (!dashboardCache) {
          fetchDashboardDataRef.current()
        }
      }
    }
  }, [userEmail, userName, isNewScanRequested]);

  useEffect(() => {
    if (needsDashboardRefresh) {
      setNeedsDashboardRefresh(false); // Reset trigger
      fetchDashboardDataRef.current();
    }
  }, [needsDashboardRefresh]);

  const handleDismissAlert = (id: string) => {
    setOperations(prev => ({ ...prev, alerts: prev.alerts.filter(alert => alert.id !== id) }))
  }

  const handleResolveAlert = (id: string) => {
    setOperations(prev => ({
      ...prev,
      alerts: prev.alerts.map(alert =>
        alert.id === id
          ? { ...alert, status: "resolved", actionRequired: false }
          : alert
      )
    }))
  }

  const handleViewAlert = (alert: SecurityAlert) => {
    setSelectedAlert(alert)
    setIsAlertModalOpen(true)
  }

  const handleRecommendationAction = (id: string, action: 'complete' | 'ignore') => {
    setOperations(prev => ({ ...prev, recommendations: prev.recommendations.map(rec => 
        rec.id === id ? { ...rec, status: action === 'complete' ? 'completed' : 'ignored' } : rec
    ) }))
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
      let isScoreImpactful = false;
      if (response.ok) {
        const result = await response.json();
        finalStatus = result.status || 'secure';
        isScoreImpactful = result.isScoreImpactful || false;
      } else {
        console.error("Asset scan failed on the backend.");
        finalStatus = 'warning'; // Indicate scan failure to the user
      }
      
      setMonitoredAssets(prev => prev.map(a => 
        a.id === tempId 
        ? { ...a, status: finalStatus, lastScan: new Date().toLocaleDateString(), isScoreImpactful } 
        : a
      ));

      // Trigger a full dashboard refresh to update scores and other metrics
      setNeedsDashboardRefresh(true);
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
    foundSocialProfiles: identity.foundSocialProfiles,
    confirmedSocialProfiles,
    reviewedProfiles,
    setSelectedAlert,
    metrics: posture.metrics,
    alerts: operations.alerts,
    assets: monitoredAssets,
    activities: operations.activities,
    scores: posture.scores,
    recommendations: operations.recommendations,
    aiInsights: intelligence.aiInsights?.insights || null,
    aiConfidence: intelligence.aiInsights?.confidence || null,
    darkWebHits: identity.darkWebHits,
    inferredAnalysis: intelligence.inferredAnalysis,
    threatPersonas: intelligence.threatPersonas,
    deductiveAnalysis: intelligence.deductiveAnalysis,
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