"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Brain,
  Mail,
  Phone,
  MessageSquare,
  Video,
  QrCode,
  Smartphone,
  Users,
  ArrowLeft,
  TrendingUp,
  Eye,
} from "lucide-react"

interface PhishingScenario {
  id: number
  type: "email" | "sms" | "call" | "social" | "video" | "qr" | "app" | "website"
  category: "traditional" | "ai_powered" | "emerging" | "social_engineering"
  title: string
  content: string
  sender: string
  context: string
  isPhishing: boolean
  difficulty: "easy" | "medium" | "hard" | "expert"
  redFlags: string[]
  legitimateAlternative?: string
  aiTechnique?: string
  explanation: string
  preventionTips: string[]
}

const phishingScenarios: PhishingScenario[] = [
  // Traditional Phishing
  {
    id: 1,
    type: "email",
    category: "traditional",
    title: "Account Suspension Notice",
    content:
      "Your email account will be suspended in 24 hours due to suspicious activity. Click here to verify your account immediately: http://gmail-security-check.net/verify",
    sender: "security@gmail.com",
    context: "Received in your work email inbox",
    isPhishing: true,
    difficulty: "easy",
    redFlags: ["Urgent deadline", "Suspicious URL domain", "Generic greeting", "Threatening language"],
    explanation:
      "This is a classic phishing email using urgency and fear tactics. The URL domain is fake (gmail-security-check.net instead of gmail.com).",
    preventionTips: [
      "Always check the sender's email domain carefully",
      "Hover over links to see the real destination",
      "Google/Gmail will never ask you to verify via email links",
      "When in doubt, log in directly through the official website",
    ],
  },
  {
    id: 2,
    type: "sms",
    category: "traditional",
    title: "Package Delivery Failed",
    content:
      "Royal Mail: Your package delivery failed. Reschedule delivery and pay £2.99 fee: https://royalmail-redelivery.co.uk/track/AB123456",
    sender: "RoyalMail",
    context: "Text message to your mobile phone",
    isPhishing: true,
    difficulty: "easy",
    redFlags: ["Unexpected delivery", "Payment request", "Suspicious URL", "Generic tracking number"],
    explanation:
      "Fake delivery scams are very common. Royal Mail doesn't charge redelivery fees via text, and the URL is not the official domain.",
    preventionTips: [
      "Check if you're actually expecting a delivery",
      "Royal Mail uses royalmail.com, not other domains",
      "Never pay unexpected fees via text message links",
      "Contact Royal Mail directly if unsure",
    ],
  },
  {
    id: 3,
    type: "email",
    category: "traditional",
    title: "HMRC Tax Refund",
    content:
      "You are entitled to a tax refund of £847.32. To claim your refund, please complete the secure form: https://hmrc-refunds.gov-uk.net/claim/ref847832",
    sender: "noreply@hmrc.gov.uk",
    context: "Email received during tax season",
    isPhishing: true,
    difficulty: "medium",
    redFlags: [
      "Unexpected refund",
      "Suspicious URL with extra domain",
      "No personal details",
      "Generic reference number",
    ],
    explanation:
      "HMRC scams are common during tax season. The URL uses 'gov-uk.net' instead of the official 'gov.uk' domain.",
    preventionTips: [
      "HMRC uses gov.uk domains only",
      "Check your actual tax status through official channels",
      "HMRC will contact you by post for important matters",
      "Be suspicious of unexpected refunds",
    ],
  },
  {
    id: 4,
    type: "email",
    category: "traditional",
    title: "Legitimate Bank Communication",
    content:
      "Your monthly statement is now available. Log in to your online banking to view your statement. If you have questions, call us at 0800 123 4567.",
    sender: "statements@lloydsbank.co.uk",
    context: "Monthly email from your actual bank",
    isPhishing: false,
    difficulty: "easy",
    redFlags: [],
    legitimateAlternative: "This is a legitimate communication",
    explanation:
      "This is a genuine bank communication. It doesn't ask for personal information, uses the correct domain, and provides official contact information.",
    preventionTips: [
      "Legitimate banks use their official domains",
      "They don't ask for passwords or PINs via email",
      "They provide official phone numbers you can verify",
      "Monthly statements are routine communications",
    ],
  },

  // AI-Powered Threats
  {
    id: 5,
    type: "call",
    category: "ai_powered",
    title: "AI Voice Cloning - Family Emergency",
    content:
      "Hi mum, it's me Sarah. I'm in trouble - I've been in a car accident and I'm at the police station. I need you to send £500 immediately to this account for bail money. Please don't call my normal number, they took my phone. The officer will give you the details.",
    sender: "Unknown Number",
    context: "Phone call with voice that sounds exactly like your daughter",
    isPhishing: true,
    difficulty: "expert",
    redFlags: ["Urgent money request", "Can't use normal contact", "Emotional manipulation", "Prevents verification"],
    aiTechnique: "Voice cloning using AI to replicate family member's voice",
    explanation:
      "AI voice cloning can now replicate anyone's voice from just a few seconds of audio from social media. This creates highly convincing family emergency scams.",
    preventionTips: [
      "Always verify through a known contact method",
      "Ask questions only the real person would know",
      "Hang up and call the person directly",
      "Be aware that voices can now be faked perfectly",
    ],
  },
  {
    id: 6,
    type: "email",
    category: "ai_powered",
    title: "Personalized LinkedIn Phishing",
    content:
      "Hi John, I saw your recent post about the marketing conference in Manchester. As a fellow marketing professional at TechCorp, I thought you'd be interested in this exclusive industry report about digital trends in the North West. Download here: https://marketing-insights-nw.com/report/john-smith",
    sender: "emma.wilson@techcorp-consulting.com",
    context: "Email referencing your actual LinkedIn posts and location",
    isPhishing: true,
    difficulty: "hard",
    redFlags: [
      "Too much personal knowledge",
      "Suspicious domain",
      "Unsolicited attachment",
      "Creates false connection",
    ],
    aiTechnique: "AI scraped your social media to create personalized content",
    explanation:
      "AI can now scrape social media profiles to create highly personalized phishing emails that reference your actual posts, location, and interests.",
    preventionTips: [
      "Be suspicious of unsolicited emails with personal details",
      "Verify the sender through official company channels",
      "Check if the domain matches the claimed company",
      "Limit personal information on social media",
    ],
  },
  {
    id: 7,
    type: "social",
    category: "ai_powered",
    title: "AI Chatbot Banking Scam",
    content:
      "WhatsApp message: 'Hello, this is Barclays Security. We've detected unusual activity on your account. For your security, please confirm your details with our automated system.' [Followed by a very convincing chatbot conversation asking for banking details]",
    sender: "Barclays Security",
    context: "WhatsApp message with AI chatbot responses",
    isPhishing: true,
    difficulty: "hard",
    redFlags: [
      "Unsolicited WhatsApp contact",
      "Requests for banking details",
      "Automated responses",
      "Not through official channels",
    ],
    aiTechnique: "AI chatbot trained to conduct convincing banking conversations",
    explanation:
      "AI chatbots can now conduct sophisticated conversations that feel human-like, making phone and messaging scams much more convincing.",
    preventionTips: [
      "Banks don't contact customers via WhatsApp",
      "Never share banking details through messaging apps",
      "Contact your bank directly through official numbers",
      "Be suspicious of automated security conversations",
    ],
  },
  {
    id: 8,
    type: "video",
    category: "ai_powered",
    title: "Deepfake CEO Wire Transfer",
    content:
      "Video call from your CEO: 'I need you to process an urgent wire transfer for £50,000 to our new supplier in Singapore. This is confidential - don't discuss with anyone else. I'll send the details via encrypted email.'",
    sender: "CEO (Video Call)",
    context: "Teams/Zoom call that looks and sounds exactly like your CEO",
    isPhishing: true,
    difficulty: "expert",
    redFlags: ["Urgent financial request", "Secrecy demands", "Unusual payment method", "No verification process"],
    aiTechnique: "Deepfake video and voice synthesis of company CEO",
    explanation:
      "Deepfake technology can now create convincing video calls of anyone, making business email compromise attacks extremely sophisticated.",
    preventionTips: [
      "Always verify large financial requests through multiple channels",
      "Establish code words or verification procedures with executives",
      "Be suspicious of urgent, secret financial requests",
      "Use official company procedures for wire transfers",
    ],
  },
  {
    id: 9,
    type: "social",
    category: "ai_powered",
    title: "AI-Generated Romance Scam",
    content:
      "Dating app profile with AI-generated photos and messages: 'I'm a doctor working overseas. I've fallen in love with you and want to visit, but I need help with travel expenses. Can you send £2,000? I'll pay you back when I arrive.'",
    sender: "Dr. Michael (Dating App)",
    context: "Months-long relationship on dating app with AI-generated person",
    isPhishing: true,
    difficulty: "expert",
    redFlags: ["Requests for money", "Can't meet in person", "Professional photos", "Emotional manipulation"],
    aiTechnique: "AI-generated profile photos and personalized romantic messages",
    explanation:
      "AI can now generate realistic photos and personalized romantic content, making romance scams much more convincing and harder to detect.",
    preventionTips: [
      "Never send money to someone you haven't met",
      "Video call before developing serious relationships",
      "Be suspicious of professional-quality photos",
      "Research reverse image searches on profile photos",
    ],
  },
  {
    id: 10,
    type: "call",
    category: "ai_powered",
    title: "AI Tech Support Scam",
    content:
      "Phone call with perfect English accent: 'This is Microsoft Technical Support. Our systems show your computer has been infected with malware. I can help you fix this remotely. Please download TeamViewer and give me access to clean your system.'",
    sender: "Microsoft Support",
    context: "Professional-sounding call with AI-enhanced voice",
    isPhishing: true,
    difficulty: "medium",
    redFlags: [
      "Unsolicited tech support",
      "Remote access request",
      "Urgent computer problems",
      "Not through official channels",
    ],
    aiTechnique: "AI voice enhancement to sound more professional and trustworthy",
    explanation:
      "AI can enhance voices to sound more professional and trustworthy, making tech support scams more convincing than ever.",
    preventionTips: [
      "Microsoft doesn't make unsolicited support calls",
      "Never give remote access to unknown callers",
      "Hang up and contact official support if concerned",
      "Be suspicious of urgent computer security warnings",
    ],
  },
  {
    id: 11,
    type: "website",
    category: "ai_powered",
    title: "Fake Government Investment Scheme",
    content:
      "Professional website: 'UK Government Green Energy Investment Scheme - Earn 15% guaranteed returns. As seen on BBC News. Limited time offer for UK residents. Invest now with your National Insurance number and bank details.'",
    sender: "gov-investment-scheme.co.uk",
    context: "Professional website with AI-generated news articles and testimonials",
    isPhishing: true,
    difficulty: "hard",
    redFlags: ["Too good to be true returns", "Fake government domain", "Requests for NI number", "Pressure tactics"],
    aiTechnique: "AI-generated fake news articles and testimonials",
    explanation:
      "AI can generate convincing fake news articles and testimonials to support investment scams, making them appear legitimate.",
    preventionTips: [
      "Government investment schemes use official .gov.uk domains",
      "Research any investment through official government websites",
      "Be suspicious of guaranteed high returns",
      "Never share National Insurance numbers for investments",
    ],
  },

  // Emerging Threats
  {
    id: 12,
    type: "qr",
    category: "emerging",
    title: "QR Code Menu Phishing",
    content:
      "QR code on restaurant table leads to a menu website that asks: 'For contactless ordering, please enter your card details to start a tab. We'll only charge for what you order.'",
    sender: "Restaurant QR Code",
    context: "QR code sticker on restaurant table",
    isPhishing: true,
    difficulty: "medium",
    redFlags: [
      "Requests payment upfront",
      "Not official restaurant branding",
      "Suspicious URL",
      "No staff verification",
    ],
    explanation:
      "Criminals place fake QR codes over legitimate ones to steal payment information. Always verify QR codes with restaurant staff.",
    preventionTips: [
      "Ask staff to verify QR codes before scanning",
      "Check the URL after scanning before entering details",
      "Be suspicious of upfront payment requests",
      "Use official restaurant apps when possible",
    ],
  },
  {
    id: 13,
    type: "app",
    category: "emerging",
    title: "Fake Banking App Update",
    content:
      "Pop-up notification: 'Critical Security Update Required - Your Lloyds Banking App needs an urgent security update. Download now to protect your account.' Links to fake app store page.",
    sender: "Lloyds Bank App",
    context: "Pop-up on your phone while browsing",
    isPhishing: true,
    difficulty: "medium",
    redFlags: [
      "Urgent security update",
      "Not from official app store",
      "Pop-up notification",
      "Suspicious download link",
    ],
    explanation:
      "Fake app updates can install malware or steal banking credentials. Always update apps through official app stores only.",
    preventionTips: [
      "Only update apps through official app stores",
      "Banks don't send update notifications via pop-ups",
      "Check app store directly for legitimate updates",
      "Be suspicious of urgent security update requests",
    ],
  },

  // Social Engineering
  {
    id: 14,
    type: "social",
    category: "social_engineering",
    title: "Instagram Crypto Investment",
    content:
      "Instagram DM from attractive profile: 'I've made £10,000 this month trading Bitcoin with this amazing system. My mentor is accepting 5 new students. Want to join? Just send £500 to get started and I'll add you to the private group.'",
    sender: "@cryptoqueen_lifestyle",
    context: "Direct message on Instagram with luxury lifestyle photos",
    isPhishing: true,
    difficulty: "medium",
    redFlags: ["Get rich quick scheme", "Upfront payment required", "Exclusive opportunity", "Lifestyle manipulation"],
    explanation:
      "Social media investment scams use fake lifestyle imagery and testimonials to lure victims into cryptocurrency and trading scams.",
    preventionTips: [
      "Be suspicious of unsolicited investment opportunities",
      "Research any investment thoroughly",
      "Never send money for 'exclusive' opportunities",
      "Remember: if it sounds too good to be true, it probably is",
    ],
  },
  {
    id: 15,
    type: "social",
    category: "social_engineering",
    title: "Legitimate LinkedIn Job Opportunity",
    content:
      "LinkedIn message: 'Hi, I'm a recruiter at Deloitte. I saw your profile and think you'd be perfect for a Senior Analyst role we have open. The salary is £45,000-55,000. Would you be interested in a brief call to discuss? You can verify my profile and contact Deloitte directly.'",
    sender: "Sarah Johnson - Deloitte Recruiter",
    context: "LinkedIn message from verified recruiter profile",
    isPhishing: false,
    difficulty: "medium",
    redFlags: [],
    legitimateAlternative: "This appears to be a legitimate job opportunity",
    explanation:
      "This is likely legitimate - the recruiter provides verification methods, realistic salary, and doesn't ask for money or personal information upfront.",
    preventionTips: [
      "Legitimate recruiters can be verified through company websites",
      "They don't ask for money or detailed personal information initially",
      "Salary ranges should be realistic for the role",
      "You can always contact the company directly to verify",
    ],
  },
]

export default function PhishingTest() {
  const [currentScenario, setCurrentScenario] = useState(0)
  const [userAnswers, setUserAnswers] = useState<boolean[]>([])
  const [showExplanation, setShowExplanation] = useState(false)
  const [testComplete, setTestComplete] = useState(false)
  const [score, setScore] = useState(0)
  const [categoryScores, setCategoryScores] = useState<Record<string, { correct: number; total: number }>>({})

  const scenario = phishingScenarios[currentScenario]
  const progress = ((currentScenario + 1) / phishingScenarios.length) * 100

  const handleAnswer = (answer: boolean) => {
    const newAnswers = [...userAnswers, answer]
    setUserAnswers(newAnswers)

    const isCorrect = answer === scenario.isPhishing
    if (isCorrect) {
      setScore(score + 1)
    }

    // Update category scores
    const category = scenario.category
    setCategoryScores((prev) => ({
      ...prev,
      [category]: {
        correct: (prev[category]?.correct || 0) + (isCorrect ? 1 : 0),
        total: (prev[category]?.total || 0) + 1,
      },
    }))

    setShowExplanation(true)
  }

  const nextScenario = () => {
    if (currentScenario < phishingScenarios.length - 1) {
      setCurrentScenario(currentScenario + 1)
      setShowExplanation(false)
    } else {
      setTestComplete(true)
    }
  }

  const resetTest = () => {
    setCurrentScenario(0)
    setUserAnswers([])
    setShowExplanation(false)
    setTestComplete(false)
    setScore(0)
    setCategoryScores({})
  }

  const getScoreColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600"
    if (percentage >= 70) return "text-yellow-600"
    if (percentage >= 50) return "text-orange-600"
    return "text-red-600"
  }

  const getRiskLevel = (percentage: number) => {
    if (percentage >= 90) return { level: "Low Risk", color: "bg-green-100 text-green-800" }
    if (percentage >= 70) return { level: "Medium Risk", color: "bg-yellow-100 text-yellow-800" }
    if (percentage >= 50) return { level: "High Risk", color: "bg-orange-100 text-orange-800" }
    return { level: "Critical Risk", color: "bg-red-100 text-red-800" }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "traditional":
        return <Mail className="h-4 w-4" />
      case "ai_powered":
        return <Brain className="h-4 w-4" />
      case "emerging":
        return <TrendingUp className="h-4 w-4" />
      case "social_engineering":
        return <Users className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "email":
        return <Mail className="h-5 w-5" />
      case "sms":
        return <MessageSquare className="h-5 w-5" />
      case "call":
        return <Phone className="h-5 w-5" />
      case "social":
        return <Users className="h-5 w-5" />
      case "video":
        return <Video className="h-5 w-5" />
      case "qr":
        return <QrCode className="h-5 w-5" />
      case "app":
        return <Smartphone className="h-5 w-5" />
      case "website":
        return <Eye className="h-5 w-5" />
      default:
        return <Shield className="h-5 w-5" />
    }
  }

  if (testComplete) {
    const finalPercentage = Math.round((score / phishingScenarios.length) * 100)
    const riskAssessment = getRiskLevel(finalPercentage)

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl flex items-center justify-center">
                  <Shield className="h-8 w-8 mr-3 text-blue-600" />
                  Phishing Test Complete!
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-8">
                  <div className={`text-6xl font-bold mb-4 ${getScoreColor(finalPercentage)}`}>{finalPercentage}%</div>
                  <Badge className={`text-lg px-4 py-2 ${riskAssessment.color}`}>{riskAssessment.level}</Badge>
                  <p className="text-gray-600 mt-4 text-lg">
                    You correctly identified {score} out of {phishingScenarios.length} scenarios
                  </p>
                </div>

                {/* Category Breakdown */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Performance by Category</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {Object.entries(categoryScores).map(([category, scores]) => {
                          const percentage = Math.round((scores.correct / scores.total) * 100)
                          return (
                            <div key={category} className="flex items-center justify-between">
                              <div className="flex items-center">
                                {getCategoryIcon(category)}
                                <span className="ml-2 capitalize">{category.replace("_", " ")}</span>
                              </div>
                              <div className="flex items-center">
                                <span className={`font-semibold ${getScoreColor(percentage)}`}>{percentage}%</span>
                                <span className="text-gray-500 ml-2">
                                  ({scores.correct}/{scores.total})
                                </span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Personalized Recommendations</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {finalPercentage < 70 && (
                          <Alert className="bg-red-50 border-red-200">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertDescription>
                              <strong>High Priority:</strong> Consider additional cybersecurity training
                            </AlertDescription>
                          </Alert>
                        )}
                        {categoryScores.ai_powered &&
                          categoryScores.ai_powered.correct / categoryScores.ai_powered.total < 0.7 && (
                            <Alert className="bg-orange-50 border-orange-200">
                              <Brain className="h-4 w-4" />
                              <AlertDescription>
                                <strong>AI Threats:</strong> Learn about deepfakes and AI-generated content
                              </AlertDescription>
                            </Alert>
                          )}
                        {categoryScores.social_engineering &&
                          categoryScores.social_engineering.correct / categoryScores.social_engineering.total < 0.7 && (
                            <Alert className="bg-yellow-50 border-yellow-200">
                              <Users className="h-4 w-4" />
                              <AlertDescription>
                                <strong>Social Engineering:</strong> Be more cautious of emotional manipulation
                              </AlertDescription>
                            </Alert>
                          )}
                        <Alert className="bg-blue-50 border-blue-200">
                          <Shield className="h-4 w-4" />
                          <AlertDescription>
                            <strong>General Tip:</strong> Always verify suspicious communications through official
                            channels
                          </AlertDescription>
                        </Alert>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="text-center space-y-4">
                  <Button onClick={resetTest} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                    Take Test Again
                  </Button>
                  <div>
                    <Button onClick={() => (window.location.href = "/")} variant="outline" className="mr-4">
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Back to Security Check
                    </Button>
                    <Button onClick={() => (window.location.href = "/dashboard")} variant="outline">
                      View Security Dashboard
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Advanced Phishing Detection Test</h1>
            <p className="text-gray-600 text-lg">Test your ability to identify modern cyber threats</p>
          </div>

          {/* Progress */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm text-gray-600">
                  {currentScenario + 1} of {phishingScenarios.length}
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </CardContent>
          </Card>

          {/* Current Scenario */}
          <Card className="border-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center text-xl">
                  {getTypeIcon(scenario.type)}
                  <span className="ml-3">{scenario.title}</span>
                </CardTitle>
                <div className="flex space-x-2">
                  <Badge className="bg-purple-100 text-purple-800">
                    {getCategoryIcon(scenario.category)}
                    <span className="ml-1 capitalize">{scenario.category.replace("_", " ")}</span>
                  </Badge>
                  <Badge
                    className={`${
                      scenario.difficulty === "easy"
                        ? "bg-green-100 text-green-800"
                        : scenario.difficulty === "medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : scenario.difficulty === "hard"
                            ? "bg-orange-100 text-orange-800"
                            : "bg-red-100 text-red-800"
                    }`}
                  >
                    {scenario.difficulty}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Context */}
                <Alert className="bg-blue-50 border-blue-200">
                  <Eye className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Context:</strong> {scenario.context}
                  </AlertDescription>
                </Alert>

                {/* Sender */}
                <div>
                  <h4 className="font-semibold mb-2">From: {scenario.sender}</h4>
                </div>

                {/* Content */}
                <div className="bg-gray-50 p-4 rounded-lg border">
                  <p className="text-gray-800 leading-relaxed">{scenario.content}</p>
                </div>

                {/* AI Technique (if applicable) */}
                {scenario.aiTechnique && (
                  <Alert className="bg-purple-50 border-purple-200">
                    <Brain className="h-4 w-4" />
                    <AlertDescription>
                      <strong>AI Technique:</strong> {scenario.aiTechnique}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Question */}
                {!showExplanation && (
                  <div className="text-center space-y-4">
                    <h3 className="text-xl font-semibold">Is this a phishing attempt?</h3>
                    <div className="flex justify-center space-x-4">
                      <Button
                        onClick={() => handleAnswer(true)}
                        className="bg-red-600 hover:bg-red-700 text-white px-8 py-3"
                      >
                        <XCircle className="h-5 w-5 mr-2" />
                        Yes, it's phishing
                      </Button>
                      <Button
                        onClick={() => handleAnswer(false)}
                        className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
                      >
                        <CheckCircle className="h-5 w-5 mr-2" />
                        No, it's legitimate
                      </Button>
                    </div>
                  </div>
                )}

                {/* Explanation */}
                {showExplanation && (
                  <div className="space-y-4">
                    <Alert
                      className={`${
                        userAnswers[currentScenario] === scenario.isPhishing
                          ? "bg-green-50 border-green-200"
                          : "bg-red-50 border-red-200"
                      }`}
                    >
                      {userAnswers[currentScenario] === scenario.isPhishing ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )}
                      <AlertDescription>
                        <strong>
                          {userAnswers[currentScenario] === scenario.isPhishing ? "Correct!" : "Incorrect."}
                        </strong>{" "}
                        This is {scenario.isPhishing ? "a phishing attempt" : "legitimate communication"}.
                      </AlertDescription>
                    </Alert>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Explanation:</h4>
                      <p className="text-gray-700 mb-4">{scenario.explanation}</p>

                      {scenario.redFlags.length > 0 && (
                        <div className="mb-4">
                          <h5 className="font-medium mb-2">🚩 Red Flags:</h5>
                          <ul className="list-disc list-inside space-y-1">
                            {scenario.redFlags.map((flag, index) => (
                              <li key={index} className="text-sm text-gray-600">
                                {flag}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div>
                        <h5 className="font-medium mb-2">🛡️ Prevention Tips:</h5>
                        <ul className="list-disc list-inside space-y-1">
                          {scenario.preventionTips.map((tip, index) => (
                            <li key={index} className="text-sm text-gray-600">
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="text-center">
                      <Button onClick={nextScenario} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                        {currentScenario < phishingScenarios.length - 1 ? "Next Scenario" : "View Results"}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="text-center mt-6">
            <Button onClick={() => (window.location.href = "/")} variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Security Check
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
