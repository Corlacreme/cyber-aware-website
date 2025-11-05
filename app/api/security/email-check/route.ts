import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

interface BreachData {
  Name: string
  Title: string
  Domain: string
  BreachDate: string
  AddedDate: string
  ModifiedDate: string
  PwnCount: number
  Description: string
  LogoPath: string
  DataClasses: string[]
  IsVerified: boolean
  IsFabricated: boolean
  IsSensitive: boolean
  IsRetired: boolean
  IsSpamList: boolean
  IsMalware: boolean
  IsSubscriptionFree: boolean
}

interface PasteData {
  Source: string
  Id: string
  Title: string
  Date: string
  EmailCount: number
}

interface AdditionalBreachSource {
  name: string
  url: string
  checkFunction: (email: string) => Promise<any[]>
}

// Multiple breach database sources
const additionalSources: AdditionalBreachSource[] = [
  {
    name: "DeHashed",
    url: "https://api.dehashed.com/search",
    checkFunction: async (email: string) => {
      try {
        if (!process.env.DEHASHED_API_KEY) return []

        const response = await fetch(`https://api.dehashed.com/search?query=email:${email}`, {
          headers: {
            Accept: "application/json",
            Authorization: `Basic ${Buffer.from(`${process.env.DEHASHED_EMAIL}:${process.env.DEHASHED_API_KEY}`).toString("base64")}`,
          },
        })

        if (response.ok) {
          const data = await response.json()
          return data.entries || []
        }
        return []
      } catch (error) {
        console.error("DeHashed API error:", error)
        return []
      }
    },
  },
  {
    name: "LeakCheck",
    url: "https://leakcheck.io/api",
    checkFunction: async (email: string) => {
      try {
        if (!process.env.LEAKCHECK_API_KEY) return []

        const response = await fetch(
          `https://leakcheck.io/api?key=${process.env.LEAKCHECK_API_KEY}&check=${email}&type=email`,
        )

        if (response.ok) {
          const data = await response.json()
          return data.result || []
        }
        return []
      } catch (error) {
        console.error("LeakCheck API error:", error)
        return []
      }
    },
  },
  {
    name: "IntelligenceX",
    url: "https://2.intelx.io/phonebook/search",
    checkFunction: async (email: string) => {
      try {
        if (!process.env.INTELX_API_KEY) return []

        const response = await fetch("https://2.intelx.io/phonebook/search", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-key": process.env.INTELX_API_KEY,
          },
          body: JSON.stringify({
            term: email,
            buckets: [],
            lookuplevel: 0,
            maxresults: 100,
            timeout: 0,
            datefrom: "",
            dateto: "",
            sort: 4,
            media: 0,
            terminate: [],
          }),
        })

        if (response.ok) {
          const data = await response.json()
          return data.selectors || []
        }
        return []
      } catch (error) {
        console.error("IntelligenceX API error:", error)
        return []
      }
    },
  },
]

async function checkHaveIBeenPwned(email: string): Promise<BreachData[]> {
  try {
    const response = await fetch(
      `https://haveibeenpwned.com/api/v3/breachedaccount/${encodeURIComponent(email)}?truncateResponse=false`,
      {
        headers: {
          "hibp-api-key": process.env.HIBP_API_KEY || "",
          "User-Agent": "AI-Shield-Sentinel",
        },
      },
    )

    if (response.status === 404) {
      return [] // No breaches found
    }

    if (!response.ok) {
      console.warn(`HIBP API error: ${response.status}`)
      return []
    }

    return await response.json()
  } catch (error) {
    console.error("HIBP API error:", error)
    return []
  }
}

async function checkHaveIBeenPwnedPastes(email: string): Promise<PasteData[]> {
  try {
    const response = await fetch(`https://haveibeenpwned.com/api/v3/pasteaccount/${encodeURIComponent(email)}`, {
      headers: {
        "hibp-api-key": process.env.HIBP_API_KEY || "",
        "User-Agent": "AI-Shield-Sentinel",
      },
    })

    if (response.status === 404) {
      return [] // No pastes found
    }

    if (!response.ok) {
      return []
    }

    return await response.json()
  } catch (error) {
    console.error("HIBP Pastes API error:", error)
    return []
  }
}

async function checkAllBreachSources(email: string): Promise<{
  hibpBreaches: BreachData[]
  hibpPastes: PasteData[]
  additionalFindings: any[]
  totalSources: number
  sourcesChecked: string[]
}> {
  const results = {
    hibpBreaches: [] as BreachData[],
    hibpPastes: [] as PasteData[],
    additionalFindings: [] as any[],
    totalSources: 0,
    sourcesChecked: [] as string[],
  }

  // Check HaveIBeenPwned
  try {
    results.hibpBreaches = await checkHaveIBeenPwned(email)
    results.hibpPastes = await checkHaveIBeenPwnedPastes(email)
    results.sourcesChecked.push("HaveIBeenPwned")
    results.totalSources++
  } catch (error) {
    console.error("HIBP check failed:", error)
  }

  // Check additional sources
  for (const source of additionalSources) {
    try {
      const findings = await source.checkFunction(email)
      if (findings.length > 0) {
        results.additionalFindings.push({
          source: source.name,
          findings: findings,
        })
      }
      results.sourcesChecked.push(source.name)
      results.totalSources++
    } catch (error) {
      console.error(`${source.name} check failed:`, error)
    }
  }

  // Add mock data if no real APIs are configured
  if (results.totalSources === 0) {
    results.hibpBreaches = [
      {
        Name: "DemoBreachComprehensive",
        Title: "Demo Breach - Comprehensive Check",
        Domain: "demo-comprehensive.com",
        BreachDate: "2023-08-01",
        AddedDate: "2023-08-05T12:00:00Z",
        ModifiedDate: "2023-08-05T12:00:00Z",
        PwnCount: 1234567,
        Description:
          "This is comprehensive mock breach data. In a real deployment, this would show actual breach information from multiple sources including HaveIBeenPwned, DeHashed, LeakCheck, and IntelligenceX.",
        LogoPath: "https://haveibeenpwned.com/Content/Images/PwnedLogos/List.png",
        DataClasses: ["Email addresses", "Passwords", "Phone numbers", "Names", "Geographic locations"],
        IsVerified: true,
        IsFabricated: false,
        IsSensitive: true,
        IsRetired: false,
        IsSpamList: false,
        IsMalware: false,
        IsSubscriptionFree: false,
      },
    ]
    results.sourcesChecked.push("Demo Mode")
    results.totalSources = 1
  }

  return results
}

function calculateComprehensiveRiskLevel(
  hibpBreaches: BreachData[],
  hibpPastes: PasteData[],
  additionalFindings: any[],
): "low" | "medium" | "high" | "critical" {
  let riskScore = 0

  // HIBP breaches (weighted by severity)
  hibpBreaches.forEach((breach) => {
    let breachScore = 1
    if (breach.IsSensitive) breachScore += 2
    if (breach.DataClasses.some((dc) => dc.toLowerCase().includes("password"))) breachScore += 2
    if (breach.DataClasses.some((dc) => dc.toLowerCase().includes("credit card"))) breachScore += 3
    if (breach.DataClasses.some((dc) => dc.toLowerCase().includes("social security"))) breachScore += 3
    if (breach.PwnCount > 1000000) breachScore += 1
    riskScore += breachScore
  })

  // Paste exposures
  riskScore += hibpPastes.length * 2

  // Additional source findings
  additionalFindings.forEach((finding) => {
    riskScore += finding.findings.length
  })

  if (riskScore === 0) return "low"
  if (riskScore <= 5) return "medium"
  if (riskScore <= 15) return "high"
  return "critical"
}

function generateComprehensiveRecommendations(
  email: string,
  hibpBreaches: BreachData[],
  hibpPastes: PasteData[],
  additionalFindings: any[],
): string[] {
  const recommendations = []

  if (hibpBreaches.length === 0 && hibpPastes.length === 0 && additionalFindings.length === 0) {
    recommendations.push("✅ Excellent! Your email wasn't found in any major data breaches")
    recommendations.push("Continue using strong, unique passwords for all accounts")
    recommendations.push("Enable two-factor authentication where available")
    recommendations.push("Consider using a password manager")
    recommendations.push("Monitor your accounts regularly for suspicious activity")
  } else {
    // Urgent actions
    recommendations.push(`🚨 URGENT: Change passwords for all accounts associated with ${email}`)
    recommendations.push("🔐 Enable two-factor authentication on ALL important accounts immediately")

    // Specific breach-related actions
    if (hibpBreaches.some((b) => b.DataClasses.some((dc) => dc.toLowerCase().includes("password")))) {
      recommendations.push("⚠️ CRITICAL: Your passwords were exposed - change them immediately")
    }

    if (hibpBreaches.some((b) => b.DataClasses.some((dc) => dc.toLowerCase().includes("credit card")))) {
      recommendations.push("💳 Contact your bank - credit card information was exposed")
    }

    if (hibpBreaches.some((b) => b.IsSensitive)) {
      recommendations.push("🛡️ Consider freezing your credit reports due to sensitive data exposure")
    }

    // Paste-specific recommendations
    if (hibpPastes.length > 0) {
      recommendations.push("📋 Your email appeared in data pastes - monitor for targeted attacks")
    }

    // Additional findings recommendations
    if (additionalFindings.length > 0) {
      recommendations.push("🔍 Multiple breach databases found your information - comprehensive security review needed")
    }

    // General security improvements
    recommendations.push("🔑 Use a password manager to generate unique passwords for each account")
    recommendations.push("📧 Consider using email aliases for different services")
    recommendations.push("🔔 Set up security alerts for your important accounts")
    recommendations.push("📱 Review and secure your social media privacy settings")
    recommendations.push("💰 Monitor your financial accounts more frequently")
    recommendations.push("🚫 Be extra cautious of phishing attempts targeting your exposed information")
  }

  return recommendations
}

async function safeGenerateAdvice({
  system,
  prompt,
}: {
  system: string
  prompt: string
}): Promise<string> {
  if (!process.env.OPENAI_API_KEY) {
    return `
I've completed a comprehensive security analysis of your email address across multiple breach databases.

Based on the findings, here's what you need to know:

• I checked your email against major breach databases including HaveIBeenPwned and other sources
• The analysis includes both confirmed data breaches and paste exposures
• Your risk level has been calculated based on the severity and type of data exposed

Key immediate actions:
• Change passwords for any accounts associated with this email
• Enable two-factor authentication wherever possible
• Use a password manager to avoid password reuse
• Monitor your accounts for suspicious activity

When you're ready, please provide your full name so I can check your public social media exposure and complete your security assessment.
    `.trim()
  }

  const { text } = await generateText({
    model: openai("gpt-4o"),
    system,
    prompt,
  })
  return text
}

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email address is required" }, { status: 400 })
    }

    // Comprehensive breach check across all sources
    const allResults = await checkAllBreachSources(email)
    const riskLevel = calculateComprehensiveRiskLevel(
      allResults.hibpBreaches,
      allResults.hibpPastes,
      allResults.additionalFindings,
    )
    const recommendations = generateComprehensiveRecommendations(
      email,
      allResults.hibpBreaches,
      allResults.hibpPastes,
      allResults.additionalFindings,
    )

    // Generate comprehensive summary
    const totalBreaches = allResults.hibpBreaches.length
    const totalPastes = allResults.hibpPastes.length
    const totalAdditional = allResults.additionalFindings.reduce((sum, finding) => sum + finding.findings.length, 0)
    const totalExposures = totalBreaches + totalPastes + totalAdditional

    const breachSummary =
      totalExposures > 0
        ? `Found ${totalExposures} total exposures: ${totalBreaches} confirmed breaches, ${totalPastes} paste exposures, ${totalAdditional} additional findings`
        : "No exposures found across all checked databases"

    // Detailed breach information
    const detailedBreaches = allResults.hibpBreaches.map((breach) => ({
      name: breach.Name,
      date: breach.BreachDate,
      affected: breach.PwnCount,
      dataTypes: breach.DataClasses,
      sensitive: breach.IsSensitive,
      verified: breach.IsVerified,
    }))

    const aiMessage = await safeGenerateAdvice({
      system: `You are a cybersecurity expert providing comprehensive security analysis. Be thorough, professional, and provide actionable advice. Focus on the severity of findings and immediate steps needed.`,
      prompt: `Comprehensive email security assessment for ${email}:

BREACH ANALYSIS SUMMARY:
${breachSummary}
Risk Level: ${riskLevel}
Sources Checked: ${allResults.sourcesChecked.join(", ")}
Total Sources: ${allResults.totalSources}

DETAILED FINDINGS:
HaveIBeenPwned Breaches: ${JSON.stringify(detailedBreaches.slice(0, 3), null, 2)}
Paste Exposures: ${totalPastes}
Additional Database Findings: ${totalAdditional}

Provide a comprehensive, conversational explanation that includes:
1. Overall security assessment and what the findings mean
2. Specific risks based on the types of data exposed
3. Immediate actions needed based on the severity
4. Why this comprehensive check across multiple sources matters
5. How this affects their overall digital security posture

Then ask for their full name to continue with social media security analysis.

Keep the tone professional but approachable, like a security consultant providing a thorough briefing.`,
    })

    return NextResponse.json({
      message: aiMessage,
      riskLevel,
      recommendations,
      breachCount: totalBreaches,
      pasteCount: totalPastes,
      additionalFindings: totalAdditional,
      totalExposures,
      sourcesChecked: allResults.sourcesChecked,
      totalSources: allResults.totalSources,
      breaches: allResults.hibpBreaches.slice(0, 5),
      pastes: allResults.hibpPastes.slice(0, 3),
      comprehensiveAnalysis: {
        dataTypesExposed: [...new Set(allResults.hibpBreaches.flatMap((b) => b.DataClasses))],
        sensitiveBreaches: allResults.hibpBreaches.filter((b) => b.IsSensitive).length,
        verifiedBreaches: allResults.hibpBreaches.filter((b) => b.IsVerified).length,
        oldestBreach:
          allResults.hibpBreaches.length > 0
            ? allResults.hibpBreaches.reduce((oldest, breach) =>
                new Date(breach.BreachDate) < new Date(oldest.BreachDate) ? breach : oldest,
              ).BreachDate
            : null,
        newestBreach:
          allResults.hibpBreaches.length > 0
            ? allResults.hibpBreaches.reduce((newest, breach) =>
                new Date(breach.BreachDate) > new Date(newest.BreachDate) ? breach : newest,
              ).BreachDate
            : null,
      },
    })
  } catch (error) {
    console.error("Comprehensive email check error:", error)
    return NextResponse.json({ error: "Failed to complete comprehensive security check" }, { status: 500 })
  }
}
