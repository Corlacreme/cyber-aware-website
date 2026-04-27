import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { CheckCircle } from "lucide-react"

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Accessibility Statement</h1>
          <p className="text-lg text-gray-600 mb-8">Last updated: January 21, 2025</p>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Our Commitment</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                Cyber Aware Group is committed to ensuring digital accessibility for people with disabilities. We are
                continually improving the user experience for everyone and applying the relevant accessibility
                standards.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Conformance Status</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                The Web Content Accessibility Guidelines (WCAG) defines requirements for designers and developers to
                improve accessibility for people with disabilities. We aim to conform to WCAG 2.1 level AA.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-gray-700">Keyboard navigation support</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-gray-700">Screen reader compatibility</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-gray-700">Sufficient color contrast</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-gray-700">Resizable text without loss of functionality</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-gray-700">Alternative text for images</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-gray-700">High-contrast dashboard visualization for low-vision users</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-gray-700">Semantic HTML5 structure to aid assistive technologies in navigating complex data tables</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-gray-700">Voice-first interaction via our AI Shield Sentinel assistant</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-gray-700">Aria-compliant dynamic dashboard charts and security metrics</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                We welcome your feedback on the accessibility of cyberawaregroup.org. Please let us know if you
                encounter accessibility barriers:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>
                  Email:{" "}
                  <a href="mailto:info@cyberawaregroup.org" className="text-purple-700 hover:text-purple-800">
                    info@cyberawaregroup.org
                  </a>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
