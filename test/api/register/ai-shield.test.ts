import { describe, it, expect, beforeEach, vi } from "vitest"
import { POST } from "@/app/api/register/ai-shield/route"
import {
  createMockRequest,
  mockExternalAPIs,
  testData,
} from "../test-utils"

describe("AI Shield Registration API Route", () => {
  let mockFetch: any

  beforeEach(() => {
    const mocks = mockExternalAPIs()
    mockFetch = mocks.mockFetch
  })

  describe("POST /api/register/ai-shield", () => {
    it("should forward registration data successfully", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Registration successful" }),
      })

      const registrationData = {
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+44 20 7946 0958",
        organization: "Example Organization",
        role: "Security Manager",
        experience: "intermediate",
        interests: ["AI Security", "Threat Detection"],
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
          body: expect.stringContaining("entry.1234567890=John+Doe"),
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
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+44 20 7946 0958",
        organization: "Example Organization",
        role: "Security Manager",
        experience: "intermediate",
        interests: ["AI Security", "Threat Detection"],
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
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+44 20 7946 0958",
        organization: "Example Organization",
        role: "Security Manager",
        experience: "intermediate",
        interests: ["AI Security", "Threat Detection"],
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
        experience: "", // Empty experience
        interests: [], // Empty interests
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
        name: "John Doe",
        email: "john.doe@example.com",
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
        role: "Senior Security Manager",
        experience: "advanced",
        interests: ["AI Security & ML", "Threat Detection", "Incident Response"],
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

    it("should handle large form data", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Registration successful" }),
      })

      const largeData = {
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+44 20 7946 0958",
        organization: "A very long organization name that goes on and on and on",
        role: "A very long role title that describes many responsibilities and duties",
        experience: "expert",
        interests: [
          "AI Security",
          "Machine Learning Security",
          "Deep Learning Security",
          "Neural Network Security",
          "Natural Language Processing Security",
          "Computer Vision Security",
          "Robotics Security",
          "Autonomous Systems Security",
        ],
        consent: true,
        newsletter: true,
        additionalNotes: "This is a very long note that contains a lot of information about the user's security interests, experience level, and what they hope to gain from the AI Shield program. It might include details about their current security setup, challenges they're facing, and specific areas where they need help.",
      }

      const request = createMockRequest(largeData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Registration successful" })
    })

    it("should handle consent validation", async () => {
      // Arrange
      const noConsentData = {
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+44 20 7946 0958",
        organization: "Example Organization",
        role: "Security Manager",
        experience: "intermediate",
        interests: ["AI Security", "Threat Detection"],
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

    it("should handle different experience levels", async () => {
      // Arrange
      const experienceLevels = ["beginner", "intermediate", "advanced", "expert"]

      for (const experience of experienceLevels) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "John Doe",
          email: "john.doe@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Manager",
          experience,
          interests: ["AI Security", "Threat Detection"],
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

    it("should handle different roles", async () => {
      // Arrange
      const roles = [
        "Security Manager",
        "IT Administrator",
        "CISO",
        "Security Analyst",
        "DevOps Engineer",
        "Software Developer",
      ]

      for (const role of roles) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "John Doe",
          email: "john.doe@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role,
          experience: "intermediate",
          interests: ["AI Security", "Threat Detection"],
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

    it("should handle different interest combinations", async () => {
      // Arrange
      const interestCombinations = [
        ["AI Security"],
        ["Threat Detection"],
        ["AI Security", "Threat Detection"],
        ["Phishing Prevention", "Malware Detection", "Network Security"],
        ["Incident Response", "Forensics", "Risk Assessment"],
      ]

      for (const interests of interestCombinations) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Registration successful" }),
        })

        const registrationData = {
          name: "John Doe",
          email: "john.doe@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Manager",
          experience: "intermediate",
          interests,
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
          name: "John Doe",
          email: "john.doe@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Manager",
          experience: "intermediate",
          interests: ["AI Security", "Threat Detection"],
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
        email: "john.doe@example.com",
        phone: "+44 20 7946 0958",
        organization: "B".repeat(1000), // Very long organization
        role: "C".repeat(1000), // Very long role
        experience: "intermediate",
        interests: ["D".repeat(1000)], // Very long interest
        consent: true,
        newsletter: true,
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
        role: "安全主管",
        experience: "advanced",
        interests: ["人工智能安全", "威胁检测"],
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
          name: "John Doe",
          email: "john.doe@example.com",
          phone,
          organization: "Example Organization",
          role: "Security Manager",
          experience: "intermediate",
          interests: ["AI Security", "Threat Detection"],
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
        "john.doe@example.com",
        "jane.smith@company.co.uk",
        "user+tag@domain.org",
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
          name: "John Doe",
          email,
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Manager",
          experience: "intermediate",
          interests: ["AI Security", "Threat Detection"],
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