import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: NextRequest) {
  try {
    const { email, name } = await request.json()

    if (!email || !name) {
      return NextResponse.json({ error: "Email and name are required" }, { status: 400 })
    }

    // Get comprehensive email analysis
    const emailResponse = await fetch(`${request.nextUrl.origin}/api/security/email-check`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })
    const emailData = await emailResponse.json()

    // Get comprehensive social footprint analysis
    const socialResponse = await fetch(`${request.nextUrl.origin}/api/security/social-footprint`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    })
    const socialData = await socialResponse.json()

    // Calculate overall risk
    const emailRiskScore = emailData.totalExposures ? Math.min(100, emailData.totalExposures * 15) : 0
    const socialRiskScore = socialData.analysis?.overallRiskScore || 0
    const overallRiskScore = Math.round((emailRiskScore + socialRiskScore) / 2)

    const overallRisk =
      overallRiskScore > 75 ? "critical" : overallRiskScore > 50 ? "high" : overallRiskScore > 25 ? "medium" : "low"

    // Generate comprehensive AI assessment
    let comprehensiveAssessment = ""
    if (process.env.OPENAI_API_KEY) {
      const { text } = await generateText({
        model: openai("gpt-4o"),
        system: `You are a senior cybersecurity consultant providing a comprehensive digital security assessment. Be thorough, professional, and provide a structured analysis with clear action items.`,
        prompt: `Complete digital security assessment for ${name} (${email}):

EMAIL SECURITY ANALYSIS:
- Total exposures found: ${emailData.totalExposures || 0}
- Breach databases checked: ${emailData.sourcesChecked?.join(", ") || "Standard sources"}
- Data types exposed: ${emailData.comprehensiveAnalysis?.dataTypesExposed?.join(", ") || "None"}
- Sensitive breaches: ${emailData.comprehensiveAnalysis?.sensitiveBreaches || 0}
- Risk level: ${emailData.riskLevel}

SOCIAL MEDIA FOOTPRINT:
- Platforms found: ${socialData.analysis?.totalProfilesFound || 0}
- High-risk platforms: ${socialData.analysis?.highRiskPlatforms || 0}
- OSINT findings: ${socialData.analysis?.osintFindings?.length || 0}
- Social risk score: ${socialRiskScore}/100

OVERALL ASSESSMENT:
- Combined risk score: ${overallRiskScore}/100
- Risk classification: ${overallRisk}

Provide a comprehensive executive summary that includes:

1. **EXECUTIVE SUMMARY** - Overall security posture and key findings
2. **CRITICAL VULNERABILITIES** - Immediate threats requiring urgent attention
3. **EMAIL SECURITY STATUS** - Detailed breach analysis and implications
4. **DIGITAL FOOTPRINT ANALYSIS** - Social media exposure and privacy risks
5. **THREAT LANDSCAPE** - Specific attack vectors you're vulnerable to
6. **IMMEDIATE ACTION PLAN** - Top 5 urgent steps (next 24-48 hours)
7. **STRATEGIC SECURITY ROADMAP** - Long-term improvements (next 30-90 days)
8. **ONGOING MONITORING** - Continuous security practices

Structure this as a professional security briefing with clear priorities and timelines.`,
      })
      comprehensiveAssessment = text
    } else {
      comprehensiveAssessment = `COMPREHENSIVE DIGITAL SECURITY ASSESSMENT

EXECUTIVE SUMMARY:
Your digital security assessment reveals a ${overallRisk} risk profile based on ${emailData.totalExposures || 0} email exposures and ${socialData.analysis?.totalProfilesFound || 0} social media profiles found.

KEY FINDINGS:
• Email breach exposures: ${emailData.totalExposures || 0}
• Social media platforms: ${socialData.analysis?.totalProfilesFound || 0}
• High-risk social platforms: ${socialData.analysis?.highRiskPlatforms || 0}
• Overall risk score: ${overallRiskScore}/100

IMMEDIATE ACTIONS NEEDED:
1. Change passwords for all accounts associated with ${email}
2. Enable two-factor authentication on all important accounts
3. Review privacy settings on discovered social media platforms
4. Monitor accounts for suspicious activity
5. Consider using a password manager

LONG-TERM RECOMMENDATIONS:
• Regular security audits of your digital footprint
• Implement comprehensive password hygiene
• Limit personal information sharing on social media
• Stay informed about emerging cyber threats
• Consider professional cybersecurity monitoring services

This assessment provides a baseline for improving your digital security posture.`
    }

    // Combine all recommendations
    const allRecommendations = [
      ...(emailData.recommendations || []),
      ...(socialData.recommendations || []),
      "🔄 Regularly monitor your digital footprint",
      "📚 Stay educated about emerging cyber threats",
      "🛡️ Consider professional cybersecurity monitoring",
      "📱 Secure all your devices with strong authentication",
      "🌐 Use VPN for sensitive online activities",
    ]

    return NextResponse.json({
      message: comprehensiveAssessment,
      riskLevel: overallRisk,
      overallRiskScore,
      recommendations: [...new Set(allRecommendations)], // Remove duplicates
      emailAnalysis: {
        totalExposures: emailData.totalExposures || 0,
        breachCount: emailData.breachCount || 0,
        pasteCount: emailData.pasteCount || 0,
        sourcesChecked: emailData.sourcesChecked || [],
        riskLevel: emailData.riskLevel,
        comprehensiveAnalysis: emailData.comprehensiveAnalysis,
      },
      socialAnalysis: {
        totalProfilesFound: socialData.analysis?.totalProfilesFound || 0,
        highRiskPlatforms: socialData.analysis?.highRiskPlatforms || 0,
        platforms: socialData.analysis?.platforms || [],
        osintFindings: socialData.analysis?.osintFindings || [],
        overallRiskScore: socialRiskScore,
        riskLevel: socialData.analysis?.riskLevel,
      },
      assessment: {
        emailRisk: emailData.riskLevel,
        socialRisk: socialData.analysis?.riskLevel || "low",
        overallRisk,
        timestamp: new Date().toISOString(),
        nextReviewDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      },
    })
  } catch (error) {
    console.error("Full assessment error:", error)
    return NextResponse.json({ error: "Failed to complete comprehensive security assessment" }, { status: 500 })
  }
}
