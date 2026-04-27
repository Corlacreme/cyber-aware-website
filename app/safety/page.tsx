import CTA from "@/src/components/cta";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Shield, Users, Brain, Search, Lock, Key, Share2, Settings, ThumbsUp, ScanSearch, Clock, ShieldAlert, Globe, SmilePlus, Fish, Frown, EyeOff, Newspaper, Fingerprint, LifeBuoy, MessageSquareWarning, UserCheck, } from "lucide-react";

export default function SafetyPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Cyber Safety for{" "}
                <span className="text-blue-600">Families</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Empowering parents and teens with the knowledge and tools to navigate the digital world safely. Our resources are designed to be practical and easy to understand.
              </p>
            </div>

            {/* Safety Tips Section */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Key Safety Tips
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Users className="h-8 w-8 text-blue-600" />
                      <CardTitle className="text-lg">
                        Open Communication
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">
                      Talk to your children about their online experiences and encourage them to share any concerns.
                    </p>
                    <Badge variant="secondary">Family Dialogue</Badge>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Shield className="h-8 w-8 text-blue-600" />
                      <CardTitle className="text-lg">
                        Set Digital Rules
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">
                      Establish clear guidelines for screen time, app usage, and online behavior.
                    </p>
                    <Badge variant="secondary">Healthy Habits</Badge>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Brain className="h-8 w-8 text-blue-600" />
                      <CardTitle className="text-lg">
                        Educate on Risks
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">
                      Teach your family about phishing, cyberbullying, and the importance of privacy.
                    </p>
                    <Badge variant="secondary">Awareness</Badge>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Settings className="h-8 w-8 text-blue-600" />
                      <CardTitle className="text-lg">
                        Use Parental Controls
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">
                      Utilize built-in parental controls on devices and apps to manage content and screen time.
                    </p>
                    <Badge variant="secondary">Content Filtering</Badge>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <ThumbsUp className="h-8 w-8 text-blue-600" />
                      <CardTitle className="text-lg">
                        Be a Digital Role Model
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">
                      Demonstrate responsible and respectful online behavior for your children to emulate.
                    </p>
                    <Badge variant="secondary">Positive Example</Badge>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <ScanSearch className="h-8 w-8 text-blue-600" />
                      <CardTitle className="text-lg">
                        Recognize Online Scams
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">
                      Teach your family to identify and avoid phishing attempts, fake websites, and other scams.
                    </p>
                    <Badge variant="secondary">Scam Detection</Badge>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Key Topics Covered */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Essential Topics for Families
              </h3>

              <Tabs defaultValue="parents" className="w-full">
                <TabsList className="grid w-full grid-cols-1 md:grid-cols-2 mb-8">
                  <TabsTrigger value="parents">For Parents</TabsTrigger>
                  <TabsTrigger value="teens">
                    For Teens
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="parents" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Search className="h-6 w-6 text-red-600" />
                          <CardTitle>Monitor Online Activity</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Keep an eye on the websites and apps your children use.</li>
                          <li>• Use parental control tools to filter content.</li>
                          <li>• Have regular check-ins about their online friends.</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Lock className="h-6 w-6 text-orange-600" />
                          <CardTitle>Teach Privacy Settings</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Show them how to configure privacy settings on social media.</li>
                          <li>• Explain the risks of sharing personal information.</li>
                          <li>• Discuss the concept of a &quot;digital footprint&quot;.</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Clock className="h-6 w-6 text-green-600" />
                          <CardTitle>Managing Screen Time</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Set consistent limits for daily device usage.</li>
                          <li>• Encourage a balance between online and offline activities.</li>
                          <li>• Create tech-free zones, like the dinner table.</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <ShieldAlert className="h-6 w-6 text-yellow-600" />
                          <CardTitle>Understanding Cyberbullying</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Know the signs of cyberbullying and how to respond.</li>
                          <li>• Teach your children to report bullying behavior.</li>
                          <li>• Foster empathy and kindness in online interactions.</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="teens" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Key className="h-6 w-6 text-purple-600" />
                          <CardTitle>Password Security</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Use strong, unique passwords for each account.</li>
                          <li>• Don&apos;t share passwords with friends.</li>
                          <li>• Enable two-factor authentication (2FA).</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Share2 className="h-6 w-6 text-pink-600" />
                          <CardTitle>Think Before You Share</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Be mindful of what you post online.</li>
                          <li>• Avoid sharing sensitive personal information.</li>
                          <li>• Understand that online content can be permanent.</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <Globe className="h-6 w-6 text-teal-600" />
                          <CardTitle>Navigating Social Media</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• Adjust privacy settings to control who sees your posts.</li>
                          <li>• Be cautious about accepting friend requests from strangers.</li>
                          <li>• Understand the impact of your digital footprint.</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <SmilePlus className="h-6 w-6 text-rose-600" />
                          <CardTitle>Dealing with Online Pressure</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-600 space-y-2">
                          <li>• It&apos;s okay to say no to uncomfortable online requests.</li>
                          <li>• Talk to a trusted adult if you feel pressured or unsafe.</li>
                          <li>• Prioritize your mental well-being over online trends.</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Recognizing Common Threats Section */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Recognizing Common Online Threats
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="text-center">
                  <CardHeader>
                    <Fish className="h-10 w-10 text-red-600 mx-auto mb-3" />
                    <CardTitle>Phishing & Scams</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Learn to spot deceptive emails and messages designed to steal information.</p>
                  </CardContent>
                </Card>
                <Card className="text-center">
                  <CardHeader>
                    <Frown className="h-10 w-10 text-orange-600 mx-auto mb-3" />
                    <CardTitle>Cyberbullying</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Understand how to identify and respond to online harassment and abuse.</p>
                  </CardContent>
                </Card>
                <Card className="text-center">
                  <CardHeader>
                    <EyeOff className="h-10 w-10 text-purple-600 mx-auto mb-3" />
                    <CardTitle>Online Predators</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Be aware of the risks and how to protect against unwanted contact.</p>
                  </CardContent>
                </Card>
                <Card className="text-center">
                  <CardHeader>
                    <Newspaper className="h-10 w-10 text-green-600 mx-auto mb-3" />
                    <CardTitle>Misinformation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Develop critical thinking skills to distinguish fact from fiction online.</p>
                  </CardContent>
                </Card>
                <Card className="text-center border-red-100 bg-red-50/20">
                  <CardHeader>
                    <LifeBuoy className="h-10 w-10 text-red-600 mx-auto mb-3" />
                    <CardTitle>AI Voice Cloning</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Be aware of &apos;Grandparent Scams&apos; using AI to clone a family member&apos;s voice.</p>
                  </CardContent>
                </Card>
                <Card className="text-center border-orange-100 bg-orange-50/20">
                  <CardHeader>
                    <MessageSquareWarning className="h-10 w-10 text-orange-600 mx-auto mb-3" />
                    <CardTitle>Pig Butchering Scams</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Long-term confidence tricks involving fake crypto investments and social engineering.</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Digital Footprint Section */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold text-gray-900 mb-4 text-center">
                Understanding Your Digital Footprint
              </h3>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mb-8">
                Every click, post, and search contributes to a digital trail. Teaching your family to manage their digital footprint is crucial for protecting their privacy and future opportunities.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Fingerprint className="h-8 w-8 text-blue-600" />
                      <CardTitle>Think Before You Post</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Content shared online can be permanent. Encourage your family to consider the long-term impact before posting photos, comments, or personal information.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Lock className="h-8 w-8 text-blue-600" />
                      <CardTitle>Review Privacy Settings</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Regularly check and update privacy settings on social media and other online accounts to control who can see and share your information.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Search className="h-8 w-8 text-blue-600" />
                      <CardTitle>Search Your Name</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Periodically search for your family members&apos; names online to see what information is publicly available and take steps to remove unwanted content.</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* What to Do When Things Go Wrong Section */}
            <div className="mb-16 bg-red-50 p-8 rounded-lg">
              <h3 className="text-3xl font-bold text-gray-900 mb-4 text-center">What to Do When Things Go Wrong</h3>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mb-8">If your child encounters a problem like cyberbullying, scams, or inappropriate content, it&apos;s important to respond calmly and effectively.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div><UserCheck className="h-10 w-10 text-red-600 mx-auto mb-3" /><h4 className="font-semibold text-lg">Stay Calm & Listen</h4><p className="text-gray-600">Reassure your child that they did the right thing by telling you. Listen to their experience without judgment.</p></div>
                <div><MessageSquareWarning className="h-10 w-10 text-red-600 mx-auto mb-3" /><h4 className="font-semibold text-lg">Document & Report</h4><p className="text-gray-600">Take screenshots of any harmful content and use the platform&apos;s reporting tools. Block the individuals involved.</p></div>
                <div><LifeBuoy className="h-10 w-10 text-red-600 mx-auto mb-3" /><h4 className="font-semibold text-lg">Seek Support</h4><p className="text-gray-600">Contact the school, a counselor, or relevant authorities if the situation is serious. You don&apos;t have to handle it alone.</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Ready to Protect Your Family?"
        body="Explore our programs and resources designed to help your family stay safe online."
        buttonText1="Explore Programs"
        buttonLink1="/programs"
        buttonText2="Get Safety Tips"
        buttonLink2="/learn/bot"
      />
    </div>
  );
}
