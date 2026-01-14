import React from 'react'
import Link from 'next/link'
import { Star, MapPin, Users, Wifi, Car } from 'lucide-react'
import { Button } from './ui/button'

const apartments = [
  {
    id: 1,
    name: 'Luxury Beach Villa',
    location: 'Cape Town, South Africa',
    price: '$200',
    period: 'per night',
    rating: 4.8,
    reviews: 124,
    amenities: ['Wifi', 'Pool', 'Sea View', 'Parking'],
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070',
    type: 'Villa',
  },
  {
    id: 2,
    name: 'Modern City Apartment',
    location: 'Harare, Zimbabwe',
    price: '$85',
    period: 'per night',
    rating: 4.5,
    reviews: 89,
    amenities: ['Wifi', 'Gym', 'City View', 'Kitchen'],
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070',
    type: 'Apartment',
  },
  {
    id: 3,
    name: 'Safari Lodge Suite',
    location: 'Victoria Falls, Zimbabwe',
    price: '$320',
    period: 'per night',
    rating: 4.9,
    reviews: 156,
    amenities: ['Wifi', 'Pool', 'Game Viewing', 'Spa'],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070',
    type: 'Lodge',
  },
  {
    id: 4,
    name: 'Boutique Hotel Room',
    location: 'Johannesburg, South Africa',
    price: '$120',
    period: 'per night',
    rating: 4.6,
    reviews: 204,
    amenities: ['Wifi', 'Breakfast', 'Spa', 'Bar'],
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=2074',
    type: 'Hotel',
  },
]

const FeaturedApartments = () => {
  return (
    <section className="section-padding py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Accommodation
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Handpicked properties for an unforgettable stay
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {apartments.map((apartment) => (
            <div
              key={apartment.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg card-hover group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${apartment.image})` }}
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-gray-900">{apartment.type}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-[var(--primary)] transition-colors">
                    {apartment.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Star className="text-yellow-500 fill-current" size={16} />
                    <span className="font-semibold">{apartment.rating}</span>
                    <span className="text-gray-500 text-sm">({apartment.reviews})</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <MapPin size={16} />
                  <span className="text-sm">{apartment.location}</span>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {apartment.amenities.slice(0, 3).map((amenity, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full text-sm"
                    >
                      {amenity === 'Wifi' && <Wifi size={12} />}
                      {amenity === 'Parking' && <Car size={12} />}
                      {amenity}
                    </span>
                  ))}
                  {apartment.amenities.length > 3 && (
                    <span className="text-gray-500 text-sm">
                      +{apartment.amenities.length - 3} more
                    </span>
                  )}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{apartment.price}</div>
                    <div className="text-gray-500 text-xs">{apartment.period}</div>
                  </div>

                  <Button className="bg-[var(--primary)] text-white  hover:bg-[var(--primary)]/90 transition-colors">
                    <Link href={`/apartments/${apartment.id}`}>Book Now</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/apartments"
            className="inline-flex items-center gap-2 text-[var(--primary)] font-semibold hover:text-[var(--primary)]/80"
          >
            View All Properties
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default FeaturedApartments
