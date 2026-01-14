import React from 'react'
import Link from 'next/link'
import { Calendar, Users, MapPin, Star } from 'lucide-react'
import { Button } from './ui/button'

const packages = [
  {
    id: 1,
    title: 'Victoria Falls Adventure',
    duration: '5 Days / 4 Nights',
    price: '$495',
    perPerson: '/person',
    description: 'Experience the mighty falls with safari activities',
    includes: ['Flights', 'Accommodation', 'Safari Tour', 'Airport Transfers'],
    rating: 4.9,
    travelers: 'Min 2 travelers',
    image: 'https://images.unsplash.com/photo-1590666041504-57b4d4c9d5b7?q=80&w=2070',
    tag: 'Popular',
  },
  {
    id: 2,
    title: 'Cape Town & Winelands',
    duration: '7 Days / 6 Nights',
    price: '$890',
    perPerson: '/person',
    description: 'Explore the Mother City with wine tasting tours',
    includes: ['Flights', 'Hotel', 'Wine Tours', 'Cable Car Tickets'],
    rating: 4.7,
    travelers: 'Flexible group size',
    image: 'https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?q=80&w=2070',
    tag: 'Luxury',
  },
  {
    id: 3,
    title: 'Zanzibar Beach Escape',
    duration: '6 Days / 5 Nights',
    price: '$560',
    perPerson: '/person',
    description: 'Relax on pristine beaches with spice tours',
    includes: ['Flights', 'Beach Resort', 'Spice Tour', 'Snorkeling'],
    rating: 4.8,
    travelers: 'Perfect for couples',
    image: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=2071',
    tag: 'Honeymoon',
  },
  {
    id: 4,
    title: 'Dubai Shopping Festival',
    duration: '4 Days / 3 Nights',
    price: '$777',
    perPerson: '/person',
    description: 'Shopping extravaganza with desert safari',
    includes: ['Flights', 'Hotel', 'Desert Safari', 'Mall Vouchers'],
    rating: 4.6,
    travelers: 'Solo friendly',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070',
    tag: 'Shopping',
  },
]

const TravelPackages = () => {
  return (
    <section className="section-padding py-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Curated Travel Packages
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            All-inclusive packages designed for hassle-free travel
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg card-hover"
            >
              <div className="md:flex">
                {/* Image */}
                <div className="md:w-2/5 relative">
                  <div
                    className="h-64 md:h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${pkg.image})` }}
                  />
                  {pkg.tag && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-[var(--secondary)] text-black px-3 py-1 rounded-full text-xs font-semibold">
                        {pkg.tag}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="md:w-3/5 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-[var(--primary)] transition-colors">
                        {pkg.title}
                      </h3>
                      <div className="flex items-center gap-4 text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          <span className="text-xs">{pkg.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users size={16} />
                          <span className="text-xs">{pkg.travelers}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <Star className="text-yellow-500 fill-current" size={16} />
                      <span className="font-semibold">{pkg.rating}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 text-sm">{pkg.description}</p>

                  {/* Includes */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2">Includes:</h4>
                    <div className="flex flex-wrap gap-2">
                      {pkg.includes.map((item, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex gap-2 items-center justify-between pt-4 border-t">
                    <div>
                      <div className="text-lg font-bold text-gray-900">
                        {pkg.price}
                        <span className="text-xs text-gray-600">{pkg.perPerson}</span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button className="bg-gray-900 text-white hover:bg-gray-800 transition-colors">
                        <Link href={`/trips/${pkg.id}`}>View Details</Link>
                      </Button>
                      <Button className="bg-[var(--primary)] text-white hover:bg-[var(--primary)]/90 transition-colors">
                        <Link href={`/trips/${pkg.id}/book`}>Book Now</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/trips"
            className="inline-flex items-center gap-2 text-[var(--primary)] font-semibold hover:text-[var(--primary)]/80"
          >
            View All Travel Packages
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default TravelPackages
