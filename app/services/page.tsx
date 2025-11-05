import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, BookOpen, BarChart, AlertTriangle, Users, ArrowRight } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore our comprehensive cybersecurity services, including AI-powered threat detection, training, vulnerability assessments, and community protection programs.",
}

export default function ServicesPage() {
  const services = [
    {
      icon: <Shield className="h-8 w-8 text-purple-600" />,
      title: "AI-Powered Threat Detection",
      description: "Our advanced AI models continuously monitor for threats, providing real-time protection against phishing, malware, and other cyber attacks.",
    },
    {
      icon: <BookOpen className="h-8 w-8 text-purple-600" />,
      title: "Cybersecurity Training",
      description: "We offer comprehensive training programs for individuals and organizations to build cyber awareness and develop essential security skills.",
    },
    {
      icon: <BarChart className="h-8 w-8 text-purple-600" />,
      title: "Vulnerability Assessments",
      description: "We identify and assess vulnerabilities in your systems and processes, providing actionable recommendations to improve your security posture.",
    },
    {
      icon: <AlertTriangle className="h-8 w-8 text-purple-600" />,
      title: "Incident Response",
      description: "In the event of a security incident, our team of experts is available to provide rapid response and remediation to minimize damage.",
    },
    {
      icon: <Users className="h-8 w-8 text-purple-600" />,
      title: "Security Consulting",
      description: "We provide expert consulting services to help you design and implement a robust security strategy tailored to your specific needs.",
    },
    {
      icon: <Users className="h-8 w-8 text-purple-600" />,
      title: "Community Protection",
      description: "We are dedicated to protecting vulnerable groups and organizations through community-focused initiatives and partnerships.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Our Cybersecurity <span className="text-purple-600">Services</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Providing end-to-end cybersecurity solutions to protect individuals, organizations, and communities.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-0 bg-white">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Link href="/contact">
                    <Button variant="ghost" className="text-purple-600 hover:text-purple-700">
                      Request Info <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Enhance Your Security?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Contact us today to learn more about how we can help you stay safe online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-white text-purple-600 hover:bg-gray-100 rounded-full px-8 py-3 text-lg">
                Contact Us
              </Button>
            </Link>
            <Link href="/programs">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-purple-600 rounded-full px-8 py-3 text-lg bg-transparent"
              >
                View Our Programs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}