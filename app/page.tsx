"use client";

import CTA from "../src/components/cta";
import Link from "next/link";
import { Button } from "../src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../src/components/ui/card";
import { Badge } from "../src/components/ui/badge";
import { AnimatedStat } from "../src/components/animated-stat";
import { Shield, Users, Brain, Award, ArrowRight, CheckCircle, Briefcase, } from "lucide-react";

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-purple-100 text-purple-700 mb-6">
                Building Cyber-Conscious Communities
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Protecting Communities from{" "}
                <span className="text-purple-700">Cybercrime & Fraud</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Powered by innovation & partnerships. We empower individuals,
                families, SMEs, and councils to stay safe online through
                AI-driven tools and community-focused training.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/register/programs">
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 py-3 text-lg">
                    Join Our Programs
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/ai-shield">
                  <Button
                    variant="outline"
                    className="border-purple-700 text-purple-700 hover:bg-purple-50 rounded-full px-8 py-3 text-lg bg-transparent"
                  >
                    Discover AI Shield
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/hero-community.png"
                alt="Cybersecurity awareness professional"
                className="w-full h-auto rounded-2xl shadow-2xl"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-purple-600 via-purple-700 to-pink-600 bg-clip-text text-transparent mb-6">Our Impact</h2>
            <p className="text-xl md:text-2xl text-gray-600">Key metrics demonstrating our cybersecurity impact</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Card className="p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-2xl transition-all hover:bg-purple-50/30">
              <div className="text-center">
                <div className="mx-auto mb-6 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl w-fit">
                  <Users className="h-12 w-12 text-purple-700" />
                </div>
                <div className="text-5xl md:text-6xl font-black text-purple-700 mb-4">
                  <AnimatedStat value={15000} plus />
                </div>
                <div className="text-xl md:text-2xl font-bold text-gray-900">People Protected</div>
              </div>
            </Card>
            <Card className="p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-2xl transition-all hover:bg-purple-50/30">
              <div className="text-center">
                <div className="mx-auto mb-6 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl w-fit">
                  <Shield className="h-12 w-12 text-purple-700" />
                </div>
                <div className="text-5xl md:text-6xl font-black text-purple-700 mb-4">
                  <AnimatedStat value={75} plus />
                </div>
                <div className="text-xl md:text-2xl font-bold text-gray-900">Community Programs</div>
              </div>
            </Card>
            <Card className="p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-2xl transition-all hover:bg-purple-50/30">
              <div className="text-center">
                <div className="mx-auto mb-6 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl w-fit">
                  <Award className="h-12 w-12 text-purple-700" />
                </div>
                <div className="text-5xl md:text-6xl font-black text-purple-700 mb-4">
                  <AnimatedStat value={5} plus />
                </div>
                <div className="text-xl md:text-2xl font-bold text-gray-900">Major Programme Completions</div>
              </div>
            </Card>
            <Card className="p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-2xl transition-all hover:bg-purple-50/30">
              <div className="text-center">
                <div className="mx-auto mb-6 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl w-fit">
                  <Briefcase className="h-12 w-12 text-purple-700" />
                </div>
                <div className="text-5xl md:text-6xl font-black text-purple-700 mb-4">
                  <AnimatedStat value={30} plus />
                </div>
                <div className="text-xl md:text-2xl font-bold text-gray-900">Strategic Partners</div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Cybersecurity Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From community awareness programs to AI-powered protection tools,
              we provide end-to-end cybersecurity solutions for vulnerable
              groups and organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-purple-700" />
                </div>
                <CardTitle className="text-lg">Community Programs</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">
                  Year-long campaigns, parent & teen safety, vulnerable group
                  sessions
                </p>
                <Link href="/programs">
                  <Button
                    variant="ghost"
                    className="text-purple-700 hover:text-purple-800"
                  >
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-purple-700" />
                </div>
                <CardTitle className="text-lg">AI Shield Sentinel</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">
                  AI-powered cybersecurity advisor with personalized risk
                  assessments
                </p>
                <Link href="/ai-shield">
                  <Button
                    variant="ghost"
                    className="text-purple-700 hover:text-purple-800"
                  >
                    Explore AI <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-purple-700" />
                </div>
                <CardTitle className="text-lg">Training & Consulting</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">
                  Cisco Academy partner, SME workshops, professional
                  certifications
                </p>
                <Link href="/register/training">
                  <Button
                    variant="ghost"
                    className="text-purple-700 hover:text-purple-800"
                  >
                    Get Training <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-purple-700" />
                </div>
                <CardTitle className="text-lg">Victim Support</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">
                  Fraud reporting guidance, community sessions, advocacy support
                </p>
                <Link href="/contact">
                  <Button
                    variant="ghost"
                    className="text-purple-700 hover:text-purple-800"
                  >
                    Get Help <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-purple-100 text-purple-700 mb-6">
                Featured Innovation
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-purple-100 text-purple-600 mb-6">
                Featured Innovation
              </Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                AI Shield Sentinel: Your Personal Cyber Guardian
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our flagship AI-powered platform provides personalized
                cybersecurity advice, threat detection, and fraud prevention
                guidance. Supported by Microsoft for Startups, it's designed
                specifically for vulnerable communities and SMEs.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">
                    Personalized risk assessments
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">
                    Real-time threat intelligence
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">OSINT-powered analysis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">
                    Community-focused design
                  </span>
                </div>
              </div>
              <Link href="/register/ai-shield">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 py-3">
                  Try AI Shield Sentinel
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="/images/cybersecurity-network.jpeg"
                alt="AI Shield Sentinel cybersecurity network visualization"
                className="w-full h-auto rounded-2xl shadow-2xl"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="py-20 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted by Global Leaders
            </h2>
            <p className="text-xl text-gray-600">
              Collaborating with industry giants and grassroots organizations to
              maximize our impact
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 items-center opacity-60">
            <Link
                    href="https://www.linkedin.com/company/cisco/" target="_blank" rel="noopener noreferrer"
                    aria-label="Visit the Cisco website"
                  >
            <div className="text-center">
              <img
                src="/images/company/cisco-logo2.png"
                alt="Cisco Logo"
                className="h-12 mx-auto object-contain"
                loading="lazy"
              />
              <div className="text-2xl font-bold text-gray-700">Cisco</div>
            </div>
            </Link>

            <Link
                    href="https://www.linkedin.com/company/microsoft/" target="_blank" rel="noopener noreferrer"
                    aria-label="Visit the Microsoft website"
                  >
            <div className="text-center">
              <img
                src="/images/company/microsoft-logo.png"
                alt="Microsoft Logo"
                className="h-12 mx-auto object-contain"
                loading="lazy"
              />
              <div className="text-2xl font-bold text-gray-700">Microsoft</div>
            </div>
            </Link>

            <Link
                    href="https://www.linkedin.com/company/barclays-bank/" target="_blank" rel="noopener noreferrer"
                    aria-label="Visit the Barclays website"
                  >
            <div className="text-center">
              <img
                src="/images/company/barclaysbank-logo.png"
                alt="Barclays Logo"
                className="h-12 mx-auto object-contain"
                loading="lazy"
              />
              <div className="text-2xl font-bold text-gray-700">Barclays</div>
            </div>
            </Link>

            <Link
                    href="https://www.linkedin.com/company/cyblack/" target="_blank" rel="noopener noreferrer"
                    aria-label="Visit the CyBlack website"
                  >
            <div className="text-center">
              <img
                src="/images/company/cyblack-logo.png"
                alt="CyBlack Logo"
                className="h-12 mx-auto object-contain"
                loading="lazy"
              />
              <div className="text-2xl font-bold text-gray-700">CyBlack</div>
            </div>
            </Link>

            <Link
                    href="https://www.linkedin.com/company/plexal/" target="_blank" rel="noopener noreferrer"
                    aria-label="Visit the Plexal website"
                  >
            <div className="text-center">
              <img
                src="/images/company/plexal-logo.png"
                alt="Plexal Logo"
                className="h-12 mx-auto object-contain"
                loading="lazy"
              />
              <div className="text-2xl font-bold text-gray-700">Plexal</div>
            </div>
            </Link>
          </div>
        </div>
      </section>

      <CTA
        title="Ready to Build Cyber Resilience in Your Community?"
        body="Join thousands of individuals and organizations who trust Cyber Aware Group to keep them safe online."
        buttonText1="Start Your Journey"
        buttonLink1="/register/programs"
        buttonText2="Partner With Us"
        buttonLink2="/contact"
      />
    </main>
  );
}
