import Navigation from "@/src/components/Navigation";
import Footer from "@/src/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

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
                Your privacy is important to us. It is Cyber Aware Group's policy
                to respect your privacy regarding any information we may collect
                from you across our website,{" "}
                <a href="https://cyberawaregroup.org" className="text-purple-600 hover:text-purple-700">https://cyberawaregroup.org</a>, and
                other sites we own and operate.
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
                why we’re collecting it and how it will be used.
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
                we’ll protect within commercially acceptable means to prevent
                loss and theft, as well as unauthorized access, disclosure,
                copying, use or modification.
              </p>
              <p>
                We don’t share any personally identifying information publicly
                or with third-parties, except when required to by law.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Your Rights & External Links</CardTitle>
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

      <Footer />
    </main>
  );
}
