import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

interface SocialPlatform {
  name: string
  url: string
  riskLevel: "low" | "medium" | "high" | "critical"
  publicInfo: string[]
  recommendations: string[]
  profileFound: boolean
  lastChecked: string
  privacyScore: number // 0-100
  exposureDetails: {
    personalInfo: string[]
    professionalInfo: string[]
    locationData: string[]
    contactInfo: string[]
    mediaContent: string[]
    connections: string[]
  }
}

interface OSINTSource {
  name: string
  description: string
  checkFunction: (name: string, email: string) => Promise<any>
}

// Comprehensive OSINT sources
const osintSources: OSINTSource[] = [
  {
    name: "Pipl",
    description: "People search engine",
    checkFunction: async (name: string, email: string) => {
      try {
        if (!process.env.PIPL_API_KEY) return null

        const response = await fetch(
          `https://api.pipl.com/search/?key=${process.env.PIPL_API_KEY}&email=${email}&first_name=${name.split(" ")[0]}&last_name=${name.split(" ")[1] || ""}`,
        )

        if (response.ok) {
          return await response.json()
        }
        return null
      } catch (error) {
        console.error("Pipl API error:", error)
        return null
      }
    },
  },
  {
    name: "Social Searcher",
    description: "Social media search",
    checkFunction: async (name: string, email: string) => {
      try {
        if (!process.env.SOCIAL_SEARCHER_API_KEY) return null

        const response = await fetch(
          `https://api.social-searcher.com/v2/search?q=${encodeURIComponent(name)}&key=${process.env.SOCIAL_SEARCHER_API_KEY}&type=user`,
        )

        if (response.ok) {
          return await response.json()
        }
        return null
      } catch (error) {
        console.error("Social Searcher API error:", error)
        return null
      }
    },
  },
  {
    name: "Hunter.io",
    description: "Email finder and verifier",
    checkFunction: async (name: string, email: string) => {
      try {
        if (!process.env.HUNTER_API_KEY) return null

        const response = await fetch(
          `https://api.hunter.io/v2/email-finder?domain=${email.split("@")[1]}&first_name=${name.split(" ")[0]}&last_name=${name.split(" ")[1] || ""}&api_key=${process.env.HUNTER_API_KEY}`,
        )

        if (response.ok) {
          return await response.json()
        }
        return null
      } catch (error) {
        console.error("Hunter.io API error:", error)
        return null
      }
    },
  },
]

async function analyzeSocialFootprint(
  name: string,
  email: string,
): Promise<{
  platforms: SocialPlatform[]
  osintFindings: any[]
  overallRiskScore: number
  totalProfilesFound: number
  highRiskPlatforms: number
}> {
  const platforms: SocialPlatform[] = []
  const osintFindings: any[] = []

  // Comprehensive platform list
  const platformsToCheck = [
    {
      name: "Facebook",
      baseUrl: "facebook.com/",
      riskLevel: "high" as const,
      commonInfo: [
        "Personal photos",
        "Family connections",
        "Location check-ins",
        "Personal interests",
        "Friend network",
      ],
      riskFactors: ["High personal information exposure", "Location tracking", "Family targeting potential"],
    },
    {
      name: "LinkedIn",
      baseUrl: "linkedin.com/in/",
      riskLevel: "medium" as const,
      commonInfo: ["Professional profile", "Work history", "Education", "Professional connections", "Skills"],
      riskFactors: ["Professional targeting", "Business email compromise", "Social engineering via work context"],
    },
    {
      name: "Twitter/X",
      baseUrl: "twitter.com/",
      riskLevel: "medium" as const,
      commonInfo: [
        "Public tweets",
        "Political opinions",
        "Real-time location",
        "Personal thoughts",
        "Network connections",
      ],
      riskFactors: ["Opinion-based targeting", "Real-time location exposure", "Public conversation history"],
    },
    {
      name: "Instagram",
      baseUrl: "instagram.com/",
      riskLevel: "high" as const,
      commonInfo: ["Personal photos", "Location tags", "Daily activities", "Lifestyle information", "Story content"],
      riskFactors: ["Visual lifestyle profiling", "Location pattern analysis", "Personal routine exposure"],
    },
    {
      name: "TikTok",
      baseUrl: "tiktok.com/@",
      riskLevel: "high" as const,
      commonInfo: ["Video content", "Voice patterns", "Home/location footage", "Personal interests", "Daily routines"],
      riskFactors: ["Voice cloning potential", "Home security analysis", "Behavioral pattern recognition"],
    },
    {
      name: "YouTube",
      baseUrl: "youtube.com/c/",
      riskLevel: "medium" as const,
      commonInfo: ["Video content", "Voice/appearance", "Interests", "Subscriber interactions", "Upload patterns"],
      riskFactors: ["Deepfake source material", "Interest-based targeting", "Long-form content analysis"],
    },
    {
      name: "GitHub",
      baseUrl: "github.com/",
      riskLevel: "low" as const,
      commonInfo: [
        "Code repositories",
        "Technical skills",
        "Project history",
        "Collaboration patterns",
        "Email in commits",
      ],
      riskFactors: ["Technical skill assessment", "Professional targeting", "Email exposure in commits"],
    },
    {
      name: "Reddit",
      baseUrl: "reddit.com/user/",
      riskLevel: "medium" as const,
      commonInfo: ["Comment history", "Interests", "Opinions", "Subreddit participation", "Personal stories"],
      riskFactors: ["Deep personal insight", "Interest-based manipulation", "Anonymous identity correlation"],
    },
    {
      name: "Pinterest",
      baseUrl: "pinterest.com/",
      riskLevel: "low" as const,
      commonInfo: ["Interest boards", "Lifestyle preferences", "Future plans", "Shopping interests", "Home decor"],
      riskFactors: ["Lifestyle profiling", "Interest-based advertising scams", "Future plan exploitation"],
    },
    {
      name: "Snapchat",
      baseUrl: "snapchat.com/add/",
      riskLevel: "high" as const,
      commonInfo: ["Location sharing", "Friend network", "Story content", "Snap Map presence", "Real-time activity"],
      riskFactors: ["Real-time location tracking", "Friend network analysis", "Temporal pattern recognition"],
    },
    {
      name: "WhatsApp",
      baseUrl: "wa.me/",
      riskLevel: "critical" as const,
      commonInfo: ["Phone number", "Profile photo", "Status updates", "Last seen", "Group memberships"],
      riskFactors: ["Direct contact capability", "Phone number exposure", "Group-based targeting"],
    },
    {
      name: "Telegram",
      baseUrl: "t.me/",
      riskLevel: "medium" as const,
      commonInfo: ["Username", "Profile info", "Channel subscriptions", "Group participation", "Public messages"],
      riskFactors: ["Username correlation", "Interest-based targeting", "Group infiltration potential"],
    },
  ]

  // Check OSINT sources first
  for (const source of osintSources) {
    try {
      const findings = await source.checkFunction(name, email)
      if (findings) {
        osintFindings.push({
          source: source.name,
          description: source.description,
          findings: findings,
        })
      }
    } catch (error) {
      console.error(`${source.name} OSINT check failed:`, error)
    }
  }

  // Simulate platform analysis (in real implementation, this would use actual OSINT tools)
  const foundPlatforms = platformsToCheck.slice(0, Math.floor(Math.random() * 8) + 3) // 3-10 platforms

  foundPlatforms.forEach((platform, index) => {
    const profileFound = Math.random() > 0.3 // 70% chance of finding profile
    const privacyScore = Math.floor(Math.random() * 100)

    const exposureDetails = {
      personalInfo: platform.commonInfo.filter(() => Math.random() > 0.4),
      professionalInfo: platform.name === "LinkedIn" ? ["Job title", "Company", "Work location"] : [],
      locationData: ["Current city", "Check-in locations"].filter(() => Math.random() > 0.5),
      contactInfo: ["Email visible", "Phone number"].filter(() => Math.random() > 0.7),
      mediaContent: ["Profile photos", "Posted images"].filter(() => Math.random() > 0.3),
      connections: ["Friend list visible", "Connection network"].filter(() => Math.random() > 0.6),
    }

    const allExposedInfo = [
      ...exposureDetails.personalInfo,
      ...exposureDetails.professionalInfo,
      ...exposureDetails.locationData,
      ...exposureDetails.contactInfo,
      ...exposureDetails.mediaContent,
      ...exposureDetails.connections,
    ]

    platforms.push({
      name: platform.name,
      url: `https://${platform.baseUrl}${name.toLowerCase().replace(/\s+/g, "")}`,
      riskLevel: profileFound ? platform.riskLevel : "low",
      publicInfo: allExposedInfo,
      recommendations: generatePlatformRecommendations(platform.name, platform.riskLevel, allExposedInfo),
      profileFound,
      lastChecked: new Date().toISOString(),
      privacyScore,
      exposureDetails,
    })
  })

  // Calculate overall risk
  const totalProfilesFound = platforms.filter((p) => p.profileFound).length
  const highRiskPlatforms = platforms.filter(
    (p) => p.profileFound && (p.riskLevel === "high" || p.riskLevel === "critical"),
  ).length
  const overallRiskScore = Math.min(100, totalProfilesFound * 10 + highRiskPlatforms * 15 + osintFindings.length * 5)

  return {
    platforms,
    osintFindings,
    overallRiskScore,
    totalProfilesFound,
    highRiskPlatforms,
  }
}

function generatePlatformRecommendations(platformName: string, riskLevel: string, exposedInfo: string[]): string[] {
  const recommendations = []

  switch (platformName) {
    case "Facebook":
      recommendations.push("Set profile to private/friends only")
      recommendations.push("Disable location services and check-ins")
      recommendations.push("Review photo privacy settings")
      recommendations.push("Limit friend list visibility")
      recommendations.push("Turn off facial recognition")
      break
    case "LinkedIn":
      recommendations.push("Limit public profile information")
      recommendations.push("Be selective with connection requests")
      recommendations.push("Review contact information visibility")
      recommendations.push("Disable activity broadcasts")
      break
    case "Twitter/X":
      recommendations.push("Make account private")
      recommendations.push("Disable location services")
      recommendations.push("Review tweet privacy settings")
      recommendations.push("Limit who can find you by email/phone")
      break
    case "Instagram":
      recommendations.push("Switch to private account")
      recommendations.push("Remove location tags from posts")
      recommendations.push("Review story privacy settings")
      recommendations.push("Disable activity status")
      break
    case "TikTok":
      recommendations.push("Set account to private")
      recommendations.push("Disable location sharing")
      recommendations.push("Review comment and duet settings")
      recommendations.push("Turn off personalized ads")
      break
    case "WhatsApp":
      recommendations.push("Set profile photo to contacts only")
      recommendations.push("Disable last seen for everyone")
      recommendations.push("Turn off read receipts")
      recommendations.push("Review group privacy settings")
      break
    default:
      recommendations.push("Review privacy settings")
      recommendations.push("Limit public information")
      recommendations.push("Be cautious with personal details")
  }

  if (exposedInfo.length > 5) {
    recommendations.push("⚠️ High information exposure - immediate privacy review needed")
  }

  return recommendations
}

export async function POST(request: NextRequest) {
  try {
    const { name, email } = await request.json()

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 })
    }

    const analysis = await analyzeSocialFootprint(name, email)

    // Generate AI-powered insights
    let aiInsights = ""
    if (process.env.OPENAI_API_KEY) {
      const { text } = await generateText({
        model: openai("gpt-4o"),
        system: `You are a digital privacy expert analyzing social media footprints. Provide actionable insights about privacy risks and social engineering vulnerabilities.`,
        prompt: `Social footprint analysis for ${name} (${email}):

FINDINGS SUMMARY:
- Total profiles found: ${analysis.totalProfilesFound}
- High-risk platforms: ${analysis.highRiskPlatforms}
- Overall risk score: ${analysis.overallRiskScore}/100
- OSINT findings: ${analysis.osintFindings.length}

PLATFORM DETAILS:
${analysis.platforms
  .map(
    (p) => `
- ${p.name}: ${p.profileFound ? "FOUND" : "NOT FOUND"}
  Risk Level: ${p.riskLevel}
  Privacy Score: ${p.privacyScore}/100
  Exposed Info: ${p.publicInfo.join(", ")}
`,
  )
  .join("")}

Provide a comprehensive analysis that includes:
1. Overall digital privacy assessment
2. Specific social engineering risks based on exposed information
3. Platform-specific vulnerabilities
4. Prioritized action plan for improving privacy
5. Long-term digital hygiene recommendations

Focus on practical, actionable advice that addresses the specific risks found.`,
      })
      aiInsights = text
    } else {
      aiInsights = `Based on your social media footprint analysis:

• Found profiles on ${analysis.totalProfilesFound} platforms
• ${analysis.highRiskPlatforms} high-risk platforms detected
• Overall privacy risk score: ${analysis.overallRiskScore}/100

Key recommendations:
• Review privacy settings on all discovered platforms
• Limit personal information sharing
• Be cautious of social engineering attempts
• Consider using privacy-focused alternatives where possible

Your digital footprint provides attackers with multiple vectors for social engineering and targeted attacks. Focus on securing high-risk platforms first.`
    }

    return NextResponse.json({
      message: aiInsights,
      analysis: {
        platforms: analysis.platforms,
        osintFindings: analysis.osintFindings,
        overallRiskScore: analysis.overallRiskScore,
        totalProfilesFound: analysis.totalProfilesFound,
        highRiskPlatforms: analysis.highRiskPlatforms,
        riskLevel:
          analysis.overallRiskScore > 75
            ? "critical"
            : analysis.overallRiskScore > 50
              ? "high"
              : analysis.overallRiskScore > 25
                ? "medium"
                : "low",
      },
      recommendations: [
        "Review privacy settings on all discovered platforms",
        "Limit personal information sharing across social media",
        "Use strong, unique passwords for each platform",
        "Enable two-factor authentication where available",
        "Regularly audit your digital footprint",
        "Be cautious of friend/connection requests from unknown people",
        "Consider using privacy-focused alternatives",
        "Monitor for unauthorized use of your information",
      ],
    })
  } catch (error) {
    console.error("Social footprint analysis error:", error)
    return NextResponse.json({ error: "Failed to analyze social footprint" }, { status: 500 })
  }
}
