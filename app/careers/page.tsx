'use client'

import Navigation from "@/src/components/Navigation"
import CTA from "@/src/components/cta"
import Footer from "@/src/components/Footer"
import { useRouter } from "next/navigation"
import { Button } from "@/src/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Badge } from "@/src/components/ui/badge"
import { GraduationCap, Users, Briefcase, Award, CheckCircle, ArrowRight, Calendar, MapPin, Clock } from "lucide-react"

export default function CareersPage() {
  const router = useRouter();

  const handleContactClick = () => {
    router.push('/contact');
  };

  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-purple-100 text-purple-600 mb-6">Join Our Team</Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Careers & <span className="text-purple-600">Academic Partnerships</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Building the next generation of cybersecurity professionals through placements, internships, and
              collaborative research opportunities
            </p>
          </div>
        </div>
      </section>

      {/* Academic Partnerships Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Partnerships</h2>
            <p className="text-xl text-gray-600">
              Collaborating with leading universities to nurture cybersecurity talent
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="border-2 border-purple-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-10 w-10 text-purple-600" />
                </div>
                <CardTitle className="text-2xl text-purple-600">University of Hertfordshire</CardTitle>
                <Badge className="bg-purple-100 text-purple-600 mt-2">MSc Placement Partner</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">
                  Official placement partner for MSc Cyber Security (Sandwich) programme students
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">8-month structured placement programme</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Hands-on cybersecurity experience</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Dedicated academic supervisor</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Travel and lunch expenses covered</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-10 w-10 text-blue-600" />
                </div>
                <CardTitle className="text-2xl text-blue-600">Manchester Metropolitan University</CardTitle>
                <Badge className="bg-blue-100 text-blue-600 mt-2">Innovation Partner</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">
                  Participating in Innovation Retreat and Centre for Digital Innovation programmes
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Research collaboration opportunities</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Knowledge exchange programmes</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Innovation support and mentoring</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Access to Centre for Enterprise resources</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Current Placement Example */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Current Placement Programme</h2>
            <p className="text-xl text-gray-600">Real-world cybersecurity experience for MSc students</p>
          </div>

          <Card className="max-w-4xl mx-auto border-0 bg-white shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Briefcase className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">MSc Cyber Security Placement</CardTitle>
                    <p className="text-sm text-gray-600">University of Hertfordshire Partnership</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-600">Active Placement</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Calendar className="h-5 w-5 text-purple-600" />
                    <h3 className="font-semibold text-gray-900">Duration</h3>
                  </div>
                  <p className="text-gray-600">1st September 2025 - 1st May 2026</p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-900">Working Hours</h3>
                  </div>
                  <p className="text-gray-600">Full-time (35-40 hours/week)</p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="h-5 w-5 text-green-600" />
                    <h3 className="font-semibold text-gray-900">Location</h3>
                  </div>
                  <p className="text-gray-600">Hybrid - Remote & In-person</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Role: Cybersecurity Intern</h3>
                <p className="text-gray-600 mb-4">
                  Awareness, Testing & Support - Providing practical experience in cybersecurity awareness campaigns,
                  digital safety projects, and threat research
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Key Responsibilities</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Creating cybersecurity awareness content (articles, posters, digital assets)
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Supporting penetration testing simulations and digital forensic case studies
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Conducting threat intelligence research for vulnerable communities and SMEs
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Contributing to GDPR compliance toolkits and privacy education materials
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Providing technical support for internal platforms and public-facing training tools
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Representing Cyber Aware Group at community events, webinars, and forums
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Supervision</h3>
                <p className="text-gray-600">
                  <strong>Supervisor:</strong> Kolawole Abolarin, Founder, Cyber Aware Group
                </p>
                <p className="text-gray-600 mt-1">
                  <strong>Contact:</strong> k.abolarin@cyberawaregroup.org
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Internship Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Join Cyber Aware Group?</h2>
            <p className="text-xl text-gray-600">Benefits of our placement and internship programmes</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Real-World Experience</h3>
                <p className="text-gray-600">
                  Work on live cybersecurity projects affecting real communities and businesses
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Expert Mentorship</h3>
                <p className="text-gray-600">Learn from experienced cybersecurity professionals and founders</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Briefcase className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Diverse Projects</h3>
                <p className="text-gray-600">
                  Exposure to AI development, community outreach, and threat intelligence research
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                  <GraduationCap className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Academic Support</h3>
                <p className="text-gray-600">Structured programme aligned with university requirements and deadlines</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-pink-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Flexible Working</h3>
                <p className="text-gray-600">Hybrid working model with remote and in-person collaboration options</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Portfolio Building</h3>
                <p className="text-gray-600">
                  Contribute to published content and projects for your professional portfolio
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Future Opportunities */}
      <section className="py-20 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Future Opportunities</h2>
            <p className="text-xl text-gray-600">We're always looking for talented individuals to join our mission</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <GraduationCap className="h-8 w-8 text-purple-600 mb-2" />
                <CardTitle>Student Placements</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Undergraduate and postgraduate placement opportunities throughout the year
                </p>
                <Button
                  variant="outline"
                  className="w-full border-purple-600 text-purple-600 hover:bg-purple-50 bg-transparent"
                  onClick={handleContactClick}
                >
                  Express Interest
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Research Collaboration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Collaborative research projects with universities and research institutions
                </p>
                <Button
                  variant="outline"
                  className="w-full border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent"
                  onClick={handleContactClick}
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Briefcase className="h-8 w-8 text-green-600 mb-2" />
                <CardTitle>Full-Time Positions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Career opportunities for experienced professionals as we continue to grow
                </p>
                <Button
                  variant="outline"
                  className="w-full border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
                  onClick={handleContactClick}
                >
                  View Openings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTA
        title="Ready to Make an Impact?"
        body="Join us in building a safer digital future for vulnerable communities and organizations worldwide"
        buttonText1="Apply for Placement"
        buttonText2="Contact Us"
      />
      <Footer />
    </main>
  )
}
