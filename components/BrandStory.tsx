export default function BrandStory() {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative h-96 md:h-full min-h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-loreal-gold/20 to-loreal-gold/5 rounded-lg flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-32 h-32 mx-auto bg-loreal-gold/30 rounded-full flex items-center justify-center">
                  <span className="text-6xl">👑</span>
                </div>
                <p className="text-loreal-black font-playfair text-xl font-semibold">
                  Since 1909
                </p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <div>
              <p className="text-loreal-gold font-semibold text-sm tracking-widest uppercase mb-2">
                Our Story
              </p>
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-loreal-black leading-tight text-balance">
                Beauty Through Innovation
              </h2>
            </div>

            <p className="text-lg text-gray-600 text-pretty">
              Founded in 1909, L'Oréal has been at the forefront of beauty innovation for over a century. Our commitment to excellence and scientific research drives everything we do.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-loreal-gold/20">
                    <span className="text-lg">🔬</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-loreal-black mb-1">
                    Science-Backed
                  </h3>
                  <p className="text-gray-600">
                    Every product is formulated with cutting-edge research and the highest quality ingredients.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-loreal-gold/20">
                    <span className="text-lg">🌍</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-loreal-black mb-1">
                    Global Excellence
                  </h3>
                  <p className="text-gray-600">
                    Trusted by millions worldwide. L'Oréal is the world's leading beauty company.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-loreal-gold/20">
                    <span className="text-lg">💚</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-loreal-black mb-1">
                    Sustainable Beauty
                  </h3>
                  <p className="text-gray-600">
                    We're committed to sustainable practices and responsible beauty innovation.
                  </p>
                </div>
              </div>
            </div>

            <button className="mt-6 px-8 py-3 bg-loreal-black text-white font-semibold rounded hover:bg-loreal-gold hover:text-loreal-black transition-all">
              Discover Our Mission
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
