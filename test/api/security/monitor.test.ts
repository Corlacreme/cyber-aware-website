import { describe, it, expect, beforeEach, vi } from "vitest"
import { POST } from "@/app/api/security/monitor/route"
import {
  createMockRequest,
  mockLLMService,
  mockCacheService,
  mockErrorManager,
  testData,
  assertions,
} from "../test-utils"

describe("Monitor API Route", () => {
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

  describe("POST /api/security/monitor", () => {
    it("should generate monitoring report successfully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Security monitoring update")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      assertions.expectValidResponse(data)
      expect(data.alerts).toBeDefined()
      expect(Array.isArray(data.alerts)).toBe(true)
      expect(data.monitoringStatus).toBeDefined()
      expect(data.nextCheck).toBeDefined()
    })

    it("should handle empty alerts array", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("No new alerts")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.alerts).toEqual([])
      expect(data.monitoringStatus).toBe("active")
      expect(data.nextCheck).toBeDefined()
    })

    it("should handle existing alerts", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Alerts found")
      mockCache.get.mockReturnValue(null)

      const alerts = [
        {
          id: "alert-001",
          type: "new_breach" as const,
          severity: "high" as const,
          title: "New data breach detected",
          description: "Your email was found in a recent data breach",
          timestamp: new Date().toISOString(),
          actionRequired: true,
          recommendations: ["Change password", "Enable 2FA"],
        },
      ]

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
        alerts,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.alerts).toEqual(alerts)
      expect(data.monitoringStatus).toBe("active")
    })

    it("should validate email parameter", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Valid email address is required",
        status: 400,
      })

      const request = createMockRequest({ name: "Test User", monitoringType: "email" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Valid email address is required")
    })

    it("should handle invalid email format", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Valid email address is required",
        status: 400,
      })

      const request = createMockRequest({
        email: "invalid-email",
        name: "Test User",
        monitoringType: "email",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Valid email address is required")
    })

    it("should handle missing name parameter", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Monitoring report")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        monitoringType: "email",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.alerts).toBeDefined()
      expect(data.monitoringStatus).toBe("active")
    })

    it("should handle missing monitoring type", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Monitoring report")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.alerts).toBeDefined()
      expect(data.monitoringStatus).toBe("active")
    })

    it("should handle LLM service errors gracefully", async () => {
      // Arrange
      mockGenerateText.mockRejectedValue(new Error("LLM service unavailable"))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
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
        message: "Cached monitoring report",
        alerts: [],
        monitoringStatus: "active",
        nextCheck: new Date(Date.now() + 86400000),
        timestamp: new Date().toISOString(),
      }
      mockCache.get.mockReturnValue(cachedData)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.message).toBe("Cached monitoring report")
      expect(mockGenerateText).not.toHaveBeenCalled()
    })

    it("should handle cache write failures gracefully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Monitoring report")
      mockCache.get.mockReturnValue(null)
      mockCache.set.mockImplementation(() => {
        throw new Error("Cache write failed")
      })

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.message).toBe("Monitoring report")
      // Should still work even if caching fails
    })

    it("should include monitoring status", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Monitoring status report")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.monitoringStatus).toBeDefined()
      expect(data.monitoringStatus).toBe("active")
    })

    it("should calculate next check time correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Next check report")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.nextCheck).toBeDefined()
      const nextCheck = new Date(data.nextCheck)
      const now = new Date()
      const diff = nextCheck.getTime() - now.getTime()
      expect(diff).toBeCloseTo(86400000, -3) // 24 hours in milliseconds
    })

    it("should handle multiple alert types", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Multiple alerts report")
      mockCache.get.mockReturnValue(null)

      const alerts = [
        {
          id: "alert-001",
          type: "new_breach" as const,
          severity: "high" as const,
          title: "New data breach detected",
          description: "Your email was found in a recent data breach",
          timestamp: new Date().toISOString(),
          actionRequired: true,
          recommendations: ["Change password", "Enable 2FA"],
        },
        {
          id: "alert-002",
          type: "social_exposure" as const,
          severity: "medium" as const,
          title: "Social media exposure detected",
          description: "Your personal information was found on social media",
          timestamp: new Date().toISOString(),
          actionRequired: false,
          recommendations: ["Review privacy settings"],
        },
        {
          id: "alert-003",
          type: "credential_leak" as const,
          severity: "critical" as const,
          title: "Credential leak detected",
          description: "Your credentials were found in a dark web marketplace",
          timestamp: new Date().toISOString(),
          actionRequired: true,
          recommendations: ["Change all passwords immediately", "Monitor accounts"],
        },
      ]

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
        alerts,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.alerts).toEqual(alerts)
      expect(data.monitoringStatus).toBe("active")
    })

    it("should handle critical alerts correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Critical alerts report")
      mockCache.get.mockReturnValue(null)

      const criticalAlerts = [
        {
          id: "alert-001",
          type: "credential_leak" as const,
          severity: "critical" as const,
          title: "Critical credential leak",
          description: "Your credentials were found in a dark web marketplace",
          timestamp: new Date().toISOString(),
          actionRequired: true,
          recommendations: ["Change all passwords immediately", "Monitor accounts"],
        },
      ]

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
        alerts: criticalAlerts,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.alerts).toEqual(criticalAlerts)
      expect(data.monitoringStatus).toBe("active")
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

    it("should handle empty request body", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Valid email address is required",
        status: 400,
      })

      const request = createMockRequest({})

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Valid email address is required")
    })

    it("should respect cache TTL settings", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Monitoring report")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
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
      mockGenerateText.mockResolvedValue("Monitoring report")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.metadata).toBeDefined()
      expect(data.metadata.cacheKey).toBeDefined()
      expect(data.metadata.modelUsed).toBe("allenai/olmo-3-32b-think:free")
      expect(data.metadata.cacheEnabled).toBe(true)
    })

    it("should handle different monitoring types", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Different monitoring types report")
      mockCache.get.mockReturnValue(null)

      const monitoringTypes = ["email", "social", "financial", "dark_web"]

      for (const monitoringType of monitoringTypes) {
        const request = createMockRequest({
          email: testData.userProfile.email,
          name: testData.userProfile.name,
          monitoringType,
        })

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data.alerts).toBeDefined()
        expect(data.monitoringStatus).toBe("active")
      }
    })

    it("should handle future timestamp for next check", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Future timestamp report")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.nextCheck).toBeDefined()
      const nextCheck = new Date(data.nextCheck)
      const now = new Date()
      expect(nextCheck.getTime()).toBeGreaterThan(now.getTime())
    })

    it("should handle monitoring status variations", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Monitoring status variations report")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        monitoringType: "email",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.monitoringStatus).toBe("active")
      // Could be extended to test other statuses like "paused", "disabled", etc.
    })
  })
})