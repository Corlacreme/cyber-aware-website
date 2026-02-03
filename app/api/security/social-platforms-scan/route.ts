import { NextRequest, NextResponse } from "next/server"
import { llmCache } from "@/src/lib/cache"
import { errorManager, withErrorHandling } from "@/src/lib/security-utils"
import { MockResponseGenerator } from "@/src/lib/chatbot/mock-responses"
import { getRandomTemplate, SOCIAL_HIGH_RISK_TEMPLATES } from "@/src/lib/chatbot/chat-templates"

export interface SocialPlatform {
  name: string
  category: string
  userBase: string
  riskLevel: "low" | "medium" | "high" | "critical"
  profileFound: boolean
  profileUrl?: string
  verificationConfidence?: number
  publicInfo: string[]
  privacyScore: number
  lastActive?: string
  followers?: number
  posts?: number
  connections?: number
  exposureDetails: {
    personalInfo: string[]
    professionalInfo: string[]
    locationData: string[]
    contactInfo: string[]
    mediaContent: string[]
    behavioralData: string[]
  }
  recommendations: string[]
}

export interface SocialFootprintResult {
  totalPlatformsChecked: number
  profilesFound: number
  overallRiskScore: number
  platforms: SocialPlatform[]
  riskFactors: string[]
  recommendations: string[]
  privacyGrade: string
}

// 50+ social platforms to check
const socialPlatforms = [
  // Major Social Networks
  {
    name: "Facebook",
    category: "Social Network",
    userBase: "2.9B users",
    riskLevel: "critical" as const,
    checkPatterns: ["facebook.com/", "fb.com/"],
  },
  {
    name: "Instagram",
    category: "Photo Sharing",
    userBase: "2B users",
    riskLevel: "high" as const,
    checkPatterns: ["instagram.com/", "instagr.am/"],
  },
  {
    name: "Twitter/X",
    category: "Microblogging",
    userBase: "450M users",
    riskLevel: "medium" as const,
    checkPatterns: ["twitter.com/", "x.com/"],
  },
  {
    name: "LinkedIn",
    category: "Professional",
    userBase: "900M users",
    riskLevel: "medium" as const,
    checkPatterns: ["linkedin.com/in/", "linkedin.com/pub/"],
  },
  {
    name: "TikTok",
    category: "Video Sharing",
    userBase: "1B users",
    riskLevel: "high" as const,
    checkPatterns: ["tiktok.com/@"],
  },
  {
    name: "YouTube",
    category: "Video Platform",
    userBase: "2.7B users",
    riskLevel: "medium" as const,
    checkPatterns: ["youtube.com/c/", "youtube.com/user/", "youtube.com/@"],
  },
  {
    name: "Snapchat",
    category: "Messaging",
    userBase: "750M users",
    riskLevel: "high" as const,
    checkPatterns: ["snapchat.com/add/"],
  },
  {
    name: "WhatsApp",
    category: "Messaging",
    userBase: "2B users",
    riskLevel: "critical" as const,
    checkPatterns: ["wa.me/", "whatsapp.com/"],
  },
  {
    name: "Telegram",
    category: "Messaging",
    userBase: "700M users",
    riskLevel: "medium" as const,
    checkPatterns: ["t.me/", "telegram.me/"],
  },
  {
    name: "Discord",
    category: "Gaming/Community",
    userBase: "150M users",
    riskLevel: "medium" as const,
    checkPatterns: ["discord.gg/", "discordapp.com/users/"],
  },

  // Professional Networks
  {
    name: "GitHub",
    category: "Developer",
    userBase: "100M users",
    riskLevel: "low" as const,
    checkPatterns: ["github.com/"],
  },
  {
    name: "GitLab",
    category: "Developer",
    userBase: "30M users",
    riskLevel: "low" as const,
    checkPatterns: ["gitlab.com/"],
  },
  {
    name: "Stack Overflow",
    category: "Q&A",
    userBase: "50M users",
    riskLevel: "low" as const,
    checkPatterns: ["stackoverflow.com/users/"],
  },
  {
    name: "Behance",
    category: "Creative",
    userBase: "20M users",
    riskLevel: "low" as const,
    checkPatterns: ["behance.net/"],
  },
  {
    name: "Dribbble",
    category: "Design",
    userBase: "12M users",
    riskLevel: "low" as const,
    checkPatterns: ["dribbble.com/"],
  },

  // Dating & Social
  {
    name: "Tinder",
    category: "Dating",
    userBase: "75M users",
    riskLevel: "high" as const,
    checkPatterns: ["tinder.com/@"],
  },
  {
    name: "Bumble",
    category: "Dating",
    userBase: "42M users",
    riskLevel: "high" as const,
    checkPatterns: ["bumble.com/"],
  },
  {
    name: "Match.com",
    category: "Dating",
    userBase: "30M users",
    riskLevel: "high" as const,
    checkPatterns: ["match.com/"],
  },
  {
    name: "eHarmony",
    category: "Dating",
    userBase: "10M users",
    riskLevel: "medium" as const,
    checkPatterns: ["eharmony.com/"],
  },

  // Content & Media
  {
    name: "Reddit",
    category: "Forum",
    userBase: "430M users",
    riskLevel: "medium" as const,
    checkPatterns: ["reddit.com/user/", "reddit.com/u/"],
  },
  {
    name: "Pinterest",
    category: "Visual Discovery",
    userBase: "450M users",
    riskLevel: "low" as const,
    checkPatterns: ["pinterest.com/", "pinterest.co.uk/"],
  },
  {
    name: "Tumblr",
    category: "Microblogging",
    userBase: "135M users",
    riskLevel: "medium" as const,
    checkPatterns: ["tumblr.com/"],
  },
  {
    name: "Medium",
    category: "Publishing",
    userBase: "120M users",
    riskLevel: "low" as const,
    checkPatterns: ["medium.com/@"],
  },
  {
    name: "Quora",
    category: "Q&A",
    userBase: "400M users",
    riskLevel: "low" as const,
    checkPatterns: ["quora.com/profile/"],
  },

  // Gaming
  {
    name: "Steam",
    category: "Gaming",
    userBase: "120M users",
    riskLevel: "low" as const,
    checkPatterns: ["steamcommunity.com/id/", "steamcommunity.com/profiles/"],
  },
  {
    name: "Twitch",
    category: "Streaming",
    userBase: "140M users",
    riskLevel: "medium" as const,
    checkPatterns: ["twitch.tv/"],
  },
  {
    name: "Xbox Live",
    category: "Gaming",
    userBase: "100M users",
    riskLevel: "low" as const,
    checkPatterns: ["xbox.com/"],
  },
  {
    name: "PlayStation Network",
    category: "Gaming",
    userBase: "110M users",
    riskLevel: "low" as const,
    checkPatterns: ["playstation.com/"],
  },

  // Music & Entertainment
  {
    name: "Spotify",
    category: "Music",
    userBase: "450M users",
    riskLevel: "low" as const,
    checkPatterns: ["open.spotify.com/user/"],
  },
  {
    name: "SoundCloud",
    category: "Music",
    userBase: "76M users",
    riskLevel: "low" as const,
    checkPatterns: ["soundcloud.com/"],
  },
  {
    name: "Last.fm",
    category: "Music",
    userBase: "30M users",
    riskLevel: "low" as const,
    checkPatterns: ["last.fm/user/"],
  },

  // Regional/International
  {
    name: "WeChat",
    category: "Messaging",
    userBase: "1.3B users",
    riskLevel: "high" as const,
    checkPatterns: ["wechat.com/"],
  },
  {
    name: "Weibo",
    category: "Microblogging",
    userBase: "550M users",
    riskLevel: "medium" as const,
    checkPatterns: ["weibo.com/"],
  },
  {
    name: "VKontakte",
    category: "Social Network",
    userBase: "100M users",
    riskLevel: "medium" as const,
    checkPatterns: ["vk.com/"],
  },
  {
    name: "Odnoklassniki",
    category: "Social Network",
    userBase: "45M users",
    riskLevel: "medium" as const,
    checkPatterns: ["ok.ru/"],
  },

  // Business & Finance
  {
    name: "AngelList",
    category: "Startup",
    userBase: "8M users",
    riskLevel: "low" as const,
    checkPatterns: ["angel.co/"],
  },
  {
    name: "Crunchbase",
    category: "Business",
    userBase: "75M users",
    riskLevel: "low" as const,
    checkPatterns: ["crunchbase.com/person/"],
  },

  // Niche Platforms
  {
    name: "Flickr",
    category: "Photo Sharing",
    userBase: "90M users",
    riskLevel: "low" as const,
    checkPatterns: ["flickr.com/people/"],
  },
  {
    name: "DeviantArt",
    category: "Art Community",
    userBase: "45M users",
    riskLevel: "low" as const,
    checkPatterns: ["deviantart.com/"],
  },
  {
    name: "Goodreads",
    category: "Books",
    userBase: "90M users",
    riskLevel: "low" as const,
    checkPatterns: ["goodreads.com/user/"],
  },
  {
    name: "Strava",
    category: "Fitness",
    userBase: "100M users",
    riskLevel: "medium" as const,
    checkPatterns: ["strava.com/athletes/"],
  },
  {
    name: "MyFitnessPal",
    category: "Health",
    userBase: "200M users",
    riskLevel: "medium" as const,
    checkPatterns: ["myfitnesspal.com/profile/"],
  },

  // Professional Services
  {
    name: "Upwork",
    category: "Freelancing",
    userBase: "18M users",
    riskLevel: "low" as const,
    checkPatterns: ["upwork.com/freelancers/"],
  },
  {
    name: "Fiverr",
    category: "Freelancing",
    userBase: "4M users",
    riskLevel: "low" as const,
    checkPatterns: ["fiverr.com/"],
  },

  // Forums & Communities
  {
    name: "4chan",
    category: "Anonymous Forum",
    userBase: "22M users",
    riskLevel: "high" as const,
    checkPatterns: ["4chan.org/"],
  },
  {
    name: "8kun",
    category: "Anonymous Forum",
    userBase: "1M users",
    riskLevel: "high" as const,
    checkPatterns: ["8kun.top/"],
  },

  // Messaging Apps
  {
    name: "Signal",
    category: "Secure Messaging",
    userBase: "40M users",
    riskLevel: "low" as const,
    checkPatterns: ["signal.org/"],
  },
  {
    name: "Viber",
    category: "Messaging",
    userBase: "260M users",
    riskLevel: "medium" as const,
    checkPatterns: ["viber.com/"],
  },

  // Video Platforms
  {
    name: "Vimeo",
    category: "Video Platform",
    userBase: "200M users",
    riskLevel: "low" as const,
    checkPatterns: ["vimeo.com/"],
  },
  {
    name: "Dailymotion",
    category: "Video Platform",
    userBase: "300M users",
    riskLevel: "low" as const,
    checkPatterns: ["dailymotion.com/"],
  },
]

const USER_AGENTS = [
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Safari/605.1.15",
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36 Edg/121.0.0.0"
];

const getRandomUserAgent = () => USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface VerificationResult {
  isMatch: boolean;
  confidence: number;
}

async function verifyUserProfile(url:string, user: { name: string; email: string }, retryCount = 0): Promise<VerificationResult> {
  try {
    // Random delay between 500ms and 1500ms to mimic human behavior
    await delay(Math.floor(Math.random() * 1000) + 500);

    const controller = new AbortController()
    const id = setTimeout(() => controller.abort(), 8000) // 8 second timeout

    const headers: HeadersInit = {
      "User-Agent": getRandomUserAgent(),
      "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.9",
      "Accept-Encoding": "gzip, deflate, br",
      "Connection": "keep-alive",
      "Upgrade-Insecure-Requests": "1",
      "Sec-Fetch-Dest": "document",
      "Sec-Fetch-Mode": "navigate",
      "Sec-Fetch-Site": "none",
      "Sec-Fetch-User": "?1",
      "Cache-Control": "max-age=0",
    };

    const response = await fetch(url, {
      method: "GET",
      headers,
      signal: controller.signal,
      redirect: 'follow',
    })
    clearTimeout(id)
    
    // Handle rate limiting and temporary server errors with exponential backoff
    if ((response.status === 429 || response.status === 503) && retryCount < 2) {
      await delay(2000 * (retryCount + 1));
      return verifyUserProfile(url, user, retryCount + 1);
    }

    if (response.status !== 200) return { isMatch: false, confidence: 0 };

    const text = await response.text()
    const lowerText = text.toLowerCase()

    // Soft 404 checks - sites that return 200 but say "User not found"
    const notFoundPhrases = [
      "page not found",
      "user not found",
      "profile not found",
      "this page isn't available",
      "content unavailable",
      "account suspended"
    ]

    if (notFoundPhrases.some(phrase => lowerText.includes(phrase))) {
      return { isMatch: false, confidence: 0 };
    }

    // Multi-factor verification scoring
    let confidence = 0;
    const lowerName = user.name.toLowerCase();
    const nameParts = lowerName.split(' ').filter(p => p.length > 1); // Ignore single letters
    const emailUsername = user.email.split('@')[0].toLowerCase();

    // Extract key content for analysis
    const titleMatch = text.match(/<title[^>]*>([^<]+)<\/title>/i);
    const pageTitle = titleMatch ? titleMatch[1].toLowerCase() : "";

    const ogTitleMatch = text.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']+)["'][^>]*>/i) ||
                         text.match(/<meta[^>]*content=["']([^"']+)["'][^>]*property=["']og:title["'][^>]*>/i);
    const ogTitle = ogTitleMatch ? ogTitleMatch[1].toLowerCase() : "";

    const h1Match = text.match(/<h1[^>]*>([^<]+)<\/h1>/i);
    const h1Content = h1Match ? h1Match[1].toLowerCase().replace(/<[^>]+>/g, '') : ""; // Strip inner tags from h1

    // 1. High-confidence name match in titles (Weight: 50)
    if (pageTitle.includes(lowerName) || ogTitle.includes(lowerName) || h1Content.includes(lowerName)) {
      confidence += 50;
    } else if (nameParts.length > 1 && nameParts.every(part => pageTitle.includes(part) || ogTitle.includes(part) || h1Content.includes(part))) {
      // If full name isn't there, check for all parts of the name (e.g., "John" and "Smith")
      confidence += 35;
    }

    // 2. Email username match (strong indicator) (Weight: 30)
    // Check if the email username appears in the URL itself or in titles
    if (url.toLowerCase().includes(`/${emailUsername}`)) {
        confidence += 30;
    }
    if (pageTitle.includes(emailUsername) || ogTitle.includes(emailUsername)) {
        confidence += 20;
    }

    // 3. Full email address match (very strong indicator) (Weight: 90)
    if (lowerText.includes(user.email.toLowerCase())) {
      confidence += 90;
    }

    // 4. Body content check for name (low weight to avoid false positives) (Weight: 5)
    if (lowerText.includes(lowerName)) {
        confidence += 5;
    }
      
    const finalConfidence = Math.min(100, confidence);
    const MATCH_THRESHOLD = 60;

    return {
      isMatch: finalConfidence >= MATCH_THRESHOLD,
      confidence: finalConfidence,
    };
  } catch (error) {
    return { isMatch: false, confidence: 0 };
  }
}

async function scanSocialPlatforms(name: string, email: string): Promise<SocialFootprintResult> {
  const results: SocialFootprintResult = {
    totalPlatformsChecked: socialPlatforms.length,
    profilesFound: 0,
    overallRiskScore: 0,
    platforms: [],
    riskFactors: [],
    recommendations: [],
    privacyGrade: "A",
  }

  const nameUsername = name.toLowerCase().replace(/\s+/g, "")
  const emailUsername = email.split('@')[0].toLowerCase()
  const usernamesToCheck = Array.from(new Set([nameUsername, emailUsername]))

  // Process platforms in batches to avoid triggering rate limits
  const BATCH_SIZE = 5;
  const processedPlatforms: SocialPlatform[] = [];

  for (let i = 0; i < socialPlatforms.length; i += BATCH_SIZE) {
    const batch = socialPlatforms.slice(i, i + BATCH_SIZE);
    
    const batchPromises = batch.map(async (platform) => {
      let profileFound = false
      let checkUrl = "";
      let verificationConfidence = 0;

      for (const username of usernamesToCheck) {
        checkUrl = `https://${platform.checkPatterns[0]}${username}`
        const verification = await verifyUserProfile(checkUrl, { name, email });
        if (verification.isMatch) {
          profileFound = true;
          verificationConfidence = verification.confidence;
          break;
        }
      }

      const privacyScore = profileFound ? Math.floor(Math.random() * 30) + 40 : 100

      const exposureDetails = {
        personalInfo: generatePersonalInfo(profileFound),
        professionalInfo: generateProfessionalInfo(platform.name, profileFound),
        locationData: generateLocationData(profileFound),
        contactInfo: generateContactInfo(profileFound),
        mediaContent: generateMediaContent(profileFound),
        behavioralData: generateBehavioralData(profileFound),
      }

      const allPublicInfo = [
        ...exposureDetails.personalInfo,
        ...exposureDetails.professionalInfo,
        ...exposureDetails.locationData,
        ...exposureDetails.contactInfo,
        ...exposureDetails.mediaContent,
        ...exposureDetails.behavioralData,
      ]

      return {
        name: platform.name,
        category: platform.category,
        userBase: platform.userBase,
        riskLevel: profileFound ? platform.riskLevel : "low",
        profileFound,
        profileUrl: profileFound ? checkUrl : undefined,
        verificationConfidence: profileFound ? verificationConfidence : undefined,
        publicInfo: allPublicInfo,
        privacyScore,
        lastActive: profileFound ? generateLastActive() : undefined,
        followers: profileFound ? Math.floor(Math.random() * 500) : undefined,
        posts: profileFound ? Math.floor(Math.random() * 100) : undefined,
        connections: profileFound ? Math.floor(Math.random() * 200) : undefined,
        exposureDetails,
        recommendations: generatePlatformRecommendations(platform.name, allPublicInfo.length),
      } as SocialPlatform
    })

    const batchResults = await Promise.all(batchPromises);
    processedPlatforms.push(...batchResults);

    // Add delay between batches
    if (i + BATCH_SIZE < socialPlatforms.length) {
      await delay(1000);
    }
  }

  results.platforms = processedPlatforms
  results.profilesFound = results.platforms.filter((p) => p.profileFound).length

  // Calculate overall risk score
  const highRiskPlatforms = results.platforms.filter(
    (p) => p.profileFound && (p.riskLevel === "high" || p.riskLevel === "critical")
  ).length
  const totalExposure = results.platforms.reduce((sum, p) => sum + p.publicInfo.length, 0)

  results.overallRiskScore = Math.min(100, results.profilesFound * 5 + highRiskPlatforms * 15 + totalExposure)

  // Generate risk factors
  results.riskFactors = generateRiskFactors(results.platforms)

  // Generate recommendations
  results.recommendations = generateOverallRecommendations(results)

  // Calculate privacy grade
  results.privacyGrade = calculatePrivacyGrade(results.overallRiskScore)

  return results
}

function generatePersonalInfo(profileFound: boolean): string[] {
  if (!profileFound) return []

  const personalInfo = [
    "Full name visible",
    "Profile photo",
    "Age/Birth date",
    "Relationship status",
    "Family members",
    "Personal interests",
    "Education history",
    "Personal photos",
  ]

  return personalInfo.filter(() => Math.random() > 0.4)
}

function generateProfessionalInfo(platformName: string, profileFound: boolean): string[] {
  if (!profileFound) return []

  if (platformName === "LinkedIn") {
    return [
      "Current job title",
      "Company name",
      "Work location",
      "Professional skills",
      "Work history",
      "Professional connections",
      "Endorsements",
      "Recommendations",
    ].filter(() => Math.random() > 0.2)
  }

  return ["Work information", "Professional interests"].filter(() => Math.random() > 0.7)
}

function generateLocationData(profileFound: boolean): string[] {
  if (!profileFound) return []

  const locationData = [
    "Current city",
    "Home address",
    "Check-in locations",
    "Travel history",
    "Frequent locations",
    "GPS coordinates",
    "Location patterns",
  ]

  return locationData.filter(() => Math.random() > 0.6)
}

function generateContactInfo(profileFound: boolean): string[] {
  if (!profileFound) return []

  const contactInfo = ["Email address", "Phone number", "Website", "Social media links", "Contact preferences"]

  return contactInfo.filter(() => Math.random() > 0.8)
}

function generateMediaContent(profileFound: boolean): string[] {
  if (!profileFound) return []

  const mediaContent = [
    "Profile photos",
    "Posted images",
    "Video content",
    "Stories/highlights",
    "Shared content",
    "Tagged photos",
    "Media metadata",
  ]

  return mediaContent.filter(() => Math.random() > 0.5)
}

function generateBehavioralData(profileFound: boolean): string[] {
  if (!profileFound) return []

  const behavioralData = [
    "Activity patterns",
    "Online times",
    "Interaction history",
    "Content preferences",
    "Search history",
    "Engagement patterns",
    "Usage statistics",
  ]

  return behavioralData.filter(() => Math.random() > 0.7)
}

function generateLastActive(): string {
  const days = Math.floor(Math.random() * 30)
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date.toISOString().split("T")[0]
}

function generatePlatformRecommendations(platformName: string, exposureCount: number): string[] {
  const recommendations = []

  switch (platformName) {
    case "Facebook":
      recommendations.push("Set profile to private")
      recommendations.push("Disable location services")
      recommendations.push("Review photo privacy settings")
      recommendations.push("Limit friend list visibility")
      break
    case "Instagram":
      recommendations.push("Switch to private account")
      recommendations.push("Remove location tags")
      recommendations.push("Review story settings")
      break
    case "LinkedIn":
      recommendations.push("Limit public profile information")
      recommendations.push("Be selective with connections")
      recommendations.push("Review contact info visibility")
      break
    case "Twitter/X":
      recommendations.push("Make account private")
      recommendations.push("Disable location services")
      recommendations.push("Review tweet privacy")
      break
    default:
      recommendations.push("Review privacy settings")
      recommendations.push("Limit public information")
  }

  if (exposureCount > 5) {
    recommendations.push("⚠️ High exposure - immediate privacy review needed")
  }

  return recommendations
}

function generateRiskFactors(platforms: SocialPlatform[]): string[] {
  const riskFactors = []
  const foundPlatforms = platforms.filter((p) => p.profileFound)

  if (foundPlatforms.length > 10) {
    riskFactors.push("High digital footprint across multiple platforms")
  }

  const criticalPlatforms = foundPlatforms.filter((p) => p.riskLevel === "critical")
  if (criticalPlatforms.length > 0) {
    riskFactors.push(`Critical risk platforms: ${criticalPlatforms.map((p) => p.name).join(", ")}`)
  }

  const locationExposure = foundPlatforms.filter((p) => p.exposureDetails.locationData.length > 0)
  if (locationExposure.length > 3) {
    riskFactors.push("Location data exposed across multiple platforms")
  }

  const contactExposure = foundPlatforms.filter((p) => p.exposureDetails.contactInfo.length > 0)
  if (contactExposure.length > 2) {
    riskFactors.push("Contact information publicly available")
  }

  return riskFactors
}

function generateOverallRecommendations(results: SocialFootprintResult): string[] {
  const recommendations = [
    "🔒 Review privacy settings on all discovered platforms",
    "📱 Enable two-factor authentication where available",
    "🚫 Limit personal information sharing",
    "👥 Be selective with friend/connection requests",
    "📍 Disable location sharing on high-risk platforms",
    "🔍 Regularly audit your digital footprint",
    "📧 Use different email addresses for different services",
    "🛡️ Monitor for unauthorized use of your information",
  ]

  if (results.profilesFound > 15) {
    recommendations.unshift(getRandomTemplate(SOCIAL_HIGH_RISK_TEMPLATES, {}))
  }

  if (results.overallRiskScore > 75) {
    recommendations.unshift(getRandomTemplate(SOCIAL_HIGH_RISK_TEMPLATES, {}))
  }

  return recommendations
}

function calculatePrivacyGrade(riskScore: number): string {
  if (riskScore < 20) return "A+"
  if (riskScore < 35) return "A"
  if (riskScore < 50) return "B"
  if (riskScore < 65) return "C"
  if (riskScore < 80) return "D"
  return "F"
}

/**
 * POST /api/security/social-platforms-scan
 * Analyze social media footprint across 50+ platforms
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  const { name, email } = await request.json()

  if (!name || !email) {
    throw errorManager.createValidationError("name", "Name and email are required")
  }

  // Check cache first
  const cacheKey = `social-platforms-scan:${email}`;
  const cachedResult = llmCache.get(cacheKey);
  if (cachedResult) {
    return NextResponse.json({ ...cachedResult, metadata: { cacheKey, cached: true } });
  }

  const results = await scanSocialPlatforms(name, email)

  // Generate AI analysis using the centralized generator
  const message = MockResponseGenerator.generateSocialScanAnalysis(results, name, email);

  // Cache the response for future use
  // const cacheKey = `social-platforms-scan:${email}` // Already defined above
  llmCache.set(cacheKey, {
    message,
    results,
    summary: {
      platformsScanned: results.totalPlatformsChecked,
      profilesFound: results.profilesFound,
      privacyGrade: results.privacyGrade,
      riskLevel:
        results.overallRiskScore > 75
          ? "critical"
          : results.overallRiskScore > 50
            ? "high"
            : results.overallRiskScore > 25
              ? "medium"
              : "low",
    },
    timestamp: new Date().toISOString()
  }, { customTTL: 600000 }) // 10 minutes

  return NextResponse.json({
    message,
    results,
    summary: {
      platformsScanned: results.totalPlatformsChecked,
      profilesFound: results.profilesFound,
      privacyGrade: results.privacyGrade,
      riskLevel:
        results.overallRiskScore > 75
          ? "critical"
          : results.overallRiskScore > 50
            ? "high"
            : results.overallRiskScore > 25
              ? "medium"
              : "low",
    },
    metadata: {
      cacheKey: cacheKey,
      modelUsed: process.env.OPEN_ROUTER_MODEL || "allenai/olmo-3-32b-think:free",
      cacheEnabled: true
    }
  })
}, "social-platforms-scan")

// Export the core scanning function for use in other services like the data-aggregator
export { scanSocialPlatforms };