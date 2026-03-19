'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, ShoppingBag, MessageCircle } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-loreal-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="text-3xl font-playfair font-bold text-loreal-black">
              L'Oréal
            </div>
            <div className="text-xs tracking-widest text-loreal-gold font-semibold">
              PARIS
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/products"
              className="text-sm font-medium text-loreal-black hover:text-loreal-gold transition-colors"
            >
              Products
            </Link>
            <Link
              href="/#promotions"
              className="text-sm font-medium text-loreal-black hover:text-loreal-gold transition-colors"
            >
              Promotions
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-loreal-black hover:text-loreal-gold transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/#about"
              className="text-sm font-medium text-loreal-black hover:text-loreal-gold transition-colors"
            >
              About
            </Link>
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-loreal-black hover:text-loreal-gold transition-colors">
              <ShoppingBag size={20} />
            </button>
            <button className="px-6 py-2 bg-loreal-gold text-loreal-black font-semibold text-sm rounded hover:bg-loreal-black hover:text-loreal-gold transition-all">
              Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-loreal-black"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-loreal-gold/20">
            <div className="flex flex-col gap-4 pt-4">
              <Link
                href="/products"
                className="text-sm font-medium text-loreal-black hover:text-loreal-gold"
                onClick={() => setIsOpen(false)}
              >
                Products
              </Link>
              <Link
                href="/#promotions"
                className="text-sm font-medium text-loreal-black hover:text-loreal-gold"
                onClick={() => setIsOpen(false)}
              >
                Promotions
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-loreal-black hover:text-loreal-gold"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/#about"
                className="text-sm font-medium text-loreal-black hover:text-loreal-gold"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <button className="mt-2 px-4 py-2 bg-loreal-gold text-loreal-black font-semibold text-sm rounded w-full">
                Consultation
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
