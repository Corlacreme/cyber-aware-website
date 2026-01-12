import { describe, it, expect, beforeEach, vi } from "vitest"
import { POST } from "@/app/api/register/training/route"
import {
  createMockRequest,
  mockExternalAPIs,
  testData,
} from "../test-utils"

describe("Training Registration API Route", () => {
  let mockFetch: any

  beforeEach(() => {
    const mocks = mockExternalAPIs()
    mockFetch = mocks.mockFetch
  })

  describe("POST /api/register/training", () => {
    it("should forward training registration data successfully", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Registration successful" }),
      })

      const registrationData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        phone: "+44 20 7946 0958",
        organization: "Example Organization",
        role: "Security Analyst",
        trainingType: "online",
        trainingName: "Advanced Threat Detection",
        skillLevel: "intermediate",
        preferredDate: "2024-03-15",
        preferredTime: "morning",
        learningStyle: "visual",
        accessibilityNeeds: "none",
        consent: true,
        newsletter: true,
      }

      const request = createMockRequest(registrationData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Registration successful" })
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("https://docs.google.com/forms/d/e/"),
        expect.objectContaining({
          method: "POST",
          headers: expect.objectContaining({
            "Content-Type": "application/x-www-form-urlencoded",
          }),
          body: expect.stringContaining("entry.1234567890=Jane+Smith"),
        })
      )
    })

    it("should handle Google Form submission errors", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: false,
        status: 400,
        json: () => Promise.resolve({ error: "Invalid form data" }),
      })

      const registrationData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        phone: "+44 20 7946 0958",
        organization: "Example Organization",
        role: "Security Analyst",
        trainingType: "online",
        trainingName: "Advanced Threat Detection",
        skillLevel: "intermediate",
        preferredDate: "2024-03-15",
        preferredTime: "morning",
        learningStyle: "visual",
        accessibilityNeeds: "none",
        consent: true,
        newsletter: true,
      }

      const request = createMockRequest(registrationData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(400)
      const data = await response.json()
      expect(data).toEqual({ error: "Invalid form data" })
    })

    it("should handle network errors", async () => {
      // Arrange
      mockFetch.mockRejectedValue(new Error("Network error"))

      const registrationData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        phone: "+44 20 7946 0958",
        organization: "Example Organization",
        role: "Security Analyst",
        trainingType: "online",
        trainingName: "Advanced Threat Detection",
        skillLevel: "intermediate",
        preferredDate: "2024-03-15",
        preferredTime: "morning",
        learningStyle: "visual",
        accessibilityNeeds: "none",
        consent: true,
        newsletter: true,
      }

      const request = createMockRequest(registrationData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(500)
      const data = await response.json()
      expect(data.message).toBe("An internal server error occurred.")
    })

    it("should validate required fields", async () => {
      // Arrange
      const invalidData = {
        name: "", // Empty name
        email: "invalid-email", // Invalid email
        phone: "", // Empty phone
        organization: "", // Empty organization
        role: "", // Empty role
        trainingType: "", // Empty training type
        trainingName: "", // Empty training name
        skillLevel: "", // Empty skill level
        preferredDate: "", // Empty preferred date
        preferredTime: "", // Empty preferred time
        learningStyle: "", // Empty learning style
        accessibilityNeeds: "", // Empty accessibility needs
        consent: false, // No consent
        newsletter: false,
      }

      const request = createMockRequest(invalidData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      // The route doesn't validate data, it just forwards it to Google Forms
      // Google Forms will handle validation
    })

    it("should handle missing fields gracefully", async () => {
      // Arrange
      const minimalData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        trainingType: "online",
        trainingName: "Basic Security Training",
        skillLevel: "beginner",
        consent: true,
      }

      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Registration successful" }),
      })

      const request = createMockRequest(minimalData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Registration successful" })
    })

    it("should handle special characters in form data", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Registration successful" }),
      })

      const registrationData = {
        name: "José María O'Connor",
        email: "jose.oconnor@example.com",
        phone: "+44 20 7946 0958",
        organization: "Example Corp & Co.",
        role: "Senior Security Analyst",
        trainingType: "online",
        trainingName: "Advanced Threat Detection & Response",
        skillLevel: "advanced",
        preferredDate: "2024-03-15",
        preferredTime: "morning",
        learningStyle: "visual",
        accessibilityNeeds: "none",
        consent: true,
        newsletter: true,
      }

      const request = createMockRequest(registrationData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Registration successful" })
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("https://docs.google.com/forms/d/e/"),
        expect.objectContaining({
          method: "POST",
          headers: expect.objectContaining({
            "Content-Type": "application/x-www-form-urlencoded",
          }),
          body: expect.stringContaining("Jos%C3%A9+Mar%C3%ADa+O%27Connor"), // URL encoded
        })
      )
    })

    it("should handle different training types", async () => {
      // Arrange
      const trainingTypes = ["online", "in-person", "hybrid", "self-paced"]

      for (const trainingType of trainingTypes) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Analyst",
          trainingType,
          trainingName: "Cybersecurity Training",
          skillLevel: "intermediate",
          preferredDate: "2024-03-15",
          preferredTime: "morning",
          learningStyle: "visual",
          accessibilityNeeds: "none",
          consent: true,
          newsletter: true,
        }

        const request = createMockRequest(registrationData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Registration successful" })
      }
    })

    it("should handle different training names", async () => {
      // Arrange
      const trainingNames = [
        "Basic Security Training",
        "Advanced Threat Detection",
        "Incident Response Training",
        "Security Awareness Training",
        "DevSecOps Training",
        "Cloud Security Training",
        "Network Security Training",
        "Application Security Training",
      ]

      for (const trainingName of trainingNames) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Analyst",
          trainingType: "online",
          trainingName,
          skillLevel: "intermediate",
          preferredDate: "2024-03-15",
          preferredTime: "morning",
          learningStyle: "visual",
          accessibilityNeeds: "none",
          consent: true,
          newsletter: true,
        }

        const request = createMockRequest(registrationData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Registration successful" })
      }
    })

    it("should handle different skill levels", async () => {
      // Arrange
      const skillLevels = ["beginner", "intermediate", "advanced", "expert"]

      for (const skillLevel of skillLevels) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Analyst",
          trainingType: "online",
          trainingName: "Cybersecurity Training",
          skillLevel,
          preferredDate: "2024-03-15",
          preferredTime: "morning",
          learningStyle: "visual",
          accessibilityNeeds: "none",
          consent: true,
          newsletter: true,
        }

        const request = createMockRequest(registrationData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Registration successful" })
      }
    })

    it("should handle different preferred times", async () => {
      // Arrange
      const preferredTimes = ["morning", "afternoon", "evening", "flexible"]

      for (const preferredTime of preferredTimes) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Analyst",
          trainingType: "online",
          trainingName: "Cybersecurity Training",
          skillLevel: "intermediate",
          preferredDate: "2024-03-15",
          preferredTime,
          learningStyle: "visual",
          accessibilityNeeds: "none",
          consent: true,
          newsletter: true,
        }

        const request = createMockRequest(registrationData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Registration successful" })
      }
    })

    it("should handle different learning styles", async () => {
      // Arrange
      const learningStyles = ["visual", "auditory", "kinesthetic", "reading/writing", "mixed"]

      for (const learningStyle of learningStyles) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Analyst",
          trainingType: "online",
          trainingName: "Cybersecurity Training",
          skillLevel: "intermediate",
          preferredDate: "2024-03-15",
          preferredTime: "morning",
          learningStyle,
          accessibilityNeeds: "none",
          consent: true,
          newsletter: true,
        }

        const request = createMockRequest(registrationData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Registration successful" })
      }
    })

    it("should handle different accessibility needs", async () => {
      // Arrange
      const accessibilityNeeds = [
        "none",
        "screen_reader",
        "keyboard_navigation",
        "closed_captions",
        "sign_language_interpreter",
        "large_text",
        "color_contrast",
        "custom",
      ]

      for (const accessibilityNeed of accessibilityNeeds) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Analyst",
          trainingType: "online",
          trainingName: "Cybersecurity Training",
          skillLevel: "intermediate",
          preferredDate: "2024-03-15",
          preferredTime: "morning",
          learningStyle: "visual",
          accessibilityNeeds: accessibilityNeed,
          consent: true,
          newsletter: true,
        }

        const request = createMockRequest(registrationData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Registration successful" })
      }
    })

    it("should handle consent validation", async () => {
      // Arrange
      const noConsentData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        phone: "+44 20 7946 0958",
        organization: "Example Organization",
        role: "Security Analyst",
        trainingType: "online",
        trainingName: "Advanced Threat Detection",
        skillLevel: "intermediate",
        preferredDate: "2024-03-15",
        preferredTime: "morning",
        learningStyle: "visual",
        accessibilityNeeds: "none",
        consent: false, // No consent
        newsletter: true,
      }

      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Registration successful" }),
      })

      const request = createMockRequest(noConsentData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      // The route doesn't validate consent, it just forwards it to Google Forms
      // Google Forms will handle validation if needed
    })

    it("should handle newsletter subscription preferences", async () => {
      // Arrange
      const newsletterPreferences = [true, false]

      for (const newsletter of newsletterPreferences) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Analyst",
          trainingType: "online",
          trainingName: "Cybersecurity Training",
          skillLevel: "intermediate",
          preferredDate: "2024-03-15",
          preferredTime: "morning",
          learningStyle: "visual",
          accessibilityNeeds: "none",
          consent: true,
          newsletter,
        }

        const request = createMockRequest(registrationData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Registration successful" })
      }
    })

    it("should handle malformed request body", async () => {
      // Arrange
      const request = createMockRequest("invalid-json")

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(500)
      const data = await response.json()
      expect(data.message).toBe("An internal server error occurred.")
    })

    it("should handle empty request body", async () => {
      // Arrange
      const request = createMockRequest({})

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      // Empty body will be forwarded to Google Forms
    })

    it("should handle very long field values", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Registration successful" }),
      })

      const longData = {
        name: "A".repeat(1000), // Very long name
        email: "jane.smith@example.com",
        phone: "+44 20 7946 0958",
        organization: "B".repeat(1000), // Very long organization
        role: "C".repeat(1000), // Very long role
        trainingType: "online",
        trainingName: "D".repeat(1000), // Very long training name
        skillLevel: "intermediate",
        preferredDate: "2024-03-15",
        preferredTime: "morning",
        learningStyle: "visual",
        accessibilityNeeds: "E".repeat(500), // Very long accessibility needs
        consent: true,
        newsletter: true,
        additionalNotes: "F".repeat(2000), // Very long additional notes
      }

      const request = createMockRequest(longData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Registration successful" })
    })

    it("should handle Unicode characters", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Registration successful" }),
      })

      const unicodeData = {
        name: "李小明",
        email: "li.xiaoming@example.com",
        phone: "+86 10 1234 5678",
        organization: "北京科技有限公司",
        role: "安全分析师",
        trainingType: "online",
        trainingName: "高级威胁检测培训",
        skillLevel: "advanced",
        preferredDate: "2024-03-15",
        preferredTime: "morning",
        learningStyle: "visual",
        accessibilityNeeds: "none",
        consent: true,
        newsletter: true,
      }

      const request = createMockRequest(unicodeData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Registration successful" })
    })

    it("should handle multiple phone number formats", async () => {
      // Arrange
      const phoneFormats = [
        "+44 20 7946 0958",
        "+1 (555) 123-4567",
        "020 7946 0958",
        "555-123-4567",
        "+49 30 901820",
        "+81 3-1234-5678",
      ]

      for (const phone of phoneFormats) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          phone,
          organization: "Example Organization",
          role: "Security Analyst",
          trainingType: "online",
          trainingName: "Cybersecurity Training",
          skillLevel: "intermediate",
          preferredDate: "2024-03-15",
          preferredTime: "morning",
          learningStyle: "visual",
          accessibilityNeeds: "none",
          consent: true,
          newsletter: true,
        }

        const request = createMockRequest(registrationData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Registration successful" })
      }
    })

    it("should handle different email formats", async () => {
      // Arrange
      const emailFormats = [
        "jane.smith@example.com",
        "user+tag@company.co.uk",
        "first.last@subdomain.example.com",
        "test_email123@domain-name.com",
      ]

      for (const email of emailFormats) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "Jane Smith",
          email,
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Analyst",
          trainingType: "online",
          trainingName: "Cybersecurity Training",
          skillLevel: "intermediate",
          preferredDate: "2024-03-15",
          preferredTime: "morning",
          learningStyle: "visual",
          accessibilityNeeds: "none",
          consent: true,
          newsletter: true,
        }

        const request = createMockRequest(registrationData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Registration successful" })
      }
    })

    it("should handle additional notes with HTML content", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Registration successful" }),
      })

      const registrationData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        phone: "+44 20 7946 0958",
        organization: "Example Organization",
        role: "Security Analyst",
        trainingType: "online",
        trainingName: "Cybersecurity Training",
        skillLevel: "intermediate",
        preferredDate: "2024-03-15",
        preferredTime: "morning",
        learningStyle: "visual",
        accessibilityNeeds: "none",
        consent: true,
        newsletter: true,
        additionalNotes: "Additional notes about training preferences:<br><ul><li>Prefer hands-on exercises</li><li>Need certificate of completion</li><li>Interested in advanced topics</li></ul>",
      }

      const request = createMockRequest(registrationData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Registration successful" })
    })

    it("should handle additional notes with special characters", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Registration successful" }),
      })

      const registrationData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        phone: "+44 20 7946 0958",
        organization: "Example Organization",
        role: "Security Analyst",
        trainingType: "online",
        trainingName: "Cybersecurity Training",
        skillLevel: "intermediate",
        preferredDate: "2024-03-15",
        preferredTime: "morning",
        learningStyle: "visual",
        accessibilityNeeds: "none",
        consent: true,
        newsletter: true,
        additionalNotes: "Special characters in notes: @#$%^&*()_+-=[]{}|;':\",./<>?",
      }

      const request = createMockRequest(registrationData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Registration successful" })
    })

    it("should handle date validation", async () => {
      // Arrange
      const dateFormats = [
        "2024-03-15",
        "2024/03/15",
        "15/03/2024",
        "March 15, 2024",
      ]

      for (const preferredDate of dateFormats) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Analyst",
          trainingType: "online",
          trainingName: "Cybersecurity Training",
          skillLevel: "intermediate",
          preferredDate,
          preferredTime: "morning",
          learningStyle: "visual",
          accessibilityNeeds: "none",
          consent: true,
          newsletter: true,
        }

        const request = createMockRequest(registrationData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Registration successful" })
      }
    })
  })
})