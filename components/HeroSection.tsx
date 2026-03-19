export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-loreal-taupe to-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <p className="text-loreal-gold font-semibold text-sm tracking-widest uppercase mb-2">
                L'Oréal Paris
              </p>
              <h1 className="text-5xl md:text-6xl font-playfair font-bold text-loreal-black leading-tight text-balance">
                Because You're Worth It
              </h1>
            </div>

            <p className="text-lg text-gray-600 max-w-md text-pretty">
              Discover our revolutionary beauty and skincare solutions, crafted with expertise and luxury. Transform your beauty routine with science-backed formulations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-3 bg-loreal-black text-white font-semibold rounded hover:bg-loreal-gold hover:text-loreal-black transition-all">
                Shop Now
              </button>
              <button className="px-8 py-3 border-2 border-loreal-black text-loreal-black font-semibold rounded hover:bg-loreal-black hover:text-white transition-all">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image Area */}
          <div className="relative h-96 md:h-full min-h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-loreal-gold/10 to-loreal-gold/5 rounded-lg flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-32 h-32 mx-auto bg-loreal-gold/20 rounded-full flex items-center justify-center">
                  <span className="text-6xl">✨</span>
                </div>
                <p className="text-loreal-black font-playfair text-xl font-semibold">
                  Premium Beauty
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
