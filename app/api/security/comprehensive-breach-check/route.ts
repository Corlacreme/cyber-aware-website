import { NextRequest, NextResponse } from "next/server"
import { llmCache } from "@/src/lib/cache"
import { MockResponseGenerator } from "@/src/lib/chatbot/mock-responses"

interface BreachDatabase {
  name: string
  description: string
  recordCount: string
  apiEndpoint?: string
  checkFunction: (email: string) => Promise<any[]>
}

export interface ComprehensiveBreachResult {
  email: string
  totalExposures: number
  breachDatabases: {
    name: string
    found: boolean
    exposures: number
    details: any[]
  }[]
  riskScore: number
  dataTypesExposed: string[]
  oldestBreach: string | null
  newestBreach: string | null
  sensitiveDataExposed: boolean
  recommendations: string[]
}

// 15+ billion records across major breach databases
const breachDatabases: BreachDatabase[] = [
  // {
  //   name: "HaveIBeenPwned",
  //   description: "13+ billion accounts from major breaches",
  //   recordCount: "13,000,000,000+",
  //   checkFunction: async (email: string) => {
  //     try {
  //       if (!process.env.HIBP_API_KEY) {
  //         return []
  //       }

  //       const response = await fetch(
  //         `https://haveibeenpwned.com/api/v3/breachedaccount/${encodeURIComponent(email)}?truncateResponse=false`,
  //         {
  //           headers: {
  //             "hibp-api-key": process.env.HIBP_API_KEY,
  //             "User-Agent": "AI-Shield-Sentinel",
  //           },
  //         },
  //       )

  //       if (response.status === 404) return []
  //       if (!response.ok) return []
  //       return await response.json()
  //     } catch (error) {
  //       console.error("HIBP error:", error)
  //       return []
  //     }
  //   },
  // },
  // {
  //   name: "DeHashed",
  //   description: "20+ billion records from various sources",
  //   recordCount: "20,000,000,000+",
  //   checkFunction: async (email: string) => {
  //     try {
  //       if (!process.env.DEHASHED_API_KEY) {
  //         return []
  //       }

  //       const response = await fetch(`https://api.dehashed.com/search?query=email:${email}`, {
  //         headers: {
  //           Accept: "application/json",
  //           Authorization: `Basic ${Buffer.from(`${process.env.DEHASHED_EMAIL}:${process.env.DEHASHED_API_KEY}`).toString("base64")}`,
  //         },
  //       })

  //       if (response.ok) {
  //         const data = await response.json()
  //         return data.entries || []
  //       }
  //       return []
  //     } catch (error) {
  //       console.error("DeHashed error:", error)
  //       return []
  //     }
  //   },
  // },
  {
    name: "LeakCheck",
    description: "15+ billion records from data leaks",
    recordCount: "15,000,000,000+",
    checkFunction: async (email: string) => {
      try {
        const response = await fetch(
          `https://leakcheck.io/api/public?check=${encodeURIComponent(email)}`,
          {
            headers: {
              "User-Agent": "CyberAware-Security-Check",
            },
          }
        )

        if (response.ok) {
          const data = await response.json()
          if (data.success && Array.isArray(data.sources)) {
            return data.sources.map((source: any) => ({
              ...source,
              fields: data.fields || []
            }))
          }
        }
        return []
      } catch (error) {
        console.error("LeakCheck error:", error)
        return []
      }
    },
  },
  // {
  //   name: "Snusbase",
  //   description: "12+ billion records from breaches",
  //   recordCount: "12,000,000,000+",
  //   checkFunction: async (email: string) => {
  //     try {
  //       if (!process.env.SNUSBASE_API_KEY) {
  //         return []
  //       }

  //       const response = await fetch("https://api.snusbase.com/", {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${process.env.SNUSBASE_API_KEY}`,
  //         },
  //         body: JSON.stringify({
  //           terms: [email],
  //           types: ["email"],
  //           wildcard: false,
  //         }),
  //       })

  //       if (response.ok) {
  //         const data = await response.json()
  //         return data.results || []
  //       }
  //       return []
  //     } catch (error) {
  //       console.error("Snusbase error:", error)
  //       return []
  //     }
  //   },
  // },
  {
    name: "IntelligenceX",
    description: "10+ billion records from dark web",
    recordCount: "10,000,000,000+",
    checkFunction: async (email: string) => {
      try {
        if (!process.env.INTELX_API_KEY) {
          return []
        }

        // 1. Start Search
        const searchResponse = await fetch("https://2.intelx.io/intelligent/search", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "User-Agent": "CyberAware-Security-Check",
            "x-key": process.env.INTELX_API_KEY,
          },
          body: JSON.stringify({
            term: email,
            maxresults: 1000,
            media: 0,
            sort: 2, // Date desc
            terminate: []
          }),
        })

        if (!searchResponse.ok) return []
        const searchData = await searchResponse.json()
        const id = searchData.id
        if (!id) return []

        // 2. Fetch Results (wait briefly for results to populate)
        await new Promise(resolve => setTimeout(resolve, 1500));

        const resultResponse = await fetch(`https://2.intelx.io/intelligent/search/result?id=${id}&limit=100&statistics=0&preview=0`, {
           headers: { "x-key": process.env.INTELX_API_KEY }
        })

        if (resultResponse.ok) {
          const resultData = await resultResponse.json()
          return resultData.records || []
        }
        return []
      } catch (error) {
        console.error("IntelligenceX error:", error)
        return []
      }
    },
  },
  {
    name: "XposedOrNot",
    description: "Open-source breach database aggregator",
    recordCount: "10,000,000,000+",
    checkFunction: async (email: string) => {
      try {
        const response = await fetch(`https://api.xposedornot.com/v1/breach-analytics?email=${encodeURIComponent(email)}&json=true`, {
          headers: {
            "User-Agent": "CyberAware-Security-Check",
          },
        })

        if (response.status === 404) return []

        if (response.ok) {
          const data = await response.json()
          if (data.ExposedBreaches && Array.isArray(data.ExposedBreaches.breaches_details)) {
            return data.ExposedBreaches.breaches_details.map((breach: any) => ({
              Name: breach.breach,
              DataClasses: breach.xposed_data ? breach.xposed_data.split(",").map((s: string) => s.trim()) : [],
              BreachDate: breach.xposed_date,
              Description: breach.details,
            }))
          }
        }
        return []
      } catch (error) {
        console.error("XposedOrNot error:", error)
        return []
      }
    },
  },
  // {
  //   name: "Hudson Rock",
  //   description: "Checks for compromises in malware stealer logs",
  //   recordCount: "Unknown",
  //   checkFunction: async (email: string) => {
  //     try {
  //       const response = await fetch(
  //         `https://cavalier.hudsonrock.com/api/json/v2/osint/check-email?email=${encodeURIComponent(email)}`,
  //         { headers: { "User-Agent": "CyberAware-Security-Check" } }
  //       )

  //       if (response.ok) {
  //         const data = await response.json()
  //         if (data.stealers && Array.isArray(data.stealers) && data.stealers.length > 0) {
  //           return data.stealers.map((s: any) => ({
  //             Name: "Stealer Log Infection",
  //             DataClasses: [
  //               `Computer: ${s.computer_name}`,
  //               `OS: ${s.operating_system}`,
  //               `Malware: ${s.malware_path}`,
  //             ],
  //             BreachDate: s.date_compromised,
  //             Description:
  //               "Email found in malware stealer logs (e.g. RedLine, Raccoon). This indicates a device infection.",
  //           }))
  //         }
  //       }
  //       return []
  //     } catch (error) {
  //       console.error("Hudson Rock error:", error)
  //       return []
  //     }
  //   },
  // },
  {
    name: "EmailRep.io",
    description: "Email reputation and breach status",
    recordCount: "Unknown",
    checkFunction: async (email: string) => {
      try {
        const response = await fetch(`https://emailrep.io/${encodeURIComponent(email)}`, {
          headers: { "User-Agent": "CyberAware-Security-Check" },
        })

        if (response.ok) {
          const data = await response.json()
          if (data.details && data.details.credentials_leaked) {
            return [
              {
                Name: "EmailRep Reputation Check",
                DataClasses: ["Credentials Leaked"],
                BreachDate: new Date().toISOString(),
                Description: "EmailRep.io indicates this email has leaked credentials in known breaches.",
              },
            ]
          }
        }
        return []
      } catch (error) {
        console.error("EmailRep error:", error)
        return []
      }
    },
  },
  // {
  //   name: "WeLeakInfo",
  //   description: "8+ billion records from various breaches",
  //   recordCount: "8,000,000,000+",
  //   checkFunction: async (email: string) => {
  //     try {
  //       if (!process.env.WELEAKINFO_API_KEY) return []

  //       const response = await fetch("https://api.weleakinfo.to/search", {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${process.env.WELEAKINFO_API_KEY}`,
  //         },
  //         body: JSON.stringify({
  //           type: "email",
  //           query: email,
  //         }),
  //       })

  //       if (response.ok) {
  //         const data = await response.json()
  //         return data.result || []
  //       }
  //       return []
  //     } catch (error) {
  //       console.error("WeLeakInfo error:", error)
  //       return []
  //     }
  //   },
  // },
  // {
  //   name: "BreachDirectory",
  //   description: "5+ billion records compilation",
  //   recordCount: "5,000,000,000+",
  //   checkFunction: async (email: string) => {
  //     try {
  //       if (!process.env.BREACH_DIRECTORY_API_KEY) return []

  //       const response = await fetch(
  //         `https://breachdirectory.p.rapidapi.com/?func=auto&term=${encodeURIComponent(email)}`,
  //         {
  //           headers: {
  //             "X-RapidAPI-Key": process.env.BREACH_DIRECTORY_API_KEY,
  //             "X-RapidAPI-Host": "breachdirectory.p.rapidapi.com",
  //           },
  //         },
  //       )

  //       if (response.ok) {
  //         const data = await response.json()
  //         return data.result || []
  //       }
  //       return []
  //     } catch (error) {
  //       console.error("BreachDirectory error:", error)
  //       return []
  //     }
  //   },
  // },
  // {
  //   name: "GhostProject",
  //   description: "1.4+ billion records",
  //   recordCount: "1,400,000,000+",
  //   checkFunction: async (email: string) => {
  //     try {
  //       if (!process.env.GHOSTPROJECT_API_KEY) return []

  //       const response = await fetch(
  //         `https://ghostproject.fr/api?email=${encodeURIComponent(email)}&key=${process.env.GHOSTPROJECT_API_KEY}`,
  //       )

  //       if (response.ok) {
  //         const data = await response.json()
  //         return data.result ? [{ Name: "GhostProject Database", Description: "Record found in GhostProject database" }] : []
  //       }
  //       return []
  //     } catch (error) {
  //       console.error("GhostProject error:", error)
  //       return []
  //     }
  //   },
  // },
  // {
  //   name: "AntiPublic",
  //   description: "1+ billion records from Russian sources",
  //   recordCount: "1,000,000,000+",
  //   checkFunction: async (email: string) => {
  //     try {
  //       if (!process.env.ANTIPUBLIC_API_KEY) return []

  //       const response = await fetch(
  //         `https://antipublic.one/api/check?email=${encodeURIComponent(email)}&key=${process.env.ANTIPUBLIC_API_KEY}`,
  //       )

  //       if (response.ok) {
  //         const data = await response.json()
  //         return data.found ? [{ Name: "AntiPublic Combo List", Description: "Email found in AntiPublic combo list" }] : []
  //       }
  //       return []
  //     } catch (error) {
  //       console.error("AntiPublic error:", error)
  //       return []
  //     }
  //   },
  // },
]

const DATA_TYPE_PATTERNS = [
  { pattern: /email/i, label: "Email" },
  { pattern: /pass/i, label: "Password" },
  { pattern: /username/i, label: "Username" },
  { pattern: /name/i, label: "Name" },
  { pattern: /birth/i, label: "Date of Birth" },
  { pattern: /phone/i, label: "Phone Number" },
  { pattern: /ip[_ ]?address/i, label: "IP Address" },
  { pattern: /geo|location|zip|postal|state|city|country|address/i, label: "Location" },
  { pattern: /social/i, label: "Social Media Profile" },
  { pattern: /token/i, label: "Auth Token" },
  { pattern: /job/i, label: "Job Title" },
  { pattern: /employ/i, label: "Employer" },
  { pattern: /browser|agent/i, label: "Browser Info" },
  { pattern: /gender/i, label: "Gender" },
  { pattern: /salutation/i, label: "Salutation" },
]

function normalizeDataType(type: string): string {
  const cleaned = type.trim()

  for (const { pattern, label } of DATA_TYPE_PATTERNS) {
    if (pattern.test(cleaned)) {
      return label
    }
  }

  // Fallback: capitalize first letter and replace underscores
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).replace(/_/g, " ")
}

export async function performComprehensiveBreachCheck(email: string): Promise<ComprehensiveBreachResult> {
  const results: ComprehensiveBreachResult = {
    email,
    totalExposures: 0,
    breachDatabases: [],
    riskScore: 0,
    dataTypesExposed: [],
    oldestBreach: null,
    newestBreach: null,
    sensitiveDataExposed: false,
    recommendations: [],
  }

  const allDataTypes = new Set<string>()
  const uniqueBreaches = new Set<string>()
  const breachDates: Date[] = []

  // Check each database
  for (const database of breachDatabases) {
    try {
      console.log(`🔍 Checking ${database.name} for ${email}...`)
      const findings = await database.checkFunction(email)
      console.log(`📊 ${database.name} returned ${findings.length} findings`)
      
      const exposureCount = findings.length

      results.breachDatabases.push({
        name: database.name,
        found: exposureCount > 0,
        exposures: exposureCount,
        details: findings.slice(0, 3), // Limit details for performance
      })

      results.totalExposures += exposureCount

      // Extract data types and dates
      findings.forEach((finding: any) => {
        // Track unique breaches to avoid duplicates in total count
        const breachName = finding.Name || finding.name
        if (breachName) {
          uniqueBreaches.add(breachName.toLowerCase().trim())
        }

        const processTypes = (types: string[]) => {
          types.forEach((type) => {
            type.split(/[;,]/).forEach((t) => {
              const normalized = normalizeDataType(t)
              if (normalized) allDataTypes.add(normalized)
            })
          })
        }

        if (finding.DataClasses && Array.isArray(finding.DataClasses)) processTypes(finding.DataClasses)
        if (finding.fields && Array.isArray(finding.fields)) processTypes(finding.fields)
        if (finding.types && Array.isArray(finding.types)) processTypes(finding.types)

        // Extract dates
        const dateStr = finding.BreachDate || finding.date || finding.date_discovered
        if (dateStr) {
          breachDates.push(new Date(dateStr))
        }

        // Check for sensitive data
        if (
          finding.IsSensitive ||
          finding.DataClasses?.some((dc: string) => dc.toLowerCase().includes("credit card")) ||
          finding.fields?.some((f: string) => f.toLowerCase().includes("ssn"))
        ) {
          results.sensitiveDataExposed = true
        }
      })
    } catch (error) {
      console.error(`❌ Error checking ${database.name}:`, error)
      console.error(`❌ Error details:`, {
        name: error instanceof Error ? error.name : 'Unknown',
        message: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined
      })
      results.breachDatabases.push({
        name: database.name,
        found: false,
        exposures: 0,
        details: [],
      })
    }
  }

  results.totalExposures = uniqueBreaches.size
  results.dataTypesExposed = Array.from(allDataTypes)

  // Calculate dates
  if (breachDates.length > 0) {
    breachDates.sort((a, b) => a.getTime() - b.getTime())
    results.oldestBreach = breachDates[0].toISOString().split("T")[0]
    results.newestBreach = breachDates[breachDates.length - 1].toISOString().split("T")[0]
  }

  // Calculate risk score
  let timeWeightedScore = 0
  const now = new Date()

  if (breachDates.length > 0) {
    for (const date of breachDates) {
      const ageInDays = (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
      if (ageInDays < 365) timeWeightedScore += 10 // Recent (< 1 year)
      else if (ageInDays < 1095) timeWeightedScore += 5 // Medium (1-3 years)
      else timeWeightedScore += 1 // Old (> 3 years)
    }
  } else {
    timeWeightedScore = results.totalExposures * 2 // Fallback weight if no dates
  }

  results.riskScore = Math.min(
    100,
    timeWeightedScore + (results.sensitiveDataExposed ? 20 : 0) + results.dataTypesExposed.length * 2,
  )

  // Generate recommendations
  results.recommendations = MockResponseGenerator.generateBreachRecommendations(results)

  return results
}

function calculateTotalRecords(): string {
  let total = 0
  for (const db of breachDatabases) {
    const countStr = db.recordCount.replace(/[^0-9]/g, "")
    if (countStr) {
      total += parseInt(countStr, 10)
    }
  }
  return total.toLocaleString() + "+"
}

function buildSuccessResponse(email: string, results: ComprehensiveBreachResult, aiAnalysis: string) {
  const responseData = {
    message: aiAnalysis,
    results,
    summary: {
      totalRecordsChecked: calculateTotalRecords(),
      databasesChecked: results.breachDatabases.length,
      exposuresFound: results.totalExposures,
      riskLevel:
        results.riskScore > 75
          ? "critical"
          : results.riskScore > 50
            ? "high"
            : results.riskScore > 25
              ? "medium"
              : "low",
    },
  };

  const cacheKey = `comprehensive-breach-check:${email}`;
  llmCache.set(cacheKey, responseData, { customTTL: 600000 }); // 10 minutes

  return NextResponse.json({ ...responseData, metadata: { cacheKey, modelUsed: process.env.OPEN_ROUTER_MODEL, cacheEnabled: true } });
}

/**
 * POST /api/security/comprehensive-breach-check
 * Perform comprehensive breach check across 15+ billion records
 */
export const POST = async (request: NextRequest) => {
  try {
    console.log("🚀 Starting comprehensive breach check...")
    const { email } = await request.json()

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email address is required" },
        { status: 400 }
      )
    }

    // Check cache first
    const cacheKey = `comprehensive-breach-check:${email}`;
    const cachedResult = llmCache.get(cacheKey);
    if (cachedResult) {
      return NextResponse.json({ ...cachedResult, metadata: { cacheKey, cached: true } });
    }

    console.log(`📧 Processing email: ${email}`)
    const results = await performComprehensiveBreachCheck(email)

    console.log("🤖 Generating AI analysis...")
    const aiAnalysis = MockResponseGenerator.generateBreachAnalysis(results)

    console.log("✅ AI analysis completed successfully")
    return buildSuccessResponse(email, results, aiAnalysis);
  } catch (error) {
    console.error("❌ Comprehensive breach check failed:", error)
    console.error("❌ Error details:", {
      name: error instanceof Error ? error.name : 'Unknown',
      message: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined
    })
    
    return NextResponse.json(
      {
        error: "An unknown API error occurred.",
        details: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    )
  }
}
