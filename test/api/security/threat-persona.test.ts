import { describe, it, expect, beforeEach, vi } from "vitest"
import { POST } from "@/app/api/security/threat-persona/route"
import {
  createMockRequest,
  mockLLMService,
  mockCacheService,
  mockErrorManager,
  testData,
  assertions,
} from "../test-utils"

describe("Threat Persona API Route", () => {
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

  describe("POST /api/security/threat-persona", () => {
    it("should generate threat persona analysis successfully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify([
        {
          attackerType: "cybercriminal",
          likelihood: "high",
          attackVector: "Email phishing with personalized content",
          exploitableData: ["Email address", "Name", "Breach data"],
          attackScenario: "Send targeted phishing emails using exposed personal information",
          preventionSteps: ["Enable 2FA", "Use unique passwords", "Be cautious of suspicious emails"],
        },
      ]))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      assertions.expectValidResponse(data)
      expect(data.threatPersonas).toBeDefined()
      expect(Array.isArray(data.threatPersonas)).toBe(true)
      expect(data.threatPersonas.length).toBeGreaterThan(0)
      expect(data.riskSummary).toBeDefined()
    })

    it("should handle multiple threat personas", async () => {
      // Arrange
      const threatPersonas = [
        {
          attackerType: "cybercriminal" as const,
          likelihood: "high" as const,
          attackVector: "Email phishing with personalized content",
          exploitableData: ["Email address", "Name", "Breach data"],
          attackScenario: "Send targeted phishing emails using exposed personal information",
          preventionSteps: ["Enable 2FA", "Use unique passwords", "Be cautious of suspicious emails"],
        },
        {
          attackerType: "social_engineer" as const,
          likelihood: "medium" as const,
          attackVector: "Social media reconnaissance",
          exploitableData: ["Social media profiles", "Personal information", "Location data"],
          attackScenario: "Gather information from social media to build trust and extract sensitive information",
          preventionSteps: ["Limit personal information sharing", "Be cautious of new connections", "Verify requests"],
        },
        {
          attackerType: "identity_thief" as const,
          likelihood: "low" as const,
          attackVector: "Identity verification bypass",
          exploitableData: ["Personal information", "Financial data", "Security questions"],
          attackScenario: "Use stolen personal information to impersonate the victim for financial gain",
          preventionSteps: ["Monitor credit reports", "Use identity monitoring services", "Secure personal documents"],
        },
      ]

      mockGenerateText.mockResolvedValue(JSON.stringify(threatPersonas))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual(threatPersonas)
      expect(data.riskSummary).toBe(`Identified ${threatPersonas.length} potential attack vectors`)
    })

    it("should handle empty threat personas", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify([]))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual([])
      expect(data.riskSummary).toBe("Identified 0 potential attack vectors")
    })

    it("should validate email parameter", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Email and name are required",
        status: 400,
      })

      const request = createMockRequest({ name: "Test User" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Email and name are required")
    })

    it("should validate name parameter", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Email and name are required",
        status: 400,
      })

      const request = createMockRequest({ email: "test@example.com" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Email and name are required")
    })

    it("should handle invalid email format", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Email and name are required",
        status: 400,
      })

      const request = createMockRequest({ email: "invalid-email", name: "Test User" })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Email and name are required")
    })

    it("should handle LLM service errors gracefully", async () => {
      // Arrange
      mockGenerateText.mockRejectedValue(new Error("LLM service unavailable"))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(500)
      const data = await response.json()
      expect(data.error).toBeDefined()
      expect(data.timestamp).toBeDefined()
    })

    it("should handle LLM response parsing errors gracefully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Invalid JSON response")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual([])
      expect(data.riskSummary).toBe("Identified 0 potential attack vectors")
    })

    it("should use cached response when available", async () => {
      // Arrange
      const cachedData = {
        threatPersonas: [
          {
            attackerType: "cybercriminal",
            likelihood: "high",
            attackVector: "Email phishing",
            exploitableData: ["Email address", "Name"],
            attackScenario: "Send targeted phishing emails",
            preventionSteps: ["Enable 2FA", "Use unique passwords"],
          },
        ],
        riskSummary: "Identified 1 potential attack vectors",
        timestamp: new Date().toISOString(),
      }
      mockCache.get.mockReturnValue(cachedData)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual(cachedData.threatPersonas)
      expect(data.riskSummary).toBe(cachedData.riskSummary)
      expect(mockGenerateText).not.toHaveBeenCalled()
    })

    it("should handle cache write failures gracefully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify([]))
      mockCache.get.mockReturnValue(null)
      mockCache.set.mockImplementation(() => {
        throw new Error("Cache write failed")
      })

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual([])
      // Should still work even if caching fails
    })

    it("should handle different attacker types", async () => {
      // Arrange
      const threatPersonas = [
        {
          attackerType: "cybercriminal" as const,
          likelihood: "high" as const,
          attackVector: "Email phishing",
          exploitableData: ["Email address"],
          attackScenario: "Send targeted phishing emails",
          preventionSteps: ["Enable 2FA"],
        },
        {
          attackerType: "scammer" as const,
          likelihood: "medium" as const,
          attackVector: "Phone call",
          exploitableData: ["Personal information"],
          attackScenario: "Impersonate trusted entity",
          preventionSteps: ["Verify identity"],
        },
        {
          attackerType: "identity_thief" as const,
          likelihood: "low" as const,
          attackVector: "Identity verification bypass",
          exploitableData: ["Financial data"],
          attackScenario: "Use stolen information",
          preventionSteps: ["Monitor credit reports"],
        },
        {
          attackerType: "stalker" as const,
          likelihood: "medium" as const,
          attackVector: "Social media stalking",
          exploitableData: ["Location data"],
          attackScenario: "Track movements",
          preventionSteps: ["Limit location sharing"],
        },
        {
          attackerType: "social_engineer" as const,
          likelihood: "high" as const,
          attackVector: "Social engineering",
          exploitableData: ["Personal information"],
          attackScenario: "Build trust to extract information",
          preventionSteps: ["Be cautious of requests"],
        },
      ]

      mockGenerateText.mockResolvedValue(JSON.stringify(threatPersonas))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual(threatPersonas)
      expect(data.threatPersonas.length).toBe(5)
    })

    it("should handle different likelihood levels", async () => {
      // Arrange
      const threatPersonas = [
        {
          attackerType: "cybercriminal" as const,
          likelihood: "critical" as const,
          attackVector: "Email phishing",
          exploitableData: ["Email address"],
          attackScenario: "Send targeted phishing emails",
          preventionSteps: ["Enable 2FA"],
        },
        {
          attackerType: "scammer" as const,
          likelihood: "high" as const,
          attackVector: "Phone call",
          exploitableData: ["Personal information"],
          attackScenario: "Impersonate trusted entity",
          preventionSteps: ["Verify identity"],
        },
        {
          attackerType: "identity_thief" as const,
          likelihood: "medium" as const,
          attackVector: "Identity verification bypass",
          exploitableData: ["Financial data"],
          attackScenario: "Use stolen information",
          preventionSteps: ["Monitor credit reports"],
        },
        {
          attackerType: "stalker" as const,
          likelihood: "low" as const,
          attackVector: "Social media stalking",
          exploitableData: ["Location data"],
          attackScenario: "Track movements",
          preventionSteps: ["Limit location sharing"],
        },
      ]

      mockGenerateText.mockResolvedValue(JSON.stringify(threatPersonas))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual(threatPersonas)
      expect(data.threatPersonas.length).toBe(4)
    })

    it("should handle high-risk scenarios correctly", async () => {
      // Arrange
      const highRiskPersonas = [
        {
          attackerType: "cybercriminal" as const,
          likelihood: "critical" as const,
          attackVector: "Email phishing with personalized content",
          exploitableData: ["Email address", "Name", "Breach data", "Financial data"],
          attackScenario: "Send highly targeted phishing emails using all available personal information",
          preventionSteps: ["Enable 2FA", "Use unique passwords", "Be extremely cautious of suspicious emails", "Monitor financial accounts"],
        },
        {
          attackerType: "identity_thief" as const,
          likelihood: "high" as const,
          attackVector: "Identity verification bypass",
          exploitableData: ["Personal information", "Financial data", "Security questions"],
          attackScenario: "Use comprehensive stolen personal information to impersonate the victim",
          preventionSteps: ["Monitor credit reports", "Use identity monitoring services", "Secure personal documents", "Enable fraud alerts"],
        },
      ]

      mockGenerateText.mockResolvedValue(JSON.stringify(highRiskPersonas))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: { ...testData.breachData, totalExposures: 10, sensitiveDataExposed: true },
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual(highRiskPersonas)
      expect(data.riskSummary).toBe("Identified 2 potential attack vectors")
    })

    it("should handle low-risk scenarios correctly", async () => {
      // Arrange
      const lowRiskPersonas = [
        {
          attackerType: "scammer" as const,
          likelihood: "low" as const,
          attackVector: "Generic phishing",
          exploitableData: ["Email address"],
          attackScenario: "Send generic phishing emails",
          preventionSteps: ["Enable 2FA", "Use spam filters"],
        },
      ]

      mockGenerateText.mockResolvedValue(JSON.stringify(lowRiskPersonas))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: { totalExposures: 0, sensitiveDataExposed: false },
        socialPlatforms: [],
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual(lowRiskPersonas)
      expect(data.riskSummary).toBe("Identified 1 potential attack vectors")
    })

    it("should include comprehensive attack vectors", async () => {
      // Arrange
      const threatPersonas = [
        {
          attackerType: "cybercriminal" as const,
          likelihood: "high" as const,
          attackVector: "Email phishing with personalized content",
          exploitableData: ["Email address", "Name", "Breach data"],
          attackScenario: "Send targeted phishing emails using exposed personal information",
          preventionSteps: ["Enable 2FA", "Use unique passwords", "Be cautious of suspicious emails"],
        },
        {
          attackerType: "social_engineer" as const,
          likelihood: "medium" as const,
          attackVector: "Social media reconnaissance",
          exploitableData: ["Social media profiles", "Personal information", "Location data"],
          attackScenario: "Gather information from social media to build trust and extract sensitive information",
          preventionSteps: ["Limit personal information sharing", "Be cautious of new connections", "Verify requests"],
        },
      ]

      mockGenerateText.mockResolvedValue(JSON.stringify(threatPersonas))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual(threatPersonas)
      
      // Check attack vectors are comprehensive
      const attackVectors = data.threatPersonas.map((tp: any) => tp.attackVector)
      expect(attackVectors).toContain("Email phishing with personalized content")
      expect(attackVectors).toContain("Social media reconnaissance")
    })

    it("should include comprehensive prevention steps", async () => {
      // Arrange
      const threatPersonas = [
        {
          attackerType: "cybercriminal" as const,
          likelihood: "high" as const,
          attackVector: "Email phishing",
          exploitableData: ["Email address"],
          attackScenario: "Send targeted phishing emails",
          preventionSteps: ["Enable 2FA", "Use unique passwords", "Be cautious of suspicious emails", "Install security software"],
        },
      ]

      mockGenerateText.mockResolvedValue(JSON.stringify(threatPersonas))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual(threatPersonas)
      
      // Check prevention steps are comprehensive
      const preventionSteps = data.threatPersonas[0].preventionSteps
      expect(preventionSteps).toContain("Enable 2FA")
      expect(preventionSteps).toContain("Use unique passwords")
      expect(preventionSteps).toContain("Be cautious of suspicious emails")
      expect(preventionSteps).toContain("Install security software")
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

    it("should handle missing breach data", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify([]))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual([])
    })

    it("should handle missing social platforms data", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify([]))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual([])
    })

    it("should respect cache TTL settings", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify([]))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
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
      mockGenerateText.mockResolvedValue(JSON.stringify([]))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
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

    it("should handle exploitable data correctly", async () => {
      // Arrange
      const threatPersonas = [
        {
          attackerType: "cybercriminal" as const,
          likelihood: "high" as const,
          attackVector: "Email phishing",
          exploitableData: ["Email address", "Name", "Breach data", "Financial data", "Location data"],
          attackScenario: "Send targeted phishing emails using all available personal information",
          preventionSteps: ["Enable 2FA", "Use unique passwords"],
        },
      ]

      mockGenerateText.mockResolvedValue(JSON.stringify(threatPersonas))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual(threatPersonas)
      
      // Check exploitable data is comprehensive
      const exploitableData = data.threatPersonas[0].exploitableData
      expect(exploitableData).toContain("Email address")
      expect(exploitableData).toContain("Name")
      expect(exploitableData).toContain("Breach data")
      expect(exploitableData).toContain("Financial data")
      expect(exploitableData).toContain("Location data")
    })

    it("should handle attack scenarios correctly", async () => {
      // Arrange
      const threatPersonas = [
        {
          attackerType: "cybercriminal" as const,
          likelihood: "high" as const,
          attackVector: "Email phishing",
          exploitableData: ["Email address"],
          attackScenario: "Send highly sophisticated targeted phishing emails using comprehensive personal information to trick the victim into revealing sensitive credentials",
          preventionSteps: ["Enable 2FA", "Use unique passwords"],
        },
      ]

      mockGenerateText.mockResolvedValue(JSON.stringify(threatPersonas))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        email: testData.userProfile.email,
        name: testData.userProfile.name,
        breaches: testData.breachData,
        socialPlatforms: testData.socialData.platforms,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.threatPersonas).toEqual(threatPersonas)
      
      // Check attack scenario is detailed and realistic
      const attackScenario = data.threatPersonas[0].attackScenario
      expect(attackScenario).toContain("targeted")
      expect(attackScenario).toContain("personal information")
      expect(attackScenario).toContain("sensitive credentials")
    })
  })
})