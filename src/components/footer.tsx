import React from 'react'
import Link from 'next/link'
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  MessageCircle,
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Services: [
      { name: 'Flights', href: '/flights' },
      { name: 'Accommodation', href: '/apartments' },
      { name: 'Travel Packs', href: '/trips' },
      { name: 'Vehicle Hire', href: '/vehicles' },
      { name: 'Bus Tickets', href: '/bus-routes' },
      { name: 'Airport Shuttle', href: '/airport-shuttle' },
    ],
    Company: [
      { name: 'About Us', href: '/about' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Careers', href: '/careers' },
      { name: 'Blog', href: '/blog' },
      { name: 'Press', href: '/press' },
      { name: 'Partners', href: '/partners' },
    ],
    Support: [
      { name: 'Help Center', href: '/help' },
      { name: 'FAQs', href: '/faqs' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Refund Policy', href: '/refund' },
      { name: 'Service Provider Login', href: '/provider/login' },
    ],
  }

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="bg-[var(--primary)] text-white p-2 rounded-lg">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold">Travel Port</h2>
                <p className="text-gray-400">Travel & Tour</p>
              </div>
            </Link>

            <p className="text-gray-400 mb-8">
              Your trusted travel partner for flights, accommodation, vehicle hire, and
              unforgettable experiences across Africa and beyond.
            </p>

            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://twitter.com"
                className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://linkedin.com"
                className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://youtube.com"
                className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700"
              >
                <Youtube size={20} />
              </a>
              <a
                href="https://wa.me/263777223158"
                className="bg-green-600 p-2 rounded-lg hover:bg-green-700"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-lg font-semibold mb-6">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-gray-800">
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <MapPin size={20} />
              Zimbabwe Office
            </h3>
            <div className="space-y-3 text-gray-400">
              <p>Cnr Prince Edward and Lezard, Milton Park</p>
              <p>Harare, Zimbabwe</p>
              <a href="tel:+263777223158" className="flex items-center gap-2 hover:text-white">
                <Phone size={16} />
                +263 777 223 158
              </a>
              <a
                href="mailto:info@Travel Port.com"
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail size={16} />
                info@Travel Port.com
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <MapPin size={20} />
              South Africa Office
            </h3>
            <div className="space-y-3 text-gray-400">
              <p>28 Mint Road, 3rd Floor, Fordsburg</p>
              <p>Johannesburg, South Africa</p>
              <a href="tel:+27655326408" className="flex items-center gap-2 hover:text-white">
                <Phone size={16} />
                +27 65 532 6408
              </a>
              <a
                href="mailto:info@Travel Port.com"
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail size={16} />
                info@Travel Port.com
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 p-6 bg-gray-800 rounded-xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">Stay Updated</h3>
              <p className="text-gray-400">Subscribe to our newsletter for travel deals and tips</p>
            </div>
            <form className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-[var(--primary)] flex-1"
              />
              <button
                type="submit"
                className="bg-[var(--primary)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--primary)]/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-950 py-6">
        <div className="section-padding">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400">
              © {currentYear} Travel Port Travel & Tour. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-gray-400">We Accept:</span>
              <div className="flex gap-2">
                <div className="bg-white p-2 rounded">
                  <span className="font-bold text-blue-600">VISA</span>
                </div>
                <div className="bg-white p-2 rounded">
                  <span className="font-bold text-yellow-600">MasterCard</span>
                </div>
                <div className="bg-white p-2 rounded">
                  <span className="font-bold">PayPal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
