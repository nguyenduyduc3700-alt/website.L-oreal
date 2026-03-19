import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import ProductCard from '@/components/ProductCard'
import BrandStory from '@/components/BrandStory'
import PromoBanner from '@/components/PromoBanner'
import TestimonialSection from '@/components/TestimonialSection'
import FeaturesSection from '@/components/FeaturesSection'
import Footer from '@/components/Footer'

const featuredProducts = [
  {
    id: '1',
    name: 'Revitalift Serum',
    category: 'Skincare',
    price: 45,
    image: '💧',
    description: 'Anti-aging serum with hyaluronic acid and retinol',
    rating: 4.8,
    benefits: ['Anti-Aging', 'Hydrating', 'Brightening'],
  },
  {
    id: '2',
    name: 'Voluminous Mascara',
    category: 'Makeup',
    price: 28,
    image: '👁️',
    description: 'Buildable volume mascara with lash-building fiber complex',
    rating: 4.7,
    benefits: ['Volumizing', 'Long-lasting', 'Dramatic'],
  },
  {
    id: '3',
    name: 'Serie Expert Shampoo',
    category: 'Haircare',
    price: 35,
    image: '💆',
    description: 'Professional haircare shampoo for all hair types',
    rating: 4.9,
    benefits: ['Strengthening', 'Shine-Enhancing', 'Nourishing'],
  },
  {
    id: '4',
    name: 'Lip Gloss Collection',
    category: 'Makeup',
    price: 24,
    image: '💄',
    description: 'High-shine, long-lasting lip gloss in multiple shades',
    rating: 4.6,
    benefits: ['Glossy Finish', 'Long-Lasting', 'Hydrating'],
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />

      {/* Featured Products Section */}
      <section className="py-20 md:py-32 bg-loreal-taupe">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-loreal-gold font-semibold text-sm tracking-widest uppercase mb-2">
              Best Sellers
            </p>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-loreal-black mb-4 text-balance">
              Our Most Loved Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover the L'Oréal products trusted by millions worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/products"
              className="inline-block px-8 py-3 bg-loreal-black text-white font-semibold rounded hover:bg-loreal-gold hover:text-loreal-black transition-all"
            >
              View All Products
            </a>
          </div>
        </div>
      </section>

      <BrandStory />
      <TestimonialSection />
      <FeaturesSection />
      <PromoBanner />
      <Footer />
    </main>
  )
}
