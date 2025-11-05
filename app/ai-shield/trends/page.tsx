"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Shield,
  AlertTriangle,
  TrendingUp,
  Users,
  Briefcase,
  CreditCard,
  ShoppingCart,
  Home,
  Scale,
  Plane,
  Heart,
  ArrowLeft,
  Calendar,
  Target,
  Eye,
  Brain,
} from "lucide-react"

interface TrendData {
  category: string
  title: string
  severity: "low" | "medium" | "high" | "critical"
  growth: string
  description: string
  commonScams: string[]
  targetDemographics: string[]
  preventionTips: string[]
  realExamples: string[]
  reportingChannels: string[]
}

const cybercrimeData: Record<string, TrendData> = {
  benefits: {
    category: "Benefits & Social Security",
    title: "Benefits Fraud & Identity Theft",
    severity: "critical",
    growth: "+340% since 2020",
    description:
      "Criminals are exploiting government benefit systems through identity theft, fake applications, and account takeovers. The shift to online services during COVID-19 created new vulnerabilities.",
    commonScams: [
      "Universal Credit application fraud using stolen identities",
      "PIP (Personal Independence Payment) assessment scams",
      "Fake HMRC tax credit notifications",
      "Pension liberation fraud targeting retirement funds",
      "Child benefit account takeovers",
      "Housing benefit overpayment scams",
      "Disability benefit assessment phishing",
      "State pension deferral fraud",
    ],
    targetDemographics: [
      "Elderly individuals (65+)",
      "People with disabilities",
      "Low-income families",
      "Recent immigrants",
      "Unemployed individuals",
      "Single parents",
    ],
    preventionTips: [
      "Never share your National Insurance number via email or phone",
      "Use official government websites (.gov.uk) only",
      "Set up text alerts for benefit account changes",
      "Regularly check your credit report for fraudulent applications",
      "Report suspicious benefit-related communications immediately",
      "Use strong passwords and 2FA on government service accounts",
    ],
    realExamples: [
      "£8.4 billion lost to benefit fraud in 2022-23 according to DWP",
      "Criminals using stolen identities to claim Universal Credit during pandemic",
      "Fake PIP assessment letters requesting bank details",
      "Pension scams promising 'guaranteed' high returns",
    ],
    reportingChannels: [
      "DWP Fraud Hotline: 0800 854 440",
      "HMRC Fraud Hotline: 0800 788 887",
      "Action Fraud: 0300 123 2040",
      "Citizens Advice Bureau",
      "Local council fraud teams",
    ],
  },
  employment: {
    category: "Employment & Career",
    title: "Job Scams & Employment Fraud",
    severity: "high",
    growth: "+180% since 2021",
    description:
      "Employment scams have evolved with remote work trends, targeting job seekers with fake opportunities, advance fee frauds, and identity theft schemes disguised as legitimate recruitment.",
    commonScams: [
      "Fake remote work opportunities requiring upfront payments",
      "Identity theft through fake job applications",
      "Pyramid schemes disguised as employment opportunities",
      "Fake recruitment agencies requesting fees",
      "Work-from-home envelope stuffing scams",
      "Cryptocurrency trading job scams",
      "Fake government job postings",
      "Employment visa sponsorship fraud",
    ],
    targetDemographics: [
      "Recent graduates",
      "Unemployed individuals",
      "Career changers",
      "Remote work seekers",
      "International job seekers",
      "People seeking flexible work",
    ],
    preventionTips: [
      "Research companies thoroughly before applying",
      "Never pay upfront fees for job opportunities",
      "Verify job postings through official company websites",
      "Be suspicious of jobs requiring minimal qualifications for high pay",
      "Use reputable job boards and recruitment agencies",
      "Never provide bank details or full personal information in initial applications",
    ],
    realExamples: [
      "Fake Amazon work-from-home jobs requesting £200 startup fees",
      "Cryptocurrency trading positions requiring personal investment",
      "Fake NHS recruitment drives stealing personal information",
      "Pyramid schemes disguised as marketing opportunities",
    ],
    reportingChannels: [
      "Action Fraud: 0300 123 2040",
      "ACAS (Advisory, Conciliation and Arbitration Service)",
      "Trading Standards",
      "Job board reporting systems",
      "Company HR departments for verification",
    ],
  },
  debt: {
    category: "Debt & Money Management",
    title: "Debt Collection & Financial Scams",
    severity: "critical",
    growth: "+250% since 2020",
    description:
      "Fraudsters exploit financial stress by impersonating debt collectors, offering fake debt relief services, and targeting vulnerable individuals with high-pressure tactics and false legal threats.",
    commonScams: [
      "Fake debt collection calls with immediate payment demands",
      "Debt consolidation scams requiring upfront fees",
      "Fake bailiff threats and enforcement notices",
      "Payday loan scams with hidden charges",
      "Credit repair services that worsen credit scores",
      "Fake court summons for non-existent debts",
      "Loan modification scams targeting mortgage holders",
      "Cryptocurrency debt relief schemes",
    ],
    targetDemographics: [
      "People in financial difficulty",
      "Homeowners facing foreclosure",
      "Individuals with poor credit",
      "Small business owners",
      "Students with loan debt",
      "Elderly on fixed incomes",
    ],
    preventionTips: [
      "Verify debt collectors through official channels",
      "Request written validation of any claimed debts",
      "Never provide bank details over the phone",
      "Understand your rights under debt collection laws",
      "Seek free advice from Citizens Advice or StepChange",
      "Be wary of upfront fees for debt relief services",
    ],
    realExamples: [
      "Fake HMRC debt collection calls demanding immediate payment",
      "Fraudulent bailiff companies threatening property seizure",
      "Debt management companies charging fees without providing services",
      "Fake court documents demanding payment for non-existent debts",
    ],
    reportingChannels: [
      "Financial Conduct Authority (FCA)",
      "Citizens Advice Bureau",
      "StepChange Debt Charity",
      "Action Fraud: 0300 123 2040",
      "Local Trading Standards",
    ],
  },
  consumer: {
    category: "Consumer Protection",
    title: "Online Shopping & Consumer Fraud",
    severity: "high",
    growth: "+200% since 2020",
    description:
      "E-commerce fraud has exploded with fake online stores, counterfeit goods, subscription traps, and sophisticated phishing schemes targeting online shoppers across all platforms.",
    commonScams: [
      "Fake online stores selling non-existent products",
      "Counterfeit goods on social media marketplaces",
      "Subscription traps with hidden recurring charges",
      "Fake delivery notifications stealing payment details",
      "Romance scams leading to gift card purchases",
      "Cryptocurrency investment scams via social media",
      "Fake charity appeals during crisis events",
      "Tech support scams targeting online shoppers",
    ],
    targetDemographics: [
      "Online shoppers of all ages",
      "Social media users",
      "Bargain hunters",
      "Elderly consumers",
      "Tech-savvy millennials",
      "Holiday shoppers",
    ],
    preventionTips: [
      "Shop only on secure websites (https://)",
      "Research sellers and read reviews carefully",
      "Use secure payment methods, avoid wire transfers",
      "Be suspicious of deals that seem too good to be true",
      "Check return policies and contact information",
      "Use credit cards for better fraud protection",
    ],
    realExamples: [
      "Fake designer goods sold through Instagram ads",
      "Non-existent electronics sold on fake Amazon-lookalike sites",
      "Subscription services that are impossible to cancel",
      "Fake COVID-19 testing kits and treatments",
    ],
    reportingChannels: [
      "Action Fraud: 0300 123 2040",
      "Trading Standards",
      "Citizens Advice Consumer Service",
      "Platform reporting systems (eBay, Amazon, etc.)",
      "Bank fraud departments",
    ],
  },
  housing: {
    category: "Housing & Property",
    title: "Property & Rental Fraud",
    severity: "critical",
    growth: "+160% since 2021",
    description:
      "Housing fraud targets both renters and buyers through fake listings, advance fee scams, mortgage fraud, and sophisticated property investment schemes, often exploiting housing market pressures.",
    commonScams: [
      "Fake rental properties requiring deposits before viewing",
      "Mortgage application fraud using stolen identities",
      "Property investment scams promising guaranteed returns",
      "Fake landlord scams targeting tenants",
      "Moving company scams holding belongings hostage",
      "Home improvement contractor fraud",
      "Fake government housing assistance programs",
      "Timeshare resale scams",
    ],
    targetDemographics: [
      "First-time home buyers",
      "Renters in competitive markets",
      "Property investors",
      "Elderly homeowners",
      "People facing eviction",
      "International students seeking accommodation",
    ],
    preventionTips: [
      "Always view properties in person before paying deposits",
      "Verify landlord/agent credentials through official channels",
      "Use secure payment methods and get receipts",
      "Research property ownership through Land Registry",
      "Get multiple quotes for home improvement work",
      "Be wary of pressure tactics and upfront fees",
    ],
    realExamples: [
      "Fake London rental properties advertised at below-market rates",
      "Mortgage fraud rings using stolen identities to purchase properties",
      "Fake government housing grants requiring upfront fees",
      "Moving company scams demanding extra payments for delivery",
    ],
    reportingChannels: [
      "Action Fraud: 0300 123 2040",
      "Local council housing departments",
      "Property Ombudsman",
      "National Trading Standards",
      "Police (for serious fraud)",
    ],
  },
  family: {
    category: "Family Law & Courts",
    title: "Legal & Family-Related Fraud",
    severity: "medium",
    growth: "+120% since 2020",
    description:
      "Scammers exploit family legal issues through fake legal services, court document fraud, child support scams, and immigration status threats, often targeting vulnerable families in crisis.",
    commonScams: [
      "Fake legal services for divorce and custody cases",
      "Court document fraud and fake summons",
      "Child support collection scams",
      "Fake legal aid services requiring upfront payments",
      "Immigration status threats demanding immediate payment",
      "Fake family mediation services",
      "Adoption and surrogacy scams",
      "Fake warrant and arrest threats",
    ],
    targetDemographics: [
      "Divorced or separating couples",
      "Single parents",
      "Immigrants and refugees",
      "People facing legal issues",
      "Families in crisis",
      "Elderly facing estate issues",
    ],
    preventionTips: [
      "Verify legal professionals through official bar associations",
      "Confirm court documents through official court systems",
      "Seek free legal advice from Citizens Advice",
      "Never pay upfront fees for legal services without verification",
      "Understand your rights regarding legal proceedings",
      "Report suspicious legal communications to authorities",
    ],
    realExamples: [
      "Fake divorce lawyers charging fees without providing services",
      "Fraudulent court documents demanding immediate payment",
      "Fake child support enforcement agencies",
      "Immigration scams threatening deportation unless fees are paid",
    ],
    reportingChannels: [
      "Solicitors Regulation Authority (SRA)",
      "Legal Ombudsman",
      "Citizens Advice Bureau",
      "Action Fraud: 0300 123 2040",
      "Local court administration offices",
    ],
  },
  immigration: {
    category: "Immigration & Visa Services",
    title: "Immigration & Visa Fraud",
    severity: "critical",
    growth: "+280% since 2020",
    description:
      "Immigration fraud exploits vulnerable individuals through fake visa services, employment sponsorship scams, citizenship fraud, and threats related to immigration status, often targeting recent immigrants and refugees.",
    commonScams: [
      "Fake visa application services charging excessive fees",
      "Employment sponsorship scams requiring upfront payments",
      "Fake immigration lawyers providing false documentation",
      "Citizenship test scams with guaranteed pass promises",
      "Fake deportation threats demanding immediate payment",
      "Marriage visa scams exploiting relationship fraud",
      "Student visa scams for non-existent educational institutions",
      "Asylum application fraud targeting refugees",
    ],
    targetDemographics: [
      "Recent immigrants",
      "Asylum seekers and refugees",
      "International students",
      "People seeking work visas",
      "Families applying for reunification",
      "Individuals with uncertain immigration status",
    ],
    preventionTips: [
      "Use only official government websites for visa applications",
      "Verify immigration advisors through official registers",
      "Understand that government agencies don't demand immediate payment",
      "Seek free advice from legitimate immigrant support organizations",
      "Be wary of guaranteed outcomes for immigration applications",
      "Report threats or suspicious immigration-related communications",
    ],
    realExamples: [
      "Fake Home Office calls threatening immediate deportation",
      "Fraudulent immigration lawyers charging for services they cannot provide",
      "Fake job sponsorship offers requiring upfront payments",
      "Counterfeit immigration documents sold to vulnerable individuals",
    ],
    reportingChannels: [
      "Home Office Immigration Enforcement",
      "Office of the Immigration Services Commissioner (OISC)",
      "Action Fraud: 0300 123 2040",
      "Citizens Advice Immigration Service",
      "Local immigrant support organizations",
    ],
  },
  health: {
    category: "Health & Medical Services",
    title: "Healthcare & Medical Fraud",
    severity: "high",
    growth: "+190% since 2020",
    description:
      "Health-related fraud has surged with fake medical treatments, insurance scams, prescription fraud, and exploitation of health anxieties, particularly targeting elderly and chronically ill individuals.",
    commonScams: [
      "Fake COVID-19 treatments and testing kits",
      "Health insurance scams targeting the uninsured",
      "Prescription drug scams and counterfeit medications",
      "Fake medical device sales and miracle cures",
      "Medical identity theft for fraudulent treatments",
      "Fake health screening and diagnostic services",
      "Telemedicine scams with unlicensed practitioners",
      "Medical debt collection fraud",
    ],
    targetDemographics: [
      "Elderly individuals with chronic conditions",
      "People without health insurance",
      "Individuals with rare or serious illnesses",
      "Mental health patients",
      "People seeking alternative treatments",
      "Caregivers and family members",
    ],
    preventionTips: [
      "Verify medical professionals through official registers",
      "Use only licensed pharmacies for prescriptions",
      "Be skeptical of miracle cures and guaranteed treatments",
      "Protect your NHS number and medical information",
      "Verify health insurance offers through official channels",
      "Report suspicious medical services or treatments",
    ],
    realExamples: [
      "Fake COVID-19 vaccines sold online during pandemic",
      "Counterfeit cancer treatments targeting desperate patients",
      "Medical identity theft for fraudulent NHS treatments",
      "Fake health insurance policies leaving people unprotected",
    ],
    reportingChannels: [
      "NHS Counter Fraud Authority",
      "General Medical Council (GMC)",
      "Medicines and Healthcare products Regulatory Agency (MHRA)",
      "Action Fraud: 0300 123 2040",
      "Local NHS Trust fraud departments",
    ],
  },
}

export default function CybercrimeTrends() {
  const [selectedCategory, setSelectedCategory] = useState("benefits")

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "benefits":
        return <Users className="h-5 w-5" />
      case "employment":
        return <Briefcase className="h-5 w-5" />
      case "debt":
        return <CreditCard className="h-5 w-5" />
      case "consumer":
        return <ShoppingCart className="h-5 w-5" />
      case "housing":
        return <Home className="h-5 w-5" />
      case "family":
        return <Scale className="h-5 w-5" />
      case "immigration":
        return <Plane className="h-5 w-5" />
      case "health":
        return <Heart className="h-5 w-5" />
      default:
        return <Shield className="h-5 w-5" />
    }
  }

  const currentData = cybercrimeData[selectedCategory]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <TrendingUp className="h-12 w-12 text-purple-400 mr-3" />
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Cybercrime & Fraud Trends 2024</h1>
                <p className="text-gray-300 text-lg">Latest threats across key life areas</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-4 mt-4">
              <Badge className="bg-red-600 text-white px-3 py-1">
                <AlertTriangle className="h-3 w-3 mr-1" />
                High Alert
              </Badge>
              <Badge className="bg-blue-600 text-white px-3 py-1">
                <Calendar className="h-3 w-3 mr-1" />
                Updated Weekly
              </Badge>
              <Badge className="bg-green-600 text-white px-3 py-1">
                <Eye className="h-3 w-3 mr-1" />
                Real-time Monitoring
              </Badge>
            </div>
          </div>

          {/* Category Tabs */}
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 mb-8 bg-white/10 backdrop-blur-lg">
              {Object.entries(cybercrimeData).map(([key, data]) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="flex flex-col items-center p-3 text-white data-[state=active]:bg-purple-600"
                >
                  {getCategoryIcon(key)}
                  <span className="text-xs mt-1 hidden sm:block">{data.category.split(" ")[0]}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Content for each category */}
            {Object.entries(cybercrimeData).map(([key, data]) => (
              <TabsContent key={key} value={key}>
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Main Content */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Overview Card */}
                    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-white flex items-center text-2xl">
                            {getCategoryIcon(key)}
                            <span className="ml-3">{data.title}</span>
                          </CardTitle>
                          <div className="flex space-x-2">
                            <Badge className={getSeverityColor(data.severity)}>
                              <AlertTriangle className="h-3 w-3 mr-1" />
                              {data.severity.toUpperCase()}
                            </Badge>
                            <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              {data.growth}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-300 text-lg leading-relaxed">{data.description}</p>
                      </CardContent>
                    </Card>

                    {/* Common Scams */}
                    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center">
                          <Target className="h-5 w-5 mr-2" />
                          Common Scam Types
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-4">
                          {data.commonScams.map((scam, index) => (
                            <Alert key={index} className="bg-red-50 border-red-200">
                              <AlertTriangle className="h-4 w-4" />
                              <AlertDescription className="text-red-800 font-medium">{scam}</AlertDescription>
                            </Alert>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Prevention Tips */}
                    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center">
                          <Shield className="h-5 w-5 mr-2" />
                          Prevention & Protection
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {data.preventionTips.map((tip, index) => (
                            <div key={index} className="flex items-start space-x-3">
                              <div className="bg-green-600 rounded-full p-1 mt-0.5">
                                <Shield className="h-3 w-3 text-white" />
                              </div>
                              <p className="text-gray-300">{tip}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Real Examples */}
                    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center">
                          <Brain className="h-5 w-5 mr-2" />
                          Real-World Examples
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {data.realExamples.map((example, index) => (
                            <div key={index} className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                              <p className="text-yellow-800 font-medium">{example}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-6">
                    {/* Target Demographics */}
                    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                      <CardHeader>
                        <CardTitle className="text-white text-lg">🎯 Primary Targets</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {data.targetDemographics.map((demographic, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="block text-center py-2 text-white border-white/20"
                            >
                              {demographic}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Reporting Channels */}
                    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                      <CardHeader>
                        <CardTitle className="text-white text-lg">📞 Report Fraud</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {data.reportingChannels.map((channel, index) => (
                            <div key={index} className="bg-blue-50 border border-blue-200 rounded p-3">
                              <p className="text-blue-800 font-medium text-sm">{channel}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Quick Stats */}
                    <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                      <CardHeader>
                        <CardTitle className="text-white text-lg">📊 Quick Stats</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300">Severity Level</span>
                            <Badge className={getSeverityColor(data.severity)}>{data.severity.toUpperCase()}</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300">Growth Rate</span>
                            <span className="text-white font-semibold">{data.growth}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300">Common Scams</span>
                            <span className="text-white font-semibold">{data.commonScams.length}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300">Target Groups</span>
                            <span className="text-white font-semibold">{data.targetDemographics.length}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Emergency Actions */}
                    <Card className="bg-red-900/20 backdrop-blur-lg border-red-500/20">
                      <CardHeader>
                        <CardTitle className="text-red-300 text-lg">🚨 If You're Targeted</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 text-sm">
                          <p className="text-red-200">1. Don't panic or make immediate payments</p>
                          <p className="text-red-200">2. Document all communications</p>
                          <p className="text-red-200">3. Contact official agencies directly</p>
                          <p className="text-red-200">4. Report to Action Fraud immediately</p>
                          <p className="text-red-200">5. Inform your bank if money is involved</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>

          {/* Navigation */}
          <div className="text-center mt-8">
            <Button
              onClick={() => (window.location.href = "/")}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 bg-transparent"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Security Check
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
