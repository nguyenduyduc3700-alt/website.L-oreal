import Link from 'next/link'
import { Facebook, Instagram, Twitter, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-loreal-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-playfair font-bold text-loreal-gold mb-2">
              L'Oréal
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Because You're Worth It. Discover premium beauty and skincare solutions.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Products</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/products" className="hover:text-loreal-gold transition-colors">
                  Skincare
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-loreal-gold transition-colors">
                  Makeup
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-loreal-gold transition-colors">
                  Haircare
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-loreal-gold transition-colors">
                  Treatments
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/#about" className="hover:text-loreal-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-loreal-gold transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-loreal-gold transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-loreal-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-3">
              Subscribe for exclusive offers and beauty tips.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-gray-700 text-white text-sm rounded placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-loreal-gold"
              />
              <button className="px-4 py-2 bg-loreal-gold text-loreal-black font-semibold text-sm rounded hover:bg-white transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; 2024 L'Oréal Paris. All rights reserved.
          </p>

          {/* Social Media */}
          <div className="flex gap-4">
            <a
              href="#"
              className="p-2 text-gray-400 hover:text-loreal-gold transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="p-2 text-gray-400 hover:text-loreal-gold transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="p-2 text-gray-400 hover:text-loreal-gold transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={18} />
            </a>
            <a
              href="#"
              className="p-2 text-gray-400 hover:text-loreal-gold transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
