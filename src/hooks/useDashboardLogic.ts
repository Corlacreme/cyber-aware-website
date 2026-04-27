import { useState, useEffect, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/src/context/UserContext"
import { SocialPlatform } from "@/app/api/security/social-platforms-scan/route"
import { FraudScore } from "@/src/lib/interfaces/security"
import { DeductiveAnalysis } from "@/src/types/security"
import { MonitoredAsset, ConfirmedSocialProfile, SecurityAlert, SecurityMetric, ActivityLog, ScoreData, Recommendation, DarkWebHit, InferredAnalysis, ThreatPersona, DeltaSummary, ThreatIntelligence, AnalyticsAndCompliance, DashboardSSEEvents } from "@/src/types/security"
import { parseInsightBlocks } from "@/src/lib/dashboard-utils"
import { useSSE, SSEHandlers } from "./useSSE"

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
  const [metrics, setMetrics] = useState<SecurityMetric[]>([])
  const [isDataStale, setIsDataStale] = useState(false)
  const [foundSocialProfiles, setFoundSocialProfiles] = useState<SocialPlatform[]>([])
  const [reviewedProfiles, setReviewedProfiles] = useState<string[]>([])
  const [alerts, setAlerts] = useState<SecurityAlert[]>([])
  const [activities, setActivities] = useState<ActivityLog[]>([])
  const [scores, setScores] = useState<ScoreData>({ overall: 0, email: 0, social: 0, fraud: 0, riskLevel: null })
  const [fraudAnalysis, setFraudAnalysis] = useState<FraudScore | null>(null)
  const [threatIntelligence, setThreatIntelligence] = useState<ThreatIntelligence | null>(null)
  const [compliance, setCompliance] = useState<AnalyticsAndCompliance['compliance'] | null>(null)
  const [peerComparison, setPeerComparison] = useState<AnalyticsAndCompliance['peerComparison'] | null>(null)
  const [trends, setTrends] = useState<AnalyticsAndCompliance['trends'] | null>(null)
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [aiInsights, setAiInsights] = useState<string | null>(null)
  const [aiConfidence, setAiConfidence] = useState<{ score: number; label: string } | null>(null)
  const [darkWebHits, setDarkWebHits] = useState<DarkWebHit[]>([])
  const [inferredAnalysis, setInferredAnalysis] = useState<InferredAnalysis | null>(null)
  const [deductiveAnalysis, setDeductiveAnalysis] = useState<DeductiveAnalysis | null>(null)
  const [threatPersonas, setThreatPersonas] = useState<ThreatPersona[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [isStreaming, setIsStreaming] = useState(false)
  const [scanStartedAt, setScanStartedAt] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<number | null>(null)
  const [deltaSummary, setDeltaSummary] = useState<DeltaSummary | null>(null)
  const [lastScanDuration, setLastScanDuration] = useState<number | null>(null)
  const [isNewScanRequested, setIsNewScanRequested] = useState(false)

  const { connect } = useSSE<DashboardSSEEvents>();

  const insightBlocks = aiInsights ? parseInsightBlocks(aiInsights) : []
  const visibleInsightBlocks =
    insightBlocks.length > 0 && !insightBlocks[insightBlocks.length - 1].heading
      ? insightBlocks.slice(0, -1)
      : insightBlocks

  // Hydrate local state from cache on mount
  useEffect(() => {
    if (dashboardCache && metrics.length === 0 && !isStreaming && !isLoading) {
      setMetrics(dashboardCache.metrics || []);
      setScores(dashboardCache.scores || { overall: 0, email: 0, social: 0, fraud: 0, riskLevel: null });
      setRecommendations(dashboardCache.recommendations || []);
      setDarkWebHits(dashboardCache.darkWebHits || []);
      setInferredAnalysis(dashboardCache.inferredAnalysis);
      setDeductiveAnalysis(dashboardCache.deductiveAnalysis);
      setThreatPersonas(dashboardCache.threatPersonas || []);
      setFoundSocialProfiles(dashboardCache.foundSocialProfiles || []);
      setAiInsights(dashboardCache.aiInsights);
      setAiConfidence(dashboardCache.aiConfidence);
      setFraudAnalysis(dashboardCache.fraudAnalysis || null);
      setLastUpdated(dashboardCache.lastUpdated || null);
      
      // Restore complex objects with proper typing/dates
      if (dashboardCache.threatIntelligence) setThreatIntelligence(dashboardCache.threatIntelligence);
      if (dashboardCache.compliance) setCompliance(dashboardCache.compliance);
      if (dashboardCache.peerComparison) setPeerComparison(dashboardCache.peerComparison);
      if (dashboardCache.trends) setTrends(dashboardCache.trends);
      setAlerts((dashboardCache.alerts || []).map((a: any) => ({ ...a, timestamp: new Date(a.timestamp) })));
      setActivities((dashboardCache.activities || []).map((a: any) => ({ ...a, timestamp: new Date(a.timestamp) })));
    }
  }, [dashboardCache, isStreaming, isLoading, metrics.length]);

  // Use refs to track baseline data for delta calculations and cache updates
  // to avoid closure staleness during the async streaming loop.
  const dashboardCacheRef = useRef(dashboardCache);
  useEffect(() => {
    dashboardCacheRef.current = dashboardCache;
  }, [dashboardCache]);

  const fetchDashboardData = useCallback(async (options: { forceRefresh?: boolean } = {}) => {
    if (!userEmail || !userName) return;

    // Local tracking object to accumulate stream data for use in the 'complete' event
    const currentData = {
      metrics: [] as SecurityMetric[],
      threatIntelligence: null as ThreatIntelligence | null,
      compliance: null as AnalyticsAndCompliance['compliance'] | null,
      peerComparison: null as AnalyticsAndCompliance['peerComparison'] | null,
      trends: null as AnalyticsAndCompliance['trends'] | null,
      alerts: [] as SecurityAlert[],
      scores: { overall: 0, email: 0, social: 0, fraud: 0, riskLevel: null } as ScoreData,
      recommendations: [] as Recommendation[],
      darkWebHits: [] as DarkWebHit[],
      inferredAnalysis: null as InferredAnalysis | null,
      deductiveAnalysis: null as DeductiveAnalysis | null,
      threatPersonas: [] as ThreatPersona[],
      foundSocialProfiles: [] as SocialPlatform[],
      activities: [] as ActivityLog[],
      aiInsights: null as string | null,
      aiConfidence: null as { score: number; label: string } | null,
      fraudAnalysis: null as FraudScore | null,
    };

    const handlers: SSEHandlers<DashboardSSEEvents> = {
      scores: (payload) => {
        currentData.scores = payload;
        setScores(payload);
      },
      assets: (payload) => {
        setMonitoredAssets(payload);
        setIsLoading(false); // Connection established, stop full-screen loading
      },
      'asset-update': (payload) => {
        setMonitoredAssets((prev: MonitoredAsset[]) =>
          prev.map((a: MonitoredAsset) => a.id === payload.id ? payload : a)
        );
      },
      metrics: (payload) => {
        currentData.metrics = payload;
        setMetrics(payload);
      },
      threatIntelligence: (payload) => {
        currentData.threatIntelligence = payload;
        setThreatIntelligence(payload);
      },
      compliance: (payload) => {
        currentData.compliance = payload;
        setCompliance(payload);
      },
      peerComparison: (payload) => {
        currentData.peerComparison = payload;
        setPeerComparison(payload);
      },
      trends: (payload) => {
        currentData.trends = payload;
        setTrends(payload);
      },
      alerts: (payload) => {
        const mappedAlerts = (payload || []).map((alert: any) => ({ ...alert, timestamp: new Date(alert.timestamp) }));
        currentData.alerts = mappedAlerts;
        setAlerts(mappedAlerts);
      },
      recommendations: (payload) => {
        currentData.recommendations = payload;
        setRecommendations(payload);
      },
      darkWebHits: (payload) => {
        currentData.darkWebHits = payload;
        setDarkWebHits(payload);
      },
      inferredAnalysis: (payload) => {
        currentData.inferredAnalysis = payload;
        setInferredAnalysis(payload);
      },
      deductiveAnalysis: (payload) => {
        currentData.deductiveAnalysis = payload;
        setDeductiveAnalysis(payload);
      },
      threatPersonas: (payload) => {
        currentData.threatPersonas = payload;
        setThreatPersonas(payload);
      },
      foundSocialProfiles: (payload) => {
        currentData.foundSocialProfiles = payload;
        setFoundSocialProfiles(payload);
      },
      activities: (payload) => {
        const mappedActivities = (payload || []).map((activity: any) => ({ ...activity, timestamp: new Date(activity.timestamp) }));
        currentData.activities = mappedActivities;
        setActivities(mappedActivities);
      },
      aiInsights: (payload) => {
        currentData.aiInsights = payload.insights;
        currentData.aiConfidence = payload.confidence;
        setAiInsights(payload.insights);
        setAiConfidence(payload.confidence);
      },
      fraudAnalysis: (payload) => {
        currentData.fraudAnalysis = payload;
        setFraudAnalysis(payload);
      },
      onComplete: () => {
        if (dashboardCacheRef.current) {
          setDeltaSummary({
            scoreDelta: currentData.scores.overall - dashboardCacheRef.current.scores.overall,
            alertDelta: currentData.alerts.length - dashboardCacheRef.current.alerts.length,
            recommendationDelta: currentData.recommendations.length - dashboardCacheRef.current.recommendations.length,
            darkWebDelta: currentData.darkWebHits.length - dashboardCacheRef.current.darkWebHits.length,
            lastScan: new Date(dashboardCacheRef.current.lastUpdated).toLocaleDateString()
          });
        }
        setLastUpdated(Date.now());
        setDashboardCache({
          ...currentData,
          lastUpdated: Date.now()
        });
        setIsStreaming(false);
        setIsLoading(false);
      },
      onError: (err) => {
        setLoadError(err);
        setIsStreaming(false);
        setIsLoading(false);
      }
    };

    try {
      setIsLoading(true);
      setIsStreaming(true);
      setLoadError(null);

      await connect("/api/security/comprehensive-dashboard", {
        email: userEmail,
        name: userName,
        refresh: options.forceRefresh,
        confirmedSocialProfiles,
        monitoredAssets
      }, handlers);

    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
      setLoadError(error instanceof Error ? error.message : "An unknown error occurred during streaming.")
    } finally {
      setIsLoading(false)
      setIsStreaming(false)
      setIsDataStale(false)
    }
  }, [userEmail, userName, confirmedSocialProfiles, monitoredAssets, setMonitoredAssets, connect, setDashboardCache])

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
    if (!confirmedSocialProfiles.some((p: ConfirmedSocialProfile) => p.url === profile.url)) {
      setConfirmedSocialProfiles([...confirmedSocialProfiles, profile]);
    }
    setReviewedProfiles((prev: string[]) => [...new Set([...prev, profile.url])]);
    setIsDataStale(true);
  };

  const handleDenyProfile = (url: string) => {
    // Remove from confirmed if it's there
    setConfirmedSocialProfiles((prev: ConfirmedSocialProfile[]) => prev.filter((p: ConfirmedSocialProfile) => p.url !== url));
    setReviewedProfiles((prev: string[]) => [...new Set([...prev, url])]);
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
    setMonitoredAssets((prev: MonitoredAsset[]) => [...prev, newAsset]);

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
      
      setMonitoredAssets((prev: MonitoredAsset[]) => prev.map((a: MonitoredAsset) => 
        a.id === tempId 
        ? { ...a, status: finalStatus, lastScan: new Date().toLocaleDateString(), isScoreImpactful } 
        : a
      ));
    } catch (error) {
      console.error("Failed to call asset scan API:", error);
      setMonitoredAssets((prev: MonitoredAsset[]) => prev.map((a: MonitoredAsset) => 
        a.id === tempId ? { ...a, status: 'warning' } : a // Indicate scan failure
      ));
    }
  };

  const handleUpdateAsset = (updatedAsset: MonitoredAsset) => {
    setMonitoredAssets((prev: MonitoredAsset[]) => {
      const assetToUpdate = prev.find((asset: MonitoredAsset) => asset.id === updatedAsset.id);
      if (assetToUpdate?.isEditable === false) {
        console.warn(`Attempted to update a non-editable asset: ${assetToUpdate.name}`);
        return prev;
      }
      return prev.map((asset: MonitoredAsset) => asset.id === updatedAsset.id ? updatedAsset : asset);
    });
  };

  const handleDeleteAsset = (id: string) => { // This now INITIATES deletion
    const assetToDelete = monitoredAssets.find((asset: MonitoredAsset) => asset.id === id);
    if (assetToDelete?.isEditable === false) {
      console.warn(`Attempted to delete a non-editable asset: ${assetToDelete.name}`);
      return;
    }
    setAssetIdToDelete(id);
    setIsDeleteConfirmOpen(true);
  };

  const handleConfirmDeleteAsset = () => {
    if (assetIdToDelete) {
      setMonitoredAssets((prev: MonitoredAsset[]) => prev.filter((asset: MonitoredAsset) => asset.id !== assetIdToDelete));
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
    threatIntelligence,
    compliance,
    peerComparison,
    trends,
    recommendations,
    aiInsights,
    aiConfidence,
    darkWebHits,
    fraudAnalysis,
    inferredAnalysis,
    deductiveAnalysis,
    threatPersonas,
    isLoading,
    loadError,
    isScanning,
    isStreaming,
    lastUpdated,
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