import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Plane } from 'lucide-react'
import { Button } from './ui/button'

const destinations = [
  {
    id: 1,
    name: 'Victoria Falls',
    country: 'Zimbabwe',
    image: 'https://images.unsplash.com/photo-1590666041504-57b4d4c9d5b7?q=80&w=2070',
    flights: 'From $350',
    description: 'One of the Seven Natural Wonders',
  },
  {
    id: 2,
    name: 'Cape Town',
    country: 'South Africa',
    image: 'https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?q=80&w=2070',
    flights: 'From $280',
    description: 'Table Mountain & beautiful coastline',
  },
  {
    id: 3,
    name: 'Mauritius',
    country: 'Indian Ocean',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070',
    flights: 'From $450',
    description: 'Tropical paradise with luxury resorts',
  },
  {
    id: 4,
    name: 'Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070',
    flights: 'From $550',
    description: 'Modern marvel in the desert',
  },
  {
    id: 5,
    name: 'London',
    country: 'United Kingdom',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070',
    flights: 'From $850',
    description: 'Historic capital with royal charm',
  },
  {
    id: 6,
    name: 'Zanzibar',
    country: 'Tanzania',
    image: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=2071',
    flights: 'From $380',
    description: 'Spice island with white sand beaches',
  },
]

const PopularDestinations = () => {
  return (
    <section className="section-padding py-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Popular Destinations
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our most sought-after destinations with amazing flight deals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg card-hover"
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
              <div className="relative h-96 p-6 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="text-white" size={20} />
                  <span className="text-white/90 text-sm">{destination.country}</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">{destination.name}</h3>

                <p className="text-gray-200 mb-4">{destination.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Plane className="text-[var(--accent)]" size={20} />
                    <span className="text-white font-semibold">{destination.flights}</span>
                  </div>

                  <Button
                    asChild
                    className="bg-white text-gray-900 hover:bg-gray-100 transition-colors"
                  >
                    <Link href={`/flights?to=${destination.name.toLowerCase().replace(' ', '-')}`}>
                      Find Flights
                    </Link>
                  </Button>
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
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PopularDestinations
