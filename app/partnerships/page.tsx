import Navigation from "@/components/navigation"
import CTA from "@/components/cta"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Award,
  GraduationCap,
  Building2,
  Users,
  CheckCircle,
  ArrowRight,
  Star,
  Rocket,
  Brain,
} from "lucide-react"

export default function PartnershipsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-purple-100 text-purple-600 mb-6">Our Ecosystem</Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Partnerships & <span className="text-purple-600">Achievements</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Building a safer digital future through strategic collaborations with industry leaders, academic
              institutions, and community organizations
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Certifications & Accreditations</h2>
            <p className="text-xl text-gray-600">
              Recognized and certified by leading cybersecurity and quality standards bodies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="border-2 border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-10 w-10 text-green-600" />
                </div>
                <CardTitle className="text-2xl text-green-600 mb-2">Cyber Essentials Certified</CardTitle>
                <Badge className="bg-green-100 text-green-600">Active Certification</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Certificate Details</p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>
                      <strong>Certificate Number:</strong> 8bbf1f1c-d705-4d9d-a11c-3d837ede7eaa
                    </p>
                    <p>
                      <strong>Company Number:</strong> 15818492
                    </p>
                    <p>
                      <strong>Report Date:</strong> 16 May 2025
                    </p>
                    <p>
                      <strong>Validated By:</strong> Taofik Adesola Jolaoso, CTO
                    </p>
                  </div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Boundary Firewall Protection</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Secure Configuration Standards</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">User Access Control</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Malware Protection</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Security Update Management</span>
                  </li>
                </ul>
                <div className="pt-4">
                  <a
                    href="https://registry.blockmarktech.com/certificates/8bbf1f1c-d705-4d9d-a11c-3d837ede7eaa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:text-purple-700 text-sm font-medium"
                  >
                    View Certificate →
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-10 w-10 text-purple-600" />
                </div>
                <CardTitle className="text-2xl text-purple-600 mb-2">Company Registration</CardTitle>
                <Badge className="bg-purple-100 text-purple-600">Registered in England & Wales</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Company Information</p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>
                      <strong>Company Name:</strong> Cyber Aware Group Ltd
                    </p>
                    <p>
                      <strong>Company Number:</strong> 15818492
                    </p>
                    <p>
                      <strong>Incorporation Date:</strong> 3rd July 2024
                    </p>
                    <p>
                      <strong>Company Type:</strong> Private Limited Company
                    </p>
                    <p>
                      <strong>Registered Office:</strong> 3rd Floor, 86-90 Paul Street, London, England, EC2A 4NE
                    </p>
                  </div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Limited by Shares</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Registered with Companies House</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">GDPR Compliant</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Incorporated under Companies Act 2006</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Strategic Partners */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Strategic Partners</h2>
            <p className="text-xl text-gray-600">
              Collaborating with world-class organizations to deliver exceptional cybersecurity solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle className="text-xl">Cisco Networking Academy</CardTitle>
                <Badge className="bg-orange-100 text-orange-600 mt-2">Official Partner</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Official Cisco Networking Academy partner delivering industry-recognized cybersecurity training and
                  certifications
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-orange-500" />
                    <span>Cisco IT Essentials</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-orange-500" />
                    <span>Cybersecurity Technician</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-orange-500" />
                    <span>1 Year Service Recognition</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Microsoft for Startups</CardTitle>
                <Badge className="bg-blue-100 text-blue-600 mt-2">Supported</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Backed by Microsoft for Startups with substantial Azure cloud support for AI Shield Sentinel
                  development
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-blue-500" />
                    <span>$5,000 Azure Credits</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-blue-500" />
                    <span>Technical Support</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-blue-500" />
                    <span>Cloud Infrastructure</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Manchester Metropolitan University</CardTitle>
                <Badge className="bg-purple-100 text-purple-600 mt-2">Academic Partner</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Participating in the Innovation Retreat program through the Centre for Enterprise
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-purple-500" />
                    <span>Innovation Support</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-purple-500" />
                    <span>Centre for Digital Innovation</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-purple-500" />
                    <span>£5,855 Grant Support</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Strategic Collaborations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Strategic Collaborations</h2>
            <p className="text-xl text-gray-600">Building bridges between AI innovation and cybersecurity education</p>
          </div>

          <Card className="max-w-4xl mx-auto border-2 border-purple-200 hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                  <Brain className="h-8 w-8 text-purple-600" />
                </div>
                <div className="text-4xl font-bold text-gray-400">×</div>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <CardTitle className="text-2xl text-purple-600">AI Tech Academy Partnership</CardTitle>
              <Badge className="bg-purple-100 text-purple-600 mt-2">Memorandum of Understanding - August 2025</Badge>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-gray-600 text-center">
                Strategic collaboration combining AI innovation expertise with cybersecurity education to deliver
                comprehensive industry solutions
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Joint Initiatives</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Co-developed training modules</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Executive learning programs</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Joint research & whitepapers</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Property tech AI applications</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Focus Areas</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>AI-powered cybersecurity training</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Joint micro-credentials</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Professional networking events</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Innovation pilots & hackathons</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Impact:</strong> This partnership bridges AI innovation and cybersecurity education, creating
                  comprehensive solutions for property technology, business leaders, and technology professionals across
                  multiple sectors.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Programme Achievements */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Programme Achievements</h2>
            <p className="text-xl text-gray-600">
              Successfully completed prestigious accelerator and innovation programmes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-blue-50 to-cyan-50">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Rocket className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Cyber Runway Launch</CardTitle>
                <Badge className="bg-blue-100 text-blue-600 mt-2">Completed July 2023</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Selected for prestigious Cyber Runway Launch bootcamp programme at Plexal, Here East - supporting
                  early-stage cybersecurity startups
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-blue-500" />
                    <span>Intensive 3-day bootcamp</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-blue-500" />
                    <span>Expert mentorship from industry leaders</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-blue-500" />
                    <span>Travel and accommodation supported</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-blue-500" />
                    <span>Plexal Innovation Hub access</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-purple-50 to-pink-50">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Centre for Digital Innovation</CardTitle>
                <Badge className="bg-purple-100 text-purple-600 mt-2">Completed 2025</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Graduated from Manchester Met's Centre for Digital Innovation programme, advancing AI Shield Sentinel
                  development
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-purple-500" />
                    <span>Innovation methodology training</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-purple-500" />
                    <span>£5,855 programme support</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-purple-500" />
                    <span>2-day residential retreat</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-purple-500" />
                    <span>Go-to-market strategy development</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Partnerships */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ecosystem Partners</h2>
            <p className="text-xl text-gray-600">Building a comprehensive network of support and collaboration</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-gray-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Barclays</h3>
                <p className="text-sm text-gray-600">Financial Services Partner</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-6 w-6 text-gray-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">CyBlack</h3>
                <p className="text-sm text-gray-600">Diversity & Inclusion</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-6 w-6 text-gray-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Plexal</h3>
                <p className="text-sm text-gray-600">Innovation Hub & Cyber Runway</p>
                <Badge className="bg-blue-100 text-blue-600 text-xs mt-2">Accelerator Graduate</Badge>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-6 w-6 text-gray-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">University of Salford</h3>
                <p className="text-sm text-gray-600">Academic Collaboration</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTA
        title="Interested in Partnership?"
        body="Join our growing network of partners committed to building a safer digital future for everyone"
        buttonText1="Explore Partnership Opportunities"
      />
      <Footer />
    </div>
  )
}
