import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Cookie Policy</h1>
          <p className="text-lg text-gray-600 mb-8">Last updated: November 11, 2025</p>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>What Are Cookies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                This is the Cookie Policy for Cyber Aware Group, accessible from <a href="https://cyberawaregroup.org" className="text-purple-600 hover:text-purple-700">cyberawaregroup.org</a>
              </p>
              <p>
                As is common practice with almost all professional websites this
                site uses cookies, which are tiny files that are downloaded to
                your computer, to improve your experience. This page describes
                what information they gather, how we use it and why we sometimes
                need to store these cookies. We will also share how you can
                prevent these cookies from being stored however this may
                downgrade or &apos;break&apos; certain elements of the sites
                functionality.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>How We Use Cookies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                We use cookies for a variety of reasons detailed below.
                Unfortunately in most cases there are no industry standard
                options for disabling cookies without completely disabling the
                functionality and features they add to this site. It is
                recommended that you leave on all cookies if you are not sure
                whether you need them or not in case they are used to provide a
                service that you use.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Disabling Cookies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                You can prevent the setting of cookies by adjusting the settings
                on your browser (see your browser Help for how to do this). Be
                aware that disabling cookies will affect the functionality of
                this and many other websites that you visit. Disabling cookies
                will usually result in also disabling certain functionality and
                features of this site. Therefore it is recommended that you
                do not disable cookies.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Third Party Cookies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                In some special cases we also use cookies provided by trusted
                third parties. The following section details which third party
                cookies you might encounter through this site.
              </p>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-1">Microsoft Clarity &amp; Bing</h4>
                  <p className="text-sm">These services set cookies to record session behavior and track conversion from search engines. They allow us to see how users interact with the AI Shield dashboard to improve usability.</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-1">Umami Analytics</h4>
                  <p className="text-sm">Umami is a privacy-first analytics tool. It does <b>not</b> use cookies and does not track you across different websites. It provides us with basic usage stats like page views and device types.</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                  <h4 className="font-bold text-purple-900 mb-1">Session Storage (Functional)</h4>
                  <p className="text-sm">We use browser sessionStorage to temporarily hold your scan results while you navigate the dashboard. This data is cleared when you close your browser tab.</p>
                </div>
              </div>
              <p>
                Additionally, we use <b>sessionStorage</b> to maintain your dashboard results 
                and security scan data locally in your browser during your active session. 
                This is essential for the functionality of the AI Shield Sentinel dashboard.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>More Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Hopefully that has clarified things for you and as was
                previously mentioned if there is something that you aren&apos;t sure
                whether you need or not it&apos;s usually safer to leave cookies
                enabled in case it does interact with one of the features you
                use on our site.
              </p>
              <p>
                However if you are still looking for more information then you
                can contact us through one of our preferred contact methods:
              </p>
              <ul>
                <li>Email: <a href="mailto:info@cyberawaregroup.org" className="text-purple-600 hover:text-purple-700">info@cyberawaregroup.org</a></li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
