import Navigation from "@/src/components/Navigation"
import CTA from "@/src/components/cta"
import Footer from "@/src/components/Footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Badge } from "@/src/components/ui/badge"
import Image from "next/image"
import { Brain, Calendar, Users, } from "lucide-react"
import Link from "next/link"

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-purple-100 text-purple-700 mb-6">Innovation in Action</Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-purple-600">Projects</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Driving innovation through collaborative projects that leverage AI, cybersecurity expertise, and strategic
              partnerships
            </p>
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <Badge className="bg-purple-100 text-purple-700 mb-4">Featured Project</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">AI-Powered Property Consultant</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            <div>
              <Card className="border-2 border-purple-200 h-full">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <Brain className="h-6 w-6 text-purple-700" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Project Overview</CardTitle>
                      <p className="text-sm text-gray-600">Total Value: £10,000</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Client</h3>
                    <p className="text-gray-600">Mr. Nasser Abouzakhar, Anzar Property Group</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Project Duration</h3>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>4 months (10 two-week sprints)</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Agreement Date</h3>
                    <p className="text-gray-600">29th June 2025</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="border-2 border-blue-200 h-full">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-2xl">Collaborative Partnership</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      <Link 
                        className="flex items-center space-x-2"
                        href="https://www.linkedin.com/company/creating-ai/" target="_blank" rel="noopener noreferrer"
                      >
                        <Image
                          src="/images/company/creatingai-logo.png"
                          alt="CreatingAI logo"
                          width={75}
                          height={50}
                        /> 
                        <span className="ml-2">CreatingAI Limited</span>
                      </Link>
                    </h3>
                    <p className="text-sm text-gray-600">
                      Responsible for administrative tasks, documentation, invoicing, and general project oversight
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      <Link 
                        className="flex items-center space-x-2"
                        href="https://www.linkedin.com/company/cyberawaregroup/" target="_blank" rel="noopener noreferrer"
                      >
                        <Image
                          src="/images/company/cyberaware-logo.png"
                          alt="CyberAware Group logo"
                          width={75}
                          height={50}
                        />
                        Cyber Aware Group
                      </Link>
                    </h3>
                    <p className="text-sm text-gray-600">
                      Cyber-related technical implementation tracks, data protection, and compliance support
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Project Description */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle className="text-2xl">Project Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                The AI-Powered Property Consultant is an innovative application that integrates multiple AI models
                coordinated by a Langchain framework. The system provides comprehensive property search, analysis, and
                design generation capabilities to streamline property-related decision-making.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-purple-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-purple-900 mb-3">Reasoning Model</h3>
                  <p className="text-sm text-gray-600">
                    Processes user queries and executes searches via a Search Pipeline using advanced AI models like
                    Deepseek-R1 or Qwen-2.5-Max
                  </p>
                </div>

                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-3">Visual Language Model</h3>
                  <p className="text-sm text-gray-600">
                    Analyzes floor plans and provides tailored recommendations through an Analysis Pipeline using
                    Qwen-VL
                  </p>
                </div>

                <div className="bg-pink-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-pink-900 mb-3">Diffusion Model</h3>
                  <p className="text-sm text-gray-600">
                    Generates visual renovation designs via a Design Generation Pipeline using Stable Diffusion XL
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Project Impact */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Project Impact</h2>
            <p className="text-xl text-gray-600">Demonstrating our commitment to innovation and collaboration</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="flex justify-center items-center">
                  <Link
                    href="https://www.linkedin.com/company/creating-ai/" target="_blank" rel="noopener noreferrer"
                  >
                    <Image
                      src="/images/company/creatingai-logo.png"
                      alt="CreatingAI Logo"
                      width={75}
                      height={50}
                    />
                  </Link>
                  <Link
                    href="https://www.linkedin.com/company/cyberawaregroup/" target="_blank" rel="noopener noreferrer"
                  >
                    <Image
                      src="/images/company/cyberaware-logo.png"
                      alt="Cyber Aware Logo"
                      width={75}
                      height={50}
                    />
                  </Link>
                     <Link
                    href="https://anzarpropertygroup.com/" target="_blank" rel="noopener noreferrer"
                  >
                    <Image
                      src="/images/company/anzargroup-logo.png"
                      alt="Anzar Property Group Logo"
                      width={75}
                      height={50}
                    />
                  </Link>
                </div>
                <p className="text-gray-600">Partner Organizations</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-purple-600 mb-2">4</div>
                <p className="text-gray-600">Months Development</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
                <p className="text-gray-600">Cyber Security Compliance</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTA
        title="Have a Project in Mind?"
        body="Let's collaborate to bring your innovative cybersecurity or AI project to life"
        buttonText1="Start a Conversation"
      />
      <Footer />
    </main>
  )
}
