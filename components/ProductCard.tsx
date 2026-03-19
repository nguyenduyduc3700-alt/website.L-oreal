import { Star, ShoppingBag } from 'lucide-react'

interface ProductCardProps {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
  rating: number
  benefits: string[]
}

export default function ProductCard({
  id,
  name,
  category,
  price,
  image,
  description,
  rating,
  benefits,
}: ProductCardProps) {
  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-loreal-gold/10">
      {/* Image Container */}
      <div className="relative h-80 bg-loreal-taupe overflow-hidden">
        <div className="w-full h-full flex items-center justify-center text-5xl">
          {image}
        </div>
        <div className="absolute top-4 right-4 bg-loreal-gold text-loreal-black px-3 py-1 rounded text-xs font-semibold">
          {category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-3">
        <div>
          <p className="text-xs text-loreal-gold font-semibold tracking-widest uppercase mb-1">
            L'Oréal
          </p>
          <h3 className="text-xl font-playfair font-bold text-loreal-black line-clamp-2">
            {name}
          </h3>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < Math.floor(rating) ? 'fill-loreal-gold text-loreal-gold' : 'text-gray-300'}
            />
          ))}
          <span className="text-xs text-gray-600 ml-1">({rating}/5)</span>
        </div>

        <p className="text-sm text-gray-600 line-clamp-2">
          {description}
        </p>

        {/* Benefits */}
        <div className="flex gap-2 flex-wrap pt-2">
          {benefits.slice(0, 2).map((benefit, idx) => (
            <span
              key={idx}
              className="text-xs bg-loreal-taupe text-loreal-black px-2 py-1 rounded"
            >
              {benefit}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500">Price</p>
            <p className="text-2xl font-playfair font-bold text-loreal-black">
              ${price}
            </p>
          </div>
          <button className="p-3 rounded-full bg-loreal-gold text-loreal-black hover:scale-110 transition-transform">
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
