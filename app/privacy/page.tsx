import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
          <p className="text-lg text-gray-600 mb-8">This policy is effective as of 11 November 2025.</p>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Our Policy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Your privacy is important to us. It is Cyber Aware Group&apos;s policy
                to respect your privacy regarding any information we may collect
                from you across our website,{" "}
                <a href="https://cyberawaregroup.org" className="text-purple-600 hover:text-purple-700">https://cyberawaregroup.org</a>, and
                other sites we own and operate.
              </p>
              <p>
                Specifically, our <b>AI Shield Sentinel</b> dashboard processes user-provided 
                names and email addresses to perform security scans. This data is used to query 
                third-party breach databases and is not stored long-term on our servers.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8 border-purple-100">
            <CardHeader>
              <CardTitle>Data Processing Lifecycle</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                When you initiate a scan, your email and name are used to query specialized security providers including 
                <b> Hudson Rock</b> (for stealer logs), <b>LeakCheck</b>, <b>IntelligenceX</b>, and <b>XposedOrNot</b>. 
                This information is processed in-memory to generate your risk score and is subsequently cached for 10 minutes 
                using encrypted identifiers to ensure performance without persistent storage of raw PII.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Information We Collect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                We only ask for personal information when we truly need it to
                provide a service to you. We collect it by fair and lawful
                means, with your knowledge and consent. We also let you know
                why we&apos;re collecting it and how it will be used.
              </p>
              <p>
                We do not sell your personal data. Any PII used for security diagnostics is transient.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>How We Use Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                We only retain collected information for as long as necessary
                to provide you with your requested service. What data we store,
                we&apos;ll protect within commercially acceptable means to prevent
                loss and theft, as well as unauthorized access, disclosure,
                copying, use or modification.
              </p>
              <p>
                We don&apos;t share any personally identifying information publicly
                or with third-parties, except when required to by law.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Analytics &amp; Tracking</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                To improve our service, we use <b>Microsoft Clarity</b>, <b>Umami Analytics</b>, and <b>Bing</b> services. 
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><b>Microsoft Clarity:</b> Captures session recordings and heatmaps to identify UI friction. It may collect telemetry data and IP addresses.</li>
                <li><b>Umami Analytics:</b> A privacy-centric, cookie-less service that tracks page views without collecting any PII or utilizing cross-site tracking.</li>
                <li><b>Bing Webmaster Tools:</b> Used for SEO diagnostics and traffic source analysis.</li>
              </ul>
              <p>All services are configured to mask sensitive input fields to ensure your passwords or scan results are never recorded.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Your Rights &amp; External Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Our website may link to external sites that are not operated by
                us. Please be aware that we have no control over the content
                and practices of these sites, and cannot accept responsibility
                or liability for their respective privacy policies.
              </p>
              <p>
                Your continued use of our website will be regarded as
                acceptance of our practices around privacy and personal
                information. If you have any questions about how we handle user
                data and personal information, <a href="/contact" className="hover:text-blue-700">feel free to contact us</a>.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
