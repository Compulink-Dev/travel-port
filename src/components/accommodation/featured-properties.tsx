// /components/accommodation/FeaturedProperties.tsx
import React from 'react'
import { Star, MapPin, Wifi, Car, Coffee, Dumbbell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import Image from 'next/image'

const featuredProperties = [
  {
    id: 1,
    title: 'Luxury Safari Lodge',
    location: 'Victoria Falls, Zimbabwe',
    rating: 4.8,
    reviewCount: 124,
    price: 320,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800',
    amenities: ['Pool', 'Spa', 'Restaurant', 'Bar'],
    tag: 'Popular',
  },
  {
    id: 2,
    title: 'Modern City Apartment',
    location: 'Harare CBD, Zimbabwe',
    rating: 4.5,
    reviewCount: 89,
    price: 120,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800',
    amenities: ['WiFi', 'Kitchen', 'Gym', 'Parking'],
    tag: 'Best Value',
  },
  {
    id: 3,
    title: 'Beachfront Villa',
    location: 'Inhambane, Mozambique',
    rating: 4.9,
    reviewCount: 67,
    price: 450,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w-800',
    amenities: ['Private Beach', 'Chef', 'Pool', 'BBQ'],
    tag: 'Luxury',
  },
  {
    id: 4,
    title: 'Mountain Retreat',
    location: 'Nyanga, Zimbabwe',
    rating: 4.7,
    reviewCount: 56,
    price: 180,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800',
    amenities: ['Fireplace', 'Hiking', 'Scenic Views', 'Breakfast'],
    tag: 'Nature',
  },
]

export default function FeaturedProperties() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Featured Properties</h2>
        <p className="text-gray-600 text-lg">
          Hand-picked accommodations for an unforgettable experience
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredProperties.map((property) => (
          <Card
            key={property.id}
            className="overflow-hidden hover:shadow-xl transition-all duration-300 group"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={property.image}
                alt={property.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              {property.tag && (
                <div className="absolute top-3 left-3">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {property.tag}
                  </span>
                </div>
              )}
            </div>

            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-lg hover:text-primary transition-colors">
                  {property.title}
                </h3>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{property.rating}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <MapPin className="w-4 h-4" />
                <span>{property.location}</span>
              </div>
            </CardHeader>

            <CardContent className="pb-4">
              <div className="flex flex-wrap gap-2 mb-4">
                {property.amenities.slice(0, 3).map((amenity, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs"
                  >
                    {amenity}
                  </span>
                ))}
                {property.amenities.length > 3 && (
                  <span className="text-gray-500 text-xs">
                    +{property.amenities.length - 3} more
                  </span>
                )}
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <p className="text-2xl font-bold text-primary">
                    {property.currency} {property.price}
                  </p>
                  <p className="text-gray-500 text-sm">per night</p>
                </div>
                <span className="text-gray-500 text-sm">{property.reviewCount} reviews</span>
              </div>
            </CardContent>

            <CardFooter>
              <Button className="w-full bg-primary hover:bg-primary/90">View Details</Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="text-center mt-10">
        <Button variant="outline" size="lg" className="px-8">
          View All Featured Properties
        </Button>
      </div>
    </div>
  )
}
