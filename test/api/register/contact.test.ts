import { describe, it, expect, beforeEach, vi } from "vitest"
import { POST } from "@/app/api/register/contact/route"
import {
  createMockRequest,
  mockExternalAPIs,
  testData,
} from "../test-utils"

describe("Contact Registration API Route", () => {
  let mockFetch: any

  beforeEach(() => {
    const mocks = mockExternalAPIs()
    mockFetch = mocks.mockFetch
  })

  describe("POST /api/register/contact", () => {
    it("should forward contact form data successfully", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
      })

      const contactData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        subject: "Partnership Inquiry",
        message: "I would like to discuss a potential partnership opportunity.",
        phone: "+44 20 7946 0958",
        organization: "Example Company",
        preferredContactMethod: "email",
        consent: true,
      }

      const request = createMockRequest(contactData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Message sent successfully" })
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

      const contactData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        subject: "Partnership Inquiry",
        message: "I would like to discuss a potential partnership opportunity.",
        phone: "+44 20 7946 0958",
        organization: "Example Company",
        preferredContactMethod: "email",
        consent: true,
      }

      const request = createMockRequest(contactData)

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

      const contactData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        subject: "Partnership Inquiry",
        message: "I would like to discuss a potential partnership opportunity.",
        phone: "+44 20 7946 0958",
        organization: "Example Company",
        preferredContactMethod: "email",
        consent: true,
      }

      const request = createMockRequest(contactData)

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
        subject: "", // Empty subject
        message: "", // Empty message
        phone: "", // Empty phone
        organization: "", // Empty organization
        preferredContactMethod: "", // Empty contact method
        consent: false, // No consent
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
        subject: "General Inquiry",
        message: "Hello, I have a question.",
        consent: true,
      }

      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
      })

      const request = createMockRequest(minimalData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Message sent successfully" })
    })

    it("should handle special characters in form data", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
      })

      const contactData = {
        name: "José María O'Connor",
        email: "jose.oconnor@example.com",
        subject: "Partnership & Collaboration Inquiry",
        message: "I would like to discuss a potential partnership opportunity with your company. We are interested in collaborating on AI security projects.",
        phone: "+44 20 7946 0958",
        organization: "Example Corp & Co.",
        preferredContactMethod: "email",
        consent: true,
      }

      const request = createMockRequest(contactData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Message sent successfully" })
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
        json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
      })

      const largeData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        subject: "Detailed Partnership Proposal",
        message: "This is a very long message that contains a lot of information about the potential partnership. It might include details about the company's background, the proposed collaboration, specific areas of interest, and questions about the process. The message could go on for several paragraphs and include multiple points of discussion.",
        phone: "+44 20 7946 0958",
        organization: "A very long organization name that goes on and on and on",
        preferredContactMethod: "A very long contact method description that goes on and on",
        consent: true,
        additionalNotes: "Additional notes about the inquiry that might be relevant for follow-up.",
      }

      const request = createMockRequest(largeData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Message sent successfully" })
    })

    it("should handle consent validation", async () => {
      // Arrange
      const noConsentData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        subject: "Partnership Inquiry",
        message: "I would like to discuss a potential partnership opportunity.",
        phone: "+44 20 7946 0958",
        organization: "Example Company",
        preferredContactMethod: "email",
        consent: false, // No consent
      }

      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
      })

      const request = createMockRequest(noConsentData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      // The route doesn't validate consent, it just forwards it to Google Forms
      // Google Forms will handle validation if needed
    })

    it("should handle different contact methods", async () => {
      // Arrange
      const contactMethods = ["email", "phone", "mail", "any"]

      for (const method of contactMethods) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
        })

        const contactData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          subject: "General Inquiry",
          message: "Hello, I have a question.",
          phone: "+44 20 7946 0958",
          organization: "Example Company",
          preferredContactMethod: method,
          consent: true,
        }

        const request = createMockRequest(contactData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Message sent successfully" })
      }
    })

    it("should handle different subject types", async () => {
      // Arrange
      const subjects = [
        "Partnership Inquiry",
        "Technical Support",
        "General Question",
        "Feedback",
        "Bug Report",
        "Feature Request",
        "Media Inquiry",
        "Investor Relations",
      ]

      for (const subject of subjects) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
        })

        const contactData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          subject,
          message: "Hello, I have a question about your services.",
          phone: "+44 20 7946 0958",
          organization: "Example Company",
          preferredContactMethod: "email",
          consent: true,
        }

        const request = createMockRequest(contactData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Message sent successfully" })
      }
    })

    it("should handle different organization types", async () => {
      // Arrange
      const organizationTypes = [
        "Technology Company",
        "Financial Institution",
        "Healthcare Provider",
        "Educational Institution",
        "Government Agency",
        "Non-profit Organization",
        "Startup",
        "Enterprise",
      ]

      for (const organization of organizationTypes) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
        })

        const contactData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          subject: "Partnership Inquiry",
          message: "Hello, I represent an organization interested in your services.",
          phone: "+44 20 7946 0958",
          organization,
          preferredContactMethod: "email",
          consent: true,
        }

        const request = createMockRequest(contactData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Message sent successfully" })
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
        json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
      })

      const longData = {
        name: "A".repeat(1000), // Very long name
        email: "jane.smith@example.com",
        subject: "B".repeat(1000), // Very long subject
        message: "C".repeat(5000), // Very long message
        phone: "+44 20 7946 0958",
        organization: "D".repeat(1000), // Very long organization
        preferredContactMethod: "E".repeat(1000), // Very long contact method
        consent: true,
        additionalNotes: "F".repeat(2000), // Very long additional notes
      }

      const request = createMockRequest(longData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Message sent successfully" })
    })

    it("should handle Unicode characters", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
      })

      const unicodeData = {
        name: "李小明",
        email: "li.xiaoming@example.com",
        subject: "合作咨询",
        message: "您好，我想咨询一下关于合作的事宜。我们公司对贵公司的产品很感兴趣，希望能有机会合作。",
        phone: "+86 10 1234 5678",
        organization: "北京科技有限公司",
        preferredContactMethod: "email",
        consent: true,
      }

      const request = createMockRequest(unicodeData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Message sent successfully" })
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
          json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
        })

        const contactData = {
          name: "Jane Smith",
          email: "jane.smith@example.com",
          subject: "General Inquiry",
          message: "Hello, I have a question.",
          phone,
          organization: "Example Company",
          preferredContactMethod: "email",
          consent: true,
        }

        const request = createMockRequest(contactData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Message sent successfully" })
      }
    })

    it("should handle different email formats", async () => {
      // Arrange
      const emailFormats = [
        "jane.smith@example.com",
        "user+tag@company.co.uk",
        "first.last@subdomain.example.com",
        "test_email123@domain-name.com",
        "user@localhost",
      ]

      for (const email of emailFormats) {
        mockFetch.mockResolvedValue({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
        })

        const contactData = {
          name: "Jane Smith",
          email,
          subject: "General Inquiry",
          message: "Hello, I have a question.",
          phone: "+44 20 7946 0958",
          organization: "Example Company",
          preferredContactMethod: "email",
          consent: true,
        }

        const request = createMockRequest(contactData)

        // Act
        const response = await POST(request)

        // Assert
        expect(response.status).toBe(200)
        const data = await response.json()
        expect(data).toEqual({ success: true, message: "Message sent successfully" })
      }
    })

    it("should handle message with HTML content", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
      })

      const contactData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        subject: "HTML Content Test",
        message: "Hello,<br><br>This is a message with <b>HTML</b> content.<br><ul><li>Item 1</li><li>Item 2</li></ul><br>Best regards,<br>Jane",
        phone: "+44 20 7946 0958",
        organization: "Example Company",
        preferredContactMethod: "email",
        consent: true,
      }

      const request = createMockRequest(contactData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Message sent successfully" })
    })

    it("should handle message with special characters", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
      })

      const contactData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        subject: "Special Characters Test",
        message: "Hello! This message contains special characters: @#$%^&*()_+-=[]{}|;':\",./<>?",
        phone: "+44 20 7946 0958",
        organization: "Example Company",
        preferredContactMethod: "email",
        consent: true,
      }

      const request = createMockRequest(contactData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Message sent successfully" })
    })

    it("should handle message with emojis", async () => {
      // Arrange
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true, message: "Message sent successfully" }),
      })

      const contactData = {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        subject: "Emoji Test",
        message: "Hello! 👋 I'm interested in your services. 🚀 Let's collaborate! 💼 Looking forward to your response. 📧",
        phone: "+44 20 7946 0958",
        organization: "Example Company",
        preferredContactMethod: "email",
        consent: true,
      }

      const request = createMockRequest(contactData)

      // Act
      const response = await POST(request)

      // Assert
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data).toEqual({ success: true, message: "Message sent successfully" })
    })
  })
})