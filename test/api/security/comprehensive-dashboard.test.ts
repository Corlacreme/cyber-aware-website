import { describe, it, expect, beforeEach, vi } from "vitest"
import { POST } from "@/app/api/security/comprehensive-dashboard/route"
import {
  createMockRequest,
  mockLLMService,
  mockCacheService,
  mockErrorManager,
  testData,
  assertions,
} from "../test-utils"

describe("Comprehensive Dashboard API Route", () => {
  let mockGenerateText: any
  let mockCache: any
  let mockErrorManager: any

  beforeEach(() => {
    const mocks = mockLLMService()
    mockGenerateText = mocks.mockGenerateText
    const cacheMocks = mockCacheService()
    mockCache = cacheMocks.mockCache
    const errorMocks = mockErrorManager()
    mockErrorManager = errorMocks.mockErrorManager
  })

  describe("POST /api/security/comprehensive-dashboard", () => {
    it("should generate comprehensive dashboard successfully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Dashboard analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      assertions.expectValidResponse(data)
      expect(data.dashboard).toBeDefined()
      expect(data.dashboard.overallSecurityScore).toBeDefined()
      expect(data.dashboard.riskLevel).toBeDefined()
      expect(data.dashboard.metrics).toBeDefined()
      expect(data.dashboard.alerts).toBeDefined()
      expect(data.dashboard.threatIntelligence).toBeDefined()
      expect(data.dashboard.compliance).toBeDefined()
      expect(data.dashboard.recommendations).toBeDefined()
      expect(data.dashboard.trends).toBeDefined()
    })

    it("should calculate overall security score correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Security score analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.dashboard.overallSecurityScore).toBeDefined()
      expect(typeof data.dashboard.overallSecurityScore).toBe("number")
      expect(data.dashboard.overallSecurityScore).toBeGreaterThanOrEqual(0)
      expect(data.dashboard.overallSecurityScore).toBeLessThanOrEqual(100)
    })

    it("should determine risk level correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Risk level analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.dashboard.riskLevel).toBeDefined()
      expect(["low", "medium", "high", "critical"]).toContain(data.dashboard.riskLevel)
    })

    it("should generate security metrics", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Metrics analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.dashboard.metrics).toBeDefined()
      expect(Array.isArray(data.dashboard.metrics)).toBe(true)
      expect(data.dashboard.metrics.length).toBeGreaterThan(0)
      
      const emailSecurityMetric = data.dashboard.metrics.find(
        (m: any) => m.name === "Email Security Score"
      )
      expect(emailSecurityMetric).toBeDefined()
      expect(emailSecurityMetric.value).toBeDefined()
      expect(emailSecurityMetric.severity).toBeDefined()
    })

    it("should generate security alerts", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Alerts analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.dashboard.alerts).toBeDefined()
      expect(Array.isArray(data.dashboard.alerts)).toBe(true)
      expect(data.dashboard.alerts.length).toBeGreaterThan(0)
      
      const breachAlert = data.dashboard.alerts.find(
        (a: any) => a.type === "breach"
      )
      expect(breachAlert).toBeDefined()
      expect(breachAlert.severity).toBeDefined()
      expect(breachAlert.title).toBeDefined()
      expect(breachAlert.description).toBeDefined()
    })

    it("should generate threat intelligence", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Threat intelligence analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.dashboard.threatIntelligence).toBeDefined()
      expect(data.dashboard.threatIntelligence.emergingThreats).toBeDefined()
      expect(data.dashboard.threatIntelligence.industryTrends).toBeDefined()
      expect(data.dashboard.threatIntelligence.geographicRisks).toBeDefined()
    })

    it("should generate compliance status", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Compliance analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.dashboard.compliance).toBeDefined()
      expect(data.dashboard.compliance.frameworks).toBeDefined()
      expect(Array.isArray(data.dashboard.compliance.frameworks)).toBe(true)
    })

    it("should generate recommendations", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Recommendations analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.dashboard.recommendations).toBeDefined()
      expect(data.dashboard.recommendations.immediate).toBeDefined()
      expect(data.dashboard.recommendations.shortTerm).toBeDefined()
      expect(data.dashboard.recommendations.longTerm).toBeDefined()
      expect(Array.isArray(data.dashboard.recommendations.immediate)).toBe(true)
      expect(Array.isArray(data.dashboard.recommendations.shortTerm)).toBe(true)
      expect(Array.isArray(data.dashboard.recommendations.longTerm)).toBe(true)
    })

    it("should generate trend data", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Trends analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.dashboard.trends).toBeDefined()
      expect(data.dashboard.trends.securityScoreHistory).toBeDefined()
      expect(data.dashboard.trends.alertTrends).toBeDefined()
      expect(data.dashboard.trends.threatLandscape).toBeDefined()
      expect(Array.isArray(data.dashboard.trends.securityScoreHistory)).toBe(true)
      expect(Array.isArray(data.dashboard.trends.alertTrends)).toBe(true)
      expect(Array.isArray(data.dashboard.trends.threatLandscape)).toBe(true)
    })

    it("should validate user profile", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "A user profile with email and name is required.",
        status: 400,
      })

      const request = createMockRequest({})

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("A user profile with email and name is required.")
    })

    it("should handle missing email in user profile", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "A user profile with email and name is required.",
        status: 400,
      })

      const request = createMockRequest({ name: "Test User" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("A user profile with email and name is required.")
    })

    it("should handle missing name in user profile", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "A user profile with email and name is required.",
        status: 400,
      })

      const request = createMockRequest({ email: "test@example.com" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("A user profile with email and name is required.")
    })

    it("should handle LLM service errors gracefully", async () => {
      // Arrange
      mockGenerateText.mockRejectedValue(new Error("LLM service unavailable"))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(500)
      const data = await response.json()
      expect(data.error).toBeDefined()
      expect(data.timestamp).toBeDefined()
    })

    it("should use cached response when available", async () => {
      // Arrange
      const cachedData = {
        message: "Cached dashboard",
        dashboard: {
          overallSecurityScore: 85,
          riskLevel: "low",
          metrics: [],
          alerts: [],
          threatIntelligence: {},
          compliance: {},
          recommendations: {},
          trends: {},
        },
        timestamp: new Date().toISOString(),
      }
      mockCache.get.mockReturnValue(cachedData)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.message).toBe("Cached dashboard")
      expect(mockGenerateText).not.toHaveBeenCalled()
    })

    it("should handle cache write failures gracefully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Dashboard")
      mockCache.get.mockReturnValue(null)
      mockCache.set.mockImplementation(() => {
        throw new Error("Cache write failed")
      })

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.message).toBe("Dashboard")
      // Should still work even if caching fails
    })

    it("should handle empty breach data", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Empty breach data analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: { totalExposures: 0, sensitiveDataExposed: false },
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.dashboard.overallSecurityScore).toBeGreaterThan(70)
      expect(data.dashboard.riskLevel).toBe("low")
    })

    it("should handle empty social data", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Empty social data analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: { profilesFound: 0, privacyGrade: "A" },
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.dashboard.overallSecurityScore).toBeGreaterThan(70)
    })

    it("should handle high-risk scenarios correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("High-risk analysis")
      mockCache.get.mockReturnValue(null)

      const highRiskProfile = {
        ...testData.userProfile,
        breachData: { totalExposures: 10, sensitiveDataExposed: true },
        socialData: { profilesFound: 15, privacyGrade: "F" },
      }

      const request = createMockRequest(highRiskProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.dashboard.overallSecurityScore).toBeLessThan(50)
      expect(data.dashboard.riskLevel).toBe("high")
    })

    it("should include summary information", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Summary analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.summary).toBeDefined()
      expect(data.summary.securityScore).toBeDefined()
      expect(data.summary.riskLevel).toBeDefined()
      expect(data.summary.activeAlerts).toBeDefined()
      expect(data.summary.criticalIssues).toBeDefined()
      expect(data.summary.lastUpdated).toBeDefined()
    })

    it("should handle malformed request body", async () => {
      // Arrange
      const request = createMockRequest("invalid-json")

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBeDefined()
    })

    it("should respect cache TTL settings", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Dashboard")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      expect(mockCache.set).toHaveBeenCalledWith(
        expect.any(String),
        expect.any(Object),
        expect.objectContaining({ customTTL: 600000 }) // 10 minutes
      )
    })

    it("should include metadata in response", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Dashboard")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: testData.breachData,
        socialData: testData.socialData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.metadata).toBeDefined()
      expect(data.metadata.modelUsed).toBe("allenai/olmo-3-32b-think:free")
      expect(data.metadata.cacheEnabled).toBe(true)
      expect(data.metadata.cacheKey).toBeDefined()
      expect(typeof data.metadata.cacheKey).toBe("string")
    })
  })
})