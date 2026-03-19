export default function PromoBanner() {
  return (
    <section id="promotions" className="py-16 md:py-24 bg-gradient-to-r from-loreal-gold/10 to-loreal-gold/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Promo 1 */}
          <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-all border border-loreal-gold/20">
            <div className="mb-4 text-4xl">🎁</div>
            <h3 className="text-2xl font-playfair font-bold text-loreal-black mb-2">
              Summer Sale
            </h3>
            <p className="text-gray-600 mb-4">
              Get up to 40% off on selected skincare products
            </p>
            <button className="text-loreal-gold font-semibold hover:underline">
              Shop Sale →
            </button>
          </div>

          {/* Promo 2 */}
          <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-all border border-loreal-gold/20">
            <div className="mb-4 text-4xl">💝</div>
            <h3 className="text-2xl font-playfair font-bold text-loreal-black mb-2">
              Free Gift Set
            </h3>
            <p className="text-gray-600 mb-4">
              With purchase over $100. Premium collection bundle
            </p>
            <button className="text-loreal-gold font-semibold hover:underline">
              Learn More →
            </button>
          </div>

          {/* Promo 3 */}
          <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-all border border-loreal-gold/20">
            <div className="mb-4 text-4xl">🌟</div>
            <h3 className="text-2xl font-playfair font-bold text-loreal-black mb-2">
              VIP Membership
            </h3>
            <p className="text-gray-600 mb-4">
              Exclusive benefits and early access to new collections
            </p>
            <button className="text-loreal-gold font-semibold hover:underline">
              Join VIP →
            </button>
          </div>
        </div>

        {/* Newsletter Banner */}
        <div className="mt-12 bg-loreal-black text-white rounded-lg p-8 md:p-12">
          <div className="max-w-2xl">
            <h3 className="text-3xl md:text-4xl font-playfair font-bold mb-4 text-balance">
              Don't Miss Out
            </h3>
            <p className="text-gray-300 mb-6">
              Subscribe to our newsletter for exclusive offers, beauty tips, and first access to new products.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded text-loreal-black focus:outline-none focus:ring-2 focus:ring-loreal-gold"
              />
              <button className="px-6 py-3 bg-loreal-gold text-loreal-black font-semibold rounded hover:bg-white transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
