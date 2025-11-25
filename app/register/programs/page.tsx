import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ProgramRegistration from "@/components/forms/program-registration"

export default function ProgramRegistrationPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProgramRegistration />
        </div>
      </section>

      <Footer />
    </main>
  )
}
