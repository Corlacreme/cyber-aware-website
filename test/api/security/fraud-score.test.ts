import { describe, it, expect, beforeEach, vi } from "vitest"
import { POST } from "@/app/api/security/fraud-score/route"
import {
  createMockRequest,
  mockLLMService,
  mockCacheService,
  mockErrorManager,
  testData,
  assertions,
} from "../test-utils"

describe("Fraud Score API Route", () => {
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

  describe("POST /api/security/advanced-fraud-score", () => {
    it("should generate advanced fraud score successfully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Fraud risk analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      assertions.expectValidResponse(data)
      expect(data.fraudScore).toBeDefined()
      expect(data.riskFactors).toBeDefined()
      expect(data.protectiveFactors).toBeDefined()
      expect(data.vulnerabilityProfile).toBeDefined()
      expect(data.recommendations).toBeDefined()
      expect(data.trendingThreats).toBeDefined()
    })

    it("should calculate overall fraud score correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Score calculation")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.overallScore).toBeDefined()
      expect(typeof data.fraudScore.overallScore).toBe("number")
      expect(data.fraudScore.overallScore).toBeGreaterThanOrEqual(0)
      expect(data.fraudScore.overallScore).toBeLessThanOrEqual(1000)
    })

    it("should determine risk level correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Risk level analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.riskLevel).toBeDefined()
      expect([
        "very_low",
        "low",
        "medium",
        "high",
        "very_high",
        "critical",
      ]).toContain(data.fraudScore.riskLevel)
    })

    it("should generate category scores", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Category analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.categoryScores).toBeDefined()
      expect(data.fraudScore.categoryScores.identityTheft).toBeDefined()
      expect(data.fraudScore.categoryScores.financialFraud).toBeDefined()
      expect(data.fraudScore.categoryScores.socialEngineering).toBeDefined()
      expect(data.fraudScore.categoryScores.accountTakeover).toBeDefined()
      expect(data.fraudScore.categoryScores.investmentScams).toBeDefined()
      expect(data.fraudScore.categoryScores.romanceScams).toBeDefined()
      expect(data.fraudScore.categoryScores.techSupportScams).toBeDefined()
      expect(data.fraudScore.categoryScores.phishingAttacks).toBeDefined()
    })

    it("should identify risk factors", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Risk factors analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.riskFactors).toBeDefined()
      expect(Array.isArray(data.fraudScore.riskFactors)).toBe(true)
      expect(data.fraudScore.riskFactors.length).toBeGreaterThan(0)
      
      const breachRiskFactor = data.fraudScore.riskFactors.find(
        (rf: any) => rf.factor.includes("breach")
      )
      expect(breachRiskFactor).toBeDefined()
      expect(breachRiskFactor.impact).toBeDefined()
      expect(breachRiskFactor.severity).toBeDefined()
      expect(breachRiskFactor.explanation).toBeDefined()
    })

    it("should identify protective factors", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Protective factors analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.protectiveFactors).toBeDefined()
      expect(Array.isArray(data.fraudScore.protectiveFactors)).toBe(true)
      expect(data.fraudScore.protectiveFactors.length).toBeGreaterThanOrEqual(0)
    })

    it("should generate vulnerability profile", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Vulnerability analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.vulnerabilityProfile).toBeDefined()
      expect(data.fraudScore.vulnerabilityProfile.primaryVulnerabilities).toBeDefined()
      expect(data.fraudScore.vulnerabilityProfile.attackVectors).toBeDefined()
      expect(data.fraudScore.vulnerabilityProfile.targetValue).toBeDefined()
      expect(Array.isArray(data.fraudScore.vulnerabilityProfile.primaryVulnerabilities)).toBe(true)
      expect(Array.isArray(data.fraudScore.vulnerabilityProfile.attackVectors)).toBe(true)
      expect(typeof data.fraudScore.vulnerabilityProfile.targetValue).toBe("number")
    })

    it("should generate recommendations", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Recommendations analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.recommendations).toBeDefined()
      expect(data.fraudScore.recommendations.immediate).toBeDefined()
      expect(data.fraudScore.recommendations.shortTerm).toBeDefined()
      expect(data.fraudScore.recommendations.longTerm).toBeDefined()
      expect(data.fraudScore.recommendations.monitoring).toBeDefined()
      expect(Array.isArray(data.fraudScore.recommendations.immediate)).toBe(true)
      expect(Array.isArray(data.fraudScore.recommendations.shortTerm)).toBe(true)
      expect(Array.isArray(data.fraudScore.recommendations.longTerm)).toBe(true)
      expect(Array.isArray(data.fraudScore.recommendations.monitoring)).toBe(true)
    })

    it("should generate trending threats", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Threats analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.trendingThreats).toBeDefined()
      expect(Array.isArray(data.fraudScore.trendingThreats)).toBe(true)
      expect(data.fraudScore.trendingThreats.length).toBeGreaterThan(0)
      
      const threat = data.fraudScore.trendingThreats[0]
      expect(threat.threat).toBeDefined()
      expect(threat.relevance).toBeDefined()
      expect(threat.description).toBeDefined()
      expect(threat.prevention).toBeDefined()
      expect(Array.isArray(threat.prevention)).toBe(true)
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

      const request = createMockRequest({ userProfile: { name: "Test User" } })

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

      const request = createMockRequest({ userProfile: { email: "test@example.com" } })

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
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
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
        message: "Cached fraud analysis",
        fraudScore: {
          overallScore: 450,
          riskLevel: "medium",
          categoryScores: {},
          riskFactors: [],
          protectiveFactors: [],
          vulnerabilityProfile: {},
          recommendations: {},
          trendingThreats: [],
        },
        timestamp: new Date().toISOString(),
      }
      mockCache.get.mockReturnValue(cachedData)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.message).toBe("Cached fraud analysis")
      expect(mockGenerateText).not.toHaveBeenCalled()
    })

    it("should handle cache write failures gracefully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Fraud analysis")
      mockCache.get.mockReturnValue(null)
      mockCache.set.mockImplementation(() => {
        throw new Error("Cache write failed")
      })

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.message).toBe("Fraud analysis")
      // Should still work even if caching fails
    })

    it("should handle low-risk scenarios correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Low risk analysis")
      mockCache.get.mockReturnValue(null)

      const lowRiskFactors = {
        ...testData.fraudFactors,
        emailBreaches: 0,
        socialMediaExposure: 0,
        passwordReuse: false,
        twoFactorEnabled: true,
        securityAwareness: 9,
      }

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: { totalExposures: 0, sensitiveDataExposed: false },
          socialData: { profilesFound: 0, privacyGrade: "A" },
        },
        additionalFactors: lowRiskFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.overallScore).toBeLessThan(250)
      expect(data.fraudScore.riskLevel).toBe("low")
    })

    it("should handle high-risk scenarios correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("High risk analysis")
      mockCache.get.mockReturnValue(null)

      const highRiskFactors = {
        ...testData.fraudFactors,
        emailBreaches: 10,
        socialMediaExposure: 20,
        passwordReuse: true,
        twoFactorEnabled: false,
        securityAwareness: 2,
        financialDataExposed: true,
        creditCardInBreaches: true,
      }

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: { totalExposures: 10, sensitiveDataExposed: true },
          socialData: { profilesFound: 20, privacyGrade: "F" },
        },
        additionalFactors: highRiskFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.overallScore).toBeGreaterThan(750)
      expect(data.fraudScore.riskLevel).toBe("critical")
    })

    it("should include summary information", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Summary analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.summary).toBeDefined()
      expect(data.summary.overallScore).toBeDefined()
      expect(data.summary.riskLevel).toBeDefined()
      expect(data.summary.targetValue).toBeDefined()
      expect(data.summary.topRisks).toBeDefined()
      expect(Array.isArray(data.summary.topRisks)).toBe(true)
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

    it("should handle missing additional factors", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Missing factors analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore).toBeDefined()
      // Should use default values for missing factors
    })

    it("should respect cache TTL settings", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Fraud analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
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
      mockGenerateText.mockResolvedValue("Fraud analysis")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: testData.fraudFactors,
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

    it("should handle age-based risk factors correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Age risk analysis")
      mockCache.get.mockReturnValue(null)

      const ageRiskFactors = {
        ...testData.fraudFactors,
        ageGroup: "65+" as const,
      }

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: ageRiskFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.overallScore).toBeGreaterThan(200) // Higher score due to age risk
      expect(data.fraudScore.categoryScores.investmentScams).toBeDefined()
      expect(data.fraudScore.categoryScores.techSupportScams).toBeDefined()
    })

    it("should handle social trust risk factors correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Social trust analysis")
      mockCache.get.mockReturnValue(null)

      const trustRiskFactors = {
        ...testData.fraudFactors,
        socialTrust: 9, // Very high trust
        scamAwareness: 2, // Low awareness
      }

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: trustRiskFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.overallScore).toBeGreaterThan(300) // Higher score due to trust risk
      expect(data.fraudScore.categoryScores.socialEngineering).toBeDefined()
      expect(data.fraudScore.categoryScores.romanceScams).toBeDefined()
    })

    it("should handle financial data exposure correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Financial risk analysis")
      mockCache.get.mockReturnValue(null)

      const financialRiskFactors = {
        ...testData.fraudFactors,
        financialDataExposed: true,
        creditCardInBreaches: true,
      }

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: {
            totalExposures: 5,
            sensitiveDataExposed: true,
            dataTypesExposed: ["Email addresses", "Passwords", "Credit cards", "Financial data"],
          },
          socialData: testData.socialData,
        },
        additionalFactors: financialRiskFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.overallScore).toBeGreaterThan(400) // Higher score due to financial risk
      expect(data.fraudScore.categoryScores.financialFraud).toBeDefined()
      expect(data.fraudScore.riskFactors).toContainEqual(
        expect.objectContaining({
          factor: expect.stringContaining("Financial data exposed"),
          severity: "critical",
        })
      )
    })

    it("should handle security practices correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Security practices analysis")
      mockCache.get.mockReturnValue(null)

      const securityRiskFactors = {
        ...testData.fraudFactors,
        passwordReuse: true,
        twoFactorEnabled: false,
        securityAwareness: 2,
      }

      const request = createMockRequest({
        userProfile: {
          ...testData.userProfile,
          breachData: testData.breachData,
          socialData: testData.socialData,
        },
        additionalFactors: securityRiskFactors,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.fraudScore.overallScore).toBeGreaterThan(300) // Higher score due to poor security
      expect(data.fraudScore.riskFactors).toContainEqual(
        expect.objectContaining({
          factor: expect.stringContaining("Password reuse"),
          severity: "high",
        })
      )
      expect(data.fraudScore.riskFactors).toContainEqual(
        expect.objectContaining({
          factor: expect.stringContaining("Two-factor authentication not enabled"),
          severity: "high",
        })
      )
    })
  })
})