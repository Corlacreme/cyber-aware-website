import ProgramRegistration from "@/src/components/forms/program-registration"

export default function ProgramRegistrationPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProgramRegistration />
        </div>
      </section>
    </main>
  )
}
