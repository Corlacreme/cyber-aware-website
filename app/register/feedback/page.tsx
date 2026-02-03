// app/register/feedback/page.tsx
import FeedbackForm from "@/src/components/forms/feedback-form"

export default function FeedbackFormPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FeedbackForm />
        </div>
      </section>
    </main>
  )
}
