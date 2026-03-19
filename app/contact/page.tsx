import Navigation from '@/components/Navigation'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import ChatbotWidget from '@/components/ChatbotWidget'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-loreal-taupe py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-loreal-gold font-semibold text-sm tracking-widest uppercase mb-2">
              Customer Care
            </p>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-loreal-black mb-4 text-balance">
              Contact Us
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our beauty experts are ready to assist with product recommendations and skincare advice
            </p>
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />
      <ChatbotWidget />
    </main>
  )
}
