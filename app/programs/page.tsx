import Navigation from "@/src/components/Navigation";
import CTA from "@/src/components/cta";
import Footer from "@/src/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Shield, Users, Heart, GamepadIcon, Palette, Mic, BookOpen, Star, LifeBuoy } from "lucide-react";

export default function ProgramsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-purple-100 text-purple-600 mb-6">
              Community Protection
            </Badge>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Cybercrime Awareness Programs for{" "}
              <span className="text-purple-600">Vulnerable Groups</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Creating effective and engaging cybercrime awareness through
              creativity, education, and interactivity. Our programs are
              specifically designed to protect and empower vulnerable
              communities.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Approach
            </h2>
            <p className="text-xl text-gray-600">
              Our philosophy for building cyber resilience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto text-center">
            <Card className="hover:shadow-lg transition-shadow bg-white">
              <CardHeader>
                <BookOpen className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>1. Education</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">We believe knowledge is the first line of defense. Our programs are built on a foundation of clear, accessible, and actionable information.</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow bg-white">
              <CardHeader>
                <Star className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>2. Empowerment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">We empower individuals and organizations with the skills and confidence to make smart decisions online and protect their digital lives.</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow bg-white">
              <CardHeader>
                <LifeBuoy className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>3. Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Beyond education, we provide ongoing support and resources to help our communities stay resilient against evolving cyber threats.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Creative Program Formats */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Creative Program Formats
            </h2>
            <p className="text-xl text-gray-600">
              Interactive and engaging approaches to cybersecurity education
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-purple-50 to-pink-50">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <GamepadIcon className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">
                  Interactive Workshops & Escape Rooms
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Cyber-themed escape rooms where participants solve
                  cybersecurity challenges to "escape" or advance levels.
                </p>
                <Badge variant="secondary">Hands-on Learning</Badge>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-purple-50 to-pink-50">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Palette className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">
                  Comic Strips & Animations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Visual storytelling through comics and animated videos that
                  make cyber threats relatable and memorable.
                </p>
                <Badge variant="secondary">Visual Learning</Badge>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-purple-50 to-pink-50">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Mic className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Storytelling Events</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Personal experience sharing sessions where individuals discuss
                  overcoming cyber threats.
                </p>
                <Badge variant="secondary">Peer Learning</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Target Groups */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Who We Protect
            </h2>
            <p className="text-xl text-gray-600">
              Specialized programs for different community groups
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Older Adults</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Digital resilience sessions tailored for older community
                  members
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Heart className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Parents & Teens</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Family-focused cyber safety programs and digital literacy
                  training
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>SMEs & Startups</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Business resilience workshops and fraud prevention consulting
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Minority Communities</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Culturally sensitive programs for underrepresented groups
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTA
        title="Ready to Protect Your Community?"
        body="Join our cybercrime awareness programs or partner with us to bring these essential protections to vulnerable groups in your area."
        buttonText1="Join Our Programs"
        buttonLink1="/register/programs"
        buttonText2="Partner With Us"
        buttonLink2="/contact"
      />

      <Footer />
    </main>
  );
}
