'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import ProductCard from '@/components/ProductCard'
import Footer from '@/components/Footer'

const allProducts = [
  // Skincare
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
    name: 'Pure Clay Mask',
    category: 'Skincare',
    price: 32,
    image: '🎭',
    description: 'Deep cleansing face mask with kaolin clay',
    rating: 4.6,
    benefits: ['Purifying', 'Oil-Control', 'Detoxifying'],
  },
  {
    id: '3',
    name: 'Hydra Eye Cream',
    category: 'Skincare',
    price: 52,
    image: '👁️',
    description: 'Intensive hydrating eye cream for dark circles',
    rating: 4.7,
    benefits: ['Firming', 'Brightening', 'Hydrating'],
  },
  {
    id: '4',
    name: 'Night Renewal Cream',
    category: 'Skincare',
    price: 58,
    image: '🌙',
    description: 'Overnight regenerating cream with retinol',
    rating: 4.9,
    benefits: ['Regenerating', 'Anti-Aging', 'Nourishing'],
  },
  // Makeup
  {
    id: '5',
    name: 'Voluminous Mascara',
    category: 'Makeup',
    price: 28,
    image: '👁️',
    description: 'Buildable volume mascara with lash-building fiber complex',
    rating: 4.7,
    benefits: ['Volumizing', 'Long-lasting', 'Dramatic'],
  },
  {
    id: '6',
    name: 'Infallible Foundation',
    category: 'Makeup',
    price: 35,
    image: '💄',
    description: '24HR Full-coverage liquid foundation',
    rating: 4.8,
    benefits: ['Full-Coverage', 'Waterproof', 'Long-Lasting'],
  },
  {
    id: '7',
    name: 'Lip Gloss Collection',
    category: 'Makeup',
    price: 24,
    image: '💋',
    description: 'High-shine, long-lasting lip gloss in multiple shades',
    rating: 4.6,
    benefits: ['Glossy Finish', 'Long-Lasting', 'Hydrating'],
  },
  {
    id: '8',
    name: 'Rouge Signature Lipstick',
    category: 'Makeup',
    price: 30,
    image: '💄',
    description: 'Matte lipstick with precision applicator',
    rating: 4.7,
    benefits: ['Matte Finish', 'Long-Lasting', 'Bold Colors'],
  },
  // Haircare
  {
    id: '9',
    name: 'Serie Expert Shampoo',
    category: 'Haircare',
    price: 35,
    image: '🧴',
    description: 'Professional haircare shampoo for all hair types',
    rating: 4.9,
    benefits: ['Strengthening', 'Shine-Enhancing', 'Nourishing'],
  },
  {
    id: '10',
    name: 'Absolut Repair Conditioner',
    category: 'Haircare',
    price: 38,
    image: '💆',
    description: 'Intensive conditioning treatment for damaged hair',
    rating: 4.8,
    benefits: ['Repairing', 'Moisturizing', 'Smoothing'],
  },
  {
    id: '11',
    name: 'Protein Treatment Mask',
    category: 'Haircare',
    price: 42,
    image: '💇',
    description: 'Weekly intensive hair mask with amino acids',
    rating: 4.7,
    benefits: ['Deep-Conditioning', 'Strengthening', 'Protein-Rich'],
  },
  {
    id: '12',
    name: 'L\'Orealista Oil',
    category: 'Haircare',
    price: 28,
    image: '🌿',
    description: 'Nourishing hair oil with argan and coconut',
    rating: 4.6,
    benefits: ['Nourishing', 'Frizz-Control', 'Shine-Boosting'],
  },
]

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = ['Skincare', 'Makeup', 'Haircare']
  const filteredProducts = selectedCategory
    ? allProducts.filter((p) => p.category === selectedCategory)
    : allProducts

  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-loreal-taupe py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-loreal-gold font-semibold text-sm tracking-widest uppercase mb-2">
              Complete Collection
            </p>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-loreal-black mb-4 text-balance">
              Discover All Products
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our full range of luxury skincare, makeup, and haircare products
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                selectedCategory === null
                  ? 'bg-loreal-black text-white'
                  : 'bg-loreal-taupe text-loreal-black hover:bg-loreal-gold/20'
              }`}
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-loreal-black text-white'
                    : 'bg-loreal-taupe text-loreal-black hover:bg-loreal-gold/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">
                No products found in this category.
              </p>
            </div>
          )}

          {/* Results Count */}
          <div className="text-center mt-12">
            <p className="text-gray-600">
              Showing {filteredProducts.length} of {allProducts.length} products
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
