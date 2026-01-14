'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Plane, Hotel, Car, Bus, MapPin } from 'lucide-react'
import { Button } from './ui/button'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const mainNavItems = [
    { name: 'Flights', href: '/flights', icon: Plane },
    { name: 'Accommodation', href: '/apartments', icon: Hotel },
    { name: 'Travel Packs', href: '/trips', icon: MapPin },
    // { name: 'Vehicle Hire', href: '/vehicles', icon: Car },
    // { name: 'Bus Tickets', href: '/bus-routes', icon: Bus },
    // { name: 'Airport Shuttle', href: '/airport-shuttle', icon: Car },
    { name: 'Deals', href: '/deals', icon: '🔥' },
    { name: 'Visas', href: 'https://visaindex.com', target: '_blank', icon: '📋' },
  ]

  // Check if a link is active
  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg">
      {/* Top Bar */}
      <div className="bg-[var(--dark)] text-white py-2">
        <div className="section-padding">
          <div className="flex justify-between items-center">
            <div className="hidden md:flex items-center gap-4">
              <Link
                href="https://wa.me/263777223158"
                className="text-xs hover:text-[var(--accent)]"
              >
                🇿🇼 +263 777 223 158
              </Link>
              {/* <Link href="https://wa.me/27655326408" className="text-xs hover:text-[var(--accent)]">
                🇿🇦 +27 65 532 6408
              </Link> */}
            </div>
            <div className="flex items-center gap-4">
              <Link href="/support" className="text-xs hover:text-[var(--accent)]">
                Support
              </Link>
              <Link href="/faqs" className="text-xs hover:text-[var(--accent)]">
                FAQ
              </Link>
              <Link
                href="/provider/login"
                className="text-xs bg-[var(--primary)] px-4 py-2 rounded hover:bg-[var(--primary)]/90"
              >
                Service Provider Login
              </Link>
              <Link href="#login-form" className="text-xs hover:text-[var(--accent)]">
                Sign In / Register
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="section-padding py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="bg-[var(--primary)] text-white p-2 rounded-lg">
              <Plane size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[var(--dark)]">Travel Port</h1>
              <p className="text-xs text-gray-600">Travel & Tour</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {mainNavItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  target={item.target || '_self'}
                  className={`flex items-center gap-2 font-medium transition-colors relative pb-2 ${
                    active
                      ? 'text-[var(--primary)] font-bold'
                      : 'text-gray-700 hover:text-[var(--primary)]'
                  }`}
                >
                  {typeof item.icon === 'string' ? (
                    <span>{item.icon}</span>
                  ) : (
                    <item.icon size={18} />
                  )}
                  {item.name}
                  {active && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--primary)] rounded-full"></span>
                  )}
                </Link>
              )
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button asChild className="w-full text-white">
              <Link href="/flights" onClick={() => setIsMenuOpen(false)}>
                <p className="text-white">Book Now</p>
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-6 pb-6 bg-white shadow-lg rounded-lg p-4">
            <div className="grid grid-cols-2 gap-4">
              {mainNavItems.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    target={item.target || '_self'}
                    className={`flex items-center gap-2 p-3 rounded-lg ${
                      active
                        ? 'bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20'
                        : 'hover:bg-gray-100'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {typeof item.icon === 'string' ? (
                      <span>{item.icon}</span>
                    ) : (
                      <item.icon size={20} />
                    )}
                    <span className={`${active ? 'font-semibold' : ''}`}>{item.name}</span>
                    {active && (
                      <span className="ml-auto w-2 h-2 rounded-full bg-[var(--primary)]"></span>
                    )}
                  </Link>
                )
              })}
            </div>
            <div className="mt-6">
              <Button asChild className="w-full text-white">
                <Link href="/flights" onClick={() => setIsMenuOpen(false)}>
                  <p className="text-white">Book Now</p>
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
