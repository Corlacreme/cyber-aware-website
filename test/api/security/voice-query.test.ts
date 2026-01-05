import { describe, it, expect, beforeEach, vi } from "vitest"
import { POST } from "@/app/api/security/voice-query/route"
import {
  createMockRequest,
  mockLLMService,
  mockCacheService,
  mockErrorManager,
  testData,
  assertions,
} from "../test-utils"

describe("Voice Query API Route", () => {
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

  describe("POST /api/security/voice-query", () => {
    it("should process voice query successfully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Here is your security information",
        followUpQuestions: ["Do you need more details?"],
        actionItems: ["Enable 2FA", "Change passwords"],
      }))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "How do I check my email security?",
        userProfile: testData.userProfile,
        conversationHistory: [],
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      assertions.expectValidResponse(data)
      expect(data.voiceResponse).toBeDefined()
      expect(data.queryAnalysis).toBeDefined()
      expect(data.queryProcessed).toBeDefined()
    })

    it("should analyze query type correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Security check response",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const securityCheckQuery = "Can you check my email for breaches?"
      const request = createMockRequest({
        query: securityCheckQuery,
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis).toBeDefined()
      expect(data.queryAnalysis.queryType).toBe("security_check")
      expect(data.queryAnalysis.urgency).toBe("low")
      expect(data.queryAnalysis.intent).toContain("check")
    })

    it("should handle advice queries correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Here is security advice",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const adviceQuery = "What security advice do you have for me?"
      const request = createMockRequest({
        query: adviceQuery,
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis.queryType).toBe("advice")
      expect(data.queryAnalysis.urgency).toBe("low")
    })

    it("should handle explanation queries correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Here is an explanation",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const explanationQuery = "What is two-factor authentication?"
      const request = createMockRequest({
        query: explanationQuery,
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis.queryType).toBe("explanation")
      expect(data.queryAnalysis.urgency).toBe("low")
    })

    it("should handle emergency queries correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Emergency response",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const emergencyQuery = "I think my account was hacked, what should I do?"
      const request = createMockRequest({
        query: emergencyQuery,
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis.queryType).toBe("emergency")
      expect(data.queryAnalysis.urgency).toBe("critical")
      expect(data.voiceResponse.shouldEscalate).toBe(true)
    })

    it("should handle general queries correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "General response",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const generalQuery = "What time is it?"
      const request = createMockRequest({
        query: generalQuery,
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis.queryType).toBe("general")
      expect(data.queryAnalysis.urgency).toBe("low")
    })

    it("should extract entities correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Entity response",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const entityQuery = "How do I secure my email and password?"
      const request = createMockRequest({
        query: entityQuery,
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis.entities).toContain("email")
      expect(data.queryAnalysis.entities).toContain("password")
    })

    it("should handle urgency levels correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Urgency response",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const urgentQueries = [
        { query: "I need help urgently with my security", expectedUrgency: "critical" },
        { query: "This is an emergency", expectedUrgency: "critical" },
        { query: "I need help soon", expectedUrgency: "high" },
        { query: "I'm worried about my security", expectedUrgency: "high" },
        { query: "Can you help me sometime?", expectedUrgency: "medium" },
        { query: "Just curious about security", expectedUrgency: "low" },
      ]

      for (const { query, expectedUrgency } of urgentQueries) {
        const request = createMockRequest({
          query,
          userProfile: testData.userProfile,
        })

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data.queryAnalysis.urgency).toBe(expectedUrgency)
      }
    })

    it("should handle LLM service errors gracefully", async () => {
      // Arrange
      mockGenerateText.mockRejectedValue(new Error("LLM service unavailable"))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "How do I check my security?",
        userProfile: testData.userProfile,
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
        voiceResponse: {
          response: "Cached response",
          followUpQuestions: [],
          actionItems: [],
          shouldEscalate: false,
          confidence: 0.9,
        },
        queryAnalysis: {
          queryType: "security_check",
          urgency: "low",
          intent: "check security",
          entities: ["email"],
        },
        timestamp: new Date().toISOString(),
        queryProcessed: "How do I check my security?",
      }
      mockCache.get.mockReturnValue(cachedData)

      const request = createMockRequest({
        query: "How do I check my security?",
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.voiceResponse.response).toBe("Cached response")
      expect(mockGenerateText).not.toHaveBeenCalled()
    })

    it("should handle cache write failures gracefully", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Voice response",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)
      mockCache.set.mockImplementation(() => {
        throw new Error("Cache write failed")
      })

      const request = createMockRequest({
        query: "How do I check my security?",
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.voiceResponse.response).toBe("Voice response")
      // Should still work even if caching fails
    })

    it("should handle fallback responses", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue("Invalid JSON response")
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "How do I check my security?",
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.voiceResponse.response).toBeDefined()
      expect(data.voiceResponse.confidence).toBe(0.7) // Fallback confidence
    })

    it("should handle security check queries with guidance", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "I can help you check your security. For a comprehensive email breach check, please use the main chat interface where I can scan your email against 15 billion records. For immediate concerns, make sure you're using unique passwords and have two-factor authentication enabled.",
        followUpQuestions: ["Would you like to check for email breaches?", "Do you need help setting up 2FA?"],
        actionItems: ["Use main chat for detailed email breach check", "Enable 2FA on important accounts"],
      }))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "Can you check my email security?",
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis.queryType).toBe("security_check")
      expect(data.voiceResponse.actionItems).toContain("Use main chat for detailed email breach check")
      expect(data.voiceResponse.actionItems).toContain("Enable 2FA on important accounts")
    })

    it("should handle emergency queries with immediate actions", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "If you believe your accounts have been compromised, take immediate action. First, change your passwords starting with email and banking. Enable two-factor authentication. If this involves financial accounts, contact your bank immediately. For detailed help, use our main security assessment tool.",
        followUpQuestions: ["Have you noticed any suspicious activity?", "Which accounts are affected?"],
        actionItems: ["Change passwords immediately", "Contact bank if financial accounts affected", "Enable 2FA"],
      }))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "My account was hacked, what should I do?",
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis.queryType).toBe("emergency")
      expect(data.queryAnalysis.urgency).toBe("critical")
      expect(data.voiceResponse.shouldEscalate).toBe(true)
      expect(data.voiceResponse.actionItems).toContain("Change passwords immediately")
    })

    it("should handle advice queries with actionable steps", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "I'm here to help with your cybersecurity concerns. The most important steps are using unique passwords, enabling two-factor authentication, and being cautious of phishing attempts. For personalized advice based on your specific situation, please use the main chat interface.",
        followUpQuestions: ["Do you need help with password management?", "Would you like to check your current security posture?"],
        actionItems: ["Use unique passwords", "Enable 2FA", "Be cautious of phishing"],
      }))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "What security advice do you have?",
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis.queryType).toBe("advice")
      expect(data.voiceResponse.actionItems).toContain("Use unique passwords")
      expect(data.voiceResponse.actionItems).toContain("Enable 2FA")
      expect(data.voiceResponse.actionItems).toContain("Be cautious of phishing")
    })

    it("should handle explanation queries with educational content", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Two-factor authentication (2FA) is a security method that requires two different types of verification to access your accounts. This typically combines something you know (like a password) with something you have (like a phone or authenticator app). This makes it much harder for attackers to access your accounts even if they steal your password.",
        followUpQuestions: ["Would you like to set up 2FA?", "Do you need help choosing an authenticator app?"],
        actionItems: ["Download an authenticator app", "Enable 2FA on important accounts", "Keep backup codes safe"],
      }))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "What is two-factor authentication?",
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis.queryType).toBe("explanation")
      expect(data.voiceResponse.response).toContain("Two-factor authentication")
      expect(data.voiceResponse.response).toContain("security method")
    })

    it("should handle general queries with helpful guidance", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "I'm your cybersecurity assistant. I can help you check for email breaches, analyze your social media privacy, and provide personalized security advice. What specific security concern would you like help with today?",
        followUpQuestions: ["Would you like to check for email breaches?", "Do you need help with social media privacy?", "Are you concerned about any specific security threats?"],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "What can you help me with?",
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis.queryType).toBe("general")
      expect(data.voiceResponse.response).toContain("cybersecurity assistant")
      expect(data.voiceResponse.response).toContain("email breaches")
      expect(data.voiceResponse.response).toContain("social media privacy")
    })

    it("should validate query parameter", async () => {
      // Arrange
      mockErrorManager.createValidationError.mockReturnValue({
        message: "Voice query is required",
        status: 400,
      })

      const request = createMockRequest({})

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBe("Voice query is required")
    })

    it("should handle invalid query type", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Invalid query response",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: 123, // Invalid type
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data.error).toBeDefined()
    })

    it("should handle conversation history", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Response with context",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const conversationHistory = [
        "Previous question",
        "Previous response",
        "Another question",
      ]

      const request = createMockRequest({
        query: "Follow-up question",
        userProfile: testData.userProfile,
        conversationHistory,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis).toBeDefined()
      // The LLM should have access to conversation history for context
    })

    it("should handle user profile context", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Personalized response",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "How secure am I?",
        userProfile: {
          email: testData.userProfile.email,
          name: testData.userProfile.name,
          riskLevel: "medium",
          recentFindings: { breaches: 2, socialExposure: "moderate" },
        },
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.queryAnalysis).toBeDefined()
      // The LLM should have access to user profile for personalized responses
    })

    it("should respect cache TTL settings", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Voice response",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "How do I check my security?",
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      expect(mockCache.set).toHaveBeenCalledWith(
        expect.any(String),
        expect.any(Object),
        expect.objectContaining({ customTTL: 300000 }) // 5 minutes
      )
    })

    it("should include metadata in response", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Voice response",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "How do I check my security?",
        userProfile: testData.userProfile,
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

    it("should handle missing user profile", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Response without profile",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "How do I check my security?",
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.voiceResponse.response).toBeDefined()
      // Should work without user profile
    })

    it("should handle confidence scoring", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Confident response",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const request = createMockRequest({
        query: "How do I check my security?",
        userProfile: testData.userProfile,
      })

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.voiceResponse.confidence).toBeDefined()
      expect(typeof data.voiceResponse.confidence).toBe("number")
      expect(data.voiceResponse.confidence).toBeGreaterThanOrEqual(0)
      expect(data.voiceResponse.confidence).toBeLessThanOrEqual(1)
    })

    it("should handle shouldEscalate flag correctly", async () => {
      // Arrange
      mockGenerateText.mockResolvedValue(JSON.stringify({
        response: "Emergency response",
        followUpQuestions: [],
        actionItems: [],
      }))
      mockCache.get.mockReturnValue(null)

      const emergencyRequest = createMockRequest({
        query: "I think my account was hacked, what should I do?",
        userProfile: testData.userProfile,
      })

      const normalRequest = createMockRequest({
        query: "What is cybersecurity?",
        userProfile: testData.userProfile,
      })

      // Act
      const emergencyResponse = await POST(emergencyRequest)
      const normalResponse = await POST(normalRequest)

      // Assert
      expect(emergencyResponse.status).toBe(200)
      expect(normalResponse.status).toBe(200)

      const emergencyData = await emergencyResponse.json()
      const normalData = await normalResponse.json()

      expect(emergencyData.voiceResponse.shouldEscalate).toBe(true)
      expect(normalData.voiceResponse.shouldEscalate).toBe(false)
    })
  })
})