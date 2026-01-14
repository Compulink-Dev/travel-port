import React from 'react'
import Link from 'next/link'
import { MapPin, Plane, ArrowRight } from 'lucide-react'

const popularDestinations = [
  {
    id: 1,
    name: 'Johannesburg',
    code: 'JNB',
    country: 'South Africa',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070',
    price: 'From $350',
    description: 'Economic hub of South Africa',
  },
  {
    id: 2,
    name: 'Cape Town',
    code: 'CPT',
    country: 'South Africa',
    image: 'https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?q=80&w=2070',
    price: 'From $420',
    description: 'Mother City with iconic Table Mountain',
  },
  {
    id: 3,
    name: 'Harare',
    code: 'HRE',
    country: 'Zimbabwe',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070',
    price: 'From $280',
    description: 'Sunshine city of Zimbabwe',
  },
  {
    id: 4,
    name: 'Victoria Falls',
    code: 'VFA',
    country: 'Zimbabwe',
    image: 'https://images.unsplash.com/photo-1590666041504-57b4d4c9d5b7?q=80&w=2070',
    price: 'From $450',
    description: 'One of the Seven Natural Wonders',
  },
  {
    id: 5,
    name: 'Dubai',
    code: 'DXB',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070',
    price: 'From $650',
    description: 'Modern marvel in the desert',
  },
  {
    id: 6,
    name: 'London',
    code: 'LHR',
    country: 'UK',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070',
    price: 'From $950',
    description: 'Historic capital with royal charm',
  },
]

const PopularDestinations = () => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Popular Flight Destinations
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our most sought-after destinations with amazing flight deals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularDestinations.map((destination) => (
            <div
              key={destination.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${destination.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-64 p-6 flex flex-col justify-end">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="text-white" size={20} />
                    <span className="text-white/90">{destination.country}</span>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-white font-bold">{destination.code}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">{destination.name}</h3>

                <p className="text-gray-200 mb-4 text-sm">{destination.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Plane className="text-[var(--accent)]" size={20} />
                    <span className="text-white font-semibold">{destination.price}</span>
                  </div>

                  <Link
                    href={`/flights/search?to=${destination.code}`}
                    className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors text-sm"
                  >
                    Find Flights
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-[var(--primary)] font-semibold hover:text-[var(--primary)]/80"
          >
            View All Destinations
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PopularDestinations
