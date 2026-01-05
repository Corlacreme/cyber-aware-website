import Navigation from "@/src/components/Navigation";
import CTA from "@/src/components/cta";
import Footer from "@/src/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Shield, Users, Brain, Heart, GamepadIcon, Palette, Mic, Search, AlertTriangle, Lock, CreditCard, Phone, Key, Share2, Flag, Bitcoin, } from "lucide-react";

export default function VulnerableGroupsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Cybercrime Awareness Programs for{" "}
                <span className="text-purple-600">Vulnerable Groups</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Creating effective and engaging cybercrime awareness through
                creativity, education, and interactivity. Our programs are
                specifically designed to protect and empower vulnerable
                communities.
              </p>
            </div>

            {/* Creative Program Formats */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Creative Program Formats
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <GamepadIcon className="h-8 w-8 text-purple-600" />
                      <CardTitle className="text-lg">
                        Interactive Workshops & Escape Rooms
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">
                      Cyber-themed escape rooms where participants solve
                      cybersecurity challenges to "escape" or advance levels.
                    </p>
                    <Badge variant="secondary">Hands-on Learning</Badge>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Palette className="h-8 w-8 text-purple-600" />
                      <CardTitle className="text-lg">
                        Comic Strips & Animations
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">
                      Visual storytelling through comics and animated videos
                      that make cyber threats relatable and memorable.
                    </p>
                    <Badge variant="secondary">Visual Learning</Badge>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Brain className="h-8 w-8 text-purple-600" />
                      <CardTitle className="text-lg">
                        Phishing Simulation Games
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">
                      Real-life phishing scenarios where participants identify
                      legitimate vs. fraudulent communications.
                    </p>
                    <Badge variant="secondary">Practical Skills</Badge>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Mic className="h-8 w-8 text-purple-600" />
                      <CardTitle className="text-lg">
                        Storytelling Events
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">
                      Personal experience sharing sessions where individuals
                      discuss overcoming cyber threats.
                    </p>
                    <Badge variant="secondary">Peer Learning</Badge>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Search className="h-8 w-8 text-purple-600" />
                      <CardTitle className="text-lg">
                        Cybersecurity Scavenger Hunts
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">
                      Interactive hunts with hidden clues and riddles related to
                      cybersecurity concepts and prevention.
                    </p>
                    <Badge variant="secondary">Active Discovery</Badge>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <GamepadIcon className="h-8 w-8 text-purple-600" />
                      <CardTitle className="text-lg">
                        Gamified Learning Platforms
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">
                      Online platforms with points, badges, and rewards for
                      completing cybersecurity challenges.
                    </p>
                    <Badge variant="secondary">Reward-Based</Badge>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Key Topics Covered */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Essential Topics We Cover
              </h3>

              <Tabs defaultValue="threats" className="w-full">
                <TabsList className="grid w-full grid-cols-1 md:grid-cols-4 mb-8">
                  <TabsTrigger value="threats">Common Threats</TabsTrigger>
                  <TabsTrigger value="protection">
                    Protection Methods
                  </TabsTrigger>
                  <TabsTrigger value="reporting">
                    Reporting & Response
                  </TabsTrigger>
                  <TabsTrigger value="emerging">Emerging Risks</TabsTrigger>
                </TabsList>

                <TabsContent value="threats" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <AlertTriangle className="h-6 w-6 text-red-600" />
                          <CardTitle>Phishing Awareness</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Recognizing deceptive emails and messages</li>
                          <li>• Identifying suspicious email addresses</li>
                          <li>
                            • Spotting urgent requests for personal information
                          </li>
                          <li>• Understanding website spoofing techniques</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Users className="h-6 w-6 text-orange-600" />
                          <CardTitle>Social Engineering</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Understanding manipulation tactics</li>
                          <li>• Recognizing pretexting attempts</li>
                          <li>• Identifying baiting and tailgating</li>
                          <li>• Building resistance to pressure tactics</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Phone className="h-6 w-6 text-purple-600" />
                          <CardTitle>Tech Support Scams</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Recognizing fake tech support calls</li>
                          <li>• Understanding remote access risks</li>
                          <li>
                            • Identifying legitimate vs. fraudulent pop-ups
                          </li>
                          <li>• Proper response to unsolicited contact</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Lock className="h-6 w-6 text-purple-600" />
                          <CardTitle>Identity Theft Prevention</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Safeguarding personal information</li>
                          <li>• Secure document disposal methods</li>
                          <li>• Regular account monitoring practices</li>
                          <li>• Understanding identity theft indicators</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="protection" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Key className="h-6 w-6 text-purple-600" />
                          <CardTitle>Password Security</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Creating strong, complex passwords</li>
                          <li>• Using unique passwords for each account</li>
                          <li>• Password manager implementation</li>
                          <li>• Two-factor authentication setup</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <CreditCard className="h-6 w-6 text-blue-600" />
                          <CardTitle>Online Shopping Safety</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Identifying reputable websites</li>
                          <li>• Recognizing secure payment gateways</li>
                          <li>• Avoiding suspicious links and pop-ups</li>
                          <li>• Safe online transaction practices</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Share2 className="h-6 w-6 text-pink-600" />
                          <CardTitle>Safe Social Media Practices</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Privacy settings configuration</li>
                          <li>• Cautious information sharing</li>
                          <li>• Stranger request evaluation</li>
                          <li>• Link and file safety verification</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Shield className="h-6 w-6 text-green-600" />
                          <CardTitle>Device Security</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Regular software updates</li>
                          <li>• Antivirus protection setup</li>
                          <li>• Secure Wi-Fi practices</li>
                          <li>• Safe app downloading guidelines</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="reporting" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Flag className="h-6 w-6 text-red-600" />
                          <CardTitle>Reporting Suspicious Activity</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Local law enforcement contact procedures</li>
                          <li>• Federal Trade Commission (FTC) reporting</li>
                          <li>• Action Fraud reporting process</li>
                          <li>
                            • Bank and financial institution notifications
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Heart className="h-6 w-6 text-purple-600" />
                          <CardTitle>Victim Support Resources</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Immediate response steps</li>
                          <li>• Emotional support services</li>
                          <li>• Financial recovery assistance</li>
                          <li>• Legal advice and guidance</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="emerging" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Bitcoin className="h-6 w-6 text-orange-600" />
                          <CardTitle>Cryptocurrency & Digital Assets</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Understanding cryptocurrency scams</li>
                          <li>• Wallet security best practices</li>
                          <li>• Investment fraud recognition</li>
                          <li>• Regulatory compliance awareness</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <AlertTriangle className="h-6 w-6 text-red-600" />
                          <CardTitle>Terrorism & Cybercrime Links</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Recognizing radicalization attempts online</li>
                          <li>• Understanding cyber-terrorism threats</li>
                          <li>• Reporting suspicious online activity</li>
                          <li>• Protecting against state-sponsored attacks</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Program Benefits */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Why Our Programs Work
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="text-center border-emerald-200">
                  <CardHeader>
                    <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <CardTitle>Tailored for Vulnerable Groups</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      Programs specifically designed considering the unique
                      needs, interests, and challenges faced by vulnerable
                      communities.
                    </p>
                  </CardContent>
                </Card>

                <Card className="text-center border-teal-200">
                  <CardHeader>
                    <Heart className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <CardTitle>Engaging & Relatable</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      Interactive formats that make cybersecurity learning
                      enjoyable, memorable, and directly applicable to daily
                      life.
                    </p>
                  </CardContent>
                </Card>

                <Card className="text-center border-purple-200">
                  <CardHeader>
                    <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <CardTitle>Measurable Impact</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      Evidence-based approaches that demonstrate real
                      improvements in cybersecurity awareness and protective
                      behaviors.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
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
        buttonText3="Request a Workshop"
        buttonLink3="/register/training"
      />
      <Footer />
    </main>
  );
}
