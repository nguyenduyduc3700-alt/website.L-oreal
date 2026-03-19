import { Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sophie Martin',
    role: 'Beauty Enthusiast',
    image: '👩‍🦰',
    text: 'The Revitalift Serum has completely transformed my skin. My fine lines have visibly reduced and my skin feels more hydrated than ever.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Elena Rodriguez',
    role: 'Makeup Artist',
    image: '👩‍🎨',
    text: 'I recommend L\'Oréal products to all my clients. The quality is exceptional and the results are always reliable.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Jessica Thompson',
    role: 'Skincare Professional',
    image: '👩‍⚕️',
    text: 'As a dermatologist, I trust L\'Oréal\'s scientific approach to beauty. These products are effective and safe for all skin types.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Marie Dubois',
    role: 'Fashion Blogger',
    image: '👩‍💼',
    text: 'L\'Oréal is my go-to brand. Their commitment to quality and innovation is unmatched in the beauty industry.',
    rating: 5,
  },
]

export default function TestimonialSection() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-loreal-gold font-semibold text-sm tracking-widest uppercase mb-2">
            Customer Love
          </p>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-loreal-black mb-4 text-balance">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Thousands of satisfied customers trust L'Oréal for their beauty needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-loreal-taupe rounded-lg p-6 border border-loreal-gold/10 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{testimonial.image}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-loreal-black">{testimonial.name}</h3>
                  <p className="text-xs text-gray-600">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-loreal-gold text-loreal-gold"
                  />
                ))}
              </div>

              <p className="text-gray-700 text-sm leading-relaxed">
                {testimonial.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
