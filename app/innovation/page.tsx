"use client";

import Navigation from "@/src/components/Navigation"
import CTA from "@/src/components/cta"
import Footer from "@/src/components/Footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Badge } from "@/src/components/ui/badge"
import { AnimatedStat } from "@/src/components/animated-stat";
import { Lightbulb, Target, Users, TrendingUp, CheckCircle, ArrowRight, Award, Rocket, Brain } from "lucide-react"

export default function InnovationPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-purple-100 text-purple-600 mb-6">Innovation Programme</Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              The <span className="text-purple-600">Innovation Retreat</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Participating in Manchester Metropolitan University's prestigious Innovation Retreat programme,
              accelerating our journey to bring cutting-edge cybersecurity solutions to market
            </p>
          </div>
        </div>
      </section>

      {/* Programme Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">About the Innovation Retreat</h2>
              <p className="text-lg text-gray-600 mb-6">
                The Innovation Retreat is a prestigious E19 Programme funded by the Shared Prosperity Fund, managed by
                the Growth Company, and delivered by Manchester Metropolitan University's Centre for Enterprise.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                The programme aims to accelerate SME innovation through a unique blend of strategic space, social
                capital development, knowledge translation, and adult learning principles.
              </p>
              <div className="bg-purple-50 p-6 rounded-lg">
                <p className="text-sm font-semibold text-purple-900 mb-2">Programme Details</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>
                    <strong>Funding:</strong> £5,855 grant support
                  </li>
                  <li>
                    <strong>Duration:</strong> 4 half-day sessions including 2-day residential retreat
                  </li>
                  <li>
                    <strong>Cohort:</strong> Cohort 5 (July 2025)
                  </li>
                  <li>
                    <strong>Focus:</strong> AI Shield Sentinel development and market launch
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <Card className="border-2 border-purple-200">
                <CardHeader>
                  <CardTitle className="text-2xl text-purple-600">Programme Components</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-purple-600 font-semibold text-sm">1</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Introduction Session</h3>
                      <p className="text-sm text-gray-600">Half day at MMU (10:00-13:00)</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-purple-600 font-semibold text-sm">2</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Retreat Day 1</h3>
                      <p className="text-sm text-gray-600">Residential at Oddfellows on the Park (10:00-16:00)</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-purple-600 font-semibold text-sm">3</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Retreat Day 2</h3>
                      <p className="text-sm text-gray-600">Residential at Oddfellows on the Park</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-purple-600 font-semibold text-sm">4</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Action Planning</h3>
                      <p className="text-sm text-gray-600">Half day at MMU (10:00-13:00)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Key Principles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Programme Principles</h2>
            <p className="text-xl text-gray-600">Building innovation capacity through proven methodologies</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-lg">Strategic Space</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">Work on the business, not in it. Dedicated time for strategic thinking</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-lg">Social Capital</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">Develop challenge peer support networks with like-minded innovators</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-lg">Translation</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">Bridge the gap between innovation theory and practical action</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle className="text-lg">Andragogy</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">Adult, experienced learner-focused approach to education</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Programme Objectives */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Programme Objectives</h2>
            <p className="text-xl text-gray-600">What we aim to achieve through the Innovation Retreat</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-l-4 border-purple-600">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Lightbulb className="h-6 w-6 text-purple-600" />
                  <CardTitle>Increase Innovation Capacity</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Build understanding of innovation principles and develop practical capacity to innovate within our
                  cybersecurity solutions
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-blue-600">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Target className="h-6 w-6 text-blue-600" />
                  <CardTitle>Knowledge Transfer Impact</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Create measurable impact through strategic knowledge transfer from academic research to practical
                  business application
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-green-600">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Rocket className="h-6 w-6 text-green-600" />
                  <CardTitle>Market Launch Support</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Develop and implement comprehensive action plans for delivering AI Shield Sentinel innovations to
                  market
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-orange-600">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-6 w-6 text-orange-600" />
                  <CardTitle>Embed Innovation Process</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Identify and implement repeatable innovation processes that support iteration of new business models
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Programme Content */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Programme Curriculum</h2>
            <p className="text-xl text-gray-600">Comprehensive innovation training across four intensive sessions</p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <Badge className="bg-purple-100 text-purple-600 mb-2">Day 1</Badge>
                <CardTitle className="text-xl">Foundation & Strategy</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-purple-900">Problem Statement</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-purple-900">Principles of Lean Innovation</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-purple-900">Value Proposition</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-purple-900">Early Adopters</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Badge className="bg-blue-100 text-blue-600 mb-2">Day 2 - Retreat</Badge>
                <CardTitle className="text-xl">Market Analysis & Validation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-blue-900">Market Analysis</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-blue-900">Features and Benefits</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-blue-900">Assumption Testing</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-blue-900">Market Testing</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Badge className="bg-green-100 text-green-600 mb-2">Day 3 - Retreat</Badge>
                <CardTitle className="text-xl">Prototyping & Capabilities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-green-900">Prototype Planning</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-green-900">Lo-Fi Prototype</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-green-900">Showcase</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-green-900">Dynamic Capabilities</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Badge className="bg-orange-100 text-orange-600 mb-2">Day 4</Badge>
                <CardTitle className="text-xl">Planning & Implementation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-orange-900">Gap Analysis</p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-orange-900">Finances for Innovation</p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-orange-900">Action Planning</p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-orange-900">Next Steps</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Business Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Business Benefits</h2>
            <p className="text-xl text-gray-600">How the Innovation Retreat supports our growth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Strategic Time</h3>
                <p className="text-gray-600">Dedicated time to work on the business, not in it</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Peer Network</h3>
                <p className="text-gray-600">Develop a support network of innovative business leaders</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Innovation Process</h3>
                <p className="text-gray-600">Adopt a repeatable, lean innovation process</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Action Plan</h3>
                <p className="text-gray-600">Develop comprehensive plan to take innovation to market</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Gap Analysis</h3>
                <p className="text-gray-600">Identify support needed to successfully innovate</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Funding Access</h3>
                <p className="text-gray-600">Apply for funding through available mechanisms</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Centre for Enterprise Track Record */}
      <section className="py-20 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Centre for Enterprise Track Record</h2>
            <p className="text-xl text-gray-600">Proven success in supporting business innovation</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-purple-600 mb-2"><AnimatedStat value={2441} /></div>
                <p className="text-gray-600">Businesses Supported</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-purple-600 mb-2"><AnimatedStat value={1055} /></div>
                <p className="text-gray-600">Startups Created</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-purple-600 mb-2"><AnimatedStat value={534} /></div>
                <p className="text-gray-600">Jobs Created</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-purple-600 mb-2"><AnimatedStat value={170} /></div>
                <p className="text-gray-600">Technical Assists</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Award className="h-8 w-8 text-purple-600 mb-2" />
                <CardTitle>Triple E Awards 2022</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Innovation and Entrepreneurship Support of the Year</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Award className="h-8 w-8 text-purple-600 mb-2" />
                <CardTitle>Manchester Met Staff Awards 2022</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Business Collaborator of the Year</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Award className="h-8 w-8 text-purple-600 mb-2" />
                <CardTitle>EducateNorth 2023</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Business/Industry Collaboration of the Year - University</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <CTA
        title="Interested in Innovation Support?"
        body="Learn more about how we're using innovation methodologies to transform cybersecurity for vulnerable communities"
        buttonText1="Contact Us"
      />
      <Footer />
    </main>
  )
}
