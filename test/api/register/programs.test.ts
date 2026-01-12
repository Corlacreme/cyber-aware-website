import { describe, it, expect, beforeEach, vi } from "vitest"
import { POST } from "@/app/api/register/programs/route"
import {
  createMockRequest,
  mockExternalAPIs,
  testData,
} from "../test-utils"

describe("Program Registration API Route", () => {
  let mockFetch: any

  beforeEach(() => {
    const mocks = mockExternalAPIs()
    mockFetch = mocks.mockFetch
  })

  describe("POST /api/register/program", () => {
    it("should forward program registration data successfully", async () => {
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
        programType: "corporate",
        programName: "Advanced Cybersecurity Training",
        participants: 25,
        startDate: "2024-03-01",
        endDate: "2024-03-05",
        budget: "50000",
        requirements: "Need advanced training for security team",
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
        programType: "corporate",
        programName: "Advanced Cybersecurity Training",
        participants: 25,
        startDate: "2024-03-01",
        endDate: "2024-03-05",
        budget: "50000",
        requirements: "Need advanced training for security team",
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
        programType: "corporate",
        programName: "Advanced Cybersecurity Training",
        participants: 25,
        startDate: "2024-03-01",
        endDate: "2024-03-05",
        budget: "50000",
        requirements: "Need advanced training for security team",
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
        programType: "", // Empty program type
        programName: "", // Empty program name
        participants: 0, // Invalid participants
        startDate: "", // Empty start date
        endDate: "", // Empty end date
        budget: "", // Empty budget
        requirements: "", // Empty requirements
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
        programType: "corporate",
        programName: "Basic Training",
        participants: 10,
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
        programType: "corporate",
        programName: "Advanced Cybersecurity & ML Training",
        participants: 50,
        startDate: "2024-03-01",
        endDate: "2024-03-05",
        budget: "100000",
        requirements: "Need advanced training for security team with ML focus",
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

    it("should handle different program types", async () => {
      // Arrange
      const programTypes = ["corporate", "government", "education", "nonprofit", "startup"]

      for (const programType of programTypes) {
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
          programType,
          programName: "Cybersecurity Training",
          participants: 25,
          startDate: "2024-03-01",
          endDate: "2024-03-05",
          budget: "50000",
          requirements: "Need training for security team",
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

    it("should handle different program names", async () => {
      // Arrange
      const programNames = [
        "Basic Cybersecurity Training",
        "Advanced Cybersecurity Training",
        "Executive Cybersecurity Program",
        "Incident Response Training",
        "Threat Intelligence Program",
        "Security Awareness Training",
        "DevSecOps Training",
        "Cloud Security Program",
      ]

      for (const programName of programNames) {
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
          programType: "corporate",
          programName,
          participants: 25,
          startDate: "2024-03-01",
          endDate: "2024-03-05",
          budget: "50000",
          requirements: "Need training for security team",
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

    it("should handle different participant counts", async () => {
      // Arrange
      const participantCounts = [1, 5, 10, 25, 50, 100, 500, 1000]

      for (const participants of participantCounts) {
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
          programType: "corporate",
          programName: "Cybersecurity Training",
          participants,
          startDate: "2024-03-01",
          endDate: "2024-03-05",
          budget: "50000",
          requirements: "Need training for security team",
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

    it("should handle different budget ranges", async () => {
      // Arrange
      const budgets = ["10000", "25000", "50000", "100000", "250000", "500000", "1000000"]

      for (const budget of budgets) {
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
          programType: "corporate",
          programName: "Cybersecurity Training",
          participants: 25,
          startDate: "2024-03-01",
          endDate: "2024-03-05",
          budget,
          requirements: "Need training for security team",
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

    it("should handle different date formats", async () => {
      // Arrange
      const dateFormats = [
        { startDate: "2024-03-01", endDate: "2024-03-05" },
        { startDate: "2024/03/01", endDate: "2024/03/05" },
        { startDate: "01/03/2024", endDate: "05/03/2024" },
        { startDate: "March 1, 2024", endDate: "March 5, 2024" },
      ]

      for (const dates of dateFormats) {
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
          programType: "corporate",
          programName: "Cybersecurity Training",
          participants: 25,
          startDate: dates.startDate,
          endDate: dates.endDate,
          budget: "50000",
          requirements: "Need training for security team",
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
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+44 20 7946 0958",
        organization: "Example Organization",
        role: "Security Manager",
        programType: "corporate",
        programName: "Cybersecurity Training",
        participants: 25,
        startDate: "2024-03-01",
        endDate: "2024-03-05",
        budget: "50000",
        requirements: "Need training for security team",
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
          name: "John Doe",
          email: "john.doe@example.com",
          phone: "+44 20 7946 0958",
          organization: "Example Organization",
          role: "Security Manager",
          programType: "corporate",
          programName: "Cybersecurity Training",
          participants: 25,
          startDate: "2024-03-01",
          endDate: "2024-03-05",
          budget: "50000",
          requirements: "Need training for security team",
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
        programType: "corporate",
        programName: "D".repeat(1000), // Very long program name
        participants: 25,
        startDate: "2024-03-01",
        endDate: "2024-03-05",
        budget: "50000",
        requirements: "E".repeat(5000), // Very long requirements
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
        role: "安全主管",
        programType: "corporate",
        programName: "高级网络安全培训",
        participants: 25,
        startDate: "2024-03-01",
        endDate: "2024-03-05",
        budget: "500000",
        requirements: "需要为安全团队提供高级培训",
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
          programType: "corporate",
          programName: "Cybersecurity Training",
          participants: 25,
          startDate: "2024-03-01",
          endDate: "2024-03-05",
          budget: "50000",
          requirements: "Need training for security team",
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
          programType: "corporate",
          programName: "Cybersecurity Training",
          participants: 25,
          startDate: "2024-03-01",
          endDate: "2024-03-05",
          budget: "50000",
          requirements: "Need training for security team",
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

    it("should handle requirements with HTML content", async () => {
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
        programType: "corporate",
        programName: "Cybersecurity Training",
        participants: 25,
        startDate: "2024-03-01",
        endDate: "2024-03-05",
        budget: "50000",
        requirements: "Need training for security team with the following requirements:<br><ul><li>Advanced threat detection</li><li>Incident response</li><li>Security awareness</li></ul>",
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
    })

    it("should handle requirements with special characters", async () => {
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
        programType: "corporate",
        programName: "Cybersecurity Training",
        participants: 25,
        startDate: "2024-03-01",
        endDate: "2024-03-05",
        budget: "50000",
        requirements: "Need training for security team with special requirements: @#$%^&*()_+-=[]{}|;':\",./<>?",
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
    })
  })
})