import CTA from "@/src/components/cta"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Badge } from "@/src/components/ui/badge"
import { Shield, BookOpen, BarChart, AlertTriangle, Users, CheckCircle2, Layers } from "lucide-react"

const blueprints = [
  {
    id: "sme-phishing",
    sector: "Small & Medium Enterprises",
    title: "Phishing & Ransomware Readiness",
    icon: Shield,
    accent: "purple",
    challenge:
      "A growing organization faces increasing phishing emails and social-engineering attempts, with employees unsure how to spot threats and no formal plan if someone clicks a malicious link.",
    approach: [
      "Run a baseline Vulnerability Assessment across email, endpoints, and user permissions to identify high-risk gaps.",
      "Deploy AI-Powered Threat Detection to flag suspicious links, attachments, and anomalous login behavior in real time.",
      "Deliver role-based Cybersecurity Training and simulated phishing exercises so staff can recognize and report threats.",
      "Establish a clear Incident Response playbook with defined escalation paths and recovery steps.",
    ],
    capabilities: [
      "Vulnerability Assessments",
      "AI-Powered Threat Detection",
      "Cybersecurity Training",
      "Incident Response",
    ],
  },
  {
    id: "community-data",
    sector: "Nonprofits & Community Organizations",
    title: "Protecting Sensitive Beneficiary Data",
    icon: Users,
    accent: "blue",
    challenge:
      "A community-focused organization handles sensitive personal records for vulnerable groups on a lean budget and needs practical, compliant safeguards without slowing down daily outreach.",
    approach: [
      "Provide tailored Security Consulting to map where sensitive data lives and align practices with data-protection standards.",
      "Apply Community Protection best practices, including least-privilege access controls and simplified multi-factor authentication.",
      "Conduct accessible, jargon-free Cybersecurity Training for staff and volunteers handling client information.",
    ],
    capabilities: [
      "Security Consulting",
      "Community Protection",
      "Cybersecurity Training",
    ],
  },
  {
    id: "incident-containment",
    sector: "Professional Services",
    title: "Rapid Incident Containment & Recovery",
    icon: AlertTriangle,
    accent: "pink",
    challenge:
      "A firm suspects compromised credentials or unusual account activity and needs immediate containment, root-cause clarity, and a roadmap to prevent repeat incidents.",
    approach: [
      "Activate Incident Response triage to isolate affected accounts, revoke compromised sessions, and preserve evidence.",
      "Perform a targeted Vulnerability Assessment to pinpoint how the unauthorized access occurred.",
      "Deliver a prioritized remediation plan and Security Consulting to harden controls and monitor for follow-on activity.",
    ],
    capabilities: [
      "Incident Response",
      "Vulnerability Assessments",
      "Security Consulting",
    ],
  },
  {
    id: "hybrid-monitoring",
    sector: "Distributed & Hybrid Teams",
    title: "Securing Remote Workflows & Cloud Tools",
    icon: BarChart,
    accent: "purple",
    challenge:
      "A hybrid team works across home networks and cloud applications, leaving leadership with limited visibility into emerging threats and inconsistent security habits.",
    approach: [
      "Integrate AI-Powered Threat Detection to continuously monitor for malware, credential stuffing, and risky sign-ins.",
      "Assess remote-access and cloud configurations through a structured Vulnerability Assessment.",
      "Roll out ongoing Cybersecurity Training tailored to remote-work risks such as unsecured Wi-Fi and device sharing.",
    ],
    capabilities: [
      "AI-Powered Threat Detection",
      "Vulnerability Assessments",
      "Cybersecurity Training",
    ],
  },
]

const accentStyles: Record<string, { border: string; iconBg: string; iconText: string; badge: string }> = {
  purple: {
    border: "border-purple-200",
    iconBg: "bg-purple-100",
    iconText: "text-purple-700",
    badge: "bg-purple-100 text-purple-700",
  },
  blue: {
    border: "border-blue-200",
    iconBg: "bg-blue-100",
    iconText: "text-blue-700",
    badge: "bg-blue-100 text-blue-700",
  },
  pink: {
    border: "border-pink-200",
    iconBg: "bg-pink-100",
    iconText: "text-pink-700",
    badge: "bg-pink-100 text-pink-700",
  },
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <Badge className="bg-purple-100 text-purple-700 mb-6">
              Sample Frameworks &amp; Solution Blueprints
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Case Scenarios &amp; <span className="text-purple-600">Blueprints</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Explore how we approach common cybersecurity challenges for future clients. Each blueprint below is an
              illustrative sample framework designed around our core capabilities.
            </p>
          </div>
        </div>
      </section>

      {/* Blueprints Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <Badge className="bg-purple-100 text-purple-700 mb-3">Illustrative Frameworks</Badge>
              <h2 className="text-3xl font-bold text-gray-900">How We Solve Common Problems</h2>
              <p className="text-gray-600 mt-2 max-w-2xl">
                These sample scenarios walk through our step-by-step methodology across diverse sectors, using only
                services and capabilities we deliver in-house.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {blueprints.map((item) => {
              const Icon = item.icon
              const style = accentStyles[item.accent]
              return (
                <Card key={item.id} className={`border-2 ${style.border} h-full flex flex-col`}>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-center space-x-3">
                        <div className={`w-12 h-12 ${style.iconBg} rounded-full flex items-center justify-center shrink-0`}>
                          <Icon className={`h-6 w-6 ${style.iconText}`} />
                        </div>
                        <div>
                          <Badge className={`${style.badge} mb-1`}>Sample Blueprint</Badge>
                          <CardTitle className="text-2xl">{item.title}</CardTitle>
                          <p className="text-sm text-gray-500 mt-0.5">{item.sector}</p>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-5">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1.5">The Challenge</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.challenge}</p>
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Our Blueprint</h3>
                        <ul className="space-y-2">
                          {item.approach.map((step, idx) => (
                            <li key={idx} className="flex items-start space-x-2.5 text-sm text-gray-700">
                              <CheckCircle2 className={`h-4 w-4 ${style.iconText} shrink-0 mt-0.5`} />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                        Capabilities Applied
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.capabilities.map((cap) => (
                          <Badge key={cap} variant="secondary" className="bg-gray-100 text-gray-700 font-normal">
                            {cap}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Methodology Summary */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Engagement Framework</h2>
            <p className="text-xl text-gray-600">
              Every client engagement follows a clear, repeatable path from assessment to resilience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6 space-y-2">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Layers className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">1. Assess &amp; Prioritize</h3>
                <p className="text-sm text-gray-600">
                  Identify vulnerabilities, data-protection gaps, and immediate risks across your environment.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6 space-y-2">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">2. Detect &amp; Harden</h3>
                <p className="text-sm text-gray-600">
                  Implement AI-powered threat detection, practical security controls, and incident response playbooks.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6 space-y-2">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">3. Train &amp; Sustain</h3>
                <p className="text-sm text-gray-600">
                  Equip your team and community with ongoing cyber awareness training and strategic guidance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTA
        title="Have a Challenge in Mind?"
        body="Let's tailor one of these blueprints to your organization's specific security needs"
        buttonText1="Start a Conversation"
      />
    </div>
  )
}
