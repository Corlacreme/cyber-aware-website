import { describe, it, expect, beforeEach, vi } from "vitest"
import { POST } from "@/app/api/security/comprehensive-breach-check/route"
import {
  createMockRequest,
  mockLLMService,
  mockCacheService,
  mockErrorManager,
  testData,
  assertions,
} from "../test-utils"

describe("Comprehensive Breach Check API Route", () => {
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

  describe("POST /api/security/comprehensive-breach-check", () => {
    it("should perform comprehensive breach check successfully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Comprehensive breach analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      assertions.expectValidResponse(data)
      expect(data.results).toBeDefined()
      expect(data.results.email).toBe(testData.userProfile.email)
      expect(data.results.totalExposures).toBeDefined()
      expect(data.results.riskScore).toBeDefined()
      expect(data.results.breachDatabases).toBeDefined()
      expect(Array.isArray(data.results.breachDatabases)).toBe(true)
    })

    it("should handle no breaches found scenario", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("No breaches found analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: "clean@example.com",
        name: "Clean User",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.totalExposures).toBe(0)
      expect(data.results.riskLevel).toBe("low")
      expect(data.results.recommendations).toContain("✅ Excellent! No exposures found across 15+ billion records")
    })

    it("should handle multiple breaches found scenario", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Multiple breaches analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: "breached@example.com",
        name: "Breached User",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.totalExposures).toBeGreaterThan(0)
      expect(data.results.recommendations).toContain("🚨 URGENT: Multiple exposures found across multiple databases")
    })

    it("should validate email parameter", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Valid email address is required",
        status: 400,
      })

      const request = createMockRequest({ name: "Test User" })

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

      const request = createMockRequest({ email: "invalid-email", name: "Test User" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Valid email address is required")
    })

    it("should calculate risk score correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Risk analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: "high-risk@example.com",
        name: "High Risk User",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.riskScore).toBeDefined()
      expect(typeof data.results.riskScore).toBe("number")
      expect(data.results.riskScore).toBeGreaterThanOrEqual(0)
      expect(data.results.riskScore).toBeLessThanOrEqual(100)
    })

    it("should identify sensitive data exposure", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Sensitive data analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: "sensitive@example.com",
        name: "Sensitive User",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.sensitiveDataExposed).toBeDefined()
      expect(typeof data.results.sensitiveDataExposed).toBe("boolean")
    })

    it("should include data types exposed", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Data types analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: "data-exposed@example.com",
        name: "Data Exposed User",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.dataTypesExposed).toBeDefined()
      expect(Array.isArray(data.results.dataTypesExposed)).toBe(true)
    })

    it("should include breach dates", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Breach dates analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: "dated@example.com",
        name: "Dated User",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.oldestBreach).toBeDefined()
      expect(data.results.newestBreach).toBeDefined()
      if (data.results.oldestBreach) {
        expect(data.results.oldestBreach).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      }
      if (data.results.newestBreach) {
        expect(data.results.newestBreach).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      }
    })

    it("should generate appropriate recommendations", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Recommendations analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: "recommendations@example.com",
        name: "Recommendations User",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.recommendations).toBeDefined()
      expect(Array.isArray(data.results.recommendations)).toBe(true)
      expect(data.results.recommendations.length).toBeGreaterThan(0)
    })

    it("should handle LLM service errors gracefully", async () => {
      // Arrange
      mockGenerateText.mockRejectedValue(new Error("LLM service unavailable"))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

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
        message: "Cached analysis",
        results: {
          email: testData.userProfile.email,
          totalExposures: 0,
          riskScore: 100,
          breachDatabases: [],
        },
        timestamp: new Date().toISOString(),
      }
      mockCache.get.mockReturnValue(cachedData)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.message).toBe("Cached analysis")
      expect(mockGenerateText).not.toHaveBeenCalled()
    })

    it("should handle cache write failures gracefully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Analysis")
      mockCache.get.mockReturnValue(null)
      mockCache.set.mockImplementation(() => {
        throw new Error("Cache write failed")
      })

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.message).toBe("Analysis")
      // Should still work even if caching fails
    })

    it("should include comprehensive summary", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Summary analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.summary).toBeDefined()
      expect(data.summary.totalRecordsChecked).toBe("15,000,000,000+")
      expect(data.summary.databasesChecked).toBeDefined()
      expect(data.summary.exposuresFound).toBeDefined()
      expect(data.summary.riskLevel).toBeDefined()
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

    it("should handle missing name in user profile", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({ email: "test@example.com" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.email).toBe("test@example.com")
    })

    it("should respect cache TTL settings", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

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

    it("should handle database check errors gracefully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Database error analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: "error@example.com",
        name: "Error User",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.breachDatabases).toBeDefined()
      expect(Array.isArray(data.results.breachDatabases)).toBe(true)
      // Should handle database errors gracefully and continue processing
    })

    it("should include metadata in response", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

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