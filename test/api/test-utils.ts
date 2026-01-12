import { NextRequest } from "next/server"
import { vi } from "vitest"

/**
 * Mock Next.js request utilities for API route testing
 */
export function createMockRequest(
  body: any = {},
  headers: Record<string, string> = {},
  method: string = "POST"
): NextRequest {
  const mockHeaders = new Headers()
  Object.entries(headers).forEach(([key, value]) => {
    mockHeaders.set(key, value)
  })

  return {
    json: () => Promise.resolve(body),
    headers: mockHeaders,
    method,
    url: "http://localhost:3000/api/test",
    nextUrl: new URL("http://localhost:3000/api/test"),
    body: JSON.stringify(body),
    text: () => Promise.resolve(JSON.stringify(body)),
    formData: () => Promise.resolve(new FormData()),
    arrayBuffer: () => Promise.resolve(new ArrayBuffer(0)),
    blob: () => Promise.resolve(new Blob()),
  } as unknown as NextRequest
}

/**
 * Mock environment variables for testing
 */
export function mockEnvironmentVariables(env: Record<string, string | undefined>) {
  const originalEnv = { ...process.env }
  
  beforeEach(() => {
    Object.assign(process.env, env)
  })

  afterEach(() => {
    process.env = originalEnv
  })
}

/**
 * Mock external API responses
 */
export function mockExternalAPIs() {
  const mockFetch = vi.fn()
  
  beforeEach(() => {
    global.fetch = mockFetch
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  return { mockFetch }
}

/**
 * Mock LLM service for testing
 */
export function mockLLMService() {
  const mockGenerateText = vi.fn()
  
  beforeEach(() => {
    vi.mock("@/src/lib/llm-config", () => ({
      llmService: {
        generateText: mockGenerateText,
      },
    }))
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  return { mockGenerateText }
}

/**
 * Mock cache service for testing
 */
export function mockCacheService() {
  const mockCache = {
    get: vi.fn(),
    set: vi.fn(),
    delete: vi.fn(),
    clear: vi.fn(),
  }
  
  beforeEach(() => {
    vi.mock("@/src/lib/cache", () => ({
      llmCache: mockCache,
    }))
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  return { mockCache }
}

/**
 * Mock error manager for testing
 */
export function mockErrorManager() {
  const mockErrorManager = {
    createValidationError: vi.fn(),
    createNotFoundError: vi.fn(),
    createServerError: vi.fn(),
    createUnauthorizedError: vi.fn(),
  }
  
  beforeEach(() => {
    vi.mock("@/src/lib/security-utils", () => ({
      errorManager: mockErrorManager,
      withErrorHandling: (fn: any) => fn,
    }))
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  return { mockErrorManager }
}

/**
 * Test data generators
 */
export const testData = {
  userProfile: {
    email: "test@example.com",
    name: "Test User",
    ageGroup: "26-35" as const,
    location: "UK",
    incomeLevel: "medium" as const,
  },

  breachData: {
    totalExposures: 3,
    sensitiveDataExposed: true,
    dataTypesExposed: ["Email addresses", "Passwords", "Credit cards"],
    oldestBreach: "2020-01-01",
    newestBreach: "2024-01-01",
  },

  socialData: {
    profilesFound: 8,
    privacyGrade: "B+",
    platforms: [
      {
        name: "Facebook",
        category: "Social Network",
        publicInfo: ["Full name", "Profile photo", "Location"],
        exposureDetails: {
          personalInfo: ["Full name", "Profile photo"],
          professionalInfo: ["Work history"],
          locationData: ["Current city"],
          contactInfo: [],
          mediaContent: ["Profile photos"],
          behavioralData: ["Activity patterns"],
        },
      },
    ],
  },

  fraudFactors: {
    emailBreaches: 3,
    socialMediaExposure: 8,
    personalInfoPublic: 5,
    contactInfoExposed: false,
    financialDataExposed: true,
    creditCardInBreaches: true,
    bankingInfoPublic: false,
    passwordReuse: true,
    twoFactorEnabled: false,
    securityAwareness: 5,
    ageGroup: "26-35" as const,
    location: "UK",
    incomeLevel: "medium" as const,
    deviceSecurity: 6,
    internetUsage: "moderate" as const,
    onlineShoppingFrequency: "occasional" as const,
    socialTrust: 5,
    scamAwareness: 5,
    recentBreaches: true,
    suspiciousActivity: false,
    newAccountsOpened: 2,
  },

  threatPersonas: [
    {
      attackerType: "cybercriminal" as const,
      likelihood: "high" as const,
      attackVector: "Email phishing with personalized content",
      exploitableData: ["Email address", "Name", "Breach data"],
      attackScenario: "Send targeted phishing emails using exposed personal information",
      preventionSteps: ["Enable 2FA", "Use unique passwords", "Be cautious of suspicious emails"],
    },
  ],

  securityMetrics: {
    emailSecurityScore: 70,
    socialMediaPrivacy: "B+",
    fraudRiskScore: 450,
    darkWebMentions: 0,
    passwordStrength: "Medium",
    twoFactorCoverage: "45%",
  },
}

/**
 * Common test assertions
 */
export const assertions = {
  expectValidResponse: (response: any) => {
    expect(response).toBeDefined()
    expect(response).toHaveProperty("message")
    expect(response).toHaveProperty("timestamp")
    expect(response).toHaveProperty("metadata")
    expect(response.metadata).toHaveProperty("modelUsed")
    expect(response.metadata).toHaveProperty("cacheEnabled")
  },

  expectErrorResponse: (response: any, expectedStatus: number) => {
    expect(response).toBeDefined()
    expect(response).toHaveProperty("error")
    expect(response).toHaveProperty("status", expectedStatus)
    expect(response).toHaveProperty("timestamp")
  },

  expectCacheUsage: (mockCache: any, expectedKey: string) => {
    expect(mockCache.set).toHaveBeenCalledWith(
      expect.stringContaining(expectedKey),
      expect.any(Object),
      expect.any(Object)
    )
  },
}

/**
 * Test configuration
 */
export const testConfig = {
  timeout: 10000,
  retryAttempts: 3,
  mockDelay: 100,
}