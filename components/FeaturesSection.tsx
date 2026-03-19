export default function FeaturesSection() {
  const features = [
    {
      icon: '🚚',
      title: 'Free Shipping',
      description: 'On orders over $100. Fast and reliable delivery to your doorstep.',
    },
    {
      icon: '🔄',
      title: '30-Day Returns',
      description: 'Not satisfied? Return any product within 30 days for a full refund.',
    },
    {
      icon: '💳',
      title: 'Secure Checkout',
      description: 'Your privacy and security are our top priority with encrypted payments.',
    },
    {
      icon: '✨',
      title: 'Expert Support',
      description: 'Our beauty experts are available 24/7 for personalized recommendations.',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-loreal-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="text-center space-y-3">
              <div className="text-4xl mb-2">{feature.icon}</div>
              <h3 className="font-playfair font-bold text-lg text-loreal-gold">
                {feature.title}
              </h3>
              <p className="text-gray-300 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
