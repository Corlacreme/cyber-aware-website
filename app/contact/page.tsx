import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ContactForm from "@/components/forms/contact-form"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Contact <span className="text-purple-600">Cyber Aware Group</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get in touch with our cybersecurity experts. We're here to help protect your community.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
