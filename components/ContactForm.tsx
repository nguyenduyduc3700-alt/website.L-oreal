'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'consultation',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        inquiryType: 'consultation',
        message: '',
      })
    }, 3000)
  }

  return (
    <section className="py-20 md:py-32 bg-loreal-taupe">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <p className="text-loreal-gold font-semibold text-sm tracking-widest uppercase mb-2">
                Get In Touch
              </p>
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-loreal-black mb-4 text-balance">
                We're Here to Help
              </h2>
              <p className="text-lg text-gray-600">
                Have questions about our products? Need personalized beauty advice? Our team is ready to assist you.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-loreal-gold/20">
                    <Phone className="text-loreal-gold" size={20} />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-loreal-black mb-1">Phone</h3>
                  <p className="text-gray-600">+1 (800) LOREAL-1</p>
                  <p className="text-gray-600 text-sm">Mon-Fri, 9AM-6PM EST</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-loreal-gold/20">
                    <Mail className="text-loreal-gold" size={20} />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-loreal-black mb-1">Email</h3>
                  <p className="text-gray-600">support@loreal.com</p>
                  <p className="text-gray-600 text-sm">Response within 24 hours</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-loreal-gold/20">
                    <MapPin className="text-loreal-gold" size={20} />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-loreal-black mb-1">Address</h3>
                  <p className="text-gray-600">L'Oréal USA Headquarters</p>
                  <p className="text-gray-600 text-sm">575 Fifth Avenue, New York, NY</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-lg p-8 shadow-sm border border-loreal-gold/20">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-96 space-y-4">
                <CheckCircle className="text-loreal-gold" size={48} />
                <h3 className="text-2xl font-playfair font-bold text-loreal-black">
                  Thank You!
                </h3>
                <p className="text-gray-600 text-center">
                  Your message has been received. Our team will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-loreal-black mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-loreal-gold bg-white"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-loreal-black mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-loreal-gold bg-white"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-loreal-black mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-loreal-gold bg-white"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-loreal-black mb-2">
                    Inquiry Type
                  </label>
                  <select
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-loreal-gold bg-white text-loreal-black"
                  >
                    <option value="consultation">Beauty Consultation</option>
                    <option value="product">Product Information</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-loreal-black mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-loreal-gold bg-white resize-none"
                    placeholder="Tell us how we can help..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-loreal-black text-white font-semibold rounded hover:bg-loreal-gold hover:text-loreal-black transition-all"
                >
                  Send Message
                </button>

                <p className="text-xs text-gray-500 text-center">
                  We'll respond to your inquiry within 24 hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
