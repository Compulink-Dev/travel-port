import React from 'react'
import { Plane, Hotel, Car, Bus, MapPin, Shield } from 'lucide-react'
import Link from 'next/link'

const ServicesSection = () => {
  const services = [
    {
      icon: Plane,
      title: 'Flights',
      description: 'Book domestic & international flights with 500+ airlines',
      href: '/flights',
      stats: 'Best Price Guarantee',
    },
    {
      icon: Hotel,
      title: 'Accommodation',
      description: 'Hotels, apartments, guest houses & luxury resorts',
      href: '/apartments',
      stats: '1M+ Properties',
    },
    {
      icon: MapPin,
      title: 'Travel Packs',
      description: 'Curated packages combining flights, stays & activities',
      href: '/trips',
      stats: 'Customizable',
    },
    // {
    //   icon: Car,
    //   title: 'Vehicle Hire',
    //   description: 'Rent cars, buses, vans for business or leisure',
    //   href: '/vehicles',
    //   stats: 'All Vehicle Types',
    // },
    // {
    //   icon: Bus,
    //   title: 'Bus Tickets',
    //   description: 'Long distance & local bus routes across Africa',
    //   href: '/bus-routes',
    //   stats: 'Multiple Operators',
    // },
    // {
    //   icon: Shield,
    //   title: 'Visas & Support',
    //   description: 'Visa assistance & 24/7 customer support',
    //   href: '/visas',
    //   stats: 'Expert Guidance',
    // },
  ]

  return (
    <section className="section-padding py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            All Your Travel Needs in One Place
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {`From flights to accommodation, vehicle hire to travel packages - we've got everything
            covered for your perfect journey.`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="bg-white rounded-xl p-6 shadow-lg card-hover group"
            >
              <div className="flex items-start gap-4">
                <div className="bg-[var(--primary)]/10 p-3 rounded-lg group-hover:bg-[var(--primary)] transition-colors">
                  <service.icon
                    className="text-[var(--primary)] group-hover:text-white"
                    size={24}
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-3">{service.description}</p>
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)]">
                    <span>{service.stats}</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/all-services"
            className="inline-flex items-center gap-2 text-[var(--primary)] font-semibold hover:text-[var(--primary)]/80"
          >
            View All Services
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
