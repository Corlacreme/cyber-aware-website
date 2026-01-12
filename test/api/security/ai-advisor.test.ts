import { describe, it, expect, beforeEach, vi } from "vitest"
import { POST } from "@/app/api/security/ai-advisor/route"
import {
  createMockRequest,
  mockLLMService,
  mockCacheService,
  mockErrorManager,
  testData,
  assertions,
} from "../test-utils"

describe("AI Advisor API Route", () => {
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

  describe("POST /api/security/ai-advisor", () => {
    it("should generate AI security advice successfully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Here is your personalized security advice...")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      assertions.expectValidResponse(data)
      expect(data.message).toBe("Here is your personalized security advice...")
      expect(mockGenerateText).toHaveBeenCalled()
      expect(mockCache.set).toHaveBeenCalled()
    })

    it("should use cached response when available", async () => {
      // Arrange
      const cachedData = {
        aiAdvice: "Cached advice",
        profile: testData.userProfile,
        timestamp: new Date().toISOString(),
      }
      mockCache.get.mockReturnValue(cachedData)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.message).toBe("Cached advice")
      expect(mockGenerateText).not.toHaveBeenCalled()
    })

    it("should handle missing email validation error", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Valid email is required",
        status: 400,
      })

      const request = createMockRequest({ name: "Test User" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Valid email is required")
    })

    it("should handle invalid email format", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Valid email is required",
        status: 400,
      })

      const request = createMockRequest({ email: "invalid-email", name: "Test User" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Valid email is required")
    })

    it("should calculate security score correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Security advice")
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
      expect(data.securityScore).toBeDefined()
      expect(typeof data.securityScore).toBe("number")
      expect(data.securityScore).toBeGreaterThanOrEqual(0)
      expect(data.securityScore).toBeLessThanOrEqual(100)
    })

    it("should generate threat model and recommendations", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Security advice")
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
      expect(data.threatModel).toBeDefined()
      expect(data.recommendations).toBeDefined()
      expect(Array.isArray(data.recommendations)).toBe(true)
      expect(data.riskLevel).toBeDefined()
      expect(["low", "medium", "high", "critical"]).toContain(data.riskLevel)
    })

    it("should include proper metadata in response", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Security advice")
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

    it("should handle cache errors gracefully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Security advice")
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
      expect(data.message).toBe("Security advice")
      // Should still work even if caching fails
    })

    it("should handle empty breach data", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Security advice")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        breachData: { totalExposures: 0, sensitiveDataExposed: false },
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.securityScore).toBeGreaterThan(70) // Should be high with no breaches
      expect(data.riskLevel).toBe("low")
    })

    it("should handle empty social data", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Security advice")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        ...testData.userProfile,
        socialData: { profilesFound: 0, privacyGrade: "A" },
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.securityScore).toBeGreaterThan(70) // Should be high with no social exposure
    })

    it("should handle high-risk scenarios correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Security advice")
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
      expect(data.securityScore).toBeLessThan(50) // Should be low with high risk
      expect(data.riskLevel).toBe("high")
    })

    it("should include next steps for immediate action", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Security advice")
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
      expect(data.nextSteps).toBeDefined()
      expect(Array.isArray(data.nextSteps)).toBe(true)
      expect(data.nextSteps.length).toBeGreaterThan(0)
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
      mockGenerateText.mockResolvedValue("Security advice")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({ email: "test@example.com" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.profile.name).toBe("User") // Should use default name
    })

    it("should respect cache TTL settings", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Security advice")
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
  })
})