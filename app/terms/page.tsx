import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Terms of Service</h1>
          <p className="text-lg text-gray-600 mb-8">Last updated: November 11, 2025</p>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>1. Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                By accessing the website at{" "}
                <a href="https://cyberawaregroup.org" className="text-purple-600 hover:text-purple-700">https://cyberawaregroup.org</a>, you
                are agreeing to be bound by these terms of service, all
                applicable laws and regulations, and agree that you are
                responsible for compliance with any applicable local laws. If
                you do not agree with any of these terms, you are prohibited
                from using or accessing this site. The materials contained in
                this website are protected by applicable copyright and
                trademark law.
              </p>
              <p>
                By using the <b>AI Shield Sentinel</b> or <b>Fraud Score</b> features, you authorize 
                Cyber Aware Group to use your provided PII (email/name) to query third-party security databases.
              </p>
              <p>
                You acknowledge that the results generated are based on <b>probabilistic inference</b> and historical 
                public data, which may not account for the entirety of your private digital footprint.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>2. Use License</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Permission is granted to temporarily download one copy of the
                materials (information or software) on Cyber Aware Group&apos;s
                website for personal, non-commercial transitory viewing only.
                This is the grant of a license, not a transfer of title.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>3. Disclaimer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                The materials on Cyber Aware Group&apos;s website are provided on
                an &apos;as is&apos; basis. Cyber Aware Group makes no warranties,
                expressed or implied, and hereby disclaims and negates all
                other warranties including, without limitation, implied
                warranties or conditions of merchantability, fitness for a
                particular purpose, or non-infringement of intellectual
                property or other violation of rights.
              </p>
              <p>
                The security advice and risk scores provided by our AI tools are 
                for educational purposes and do not guarantee 100% immunity from cyberattacks.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>4. Limitations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                In no event shall Cyber Aware Group or its suppliers be liable
                for any damages (including, without limitation, damages for
                loss of data or profit, or due to business interruption)
                arising out of the use or inability to use the materials on
                Cyber Aware Group&apos;s website, even if Cyber Aware Group or a
                Cyber Aware Group&apos;s website, even if Cyber Aware Group or a
                Cyber Aware Group authorized representative has been notified
                orally or in writing of the possibility of such damage. Because
                some jurisdictions do not allow limitations on implied
                warranties, or limitations of liability for consequential or
                incidental damages, these limitations may not apply to you.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>5. Accuracy of Materials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                The materials appearing on Cyber Aware Group&apos;s website could
                The materials appearing on Cyber Aware Group&apos;s website could
                include technical, typographical, or photographic errors. Cyber
                Aware Group does not warrant that any of the materials on its
                website are accurate, complete or current. Cyber Aware Group
                may make changes to the materials contained on its website at
                any time without notice. However Cyber Aware Group does not make
                any commitment to update the materials.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>6. Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Cyber Aware Group has not reviewed all of the sites linked to
                its website and is not responsible for the contents of any such
                linked site. The inclusion of any link does not imply
                endorsement by Cyber Aware Group of the site. Use of any such
                linked website is at the user&apos;s own risk.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>7. Modifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Cyber Aware Group may revise these terms of service for its
                website at any time without notice. By using this website you
                are agreeing to be bound by the then current version of these
                terms of service.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>8. Governing Law</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                These terms and conditions are governed by and construed in
                accordance with the laws of the United Kingdom and you
                irrevocably submit to the exclusive jurisdiction of the courts
                in that State or location.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
