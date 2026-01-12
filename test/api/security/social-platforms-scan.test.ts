import { describe, it, expect, beforeEach, vi } from "vitest"
import { POST } from "@/app/api/security/social-platforms-scan/route"
import {
  createMockRequest,
  mockLLMService,
  mockCacheService,
  mockErrorManager,
  testData,
  assertions,
} from "../test-utils"

describe("Social Platforms Scan API Route", () => {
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

  describe("POST /api/security/social-platforms-scan", () => {
    it("should perform social platforms scan successfully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Social footprint analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      assertions.expectValidResponse(data)
      expect(data.results).toBeDefined()
      expect(data.results.totalPlatformsChecked).toBeDefined()
      expect(data.results.profilesFound).toBeDefined()
      expect(data.results.overallRiskScore).toBeDefined()
      expect(data.results.platforms).toBeDefined()
      expect(data.results.riskFactors).toBeDefined()
      expect(data.results.recommendations).toBeDefined()
      expect(data.results.privacyGrade).toBeDefined()
    })

    it("should check all 50+ platforms", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Platform check analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.totalPlatformsChecked).toBeGreaterThan(40) // Should check 50+ platforms
      expect(data.results.platforms).toBeDefined()
      expect(Array.isArray(data.results.platforms)).toBe(true)
      expect(data.results.platforms.length).toBe(data.results.totalPlatformsChecked)
    })

    it("should calculate overall risk score correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Risk score analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.overallRiskScore).toBeDefined()
      expect(typeof data.results.overallRiskScore).toBe("number")
      expect(data.results.overallRiskScore).toBeGreaterThanOrEqual(0)
      expect(data.results.overallRiskScore).toBeLessThanOrEqual(100)
    })

    it("should determine privacy grade correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Privacy grade analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.privacyGrade).toBeDefined()
      expect(["A+", "A", "B", "C", "D", "F"]).toContain(data.results.privacyGrade)
    })

    it("should identify platform-specific risks", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Platform risks analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.platforms).toBeDefined()
      
      const facebookPlatform = data.results.platforms.find(
        (p: any) => p.name === "Facebook"
      )
      if (facebookPlatform) {
        expect(facebookPlatform.riskLevel).toBeDefined()
        expect(facebookPlatform.profileFound).toBeDefined()
        expect(facebookPlatform.publicInfo).toBeDefined()
        expect(facebookPlatform.exposureDetails).toBeDefined()
      }
    })

    it("should generate platform-specific recommendations", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Platform recommendations analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.platforms).toBeDefined()
      
      const platformsWithRecommendations = data.results.platforms.filter(
        (p: any) => p.recommendations && p.recommendations.length > 0
      )
      expect(platformsWithRecommendations.length).toBeGreaterThan(0)
      
      const facebookPlatform = platformsWithRecommendations.find(
        (p: any) => p.name === "Facebook"
      )
      if (facebookPlatform) {
        expect(facebookPlatform.recommendations).toContain("Set profile to private")
      }
    })

    it("should identify risk factors", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Risk factors analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.riskFactors).toBeDefined()
      expect(Array.isArray(data.results.riskFactors)).toBe(true)
      expect(data.results.riskFactors.length).toBeGreaterThanOrEqual(0)
    })

    it("should generate overall recommendations", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Overall recommendations analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.recommendations).toBeDefined()
      expect(Array.isArray(data.results.recommendations)).toBe(true)
      expect(data.results.recommendations.length).toBeGreaterThan(0)
      
      // Should include basic privacy recommendations
      expect(data.results.recommendations.some((r: string) => r.includes("privacy settings"))).toBe(true)
      expect(data.results.recommendations.some((r: string) => r.includes("2FA"))).toBe(true)
    })

    it("should validate name parameter", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Name and email are required",
        status: 400,
      })

      const request = createMockRequest({ email: "test@example.com" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Name and email are required")
    })

    it("should validate email parameter", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Name and email are required",
        status: 400,
      })

      const request = createMockRequest({ name: "Test User" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Name and email are required")
    })

    it("should handle invalid email format", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Name and email are required",
        status: 400,
      })

      const request = createMockRequest({ name: "Test User", email: "invalid-email" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Name and email are required")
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
        message: "Cached social scan",
        results: {
          totalPlatformsChecked: 50,
          profilesFound: 5,
          overallRiskScore: 45,
          platforms: [],
          riskFactors: [],
          recommendations: [],
          privacyGrade: "C",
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
      expect(data.message).toBe("Cached social scan")
      expect(mockGenerateText).not.toHaveBeenCalled()
    })

    it("should handle cache write failures gracefully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Social scan")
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
      expect(data.message).toBe("Social scan")
      // Should still work even if caching fails
    })

    it("should handle high-risk scenarios correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("High-risk social scan")
      mockCache.get.mockReturnValue(null)

      const highRiskProfile = {
        ...testData.userProfile,
        name: "High Risk User",
      }

      const request = createMockRequest(highRiskProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.overallRiskScore).toBeGreaterThan(50)
      expect(data.results.privacyGrade).toBe(["D", "F"])
    })

    it("should handle low-risk scenarios correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Low-risk social scan")
      mockCache.get.mockReturnValue(null)

      const lowRiskProfile = {
        ...testData.userProfile,
        name: "Low Risk User",
      }

      const request = createMockRequest(lowRiskProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.overallRiskScore).toBeLessThan(30)
      expect(data.results.privacyGrade).toBe(["A+", "A", "B"])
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
      expect(data.summary.platformsScanned).toBeDefined()
      expect(data.summary.profilesFound).toBeDefined()
      expect(data.summary.privacyGrade).toBeDefined()
      expect(data.summary.riskLevel).toBeDefined()
      expect(["low", "medium", "high", "critical"]).toContain(data.summary.riskLevel)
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

    it("should handle empty profiles found", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("No profiles found analysis")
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
      expect(data.results.profilesFound).toBe(0)
      expect(data.results.overallRiskScore).toBeLessThan(20)
      expect(data.results.privacyGrade).toBe("A+")
    })

    it("should respect cache TTL settings", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Social scan")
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

    it("should include metadata in response", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Social scan")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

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

    it("should handle different platform categories", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Platform categories analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.platforms).toBeDefined()
      
      const platformCategories = data.results.platforms.map((p: any) => p.category)
      const uniqueCategories = [...new Set(platformCategories)]
      expect(uniqueCategories.length).toBeGreaterThan(5) // Should have multiple categories
    })

    it("should handle platform-specific risk levels", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Platform risk levels analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.platforms).toBeDefined()
      
      const riskLevels = data.results.platforms.map((p: any) => p.riskLevel)
      const uniqueRiskLevels = [...new Set(riskLevels)]
      expect(uniqueRiskLevels.length).toBeGreaterThan(1) // Should have different risk levels
    })

    it("should handle exposure details correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Exposure details analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.platforms).toBeDefined()
      
      const platformsWithExposure = data.results.platforms.filter(
        (p: any) => p.exposureDetails && Object.keys(p.exposureDetails).length > 0
      )
      expect(platformsWithExposure.length).toBeGreaterThan(0)
      
      const firstPlatform = platformsWithExposure[0]
      expect(firstPlatform.exposureDetails.personalInfo).toBeDefined()
      expect(firstPlatform.exposureDetails.professionalInfo).toBeDefined()
      expect(firstPlatform.exposureDetails.locationData).toBeDefined()
      expect(firstPlatform.exposureDetails.contactInfo).toBeDefined()
      expect(firstPlatform.exposureDetails.mediaContent).toBeDefined()
      expect(firstPlatform.exposureDetails.behavioralData).toBeDefined()
    })

    it("should handle privacy scores correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Privacy scores analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest(testData.userProfile)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.results.platforms).toBeDefined()
      
      const platformsWithPrivacyScores = data.results.platforms.filter(
        (p: any) => p.privacyScore !== undefined
      )
      expect(platformsWithPrivacyScores.length).toBeGreaterThan(0)
      
      const firstPlatform = platformsWithPrivacyScores[0]
      expect(firstPlatform.privacyScore).toBeGreaterThanOrEqual(0)
      expect(firstPlatform.privacyScore).toBeLessThanOrEqual(100)
    })
  })
})