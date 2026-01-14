// /components/accommodation/property-listings.tsx
import React from 'react'
import { Star, MapPin, Heart, Wifi, Car, Coffee, LayoutGrid, LayoutList } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import Image from 'next/image'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const properties = [
  {
    id: 1,
    title: 'Deluxe Room Only',
    location: 'No. 1 Shepherds Plot, Great Zimbabwe, Masvingo',
    rating: 0.0,
    reviewCount: 0,
    price: 115,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800',
    type: 'Hotel',
    roomTypes: ['Deluxe Room'],
    amenities: ['WiFi', 'Parking', 'Breakfast'],
    isFeatured: false,
  },
  {
    id: 2,
    title: 'Family Room',
    location: 'No. 1 Shepherds Plot, Great Zimbabwe, Masvingo',
    rating: 0.0,
    reviewCount: 0,
    price: 190,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800',
    type: 'Hotel',
    roomTypes: ['Single'],
    amenities: ['WiFi', 'Parking', 'Family Friendly'],
    isFeatured: false,
  },
  {
    id: 3,
    title: 'Deluxe Double Room',
    location: 'No. 1 Shepherds Plot, Great Zimbabwe, Masvingo',
    rating: 0.0,
    reviewCount: 0,
    price: 165,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800',
    type: 'Hotel',
    roomTypes: ['Deluxe Double Room'],
    amenities: ['WiFi', 'Parking', 'Coffee Maker'],
    isFeatured: true,
  },
  {
    id: 4,
    title: 'Deluxe Single Room',
    location: 'No. 1 Shepherds Plot, Great Zimbabwe, Masvingo',
    rating: 0.0,
    reviewCount: 0,
    price: 145,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800',
    type: 'Hotel',
    roomTypes: ['Deluxe Single Room'],
    amenities: ['WiFi', 'Private Bathroom'],
    isFeatured: false,
  },
  {
    id: 5,
    title: 'Lennon Quality Hotel',
    location: 'Stand Number 9, Tembwe St',
    rating: 0.0,
    reviewCount: 0,
    price: 150,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800',
    type: 'Hotel',
    roomTypes: ['Standard Room', 'Junior Executive', 'Senior Executive'],
    amenities: ['WiFi', 'Parking', 'Restaurant', 'Bar'],
    isFeatured: true,
  },
  {
    id: 6,
    title: 'Family Apartment @ Alcazaba',
    location: '208 Albertina Sisulu Road, Fordsburg',
    rating: 0.0,
    reviewCount: 0,
    price: 1900,
    currency: 'ZAR',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800',
    type: 'Apartment',
    roomTypes: ['Family Room'],
    amenities: ['WiFi', 'Kitchen', 'Parking', 'Laundry'],
    isFeatured: false,
  },
]

export default function PropertyListings() {
  return (
    <div className="space-y-6">
      {/* Sort Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 bg-white rounded-lg shadow-sm border">
        <p className="text-gray-600">
          Showing <span className="font-semibold text-gray-900">6</span> of{' '}
          <span className="font-semibold text-gray-900">45</span> properties
        </p>
        <div className="flex items-center gap-4">
          <Select defaultValue="best">
            <SelectTrigger className="w-[220px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="best">Best Match</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="rating">Rating: High to Low</SelectItem>
              <SelectItem value="name">Name: A–Z</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2">
            <Button className="p-2 border rounded-lg hover:bg-gray-50">
              <LayoutGrid />
            </Button>
            <Button className="p-2 border rounded-lg hover:bg-gray-50">
              <LayoutList />
            </Button>
          </div>
        </div>
      </div>

      {/* Property Grid */}
      <div className="grid grid-cols-1 gap-6">
        {properties.map((property) => (
          <Card
            key={property.id}
            className="overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="flex flex-col md:flex-row">
              {/* Image */}
              <div className="relative md:w-64 h-48 md:h-auto">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 256px"
                />
                {property.isFeatured && (
                  <div className="absolute top-3 left-3">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Featured
                    </span>
                  </div>
                )}
                <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
                  <Heart className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 p-6">
                <div className="flex flex-col h-full">
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-xl hover:text-primary transition-colors mb-2">
                          {property.title}
                        </h3>
                        <div className="flex items-center gap-2 text-gray-600 mb-3">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{property.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">
                          {property.rating > 0 ? property.rating.toFixed(1) : 'New'}
                        </span>
                        <span className="text-gray-500 text-sm">
                          ({property.reviewCount} reviews)
                        </span>
                      </div>
                    </div>

                    {/* Room Types */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {property.roomTypes.map((type, index) => {
                        const colors = [
                          'border-blue-500 text-blue-500',
                          'border-red-500 text-red-500',
                          'border-yellow-500 text-yellow-500',
                          'border-cyan-500 text-cyan-500',
                          'border-purple-500 text-purple-500',
                          'border-orange-500 text-orange-500',
                          'border-green-500 text-green-500',
                        ]
                        const colorIndex = index % colors.length
                        return (
                          <span
                            key={type}
                            className={`${colors[colorIndex]} border px-3 py-1 rounded-full text-sm font-medium`}
                          >
                            {type}
                          </span>
                        )
                      })}
                    </div>

                    {/* Amenities */}
                    <div className="flex flex-wrap gap-3 mb-4">
                      {property.amenities.slice(0, 3).map((amenity, index) => (
                        <div key={index} className="flex items-center gap-1 text-gray-600">
                          {amenity === 'WiFi' && <Wifi className="w-4 h-4" />}
                          {amenity === 'Parking' && <Car className="w-4 h-4" />}
                          {amenity === 'Coffee Maker' && <Coffee className="w-4 h-4" />}
                          <span className="text-sm">{amenity}</span>
                        </div>
                      ))}
                      {property.amenities.length > 3 && (
                        <span className="text-gray-500 text-sm">
                          +{property.amenities.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex justify-between items-center pt-4 border-t">
                    <div>
                      <p className="text-2xl font-bold text-primary">
                        {property.currency} {property.price.toLocaleString()}
                      </p>
                      <p className="text-gray-500 text-sm">per night • {property.type}</p>
                    </div>
                    <Button className="bg-primary hover:bg-primary/90">View Details</Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center pt-6">
        <Button variant="outline" size="lg" className="px-8">
          Load More Properties
        </Button>
      </div>
    </div>
  )
}
